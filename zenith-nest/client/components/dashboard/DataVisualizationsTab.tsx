import { useState } from "react";
import { 
  BarChart3, 
  Map, 
  TrendingUp, 
  Calendar, 
  Filter,
  Download,
  RefreshCw,
  Layers
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type VisualizationType = "map" | "dashboard" | "charts" | "timeseries";

export default function DataVisualizationsTab() {
  const [activeViz, setActiveViz] = useState<VisualizationType>("map");
  const [isLoading, setIsLoading] = useState(false);

  const visualizations = [
    {
      id: "map" as VisualizationType,
      title: "Interactive Ocean Map",
      description: "Geospatial visualization of Argo floats and ocean conditions",
      icon: Map,
      component: () => (
        <div className="bg-white/5 rounded-lg border border-white/10 h-96 flex items-center justify-center">
          <div className="text-center">
            <Map className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Interactive Ocean Map</h3>
            <p className="text-slate-400">Real-time visualization of Argo floats and ocean conditions</p>
          </div>
        </div>
      )
    },
    {
      id: "dashboard" as VisualizationType,
      title: "Real-Time Dashboard",
      description: "Live ocean monitoring with multiple parameters",
      icon: BarChart3,
      component: () => (
        <div className="bg-white/5 rounded-lg border border-white/10 h-96 flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Real-Time Dashboard</h3>
            <p className="text-slate-400">Live ocean monitoring with multiple parameters</p>
          </div>
        </div>
      )
    },
    {
      id: "charts" as VisualizationType,
      title: "Data Charts",
      description: "Statistical analysis and trend visualization",
      icon: TrendingUp,
      component: () => (
        <div className="bg-white/5 rounded-lg border border-white/10 h-96 flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Data Charts</h3>
            <p className="text-slate-400">Statistical analysis and trend visualization</p>
          </div>
        </div>
      )
    },
    {
      id: "timeseries" as VisualizationType,
      title: "Time Series Analysis",
      description: "Historical trends and temporal patterns",
      icon: Calendar,
      component: () => (
        <div className="bg-white/5 rounded-lg border border-white/10 h-96 flex items-center justify-center">
          <div className="text-center">
            <Calendar className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Time Series Analysis</h3>
            <p className="text-slate-400">Advanced temporal analysis tools</p>
          </div>
        </div>
      )
    }
  ];

  const activeVisualization = visualizations.find(viz => viz.id === activeViz);
  const ActiveComponent = activeVisualization?.component || (() => <div>Component not found</div>);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Data Visualizations</h3>
          <p className="text-slate-300">Interactive charts, maps, and analytical tools for ocean data exploration</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="border-white/20 text-white hover:bg-white/10"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-white/20 text-white hover:bg-white/10"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-white/20 text-white hover:bg-white/10"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Visualization Type Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visualizations.map((viz) => {
          const Icon = viz.icon;
          const isActive = activeViz === viz.id;
          
          return (
            <Card 
              key={viz.id} 
              className={`cursor-pointer transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-500/20 border-blue-400/50 shadow-lg' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
              onClick={() => setActiveViz(viz.id)}
            >
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-300' : 'text-slate-400'}`} />
                  <span className={isActive ? 'text-blue-300' : 'text-slate-300'}>
                    {viz.title}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className={`text-xs ${isActive ? 'text-blue-200' : 'text-slate-400'}`}>
                  {viz.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Visualization */}
      <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            {activeVisualization && (
              <>
                <activeVisualization.icon className="w-5 h-5 text-blue-400" />
                {activeVisualization.title}
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="min-h-[500px]">
            {activeViz === "map" && (
              <div className="bg-white/5 rounded-lg border border-white/10 h-96 flex items-center justify-center">
                <div className="text-center">
                  <Map className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Interactive Ocean Map</h3>
                  <p className="text-slate-400">Real-time visualization of Argo floats and ocean conditions</p>
                </div>
              </div>
            )}
            {activeViz === "dashboard" && (
              <div className="bg-white/5 rounded-lg border border-white/10 h-96 flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Real-Time Dashboard</h3>
                  <p className="text-slate-400">Live ocean monitoring with multiple parameters</p>
                </div>
              </div>
            )}
            {activeViz === "charts" && (
              <div className="bg-white/5 rounded-lg border border-white/10 h-96 flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">Data Charts</h3>
                  <p className="text-slate-400">Statistical analysis and trend visualization</p>
                </div>
              </div>
            )}
            {activeViz === "timeseries" && <ActiveComponent />}
          </div>
        </CardContent>
      </Card>

      {/* Visualization Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-white">Data Layers</span>
            </div>
            <p className="text-xs text-slate-400">
              Temperature, Salinity, Currents, Depth, Float Positions
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium text-white">Time Range</span>
            </div>
            <p className="text-xs text-slate-400">
              Last 5 years of historical data available
            </p>
          </CardContent>
        </Card>
        
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-white">Update Frequency</span>
            </div>
            <p className="text-xs text-slate-400">
              Real-time updates every 15 minutes
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}