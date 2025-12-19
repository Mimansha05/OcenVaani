import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere, Box } from '@react-three/drei';
import * as THREE from 'three';

interface Ocean3DProps {
  data: Array<{
    latitude: number;
    longitude: number;
    depth?: number;
    temperature?: number;
    salinity?: number;
  }>;
  width?: number;
  height?: number;
}

// Convert lat/lon to 3D coordinates
const latLonToXYZ = (lat: number, lon: number, radius: number = 5) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  
  return {
    x: -radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta),
  };
};

// Animated ocean sphere
function OceanSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Sphere ref={meshRef} args={[5, 32, 32]} position={[0, 0, 0]}>
      <meshPhongMaterial
        color="#1e40af"
        transparent
        opacity={0.6}
        shininess={100}
      />
    </Sphere>
  );
}

// Data point markers
function DataPoints({ data }: { data: Ocean3DProps['data'] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={groupRef}>
      {data.map((point, index) => {
        const pos = latLonToXYZ(point.latitude, point.longitude, 5.2);
        const color = point.temperature 
          ? point.temperature > 25 ? '#ef4444' 
          : point.temperature > 15 ? '#f59e0b'
          : '#3b82f6'
          : '#06b6d4';

        return (
          <group key={index} position={[pos.x, pos.y, pos.z]}>
            {/* Data point marker */}
            <Sphere args={[0.1, 8, 8]}>
              <meshBasicMaterial color={color} />
            </Sphere>
            
            {/* Pulsing ring effect */}
            <Sphere args={[0.15, 8, 8]}>
              <meshBasicMaterial
                color={color}
                transparent
                opacity={0.3}
              />
            </Sphere>
            
            {/* Data label */}
            <Text
              position={[0, 0.3, 0]}
              fontSize={0.15}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              {point.temperature ? `${point.temperature.toFixed(1)}°C` : 'Float'}
            </Text>
          </group>
        );
      })}
    </group>
  );
}

// Animated waves
function OceanWaves() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Simple wave animation
      meshRef.current.rotation.z = Math.sin(time * 0.5) * 0.1;
      meshRef.current.position.y = Math.sin(time) * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Create multiple wave rings */}
      {[1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[5 + i * 0.5, 5 + i * 0.5 + 0.1, 32]} />
          <meshBasicMaterial
            color="#06b6d4"
            transparent
            opacity={0.3 - i * 0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// Depth visualization
function DepthMarkers({ data }: { data: Ocean3DProps['data'] }) {
  return (
    <>
      {data.filter(d => d.depth).map((point, index) => {
        const surfacePos = latLonToXYZ(point.latitude, point.longitude, 5.2);
        const depthPos = latLonToXYZ(point.latitude, point.longitude, 5.2 - (point.depth! / 1000));
        
        return (
          <group key={index}>
            {/* Depth line */}
            <mesh>
              <cylinderGeometry args={[0.02, 0.02, 
                Math.sqrt(
                  Math.pow(surfacePos.x - depthPos.x, 2) +
                  Math.pow(surfacePos.y - depthPos.y, 2) +
                  Math.pow(surfacePos.z - depthPos.z, 2)
                ), 8]} />
              <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
            </mesh>
            
            {/* Depth marker */}
            <Box args={[0.1, 0.1, 0.1]} position={[depthPos.x, depthPos.y, depthPos.z]}>
              <meshBasicMaterial color="#a855f7" />
            </Box>
          </group>
        );
      })}
    </>
  );
}

export default function Ocean3DVisualization({ data, width = 800, height = 600 }: Ocean3DProps) {
  const [showDepth, setShowDepth] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-slate-900/50 rounded-lg border border-white/10">
        <div className="text-center text-muted-foreground">
          <div className="text-3xl mb-2">🌊</div>
          <div>No data available for 3D visualization</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/50 rounded-lg border border-white/10 p-4 my-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-ocean">3D Ocean Visualization</h3>
          <div className="text-sm text-muted-foreground">
            Interactive 3D globe • {data.length} data points
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setShowDepth(!showDepth)}
            className={`px-3 py-1 rounded text-xs font-medium transition-all ${
              showDepth
                ? 'bg-purple-500 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Depth View
          </button>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1 rounded text-xs font-medium transition-all ${
              autoRotate
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            Auto Rotate
          </button>
        </div>
      </div>

      <div className="relative" style={{ height: `${height}px` }}>
        <Canvas
          camera={{ position: [0, 0, 15], fov: 60 }}
          style={{ background: 'transparent' }}
        >
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06b6d4" />

          {/* Ocean sphere */}
          <OceanSphere />
          
          {/* Animated waves */}
          <OceanWaves />
          
          {/* Data points */}
          <DataPoints data={data} />
          
          {/* Depth markers */}
          {showDepth && <DepthMarkers data={data} />}

          {/* Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            autoRotate={autoRotate}
            autoRotateSpeed={1}
          />
        </Canvas>

        {/* Controls overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur rounded-lg p-3 border border-white/20">
          <div className="text-xs font-semibold text-white mb-2">Controls</div>
          <div className="space-y-1 text-xs text-white/70">
            <div>• Drag to rotate</div>
            <div>• Scroll to zoom</div>
            <div>• Right-click + drag to pan</div>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur rounded-lg p-3 border border-white/20">
          <div className="text-xs font-semibold text-white mb-2">Temperature</div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-xs text-white/70">Cold (&lt;15°C)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-xs text-white/70">Warm (15-25°C)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs text-white/70">Hot (&gt;25°C)</span>
            </div>
            {showDepth && (
              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-white/20">
                <div className="w-3 h-3 rounded bg-purple-500"></div>
                <span className="text-xs text-white/70">Depth markers</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="text-xs text-muted-foreground">Data Points</div>
            <div className="text-ocean font-semibold">{data.length}</div>
          </div>
          {data.some(d => d.temperature !== undefined) && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Avg Temperature</div>
              <div className="text-blue-400 font-semibold">
                {(data.reduce((sum, d) => sum + (d.temperature || 0), 0) / data.length).toFixed(1)}°C
              </div>
            </div>
          )}
          {data.some(d => d.salinity !== undefined) && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Avg Salinity</div>
              <div className="text-green-400 font-semibold">
                {(data.reduce((sum, d) => sum + (d.salinity || 0), 0) / data.length).toFixed(1)} psu
              </div>
            </div>
          )}
          {data.some(d => d.depth !== undefined) && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Max Depth</div>
              <div className="text-purple-400 font-semibold">
                {Math.max(...data.map(d => d.depth || 0)).toFixed(0)}m
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}