import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  BarChart,
  Bar,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface DataPoint {
  latitude?: number;
  longitude?: number;
  temperature?: number;
  salinity?: number;
  depth?: number;
  date?: string;
  location?: string;
}

interface OceanDataChartsProps {
  data: DataPoint[];
  type: 'temperature' | 'salinity' | 'depth-profile' | 'scatter' | 'distribution' | 'comparison';
  title?: string;
  width?: number;
  height?: number;
}

// Custom tooltip for ocean data
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-sm border border-ocean/30 rounded-lg p-3 shadow-xl">
        <div className="text-ocean font-semibold text-sm mb-2">{label}</div>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="text-xs">
            <span className="text-sky">{entry.name}:</span>
            <span className="text-white ml-2 font-mono">
              {typeof entry.value === 'number' ? entry.value.toFixed(2) : entry.value}
              {entry.name.includes('Temperature') && '°C'}
              {entry.name.includes('Salinity') && ' psu'}
              {entry.name.includes('Depth') && ' m'}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Color schemes for different data types
const colors = {
  temperature: ['#3b82f6', '#06b6d4', '#0891b2', '#0e7490'],
  salinity: ['#10b981', '#059669', '#047857', '#065f46'],
  depth: ['#8b5cf6', '#7c3aed', '#6d28d9', '#5b21b6'],
  mixed: ['#f59e0b', '#d97706', '#b45309', '#92400e']
};

export default function OceanDataCharts({ data, type, title, width = 600, height = 300 }: OceanDataChartsProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 bg-slate-900/50 rounded-lg border border-white/10">
        <div className="text-center text-muted-foreground">
          <div className="text-2xl mb-2">📊</div>
          <div>No data available for visualization</div>
        </div>
      </div>
    );
  }

  // Prepare data based on chart type
  const chartData = data.map((point, index) => ({
    ...point,
    index: index + 1,
    tempLabel: point.temperature ? `${point.temperature.toFixed(1)}°C` : 'N/A',
    salLabel: point.salinity ? `${point.salinity.toFixed(1)} psu` : 'N/A',
    depthLabel: point.depth ? `${point.depth.toFixed(0)}m` : 'N/A'
  }));

  const renderChart = () => {
    switch (type) {
      case 'temperature':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="index" 
                stroke="#94a3b8" 
                fontSize={12}
                label={{ value: 'Data Points', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={12}
                label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke={colors.temperature[0]}
                strokeWidth={2}
                dot={{ fill: colors.temperature[1], strokeWidth: 2, r: 4 }}
                name="Temperature"
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case 'salinity':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="index" 
                stroke="#94a3b8" 
                fontSize={12}
                label={{ value: 'Data Points', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                stroke="#94a3b8" 
                fontSize={12}
                label={{ value: 'Salinity (psu)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area
                type="monotone"
                dataKey="salinity"
                stroke={colors.salinity[0]}
                fill={colors.salinity[0]}
                fillOpacity={0.3}
                strokeWidth={2}
                name="Salinity"
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'depth-profile':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ScatterChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="temperature" 
                stroke="#94a3b8" 
                fontSize={12}
                label={{ value: 'Temperature (°C)', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                dataKey="depth" 
                stroke="#94a3b8" 
                fontSize={12}
                reversed
                label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Scatter
                dataKey="temperature"
                fill={colors.temperature[0]}
                name="Temperature vs Depth"
              />
            </ScatterChart>
          </ResponsiveContainer>
        );

      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ScatterChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="temperature" 
                stroke="#94a3b8" 
                fontSize={12}
                label={{ value: 'Temperature (°C)', position: 'insideBottom', offset: -5 }}
              />
              <YAxis 
                dataKey="salinity" 
                stroke="#94a3b8" 
                fontSize={12}
                label={{ value: 'Salinity (psu)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Scatter
                dataKey="salinity"
                fill={colors.mixed[0]}
                name="Temperature vs Salinity"
              />
            </ScatterChart>
          </ResponsiveContainer>
        );

      case 'distribution':
        const tempRanges = [
          { range: '0-10°C', count: 0, color: colors.temperature[3] },
          { range: '10-20°C', count: 0, color: colors.temperature[2] },
          { range: '20-30°C', count: 0, color: colors.temperature[1] },
          { range: '30°C+', count: 0, color: colors.temperature[0] }
        ];

        data.forEach(point => {
          if (point.temperature !== undefined) {
            if (point.temperature < 10) tempRanges[0].count++;
            else if (point.temperature < 20) tempRanges[1].count++;
            else if (point.temperature < 30) tempRanges[2].count++;
            else tempRanges[3].count++;
          }
        });

        return (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie
                data={tempRanges.filter(range => range.count > 0)}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ range, count, percent }) => `${range}: ${count} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="count"
              >
                {tempRanges.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'comparison':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={chartData.slice(0, 10)}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="index" 
                stroke="#94a3b8" 
                fontSize={12}
              />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="temperature" 
                fill={colors.temperature[0]} 
                name="Temperature (°C)"
                radius={[2, 2, 0, 0]}
              />
              <Bar 
                dataKey="salinity" 
                fill={colors.salinity[0]} 
                name="Salinity (psu)"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );

      default:
        return <div>Unsupported chart type</div>;
    }
  };

  return (
    <div className="bg-slate-900/50 rounded-lg border border-white/10 p-4 my-4">
      {title && (
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-ocean mb-1">{title}</h3>
          <div className="text-sm text-muted-foreground">
            {data.length} data points • Interactive visualization
          </div>
        </div>
      )}
      
      <div className="overflow-x-auto">
        {renderChart()}
      </div>

      {/* Data Summary */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          {data.some(d => d.temperature !== undefined) && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Avg Temperature</div>
              <div className="text-ocean font-semibold">
                {(data.reduce((sum, d) => sum + (d.temperature || 0), 0) / data.length).toFixed(1)}°C
              </div>
            </div>
          )}
          {data.some(d => d.salinity !== undefined) && (
            <div className="text-center">
              <div className="text-xs text-muted-foreground">Avg Salinity</div>
              <div className="text-sky font-semibold">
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
          <div className="text-center">
            <div className="text-xs text-muted-foreground">Data Points</div>
            <div className="text-yellow-400 font-semibold">{data.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}