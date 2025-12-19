import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Text, Html, Stats } from '@react-three/drei';
import * as THREE from 'three';

interface FloatData {
  lat: number;
  lon: number;
  temperature?: number;
  salinity?: number;
  depth?: number;
  date?: string;
  float_id?: string;
}

interface Real3DEarthProps {
  data: FloatData[];
  showTemperatureLayer?: boolean;
  showOceanCurrents?: boolean;
  autoRotate?: boolean;
}

// Convert lat/lon to 3D coordinates on sphere
const latLonToVector3 = (lat: number, lon: number, radius = 5) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
};

// Earth component with realistic textures
function Earth({ data, showTemperatureLayer, showOceanCurrents, autoRotate }: Real3DEarthProps) {
  const earthRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const [hoveredFloat, setHoveredFloat] = useState<number | null>(null);

  // Rotate the Earth
  useFrame((state, delta) => {
    if (earthRef.current && autoRotate) {
      earthRef.current.rotation.y += delta * 0.1;
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.rotation.y += delta * 0.05;
    }
  });

  // Earth texture (using a pattern since we can't load external images easily)
  const earthTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const context = canvas.getContext('2d')!;
    
    // Create a simple Earth-like texture
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#87CEEB');    // Sky blue (arctic)
    gradient.addColorStop(0.2, '#228B22');  // Forest green
    gradient.addColorStop(0.4, '#DAA520');  // Goldenrod (deserts)
    gradient.addColorStop(0.6, '#228B22');  // Forest green
    gradient.addColorStop(0.8, '#8FBC8F');  // Dark sea green
    gradient.addColorStop(1, '#F0F8FF');    // Alice blue (antarctic)
    
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add ocean areas (blue)
    context.fillStyle = '#4169E1';
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const width = Math.random() * 200 + 100;
      const height = Math.random() * 100 + 50;
      context.fillRect(x, y, width, height);
    }
    
    return new THREE.CanvasTexture(canvas);
  }, []);

  // Temperature layer texture
  const temperatureTexture = useMemo(() => {
    if (!showTemperatureLayer) return null;
    
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const context = canvas.getContext('2d')!;
    
    // Create temperature gradient
    const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');    // Cold (poles)
    gradient.addColorStop(0.3, 'rgba(0, 255, 255, 0.6)');    // Cool
    gradient.addColorStop(0.5, 'rgba(255, 255, 0, 0.6)');    // Warm (equator)
    gradient.addColorStop(0.7, 'rgba(255, 165, 0, 0.6)');    // Hot
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.8)');    // Cold (poles)
    
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    return new THREE.CanvasTexture(canvas);
  }, [showTemperatureLayer]);

  // Generate float markers
  const floatMarkers = useMemo(() => {
    return data.map((point, index) => {
      const position = latLonToVector3(point.lat, point.lon, 5.1);
      const color = point.temperature 
        ? new THREE.Color().setHSL(
            (1 - Math.max(0, Math.min(1, (point.temperature - 0) / 35))) * 0.7, 
            1, 
            0.5
          )
        : new THREE.Color(0x00aaff);

      return (
        <group key={index} position={position}>
          {/* Float marker sphere */}
          <mesh
            onPointerEnter={() => setHoveredFloat(index)}
            onPointerLeave={() => setHoveredFloat(null)}
          >
            <sphereGeometry args={[0.05, 8, 6]} />
            <meshBasicMaterial color={color} transparent opacity={0.8} />
          </mesh>
          
          {/* Pulse effect for active floats */}
          {hoveredFloat === index && (
            <mesh>
              <sphereGeometry args={[0.1, 8, 6]} />
              <meshBasicMaterial color={color} transparent opacity={0.3} />
            </mesh>
          )}
          
          {/* Info popup */}
          {hoveredFloat === index && (
            <Html distanceFactor={10}>
              <div className="bg-slate-900/95 text-white p-2 rounded-lg border border-ocean/30 text-xs whitespace-nowrap">
                <div className="font-bold text-ocean">Float #{point.float_id || index + 1}</div>
                <div>Lat: {point.lat.toFixed(3)}°</div>
                <div>Lon: {point.lon.toFixed(3)}°</div>
                {point.temperature && <div>Temp: {point.temperature.toFixed(1)}°C</div>}
                {point.salinity && <div>Salinity: {point.salinity.toFixed(1)} psu</div>}
                {point.depth && <div>Depth: {point.depth.toFixed(0)}m</div>}
              </div>
            </Html>
          )}
        </group>
      );
    });
  }, [data, hoveredFloat]);

  // Ocean current lines (simplified)
  const currentLines = useMemo(() => {
    if (!showOceanCurrents || data.length < 2) return null;

    const lines = [];

    for (let i = 0; i < data.length - 1; i++) {
      const point1 = latLonToVector3(data[i].lat, data[i].lon, 5.05);
      const point2 = latLonToVector3(data[i + 1].lat, data[i + 1].lon, 5.05);
      
      const points = [point1, point2];
      
      lines.push(
        <mesh key={`current-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={points.length}
              array={new Float32Array(points.flatMap(p => [p.x, p.y, p.z]))}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color={0x00aaff} transparent opacity={0.6} />
        </mesh>
      );
    }

    return lines;
  }, [data, showOceanCurrents]);

  return (
    <group>
      {/* Main Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[5, 64, 32]} />
        <meshLambertMaterial map={earthTexture} />
      </mesh>

      {/* Temperature overlay */}
      {showTemperatureLayer && temperatureTexture && (
        <mesh>
          <sphereGeometry args={[5.01, 64, 32]} />
          <meshBasicMaterial map={temperatureTexture} transparent />
        </mesh>
      )}

      {/* Atmosphere */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[5.3, 32, 16]} />
        <meshBasicMaterial 
          color={0x87CEEB} 
          transparent 
          opacity={0.1} 
          side={THREE.BackSide}
        />
      </mesh>

      {/* Float markers */}
      {floatMarkers}

      {/* Ocean currents */}
      {currentLines}

      {/* Coordinate grid */}
      <group>
        {/* Equator */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[5.02, 5.03, 64]} />
          <meshBasicMaterial color={0xffffff} transparent opacity={0.3} />
        </mesh>
        
        {/* Prime meridian */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <ringGeometry args={[5.02, 5.03, 32, 1, 0, Math.PI]} />
          <meshBasicMaterial color={0xffffff} transparent opacity={0.2} />
        </mesh>
      </group>
    </group>
  );
}

// Starfield background
function Starfield() {
  const starsRef = useRef<THREE.Points>(null);
  
  const starPositions = useMemo(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200;
    }
    return positions;
  }, []);

  useFrame(() => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={starPositions.length / 3}
          array={starPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.5} color={0xffffff} transparent opacity={0.8} />
    </points>
  );
}

export default function Real3DEarth(props: Real3DEarthProps) {
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="w-full h-96 relative rounded-lg overflow-hidden border border-white/20 bg-black">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color={0x4169E1} />

        {/* Background */}
        <Starfield />

        {/* Earth */}
        <Earth {...props} />

        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          zoomSpeed={0.6}
          panSpeed={0.8}
          rotateSpeed={0.4}
          minDistance={8}
          maxDistance={25}
        />

        {/* Stats (optional) */}
        {showStats && <Stats />}
      </Canvas>

      {/* Control Panel */}
      <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur rounded-lg p-3 border border-white/20">
        <h4 className="text-white font-bold text-xs mb-2">🌍 3D Earth Controls</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs text-white">
            <input
              type="checkbox"
              checked={props.showTemperatureLayer}
              onChange={() => {/* Handle temperature layer toggle */}}
              className="rounded"
            />
            Temperature Layer
          </label>
          <label className="flex items-center gap-2 text-xs text-white">
            <input
              type="checkbox"
              checked={props.showOceanCurrents}
              onChange={() => {/* Handle ocean currents toggle */}}
              className="rounded"
            />
            Ocean Currents
          </label>
          <label className="flex items-center gap-2 text-xs text-white">
            <input
              type="checkbox"
              checked={props.autoRotate}
              onChange={() => {/* Handle auto rotate toggle */}}
              className="rounded"
            />
            Auto Rotate
          </label>
          <label className="flex items-center gap-2 text-xs text-white">
            <input
              type="checkbox"
              checked={showStats}
              onChange={(e) => setShowStats(e.target.checked)}
              className="rounded"
            />
            Show Stats
          </label>
        </div>
      </div>

      {/* Info Panel */}
      <div className="absolute bottom-4 left-4 z-10 bg-slate-900/80 backdrop-blur rounded-lg p-3 border border-white/20">
        <div className="text-white text-xs">
          <div className="font-bold text-ocean mb-1">🌊 Float Data</div>
          <div>Active Floats: {props.data.length}</div>
          <div>Hover floats for details</div>
          <div className="mt-2 text-muted-foreground text-xs">
            🖱️ Drag to rotate • 🔄 Scroll to zoom
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 z-10 bg-slate-900/80 backdrop-blur rounded-lg p-3 border border-white/20">
        <h4 className="text-white font-bold text-xs mb-2">Temperature Scale</h4>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ff0000' }}></div>
            <span className="text-white text-xs">35°C+</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ff8800' }}></div>
            <span className="text-white text-xs">25-35°C</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ffff00' }}></div>
            <span className="text-white text-xs">15-25°C</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#00aaff' }}></div>
            <span className="text-white text-xs">0-15°C</span>
          </div>
        </div>
      </div>
    </div>
  );
}