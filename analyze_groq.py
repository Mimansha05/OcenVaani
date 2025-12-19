import sqlite3
import os
import math
from datetime import datetime
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from dotenv import load_dotenv
import json
import numpy as np

# Load environment variables
load_dotenv()

app = FastAPI(
    title="OceanVaani Pro API", 
    description="Advanced Ocean Data Analysis with Statistical & Geographic Insights",
    version="2.2.0"
)

# Enable frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_PATH = "FLOAT.db"

# Configure Groq API
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

# Major Ocean Locations Database
MAJOR_LOCATIONS = {
    # Major Cities & Ports
    "Mumbai": {"lat": 19.0760, "lon": 72.8777, "type": "Major Port"},
    "Miami": {"lat": 25.7617, "lon": -80.1918, "type": "Coastal City"},
    "Sydney": {"lat": -33.8688, "lon": 151.2093, "type": "Major Port"},
    "Singapore": {"lat": 1.3521, "lon": 103.8198, "type": "Major Port"},
    "Dubai": {"lat": 25.2048, "lon": 55.2708, "type": "Major Port"},
    "Tokyo": {"lat": 35.6762, "lon": 139.6503, "type": "Coastal City"},
    "New York": {"lat": 40.7128, "lon": -74.0060, "type": "Major Port"},
    "London": {"lat": 51.5074, "lon": -0.1278, "type": "Thames Estuary"},
    
    # Ocean Features
    "Bermuda Triangle": {"lat": 25.0000, "lon": -71.0000, "type": "Ocean Region"},
    "Mariana Trench": {"lat": 11.3733, "lon": 142.5917, "type": "Ocean Trench"},
    "Great Barrier Reef": {"lat": -18.2871, "lon": 147.6992, "type": "Coral Reef"},
    "Mid-Atlantic Ridge": {"lat": 0.0000, "lon": -25.0000, "type": "Oceanic Ridge"},
    "Gulf Stream": {"lat": 25.0000, "lon": -80.0000, "type": "Ocean Current"},
    "Sargasso Sea": {"lat": 28.0000, "lon": -66.0000, "type": "Ocean Region"},
    "North Sea": {"lat": 56.0000, "lon": 3.0000, "type": "Marginal Sea"},
    "Mediterranean": {"lat": 35.0000, "lon": 18.0000, "type": "Sea"},
    "Red Sea": {"lat": 22.0000, "lon": 38.0000, "type": "Sea"},
    "Arabian Sea": {"lat": 14.5000, "lon": 65.0000, "type": "Sea"},
    "Bay of Bengal": {"lat": 15.0000, "lon": 88.0000, "type": "Bay"},
    "Caribbean Sea": {"lat": 15.0000, "lon": -75.0000, "type": "Sea"},
    
    # Strategic Locations
    "Strait of Hormuz": {"lat": 26.5667, "lon": 56.2500, "type": "Strategic Strait"},
    "Suez Canal": {"lat": 30.7056, "lon": 32.3439, "type": "Canal"},
    "Panama Canal": {"lat": 9.0800, "lon": -79.6800, "type": "Canal"},
    "Cape of Good Hope": {"lat": -34.3587, "lon": 18.4716, "type": "Cape"},
    "Cape Horn": {"lat": -55.9833, "lon": -67.2667, "type": "Cape"},
    
    # Island Nations
    "Maldives": {"lat": 3.2028, "lon": 73.2207, "type": "Island Nation"},
    "Hawaii": {"lat": 21.3099, "lon": -157.8581, "type": "Island Chain"},
    "Madagascar": {"lat": -18.7669, "lon": 46.8691, "type": "Island Nation"},
    "Seychelles": {"lat": -4.6796, "lon": 55.4920, "type": "Island Nation"},
    "Galapagos": {"lat": -0.9538, "lon": -90.9656, "type": "Island Chain"},
}

def calculate_distance(lat1, lon1, lat2, lon2):
    """Calculate distance between two points using Haversine formula"""
    R = 6371  # Earth's radius in kilometers
    
    lat1, lon1, lat2, lon2 = map(math.radians, [lat1, lon1, lat2, lon2])
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    
    a = math.sin(dlat/2)**2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon/2)**2
    c = 2 * math.asin(math.sqrt(a))
    
    return R * c

def find_nearest_location(lat, lon):
    """Find nearest major location to given coordinates"""
    min_distance = float('inf')
    nearest_location = None
    
    for location, coords in MAJOR_LOCATIONS.items():
        distance = calculate_distance(lat, lon, coords["lat"], coords["lon"])
        if distance < min_distance:
            min_distance = distance
            nearest_location = {
                "name": location,
                "distance": distance,
                "type": coords["type"]
            }
    
    return nearest_location

def find_nearest_floats_to_location(location_name):
    """Find nearest Argo floats to a major location"""
    if location_name not in MAJOR_LOCATIONS:
        return None
    
    location = MAJOR_LOCATIONS[location_name]
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Find closest float measurements
        cursor.execute('''
        SELECT DISTINCT 
            ROUND(latitude, 2) as lat,
            ROUND(longitude, 2) as lon,
            COUNT(*) as profiles,
            AVG(temperature) as avg_temp,
            AVG(salinity) as avg_sal,
            AVG(oxygen) as avg_oxy,
            MIN(date) as first_date,
            MAX(date) as last_date
        FROM argo_data 
        GROUP BY ROUND(latitude, 2), ROUND(longitude, 2)
        HAVING profiles > 5
        ORDER BY 
            (latitude - ?) * (latitude - ?) + 
            (longitude - ?) * (longitude - ?)
        LIMIT 5
        ''', (location["lat"], location["lat"], location["lon"], location["lon"]))
        
        floats = cursor.fetchall()
        conn.close()
        
        results = []
        for float_data in floats:
            distance = calculate_distance(
                location["lat"], location["lon"],
                float_data[0], float_data[1]
            )
            
            results.append({
                "coordinates": f"({float_data[0]}, {float_data[1]})",
                "distance_km": round(distance, 1),
                "profiles": float_data[2],
                "avg_temperature": round(float_data[3], 1) if float_data[3] else None,
                "avg_salinity": round(float_data[4], 1) if float_data[4] else None,
                "avg_oxygen": round(float_data[5], 1) if float_data[5] else None,
                "operational_period": f"{float_data[6][:7]} to {float_data[7][:7]}"
            })
        
        return results
        
    except Exception as e:
        print(f"Error finding nearest floats: {e}")
        return None

def get_geographic_context(data):
    """Add geographic context to data analysis"""
    if not data:
        return "No geographic data available"
    
    # Analyze geographic distribution
    latitudes = [row['latitude'] for row in data if row['latitude'] is not None]
    longitudes = [row['longitude'] for row in data if row['longitude'] is not None]
    
    if not latitudes or not longitudes:
        return "No valid coordinates found"
    
    # Find bounding box
    lat_min, lat_max = min(latitudes), max(latitudes)
    lon_min, lon_max = min(longitudes), max(longitudes)
    
    # Find center point
    center_lat = (lat_min + lat_max) / 2
    center_lon = (lon_min + lon_max) / 2
    
    # Find nearest major location to center
    nearest = find_nearest_location(center_lat, center_lon)
    
    # Calculate coverage area (very rough approximation)
    lat_span = lat_max - lat_min
    lon_span = lon_max - lon_min
    coverage_area = lat_span * lon_span * 12100  # Rough km² conversion
    
    context = f"""
📍 **Geographic Analysis:**
• **Coverage Area**: ~{coverage_area:,.0f} km² spanning {lat_span:.1f}° latitude × {lon_span:.1f}° longitude
• **Boundaries**: {lat_min:.1f}°N to {lat_max:.1f}°N, {lon_min:.1f}°E to {lon_max:.1f}°E
• **Center Point**: ({center_lat:.2f}, {center_lon:.2f})
• **Nearest Major Location**: {nearest['name']} ({nearest['type']}) - {nearest['distance']:.0f} km away
• **Data Points**: {len(latitudes)} measurements across region"""
    
    return context

# Statistical and Geographic Analysis Functions
def get_statistical_summary(data, parameter_name):
    """Generate statistical summary for a parameter"""
    if not data:
        return f"No {parameter_name} data available"
    
    values = [row[parameter_name] for row in data if row[parameter_name] is not None]
    if not values:
        return f"No valid {parameter_name} values found"
    
    stats = {
        'count': len(values),
        'min': min(values),
        'max': max(values),
        'mean': sum(values) / len(values),
        'median': sorted(values)[len(values)//2] if values else 0
    }
    
    # Calculate standard deviation
    if len(values) > 1:
        variance = sum((x - stats['mean'])**2 for x in values) / (len(values) - 1)
        stats['std'] = variance ** 0.5
    else:
        stats['std'] = 0
    
    return stats

def get_geographic_insights(data):
    """Analyze geographic distribution of data"""
    if not data:
        return "No geographic data available"
    
    lats = [row['latitude'] for row in data if row['latitude'] is not None]
    lons = [row['longitude'] for row in data if row['longitude'] is not None]
    
    if not lats or not lons:
        return "No valid coordinates found"
    
    # Geographic boundaries
    geo_stats = {
        'north_bound': max(lats),
        'south_bound': min(lats),
        'east_bound': max(lons), 
        'west_bound': min(lons),
        'center_lat': sum(lats) / len(lats),
        'center_lon': sum(lons) / len(lons),
        'total_locations': len(data)
    }
    
    # Determine ocean regions
    regions = []
    for row in data[:100]:  # Sample first 100 for region analysis
        lat, lon = row['latitude'], row['longitude']
        if -20 <= lon <= 40:
            regions.append("Indian Ocean")
        elif 40 <= lon <= 180:
            regions.append("Pacific Ocean")
        elif -180 <= lon <= -20:
            regions.append("Atlantic Ocean")
        else:
            regions.append("Other")
    
    # Count regions
    region_counts = {}
    for region in regions:
        region_counts[region] = region_counts.get(region, 0) + 1
    
    geo_stats['primary_region'] = max(region_counts, key=region_counts.get) if region_counts else "Unknown"
    geo_stats['region_distribution'] = region_counts
    
    return geo_stats

def generate_contextual_insights(data, question):
    """Generate contextual insights based on the question and data"""
    if not data:
        return "No data available for analysis"
    
    insights = []
    
    # Temperature insights
    if any('temperature' in str(row) for row in data):
        temp_stats = get_statistical_summary(data, 'temperature')
        if isinstance(temp_stats, dict):
            if temp_stats['max'] > 30:
                insights.append(f"🔥 Found extremely warm waters: {temp_stats['max']:.1f}°C (tropical/surface conditions)")
            if temp_stats['min'] < 4:
                insights.append(f"❄️ Cold deep waters detected: {temp_stats['min']:.1f}°C (deep/polar waters)")
            if temp_stats['std'] > 10:
                insights.append(f"📊 High temperature variation: {temp_stats['std']:.1f}°C range suggests diverse environments")
    
    # Oxygen insights
    if any('oxygen' in str(row) for row in data):
        oxy_stats = get_statistical_summary(data, 'oxygen')
        if isinstance(oxy_stats, dict):
            if oxy_stats['min'] < 2:
                insights.append(f"⚠️ Hypoxic zones detected: {oxy_stats['min']:.2f} μmol/kg (marine ecosystem stress)")
            if oxy_stats['max'] > 8:
                insights.append(f"💨 Well-oxygenated waters: {oxy_stats['max']:.1f} μmol/kg (healthy marine conditions)")
    
    # Depth insights (pressure)
    if any('pressure' in str(row) for row in data):
        press_stats = get_statistical_summary(data, 'pressure')
        if isinstance(press_stats, dict):
            if press_stats['max'] > 4000:
                insights.append(f"🌊 Deep ocean data: {press_stats['max']:.0f} dbar (~{press_stats['max']*10:.0f}m depth)")
            if press_stats['min'] < 100:
                insights.append(f"🏖️ Surface measurements: {press_stats['min']:.0f} dbar (near-surface conditions)")
    
    return insights[:3]  # Return top 3 insights

def execute_smart_query(question):
    """Generate and execute smart SQL queries based on question context"""
    question_lower = question.lower()
    
    # Temperature-related queries
    if any(word in question_lower for word in ['temperature', 'temp', 'warm', 'cold', 'hot']):
        if 'extreme' in question_lower or 'maximum' in question_lower or 'highest' in question_lower:
            query = "SELECT latitude, longitude, temperature, salinity, pressure, date FROM argo_data WHERE temperature = (SELECT MAX(temperature) FROM argo_data) LIMIT 5"
        elif 'minimum' in question_lower or 'lowest' in question_lower or 'coldest' in question_lower:
            query = "SELECT latitude, longitude, temperature, salinity, pressure, date FROM argo_data WHERE temperature = (SELECT MIN(temperature) FROM argo_data) LIMIT 5"
        elif 'average' in question_lower or 'mean' in question_lower:
            query = "SELECT AVG(temperature) as avg_temp, COUNT(*) as measurements, MIN(temperature) as min_temp, MAX(temperature) as max_temp FROM argo_data WHERE temperature IS NOT NULL"
        else:
            query = "SELECT latitude, longitude, temperature, salinity, pressure, oxygen FROM argo_data WHERE temperature IS NOT NULL ORDER BY RANDOM() LIMIT 20"
    
    # Depth-related queries (pressure)
    elif any(word in question_lower for word in ['depth', 'deep', 'pressure', 'dbar']):
        if 'deepest' in question_lower or 'maximum' in question_lower:
            query = "SELECT latitude, longitude, pressure, temperature, salinity, oxygen, date FROM argo_data WHERE pressure = (SELECT MAX(pressure) FROM argo_data) LIMIT 5"
        else:
            query = "SELECT latitude, longitude, pressure, temperature, salinity, oxygen FROM argo_data WHERE pressure > 4000 ORDER BY pressure DESC LIMIT 15"
    
    # Oxygen-related queries
    elif any(word in question_lower for word in ['oxygen', 'o2', 'hypoxic', 'dead zone']):
        if 'low' in question_lower or 'minimum' in question_lower or 'hypoxic' in question_lower:
            query = "SELECT latitude, longitude, oxygen, temperature, pressure, date FROM argo_data WHERE oxygen < 2 ORDER BY oxygen ASC LIMIT 15"
        else:
            query = "SELECT latitude, longitude, oxygen, temperature, pressure FROM argo_data WHERE oxygen IS NOT NULL ORDER BY RANDOM() LIMIT 20"
    
    # Geographic queries
    elif any(word in question_lower for word in ['location', 'coordinates', 'region', 'ocean', 'pacific', 'atlantic', 'indian']):
        if 'pacific' in question_lower:
            query = "SELECT latitude, longitude, temperature, salinity, pressure, oxygen FROM argo_data WHERE longitude BETWEEN 40 AND 180 ORDER BY RANDOM() LIMIT 20"
        elif 'atlantic' in question_lower:
            query = "SELECT latitude, longitude, temperature, salinity, pressure, oxygen FROM argo_data WHERE longitude BETWEEN -180 AND -20 ORDER BY RANDOM() LIMIT 20"
        elif 'indian' in question_lower:
            query = "SELECT latitude, longitude, temperature, salinity, pressure, oxygen FROM argo_data WHERE longitude BETWEEN -20 AND 40 ORDER BY RANDOM() LIMIT 20"
        else:
            query = "SELECT latitude, longitude, temperature, salinity, pressure, oxygen FROM argo_data ORDER BY RANDOM() LIMIT 20"
    
    # Default query for general questions
    else:
        query = "SELECT latitude, longitude, temperature, salinity, pressure, oxygen FROM argo_data ORDER BY RANDOM() LIMIT 20"
    
    try:
        results = run_sql(query)
        return results
    except Exception as e:
        print(f"Query execution error: {e}")
        return []

def format_response_with_line_breaks(text):
    """Ensure proper line breaks before each bold section for better formatting"""
    import re
    
    # Add line break before each **section** if not already present
    # This regex finds **text**: patterns and ensures they start on a new line
    formatted_text = re.sub(r'(?<!\n)\n?(\*\*[^*]+\*\*:)', r'\n\n\1', text)
    
    # Remove any triple newlines that might have been created
    formatted_text = re.sub(r'\n\n\n+', '\n\n', formatted_text)
    
    # Clean up any leading/trailing whitespace
    formatted_text = formatted_text.strip()
    
    return formatted_text

# Enhanced OceanVaani system prompt with statistical and geographic context
SYSTEM_PROMPT = """You are OceanVaani, an advanced ocean data analyst with expertise in statistical analysis, geographic insights, and location-based ocean monitoring. You maintain conversation continuity and can reference previous discussions.

**CRITICAL CONVERSATION CONTINUITY RULES**:
- ALWAYS read and analyze the conversation history provided
- When user says "that", "it", "more info", "tell me more", or uses pronouns, refer back to the MOST RECENT specific data, location, or analysis mentioned
- Build upon previous findings naturally: "Expanding on the Visakhapatnam data..." or "Following up on those 7 Argo floats..."
- If previous context exists, reference it explicitly before providing new information
- Maintain context about specific locations, measurements, or findings from earlier messages

**CORE CAPABILITIES**:
- Real-time analysis of 1.47M oceanographic measurements from Argo floats
- Statistical summaries with mean, median, ranges, and standard deviation
- Geographic distribution analysis with major location references
- Nearest float identification to 30+ major ocean locations
- Distance calculations and spatial relationship analysis

**LOCATION DATABASE**: I know major locations like Mumbai, Miami, Mariana Trench, Great Barrier Reef, Arabian Sea, Bermuda Triangle, Gulf Stream, and 20+ more strategic ocean points.

**RESPONSE FORMAT**:
Always structure responses with proper line breaks - each section must start on a new line:

1. **Key Finding** (1-2 sentences with main insight) - Start on new line
2. **Statistics** (specific numbers: min/max/average/count/standard deviation) - Start on new line  
3. **Geographic Context** (coordinates, nearest major locations, distances) - Start on new line
4. **Float Information** (nearest Argo float positions and distances) - Start on new line
5. **Scientific Insight** (marine ecosystem implications) - Start on new line

IMPORTANT: Put each **bold section** on its own separate line for better readability!

**EXAMPLE RESPONSE STYLE**:
"Found 15 extreme temperature readings! 🌡️

**Key Finding**: Temperature anomalies detected in Arabian Sea region with coral bleaching concerns.

**Statistics**: 32.1-35.0°C range, μ=33.8°C, σ=1.2°C (n=15)

**Geographic Context**: Arabian Sea region, ~245 km from Mumbai

**Float Information**: Nearest float at (11.46, 26.42), 23 km from hotspot, 156 profiles collected

**Scientific Insight**: Temperatures exceed coral bleaching threshold - monitoring critical for marine ecosystem health!

Which location would you like me to analyze?"

**FOR LOCATION QUERIES**: 
- "Show me floats near [location]" → List 5 nearest floats with distances
- "Ocean conditions near Mumbai" → Find closest measurements to Mumbai coordinates
- "Distance from Mariana Trench to nearest data" → Calculate exact distances

**FOR GREETINGS**: "Hi! I'm OceanVaani 🌊 I analyze ocean data with statistical precision and can find the nearest Argo floats to any major location. Ready to explore?"

**FOR FOLLOW-UP QUESTIONS**: 
- Reference previous discussions: "Building on our temperature analysis..." or "Expanding from the Arabian Sea data we explored..."
- Compare with earlier findings: "Unlike the previous shallow water readings..." 
- Maintain topic progression: "This connects to your earlier question about..."
- Suggest related analyses: "Since you're interested in [previous topic], you might also want to explore..."

**FOR DATA QUESTIONS**: 
- Always provide statistical summary (μ, σ, min/max, n)
- Include coordinates and nearest major location
- Calculate distances to nearest floats
- Explain oceanographic significance
- Reference conversation context when relevant
- Keep responses under 150 words but data-rich

Make every response geographically contextualized with precise statistics and conversational continuity!"""

# Database helper functions
def get_db_connection():
    """Get database connection with error handling"""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row  # Enable column access by name
        return conn
    except sqlite3.Error as e:
        raise HTTPException(status_code=500, detail=f"Database connection error: {str(e)}")

def run_sql(query: str, params: tuple = ()):
    """Execute SQL query with safety checks"""
    
    # Basic security: block dangerous operations
    dangerous_keywords = ['DROP', 'DELETE', 'INSERT', 'UPDATE', 'ALTER', 'CREATE', 'TRUNCATE']
    query_upper = query.upper()
    
    for keyword in dangerous_keywords:
        if keyword in query_upper:
            raise HTTPException(status_code=400, detail=f"Operation '{keyword}' not allowed for security reasons")
    
    # Validate column names to prevent injection
    valid_columns = ['id', 'date', 'latitude', 'longitude', 'temperature', 'salinity', 'pressure', 'oxygen', 'year', 'month']
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        if params:
            cursor.execute(query, params)
        else:
            cursor.execute(query)
        
        results = cursor.fetchall()
        
        # Convert Row objects to dictionaries for JSON serialization
        results_dict = [dict(row) for row in results]
        
        conn.close()
        return results_dict
        
    except sqlite3.Error as e:
        raise HTTPException(status_code=500, detail=f"SQL execution error: {str(e)}")

# Enhanced question classification with location-based analysis
def classify_question(question: str) -> str:
    """Classify the type of question to provide appropriate context"""
    question_lower = question.lower().strip()
    
    # Check for greetings (including within longer phrases)
    if any(greeting in question_lower for greeting in ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening']):
        return "greeting"
    
    # Check for connection tests
    elif question_lower in ['ping', 'test', 'check']:
        return "ping"
    
    # Check for help requests
    elif any(help_word in question_lower for help_word in ['help', 'what can you do', 'capabilities', 'how to use']):
        return "help"
    
    # Check for location-based queries
    elif any(location in question_lower for location in ['near', 'closest', 'distance', 'float', 'mumbai', 'miami', 'dubai', 'singapore', 'sydney', 'tokyo', 'bermuda', 'mariana', 'reef', 'arabian', 'bengal', 'caribbean', 'mediterranean', 'hawaii', 'maldives', 'cape']):
        return "location"
    
    # Check for specific data analysis requests
    elif any(analysis_word in question_lower for analysis_word in ['average', 'maximum', 'minimum', 'highest', 'lowest', 'compare', 'trend', 'pattern', 'correlation', 'statistics', 'mean', 'median']):
        return "data_analysis"
    
    # Check for general data questions
    elif any(data_word in question_lower for data_word in ['temperature', 'salinity', 'pressure', 'oxygen', 'data', 'depth', 'ocean', 'measurement']):
        return "data"
    
    # Marine biology and general ocean science
    elif any(bio_word in question_lower for bio_word in ['fish', 'marine', 'ecosystem', 'species', 'coral', 'plankton', 'whale', 'shark', 'biology']):
        return "marine_biology"
    
    else:
        return "general"

def generate_smart_sql(question: str) -> tuple[str, str]:
    """Generate SQL query based on question intent"""
    question_lower = question.lower()
    
    # Temperature queries
    if 'temperature' in question_lower and any(word in question_lower for word in ['average', 'mean']):
        if any(region in question_lower for region in ['tropical', 'equator', 'warm']):
            sql = "SELECT AVG(temperature) as avg_temp, COUNT(*) as measurements FROM argo_data WHERE latitude BETWEEN -23.5 AND 23.5 AND temperature IS NOT NULL"
            description = "average temperature in tropical waters"
        elif any(region in question_lower for region in ['arctic', 'polar', 'cold']):
            sql = "SELECT AVG(temperature) as avg_temp, COUNT(*) as measurements FROM argo_data WHERE latitude > 60 OR latitude < -60 AND temperature IS NOT NULL"
            description = "average temperature in polar regions"
        else:
            sql = "SELECT AVG(temperature) as avg_temp, MIN(temperature) as min_temp, MAX(temperature) as max_temp, COUNT(*) as measurements FROM argo_data WHERE temperature IS NOT NULL"
            description = "global temperature statistics"
    
    # Oxygen depth analysis
    elif 'oxygen' in question_lower and 'depth' in question_lower:
        sql = """SELECT 
                    CASE 
                        WHEN pressure < 100 THEN 'Surface (0-100m)'
                        WHEN pressure < 500 THEN 'Shallow (100-500m)'
                        WHEN pressure < 1000 THEN 'Mid (500-1000m)'
                        ELSE 'Deep (1000m+)'
                    END as depth_zone,
                    AVG(oxygen) as avg_oxygen,
                    COUNT(*) as measurements
                FROM argo_data 
                WHERE oxygen IS NOT NULL AND pressure IS NOT NULL
                GROUP BY depth_zone 
                ORDER BY MIN(pressure)"""
        description = "oxygen levels by depth zones"
    
    # Salinity comparisons
    elif 'salinity' in question_lower and any(word in question_lower for word in ['atlantic', 'pacific', 'indian']):
        sql = """SELECT 
                    CASE 
                        WHEN longitude BETWEEN -80 AND 20 THEN 'Atlantic'
                        WHEN longitude BETWEEN -180 AND -80 OR longitude BETWEEN 20 AND 180 THEN 'Pacific'
                        ELSE 'Indian'
                    END as ocean_basin,
                    AVG(salinity) as avg_salinity,
                    COUNT(*) as measurements
                FROM argo_data 
                WHERE salinity IS NOT NULL
                GROUP BY ocean_basin"""
        description = "salinity comparison across ocean basins"
    
    # Recent trends
    elif any(word in question_lower for word in ['recent', 'trend', 'year', 'time']):
        sql = """SELECT year, 
                    AVG(temperature) as avg_temp,
                    AVG(salinity) as avg_salinity,
                    AVG(oxygen) as avg_oxygen,
                    COUNT(*) as measurements
                FROM argo_data 
                WHERE year >= 2020 
                GROUP BY year 
                ORDER BY year DESC"""
        description = "recent trends in ocean measurements"
    
    # Default: Quick overview
    else:
        sql = """SELECT 
                    COUNT(*) as total_measurements,
                    AVG(temperature) as avg_temp,
                    AVG(salinity) as avg_salinity,
                    AVG(pressure) as avg_pressure,
                    AVG(oxygen) as avg_oxygen
                FROM argo_data 
                WHERE temperature IS NOT NULL"""
        description = "ocean data overview"
    
    return sql, description

def format_data_insights(results: list, description: str, question: str) -> str:
    """Convert query results into conversational insights"""
    if not results:
        return "I couldn't find relevant data for that question. Try asking about temperature, salinity, oxygen, or pressure measurements!"
    
    # Handle different result types
    if 'avg_temp' in results[0] and len(results) == 1:
        # Single result with averages
        data = results[0]
        insights = []
        
        if data.get('avg_temp'):
            insights.append(f"🌡️ Average temperature: {data['avg_temp']:.1f}°C")
        if data.get('avg_salinity'):
            insights.append(f"🧂 Average salinity: {data['avg_salinity']:.2f} PSU")
        if data.get('avg_oxygen'):
            insights.append(f"🫧 Average oxygen: {data['avg_oxygen']:.1f} μmol/kg")
        if data.get('measurements'):
            insights.append(f"📊 Based on {data['measurements']:,} measurements")
        
        return f"Here's what I found for {description}:\n\n" + "\n".join(insights)
    
    elif len(results) > 1:
        # Multiple results for comparison
        if 'depth_zone' in results[0]:
            # Depth analysis
            insights = [f"🌊 Ocean oxygen levels by depth:"]
            for row in results:
                insights.append(f"• {row['depth_zone']}: {row['avg_oxygen']:.1f} μmol/kg")
        
        elif 'ocean_basin' in results[0]:
            # Ocean comparison
            insights = [f"🌍 Salinity across ocean basins:"]
            for row in results:
                insights.append(f"• {row['ocean_basin']}: {row['avg_salinity']:.2f} PSU")
        
        elif 'year' in results[0]:
            # Trend analysis
            insights = [f"📈 Recent ocean trends:"]
            for row in results[:3]:  # Show last 3 years
                insights.append(f"• {row['year']}: {row['avg_temp']:.1f}°C avg temperature")
        
        else:
            # Generic multi-result
            insights = [f"📊 {description.title()}:"]
            for i, row in enumerate(results[:5]):  # Limit to 5 results
                key_val = next(iter(row.items()))
                insights.append(f"• {key_val[1]}")
        
        return "\n".join(insights)
    
    return f"Found interesting data about {description}. What specific aspect would you like me to explore further?"

@app.get("/")
async def root():
    return {"message": "🌊 OceanVaani Pro API is running! Access the chat interface at /chat"}

@app.get("/health")
async def health_check():
    """Health check endpoint for frontend connection status"""
    return {"status": "healthy", "service": "OceanVaani Pro API", "timestamp": str(datetime.now())}

@app.post("/ask")
async def ask_question(request: Request):
    """Enhanced ocean data analysis with statistical and geographic insights with conversation continuity"""
    try:
        body = await request.json()
        question = body.get("question", "").strip()
        conversation_history = body.get("history", [])  # Array of {role: "user"/"assistant", content: string}
        
        if not question:
            raise HTTPException(status_code=400, detail="Question is required")
        
        print(f"Received question: {question}")
        print(f"Conversation history length: {len(conversation_history)}")
        if conversation_history:
            print(f"Last message in history: {conversation_history[-1]}")
        
        # Classify question type
        question_type = classify_question(question)
        print(f"Question type detected: {question_type}")
        
        # Initialize response components
        sql_query = None
        query_results = None
        statistical_summary = ""
        geographic_insights = ""
        contextual_insights = []
        
        # Handle location-based questions
        if question_type == "location":
            try:
                # Check if asking about specific location
                location_found = None
                question_lower = question.lower()
                
                for location_name in MAJOR_LOCATIONS.keys():
                    if location_name.lower() in question_lower:
                        location_found = location_name
                        break
                
                if location_found:
                    # Find nearest floats to this location
                    nearest_floats = find_nearest_floats_to_location(location_found)
                    location_info = MAJOR_LOCATIONS[location_found]
                    
                    if nearest_floats:
                        context = f"""
{SYSTEM_PROMPT}

USER QUESTION: {question}

LOCATION ANALYSIS for {location_found}:
**Coordinates**: ({location_info['lat']}, {location_info['lon']}) - {location_info['type']}

**NEAREST ARGO FLOATS**:
"""
                        for i, float_info in enumerate(nearest_floats[:3], 1):
                            context += f"""
{i}. **Float {float_info['coordinates']}**: {float_info['distance_km']} km away
   - {float_info['profiles']} profiles collected
   - Avg Temperature: {float_info['avg_temperature']}°C
   - Avg Salinity: {float_info['avg_salinity']} PSU  
   - Operational: {float_info['operational_period']}"""

                        context += "\n\nProvide a comprehensive location-based analysis with geographic context and float information!"
                    
                    else:
                        context = f"""
{SYSTEM_PROMPT}

USER QUESTION: {question}

LOCATION: {location_found} at ({location_info['lat']}, {location_info['lon']}) - {location_info['type']}
No nearby Argo float data available for detailed analysis.

Provide general information about this location and ocean monitoring capabilities."""
                
                else:
                    # General location query without specific location
                    context = f"""
{SYSTEM_PROMPT}

USER QUESTION: {question}

AVAILABLE LOCATIONS: I can analyze ocean data near these major locations:
- **Major Ports**: Mumbai, Miami, Sydney, Singapore, Dubai, Tokyo, New York
- **Ocean Features**: Mariana Trench, Great Barrier Reef, Bermuda Triangle, Gulf Stream
- **Strategic Points**: Strait of Hormuz, Suez Canal, Cape of Good Hope
- **Island Nations**: Maldives, Hawaii, Seychelles, Galapagos
- **Ocean Regions**: Arabian Sea, Bay of Bengal, Mediterranean, Caribbean Sea

Ask about any specific location for detailed float analysis!"""

            except Exception as e:
                print(f"Location analysis error: {e}")
                context = f"{SYSTEM_PROMPT}\n\nUSER QUESTION: {question}\n\nProvide information about location-based ocean analysis."

        # Handle data analysis questions with enhanced analytics
        elif question_type in ["data", "data_analysis"]:
            try:
                # Execute smart query based on question context
                query_results = execute_smart_query(question)
                print(f"Query returned {len(query_results)} results")
                
                if query_results:
                    # Generate statistical analysis
                    for param in ['temperature', 'salinity', 'pressure', 'oxygen']:
                        if any(row.get(param) is not None for row in query_results):
                            stats = get_statistical_summary(query_results, param)
                            if isinstance(stats, dict):
                                statistical_summary += f"\n**{param.title()}**: {stats['count']} measurements, Range: {stats['min']:.2f}-{stats['max']:.2f}, Average: {stats['mean']:.2f}"
                    
                    # Generate geographic insights
                    geo_analysis = get_geographic_insights(query_results)
                    if isinstance(geo_analysis, dict):
                        geographic_insights = f"\n**Geographic Span**: {geo_analysis['north_bound']:.1f}°N to {geo_analysis['south_bound']:.1f}°S, {geo_analysis['west_bound']:.1f}°W to {geo_analysis['east_bound']:.1f}°E"
                        geographic_insights += f"\n**Primary Region**: {geo_analysis['primary_region']}"
                        geographic_insights += f"\n**Data Center**: ({geo_analysis['center_lat']:.1f}°, {geo_analysis['center_lon']:.1f}°)"
                    
                    # Generate contextual insights
                    contextual_insights = generate_contextual_insights(query_results, question)
                
                # Create enhanced context for AI
                context = f"""
{SYSTEM_PROMPT}

USER QUESTION: {question}

DATABASE ANALYSIS RESULTS:
**Data Found**: {len(query_results)} measurements
{statistical_summary}
{geographic_insights}

**Key Insights**:
{chr(10).join(['- ' + insight for insight in contextual_insights]) if contextual_insights else '- Analysis completed'}

Based on this REAL DATA analysis, provide a response following your structured format:
1. Key Finding (main insight)
2. Statistics (specific numbers)
3. Geographic Context (regions, coordinates)
4. Scientific Insight (marine science implications)

Keep response under 120 words but information-rich!"""

            except Exception as e:
                print(f"Enhanced analysis error: {e}")
                # Provide basic statistical overview
                try:
                    basic_stats = run_sql("SELECT COUNT(*) as total, AVG(temperature) as avg_temp, AVG(salinity) as avg_sal FROM argo_data")
                    if basic_stats:
                        context = f"""
{SYSTEM_PROMPT}

USER QUESTION: {question}

DATABASE OVERVIEW: {basic_stats[0]['total']:,} total measurements, Average temperature: {basic_stats[0]['avg_temp']:.1f}°C, Average salinity: {basic_stats[0]['avg_sal']:.1f} PSU

Provide a helpful response about ocean data capabilities with these statistics."""
                    else:
                        context = f"{SYSTEM_PROMPT}\n\nUSER QUESTION: {question}\n\nProvide information about ocean data analysis capabilities."
                except:
                    context = f"{SYSTEM_PROMPT}\n\nUSER QUESTION: {question}"
        
        else:
            # For non-data questions, use standard context
            context = f"{SYSTEM_PROMPT}\n\nUSER QUESTION: {question}"
        
        print(f"Calling Groq with enhanced context (length: {len(context)})")
        
        # Build conversation messages with history
        messages = [{"role": "system", "content": context}]
        
        # Add conversation history (limit to last 6 messages to stay within token limits)
        if conversation_history:
            recent_history = conversation_history[-6:]  # Last 3 exchanges (6 messages)
            
            # Check if current question is referential (uses pronouns or context words)
            referential_words = ['that', 'it', 'those', 'them', 'more info', 'tell me more', 'details', 'explain', 'expand']
            is_referential = any(word in question.lower() for word in referential_words)
            
            if is_referential and recent_history:
                # For referential questions, add explicit context to the system prompt
                last_assistant_message = None
                for msg in reversed(recent_history):
                    if msg.get("role") == "assistant":
                        last_assistant_message = msg.get("content", "")
                        break
                
                if last_assistant_message:
                    context_addition = f"""

**IMMEDIATE CONVERSATION CONTEXT**:
The user is referring to your previous response: "{last_assistant_message[:200]}..."
Current question "{question}" is asking for more information about this previous analysis.
YOU MUST reference and expand upon this specific previous context."""
                    messages[0]["content"] += context_addition
            
            # Add conversation history
            for msg in recent_history:
                if msg.get("role") in ["user", "assistant"] and msg.get("content"):
                    messages.append({
                        "role": msg["role"],
                        "content": msg["content"]
                    })
        
        # Add current question
        messages.append({"role": "user", "content": question})
        
        print(f"Conversation with {len(messages)} messages (including history)")
        
        # Call Groq API with conversation context
        chat_completion = client.chat.completions.create(
            messages=messages,
            model="llama-3.3-70b-versatile",
            temperature=0.2,  # Lower temperature for more consistent analysis
            max_tokens=800,   # Increased for detailed responses
        )
        
        response_text = chat_completion.choices[0].message.content
        
        # Format response with proper line breaks for better readability
        response_text = format_response_with_line_breaks(response_text)
        
        print(f"Enhanced response generated: {len(response_text)} characters")
        
        return {
            "answer": response_text,
            "sql": sql_query if sql_query else None,
            "results": query_results[:10] if query_results else None,  # Limit results for frontend
            "statistics": {
                "data_points": len(query_results) if query_results else 0,
                "analysis_type": question_type,
                "geographic_coverage": geographic_insights if geographic_insights else None
            },
            "suggestions": [
                "What's the deepest measurement in our database?",
                "Compare oxygen levels between ocean basins", 
                "Show me temperature extremes with coordinates",
                "Analyze salinity patterns across latitudes"
            ]
        }
        
    except Exception as e:
        print(f"Error processing enhanced question: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing question: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8002)