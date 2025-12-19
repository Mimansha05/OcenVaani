import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface FloatData {
  lat: number;
  lon: number;
  temperature?: number;
  salinity?: number;
  depth?: number;
  date?: string;
  float_id?: string;
}

interface RealOceanMapProps {
  data: FloatData[];
  center?: [number, number];
  zoom?: number;
  showHeatmap?: boolean;
  showCurrents?: boolean;
  showBathymetry?: boolean;
}

export default function RealOceanMap({ 
  data, 
  center = [20, 77], // Default to Indian Ocean
  zoom = 5,
  showHeatmap = false,
  showCurrents = false,
  showBathymetry = false 
}: RealOceanMapProps) {
  const mapRef = useRef<L.Map>(null);

  // Create custom icons for different data types
  const createCustomIcon = (temperature?: number, salinity?: number) => {
    const getColor = () => {
      if (temperature !== undefined) {
        if (temperature > 25) return '#ff4444'; // Hot - Red
        if (temperature > 15) return '#ff8844'; // Warm - Orange
        if (temperature > 5) return '#44ff44';  // Cool - Green
        return '#4444ff'; // Cold - Blue
      }
      return '#888888'; // Default - Gray
    };

    return L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background-color: ${getColor()};
        border: 2px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 8px;
        font-weight: bold;
      ">🌊</div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
  };

  // Generate heatmap circles based on temperature data
  const renderHeatmapCircles = () => {
    if (!showHeatmap) return null;
    
    return data.map((point, index) => {
      if (point.temperature === undefined) return null;
      
      const getHeatColor = (temp: number) => {
        // Temperature-based color gradient
        if (temp > 30) return '#ff0000';
        if (temp > 25) return '#ff4400';
        if (temp > 20) return '#ff8800';
        if (temp > 15) return '#ffaa00';
        if (temp > 10) return '#ffdd00';
        if (temp > 5) return '#88ff00';
        return '#0088ff';
      };

      const radius = Math.max(20000, Math.min(100000, point.temperature * 2000));
      
      return (
        <Circle
          key={`heatmap-${index}`}
          center={[point.lat, point.lon]}
          radius={radius}
          pathOptions={{
            color: getHeatColor(point.temperature),
            fillColor: getHeatColor(point.temperature),
            fillOpacity: 0.3,
            opacity: 0.6,
            weight: 2,
          }}
        />
      );
    }).filter(Boolean);
  };

  // Generate ocean current visualization (simplified)
  const renderOceanCurrents = () => {
    if (!showCurrents || data.length < 2) return null;

    // Connect nearby points to show current patterns
    const connections: [number, number][][] = [];
    
    data.forEach((point1, i) => {
      data.forEach((point2, j) => {
        if (i >= j) return;
        
        const distance = Math.sqrt(
          Math.pow(point1.lat - point2.lat, 2) + 
          Math.pow(point1.lon - point2.lon, 2)
        );
        
        // Connect points within reasonable distance (approximately 2 degrees)
        if (distance < 2) {
          connections.push([[point1.lat, point1.lon], [point2.lat, point2.lon]]);
        }
      });
    });

    return connections.slice(0, 20).map((connection, index) => (
      <Polyline
        key={`current-${index}`}
        positions={connection}
        pathOptions={{
          color: '#00aaff',
          weight: 2,
          opacity: 0.6,
          dashArray: '5, 5'
        }}
      />
    ));
  };

  // Calculate bounds to fit all data points
  useEffect(() => {
    if (mapRef.current && data.length > 0) {
      const bounds = L.latLngBounds(data.map(point => [point.lat, point.lon]));
      mapRef.current.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [data]);

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden border border-white/20">
      <MapContainer
        ref={mapRef}
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        className="z-10"
      >
        {/* Base Satellite Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
        
        {/* Optional: Ocean/Bathymetry Layer */}
        {showBathymetry && (
          <TileLayer
            attribution='&copy; <a href="https://www.gebco.net/">GEBCO</a>'
            url="https://tiles.arcgis.com/tiles/C8EMgrsFcRFL6LrL/arcgis/rest/services/GEBCO_basemap_NCEI/MapServer/tile/{z}/{y}/{x}"
            opacity={0.7}
          />
        )}

        {/* Heatmap Circles */}
        {renderHeatmapCircles()}

        {/* Ocean Currents */}
        {renderOceanCurrents()}

        {/* Data Point Markers */}
        {data.map((point, index) => (
          <Marker
            key={`marker-${index}`}
            position={[point.lat, point.lon]}
            icon={createCustomIcon(point.temperature, point.salinity)}
          >
            <Popup className="custom-popup">
              <div className="bg-slate-900/95 text-white p-3 rounded-lg border border-ocean/30">
                <h3 className="font-bold text-ocean mb-2">
                  🌊 Argo Float {point.float_id || `#${index + 1}`}
                </h3>
                <div className="space-y-1 text-xs">
                  <div><strong>Location:</strong> {point.lat.toFixed(3)}°, {point.lon.toFixed(3)}°</div>
                  {point.temperature && (
                    <div><strong>Temperature:</strong> {point.temperature.toFixed(1)}°C</div>
                  )}
                  {point.salinity && (
                    <div><strong>Salinity:</strong> {point.salinity.toFixed(1)} psu</div>
                  )}
                  {point.depth && (
                    <div><strong>Depth:</strong> {point.depth.toFixed(0)}m</div>
                  )}
                  {point.date && (
                    <div><strong>Date:</strong> {new Date(point.date).toLocaleDateString()}</div>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Controls */}
      <div className="absolute bottom-4 right-4 z-20 bg-slate-900/80 backdrop-blur rounded-lg p-2 border border-white/20">
        <div className="flex flex-col gap-1">
          <button
            onClick={() => {/* Toggle heatmap */}}
            className={`px-2 py-1 text-xs rounded ${showHeatmap ? 'bg-ocean text-white' : 'bg-white/20 text-white'}`}
          >
            🔥 Heatmap
          </button>
          <button
            onClick={() => {/* Toggle currents */}}
            className={`px-2 py-1 text-xs rounded ${showCurrents ? 'bg-ocean text-white' : 'bg-white/20 text-white'}`}
          >
            🌊 Currents
          </button>
          <button
            onClick={() => {/* Toggle bathymetry */}}
            className={`px-2 py-1 text-xs rounded ${showBathymetry ? 'bg-ocean text-white' : 'bg-white/20 text-white'}`}
          >
            🏔️ Depth
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 z-20 bg-slate-900/80 backdrop-blur rounded-lg p-3 border border-white/20">
        <h4 className="text-white font-bold text-xs mb-2">Temperature Scale</h4>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-white text-xs">Hot (&gt;25°C)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-white text-xs">Warm (15-25°C)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-white text-xs">Cool (5-15°C)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-white text-xs">Cold (&lt;5°C)</span>
          </div>
        </div>
      </div>
    </div>
  );
}