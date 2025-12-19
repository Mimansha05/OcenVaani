import React, { useState, useEffect, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter, PieChart, Pie, Cell, RadialBarChart, RadialBar, AreaChart, Area } from 'recharts';

interface FloatData {
  lat: number;
  lon: number;
  temperature?: number;
  salinity?: number;
  depth?: number;
  date?: string;
  float_id?: string;
  oxygen?: number;
  ph?: number;
  pressure?: number;
}

interface RealTimeOceanDashboardProps {
  data: FloatData[];
  liveUpdates?: boolean;
  showAnimations?: boolean;
}

export default function RealTimeOceanDashboard({ 
  data, 
  liveUpdates = false, 
  showAnimations = true 
}: RealTimeOceanDashboardProps) {
  const [activeMetric, setActiveMetric] = useState<'temperature' | 'salinity' | 'depth' | 'oxygen'>('temperature');
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d' | 'all'>('7d');
  const [realTimeData, setRealTimeData] = useState<FloatData[]>(data);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Simulate real-time updates
  useEffect(() => {
    if (!liveUpdates) {
      setRealTimeData(data);
      return;
    }

    const interval = setInterval(() => {
      setRealTimeData(prevData => {
        // Simulate new data points
        const newData = prevData.map(point => ({
          ...point,
          temperature: point.temperature ? point.temperature + (Math.random() - 0.5) * 0.5 : undefined,
          salinity: point.salinity ? point.salinity + (Math.random() - 0.5) * 0.1 : undefined,
          oxygen: point.oxygen ? point.oxygen + (Math.random() - 0.5) * 0.2 : Math.random() * 10 + 2,
          ph: point.ph ? point.ph + (Math.random() - 0.5) * 0.1 : Math.random() * 2 + 7,
        }));
        setLastUpdate(new Date());
        return newData;
      });
    }, liveUpdates ? 3000 : 0); // Update every 3 seconds when live

    return () => clearInterval(interval);
  }, [data, liveUpdates]);

  // Calculate statistics
  const statistics = useMemo(() => {
    const temps = realTimeData.filter(d => d.temperature).map(d => d.temperature!);
    const salinities = realTimeData.filter(d => d.salinity).map(d => d.salinity!);
    const depths = realTimeData.filter(d => d.depth).map(d => d.depth!);
    const oxygens = realTimeData.filter(d => d.oxygen).map(d => d.oxygen!);

    const calcStats = (values: number[]) => ({
      min: values.length ? Math.min(...values) : 0,
      max: values.length ? Math.max(...values) : 0,
      avg: values.length ? values.reduce((a, b) => a + b, 0) / values.length : 0,
      count: values.length,
    });

    return {
      temperature: calcStats(temps),
      salinity: calcStats(salinities),
      depth: calcStats(depths),
      oxygen: calcStats(oxygens),
    };
  }, [realTimeData]);

  // Prepare time series data
  const timeSeriesData = useMemo(() => {
    const groupedData: { [key: string]: any } = {};
    
    realTimeData.forEach(point => {
      const dateKey = point.date ? new Date(point.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
      
      if (!groupedData[dateKey]) {
        groupedData[dateKey] = {
          date: dateKey,
          temperature: [],
          salinity: [],
          depth: [],
          oxygen: [],
        };
      }
      
      if (point.temperature) groupedData[dateKey].temperature.push(point.temperature);
      if (point.salinity) groupedData[dateKey].salinity.push(point.salinity);
      if (point.depth) groupedData[dateKey].depth.push(point.depth);
      if (point.oxygen) groupedData[dateKey].oxygen.push(point.oxygen);
    });

    return Object.values(groupedData).map((day: any) => ({
      date: day.date,
      temperature: day.temperature.length ? day.temperature.reduce((a: number, b: number) => a + b, 0) / day.temperature.length : null,
      salinity: day.salinity.length ? day.salinity.reduce((a: number, b: number) => a + b, 0) / day.salinity.length : null,
      depth: day.depth.length ? day.depth.reduce((a: number, b: number) => a + b, 0) / day.depth.length : null,
      oxygen: day.oxygen.length ? day.oxygen.reduce((a: number, b: number) => a + b, 0) / day.oxygen.length : null,
    }));
  }, [realTimeData]);

  // Temperature distribution for pie chart
  const temperatureDistribution = useMemo(() => {
    const temps = realTimeData.filter(d => d.temperature).map(d => d.temperature!);
    const ranges = [
      { name: 'Arctic (0-5°C)', min: 0, max: 5, color: '#4A90E2' },
      { name: 'Cold (5-15°C)', min: 5, max: 15, color: '#5AB3F0' },
      { name: 'Temperate (15-25°C)', min: 15, max: 25, color: '#7BC142' },
      { name: 'Warm (25-30°C)', min: 25, max: 30, color: '#F5A623' },
      { name: 'Tropical (30°C+)', min: 30, max: 50, color: '#D0021B' },
    ];

    return ranges.map(range => ({
      name: range.name,
      value: temps.filter(t => t >= range.min && t < range.max).length,
      fill: range.color,
    }));
  }, [realTimeData]);

  // Ocean health metrics
  const healthMetrics = useMemo(() => {
    const temps = realTimeData.filter(d => d.temperature).map(d => d.temperature!);
    const oxygens = realTimeData.filter(d => d.oxygen).map(d => d.oxygen!);
    
    const tempHealth = temps.length ? (temps.filter(t => t >= 15 && t <= 25).length / temps.length) * 100 : 0;
    const oxygenHealth = oxygens.length ? (oxygens.filter(o => o >= 6).length / oxygens.length) * 100 : 0;
    const overallHealth = (tempHealth + oxygenHealth) / 2;

    return [
      { name: 'Temperature', value: tempHealth, fill: '#8884d8' },
      { name: 'Oxygen', value: oxygenHealth, fill: '#00C49F' },
      { name: 'Overall', value: overallHealth, fill: '#FFBB28' },
    ];
  }, [realTimeData]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div className="w-full bg-slate-900/50 backdrop-blur rounded-lg border border-white/20 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">🌊 Real-Time Ocean Dashboard</h2>
          <p className="text-sm text-muted-foreground">
            Live oceanographic data • Last updated: {lastUpdate.toLocaleTimeString()}
            {liveUpdates && <span className="ml-2 inline-flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-1"></div>
              LIVE
            </span>}
          </p>
        </div>
        
        {/* Controls */}
        <div className="flex gap-2">
          <select 
            value={activeMetric} 
            onChange={(e) => setActiveMetric(e.target.value as any)}
            className="bg-slate-800 text-white px-3 py-1 rounded text-sm border border-white/20"
          >
            <option value="temperature">Temperature</option>
            <option value="salinity">Salinity</option>
            <option value="depth">Depth</option>
            <option value="oxygen">Oxygen</option>
          </select>
          
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="bg-slate-800 text-white px-3 py-1 rounded text-sm border border-white/20"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="all">All Time</option>
          </select>
        </div>
      </div>

      {/* Key Statistics Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {Object.entries(statistics).map(([key, stats]) => (
          <div key={key} className="bg-slate-800/50 rounded-lg p-4 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-white capitalize">{key}</h3>
              <div className={`w-3 h-3 rounded-full ${
                key === 'temperature' ? 'bg-red-400' :
                key === 'salinity' ? 'bg-blue-400' :
                key === 'depth' ? 'bg-purple-400' :
                'bg-green-400'
              }`}></div>
            </div>
            <div className="space-y-1">
              <div className="text-lg font-bold text-white">{stats.avg.toFixed(1)}</div>
              <div className="text-xs text-muted-foreground">
                Range: {stats.min.toFixed(1)} - {stats.max.toFixed(1)}
              </div>
              <div className="text-xs text-muted-foreground">
                {stats.count} data points
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Time Series Chart */}
        <div className="bg-slate-800/30 rounded-lg p-4 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">📈 Time Series Analysis</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151', 
                  borderRadius: '8px',
                  color: '#ffffff'
                }} 
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey={activeMetric} 
                stroke="#8884d8" 
                strokeWidth={2}
                dot={{ fill: '#8884d8' }}
                animationDuration={showAnimations ? 1000 : 0}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Distribution Chart */}
        <div className="bg-slate-800/30 rounded-lg p-4 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">🌡️ Temperature Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={temperatureDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                animationDuration={showAnimations ? 1000 : 0}
              >
                {temperatureDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Scatter Plot - Temperature vs Salinity */}
        <div className="bg-slate-800/30 rounded-lg p-4 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">🔬 Temperature vs Salinity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <ScatterChart data={realTimeData.filter(d => d.temperature && d.salinity)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="temperature" name="Temperature" stroke="#9CA3AF" />
              <YAxis dataKey="salinity" name="Salinity" stroke="#9CA3AF" />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151', 
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
                formatter={(value, name) => [`${value}${name === 'temperature' ? '°C' : ' psu'}`, name]}
              />
              <Scatter name="Data Points" fill="#8884d8" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Ocean Health Radial Chart */}
        <div className="bg-slate-800/30 rounded-lg p-4 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">🌊 Ocean Health Index</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={healthMetrics}>
              <RadialBar 
                dataKey="value" 
                cornerRadius={10} 
                fill="#8884d8" 
                animationDuration={showAnimations ? 1500 : 0}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151', 
                  borderRadius: '8px',
                  color: '#ffffff'
                }}
                formatter={(value) => [`${(value as number).toFixed(1)}%`, 'Health Score']}
              />
              <Legend />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Real-time Activity Feed */}
      <div className="bg-slate-800/30 rounded-lg p-4 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-4">📊 Live Data Feed</h3>
        <div className="max-h-32 overflow-y-auto space-y-2">
          {realTimeData.slice(0, 5).map((point, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="text-white">
                Float #{point.float_id || index + 1} • {point.lat.toFixed(3)}°, {point.lon.toFixed(3)}°
              </div>
              <div className="text-muted-foreground">
                {point.temperature?.toFixed(1)}°C • {point.salinity?.toFixed(1)} psu
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}