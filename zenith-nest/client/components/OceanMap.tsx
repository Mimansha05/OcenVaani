import React, { useEffect, useRef, useState } from 'react';

interface FloatData {
  latitude: number;
  longitude: number;
  temperature?: number;
  salinity?: number;
  location?: string;
  depth?: number;
}

interface OceanMapProps {
  floats: FloatData[];
  center?: [number, number];
  zoom?: number;
  height?: number;
  showHeatmap?: boolean;
}

// Color mapping for temperature
const getTemperatureColor = (temp: number): string => {
  if (temp < 10) return '#3b82f6'; // Blue - Cold
  if (temp < 20) return '#06b6d4'; // Cyan - Cool  
  if (temp < 25) return '#10b981'; // Green - Moderate
  if (temp < 30) return '#f59e0b'; // Yellow - Warm
  return '#ef4444'; // Red - Hot
};

// Color mapping for salinity
const getSalinityColor = (salinity: number): string => {
  if (salinity < 32) return '#10b981'; // Green - Low salinity
  if (salinity < 34) return '#06b6d4'; // Cyan - Medium salinity
  if (salinity < 36) return '#3b82f6'; // Blue - High salinity
  return '#8b5cf6'; // Purple - Very high salinity
};

export default function OceanMap({ 
  floats, 
  center = [20, 80], 
  zoom = 5, 
  height = 400, 
  showHeatmap = false 
}: OceanMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedFloat, setSelectedFloat] = useState<FloatData | null>(null);
  const [viewMode, setViewMode] = useState<'temperature' | 'salinity'>('temperature');

  // Simple SVG-based map (can be replaced with Leaflet/Mapbox for production)
  const renderSimpleMap = () => {
    if (!floats.length) return null;

    // Calculate bounds
    const lats = floats.map(f => f.latitude);
    const lons = floats.map(f => f.longitude);
    const minLat = Math.min(...lats) - 2;
    const maxLat = Math.max(...lats) + 2;
    const minLon = Math.min(...lons) - 2;
    const maxLon = Math.max(...lons) + 2;

    const width = 800;
    const mapHeight = height - 100;

    // Convert lat/lon to SVG coordinates
    const latToY = (lat: number) => 
      ((maxLat - lat) / (maxLat - minLat)) * mapHeight;
    const lonToX = (lon: number) => 
      ((lon - minLon) / (maxLon - minLon)) * width;

    return (
      <div className="relative">
        <svg 
          width="100%" 
          height={mapHeight} 
          viewBox={`0 0 ${width} ${mapHeight}`}
          className="border border-white/20 rounded-lg bg-slate-900/50"
        >
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Ocean background */}
          <rect 
            width="100%" 
            height="100%" 
            fill="rgba(59, 130, 246, 0.1)" 
            className="animate-pulse" 
          />

          {/* Float markers */}
          {floats.map((float, index) => {
            const x = lonToX(float.longitude);
            const y = latToY(float.latitude);
            const color = viewMode === 'temperature' 
              ? getTemperatureColor(float.temperature || 25)
              : getSalinityColor(float.salinity || 34);
            
            return (
              <g key={index}>
                {/* Ripple effect for active floats */}
                <circle
                  cx={x}
                  cy={y}
                  r="15"
                  fill={color}
                  opacity="0.3"
                  className="animate-ping"
                />
                {/* Main marker */}
                <circle
                  cx={x}
                  cy={y}
                  r="8"
                  fill={color}
                  stroke="white"
                  strokeWidth="2"
                  className="cursor-pointer hover:r-10 transition-all"
                  onClick={() => setSelectedFloat(float)}
                />
                {/* Float ID */}
                <text
                  x={x}
                  y={y - 15}
                  textAnchor="middle"
                  fontSize="10"
                  fill="white"
                  className="pointer-events-none"
                >
                  {index + 1}
                </text>
              </g>
            );
          })}

          {/* Coordinate labels */}
          <text x="10" y="20" fontSize="12" fill="#94a3b8">
            {maxLat.toFixed(1)}°N
          </text>
          <text x="10" y={mapHeight - 10} fontSize="12" fill="#94a3b8">
            {minLat.toFixed(1)}°N
          </text>
          <text x="10" y={mapHeight / 2} fontSize="12" fill="#94a3b8">
            {minLon.toFixed(1)}°E
          </text>
          <text x={width - 60} y={mapHeight / 2} fontSize="12" fill="#94a3b8">
            {maxLon.toFixed(1)}°E
          </text>
        </svg>

        {/* Controls */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={() => setViewMode('temperature')}
            className={`px-3 py-1 rounded text-xs font-medium transition-all ${
              viewMode === 'temperature'
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Temperature
          </button>
          <button
            onClick={() => setViewMode('salinity')}
            className={`px-3 py-1 rounded text-xs font-medium transition-all ${
              viewMode === 'salinity'
                ? 'bg-green-500 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Salinity
          </button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur rounded-lg p-3 border border-white/20">
          <div className="text-xs font-semibold text-white mb-2">
            {viewMode === 'temperature' ? 'Temperature (°C)' : 'Salinity (psu)'}
          </div>
          <div className="flex items-center gap-2">
            {viewMode === 'temperature' ? (
              <>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-white/70">&lt;10°C</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                  <span className="text-xs text-white/70">10-20°C</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-xs text-white/70">20-25°C</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span className="text-xs text-white/70">25-30°C</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-xs text-white/70">&gt;30°C</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-xs text-white/70">&lt;32 psu</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                  <span className="text-xs text-white/70">32-34 psu</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-xs text-white/70">34-36 psu</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span className="text-xs text-white/70">&gt;36 psu</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-slate-900/50 rounded-lg border border-white/10 p-4 my-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-ocean">Ocean Data Map</h3>
          <div className="text-sm text-muted-foreground">
            {floats.length} Argo floats • Interactive visualization
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          Click on markers for details
        </div>
      </div>

      <div ref={mapRef} className="relative">
        {floats.length > 0 ? (
          renderSimpleMap()
        ) : (
          <div className="flex items-center justify-center h-64 bg-slate-800/50 rounded-lg border border-white/10">
            <div className="text-center text-muted-foreground">
              <div className="text-3xl mb-2">🗺️</div>
              <div>No location data available</div>
            </div>
          </div>
        )}
      </div>

      {/* Selected Float Info */}
      {selectedFloat && (
        <div className="mt-4 p-4 bg-ocean/10 border border-ocean/30 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-ocean">Float Details</h4>
            <button
              onClick={() => setSelectedFloat(null)}
              className="text-white/50 hover:text-white text-lg"
            >
              ×
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-xs text-muted-foreground">Coordinates</div>
              <div className="font-mono">
                {selectedFloat.latitude.toFixed(3)}°N, {selectedFloat.longitude.toFixed(3)}°E
              </div>
            </div>
            {selectedFloat.temperature && (
              <div>
                <div className="text-xs text-muted-foreground">Temperature</div>
                <div className="font-semibold text-blue-400">
                  {selectedFloat.temperature.toFixed(1)}°C
                </div>
              </div>
            )}
            {selectedFloat.salinity && (
              <div>
                <div className="text-xs text-muted-foreground">Salinity</div>
                <div className="font-semibold text-green-400">
                  {selectedFloat.salinity.toFixed(1)} psu
                </div>
              </div>
            )}
            {selectedFloat.depth && (
              <div>
                <div className="text-xs text-muted-foreground">Depth</div>
                <div className="font-semibold text-purple-400">
                  {selectedFloat.depth.toFixed(0)}m
                </div>
              </div>
            )}
          </div>
          {selectedFloat.location && (
            <div className="mt-2">
              <div className="text-xs text-muted-foreground">Location</div>
              <div className="text-sky">{selectedFloat.location}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}