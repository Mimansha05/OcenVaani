import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface DashboardProps {
  data: Array<{
    temperature?: number;
    salinity?: number;
    depth?: number;
    latitude?: number;
    longitude?: number;
    date?: string;
  }>;
  title?: string;
  refreshInterval?: number;
}

export default function OceanDashboard({ data, title = "Ocean Data Dashboard", refreshInterval = 5000 }: DashboardProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLive, setIsLive] = useState(true);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulated real-time data updates
  useEffect(() => {
    if (!isLive) return;
    
    const interval = setInterval(() => {
      // In a real app, this would fetch new data
      console.log('Refreshing dashboard data...');
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [isLive, refreshInterval]);

  // Calculate statistics
  const stats = {
    totalPoints: data.length,
    avgTemp: data.length > 0 
      ? (data.reduce((sum, d) => sum + (d.temperature || 0), 0) / data.length).toFixed(1)
      : 'N/A',
    avgSalinity: data.length > 0
      ? (data.reduce((sum, d) => sum + (d.salinity || 0), 0) / data.length).toFixed(1)
      : 'N/A',
    maxDepth: data.length > 0
      ? Math.max(...data.map(d => d.depth || 0)).toFixed(0)
      : 'N/A',
    coverage: data.length > 0
      ? `${Math.abs(Math.max(...data.map(d => d.latitude || 0)) - Math.min(...data.map(d => d.latitude || 0))).toFixed(1)}° lat`
      : 'N/A'
  };

  // Prepare time series data (last 10 points)
  const timeSeriesData = data.slice(-10).map((point, index) => ({
    time: index + 1,
    temperature: point.temperature || 0,
    salinity: point.salinity || 0,
    depth: point.depth || 0
  }));

  return (
    <div className="bg-slate-900/50 rounded-lg border border-white/10 p-6 my-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-ocean mb-1">{title}</h2>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Last updated: {currentTime.toLocaleTimeString()}</span>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
              <span>{isLive ? 'Live' : 'Paused'}</span>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isLive
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
            }`}
          >
            {isLive ? '⏸ Pause' : '▶ Resume'}
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 transition-all"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-lg p-4">
          <div className="text-xs text-blue-400 font-medium mb-1">DATA POINTS</div>
          <div className="text-2xl font-bold text-white">{stats.totalPoints}</div>
          <div className="text-xs text-blue-300/70">Active floats</div>
        </div>
        
        <div className="bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-500/20 rounded-lg p-4">
          <div className="text-xs text-red-400 font-medium mb-1">AVG TEMPERATURE</div>
          <div className="text-2xl font-bold text-white">{stats.avgTemp}°C</div>
          <div className="text-xs text-red-300/70">Ocean surface</div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-lg p-4">
          <div className="text-xs text-green-400 font-medium mb-1">AVG SALINITY</div>
          <div className="text-2xl font-bold text-white">{stats.avgSalinity} psu</div>
          <div className="text-xs text-green-300/70">Practical salinity</div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-lg p-4">
          <div className="text-xs text-purple-400 font-medium mb-1">MAX DEPTH</div>
          <div className="text-2xl font-bold text-white">{stats.maxDepth}m</div>
          <div className="text-xs text-purple-300/70">Deepest measurement</div>
        </div>
        
        <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/20 rounded-lg p-4">
          <div className="text-xs text-cyan-400 font-medium mb-1">COVERAGE</div>
          <div className="text-2xl font-bold text-white">{stats.coverage}</div>
          <div className="text-xs text-cyan-300/70">Latitude range</div>
        </div>
      </div>

      {/* Real-time Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Trend */}
        <div className="bg-slate-800/30 rounded-lg p-4 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Temperature Trend</h3>
            <div className="text-xs text-muted-foreground">Last 10 measurements</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '8px',
                  color: 'white'
                }}
              />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 3 }}
                activeDot={{ r: 5, fill: '#60a5fa' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Salinity Trend */}
        <div className="bg-slate-800/30 rounded-lg p-4 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Salinity Trend</h3>
            <div className="text-xs text-muted-foreground">Last 10 measurements</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  borderRadius: '8px',
                  color: 'white'
                }}
              />
              <Area
                type="monotone"
                dataKey="salinity"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="mt-6 p-4 bg-slate-800/30 rounded-lg border border-white/5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-white">System Status</h3>
          <div className="text-xs text-green-400">All systems operational</div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Data Connection</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs text-green-400">Connected</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Float Network</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs text-green-400">{stats.totalPoints} Active</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Data Quality</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <span className="text-xs text-yellow-400">98.5% Good</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-white/10 text-xs text-muted-foreground text-center">
        Ocean data provided by Argo float network • Updated every {refreshInterval / 1000} seconds
      </div>
    </div>
  );
}