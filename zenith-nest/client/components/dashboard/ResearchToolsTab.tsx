import { useState } from "react";
import { 
  FlaskConical, 
  Download, 
  Database, 
  FileText, 
  BarChart3,
  Search,
  Filter,
  Calendar,
  Globe,
  TrendingUp,
  Settings,
  RefreshCw
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ResearchToolsTab() {
  const [selectedDataset, setSelectedDataset] = useState("");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [analysisType, setAnalysisType] = useState("correlation");

  const datasets = [
    {
      id: "argo-temperature",
      name: "Argo Float Temperature Data",
      size: "847 MB",
      records: "1,470,608",
      lastUpdated: "2025-09-28",
      format: "CSV/JSON/NetCDF",
      description: "Complete temperature measurements from Argo floats"
    },
    {
      id: "argo-salinity",
      name: "Argo Float Salinity Data",
      size: "652 MB",
      records: "1,470,608",
      lastUpdated: "2025-09-28",
      format: "CSV/JSON/NetCDF",
      description: "Salinity measurements and conductivity data"
    },
    {
      id: "argo-currents",
      name: "Ocean Current Measurements",
      size: "423 MB",
      records: "892,341",
      lastUpdated: "2025-09-27",
      format: "CSV/JSON",
      description: "Current speed and direction measurements"
    },
    {
      id: "fisheries-catch",
      name: "Fisheries Catch Data",
      size: "156 MB",
      records: "234,567",
      lastUpdated: "2025-09-25",
      format: "CSV/JSON",
      description: "Historical catch data by species and region"
    }
  ];

  const analysisTools = [
    {
      id: "correlation",
      name: "Correlation Analysis",
      description: "Analyze relationships between ocean parameters and fish catch",
      icon: TrendingUp,
      inputs: ["Temperature", "Salinity", "Fish Catch", "Current Speed"]
    },
    {
      id: "temporal",
      name: "Temporal Analysis",
      description: "Time series analysis and seasonal pattern detection",
      icon: Calendar,
      inputs: ["Date Range", "Parameters", "Aggregation Method"]
    },
    {
      id: "spatial",
      name: "Spatial Analysis",
      description: "Geographic distribution and clustering analysis",
      icon: Globe,
      inputs: ["Geographic Bounds", "Grid Resolution", "Interpolation Method"]
    },
    {
      id: "predictive",
      name: "Predictive Modeling",
      description: "Machine learning models for fisheries prediction",
      icon: FlaskConical,
      inputs: ["Model Type", "Training Data", "Prediction Period"]
    }
  ];

  const recentAnalyses = [
    {
      name: "Temperature-Catch Correlation (Arabian Sea)",
      date: "2025-09-27",
      status: "completed",
      type: "Correlation Analysis"
    },
    {
      name: "Seasonal Tuna Migration Patterns",
      date: "2025-09-26",
      status: "running",
      type: "Temporal Analysis"
    },
    {
      name: "Bay of Bengal Salinity Trends",
      date: "2025-09-25",
      status: "completed",
      type: "Spatial Analysis"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Research & Analysis Tools</h3>
        <p className="text-slate-300">
          Advanced tools for researchers including dataset downloads, statistical analysis, and predictive modeling
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-500/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-lg font-bold text-white">2.1M+</div>
                <div className="text-xs text-blue-300">Total Records</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-500/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-lg font-bold text-white">127</div>
                <div className="text-xs text-green-300">Available Datasets</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-purple-500/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-lg font-bold text-white">45</div>
                <div className="text-xs text-purple-300">Analysis Tools</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-teal-500/10 border-teal-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Download className="w-5 h-5 text-teal-400" />
              <div>
                <div className="text-lg font-bold text-white">1.2TB</div>
                <div className="text-xs text-teal-300">Data Available</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dataset Downloads */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Download className="w-5 h-5 text-blue-400" />
              Dataset Downloads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mb-4">
              <div className="flex gap-2">
                <Input 
                  placeholder="Search datasets..." 
                  className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                />
                <Button variant="outline" size="sm" className="border-white/20 text-white">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {datasets.map((dataset) => (
                <div key={dataset.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-white text-sm">{dataset.name}</h4>
                    <Button 
                      size="sm" 
                      className="bg-blue-600 hover:bg-blue-700 text-xs"
                      onClick={() => setSelectedDataset(dataset.id)}
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{dataset.description}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div><span className="text-slate-400">Size:</span> <span className="text-white">{dataset.size}</span></div>
                    <div><span className="text-slate-400">Records:</span> <span className="text-white">{dataset.records}</span></div>
                    <div><span className="text-slate-400">Format:</span> <span className="text-white">{dataset.format}</span></div>
                    <div><span className="text-slate-400">Updated:</span> <span className="text-white">{dataset.lastUpdated}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Analysis Tools */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <FlaskConical className="w-5 h-5 text-purple-400" />
              Analysis Tools
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysisTools.map((tool) => {
                const Icon = tool.icon;
                const isSelected = analysisType === tool.id;
                
                return (
                  <div 
                    key={tool.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-purple-500/20 border-purple-400/50' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                    onClick={() => setAnalysisType(tool.id)}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className={`w-5 h-5 mt-0.5 ${isSelected ? 'text-purple-300' : 'text-slate-400'}`} />
                      <div className="flex-1">
                        <h4 className={`font-medium text-sm mb-1 ${isSelected ? 'text-purple-300' : 'text-white'}`}>
                          {tool.name}
                        </h4>
                        <p className="text-xs text-slate-400 mb-2">{tool.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {tool.inputs.map((input) => (
                            <span 
                              key={input}
                              className="px-2 py-1 bg-white/10 rounded text-xs text-slate-300"
                            >
                              {input}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10">
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                <FlaskConical className="w-4 h-4 mr-2" />
                Start New Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Analyses & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Analyses */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <RefreshCw className="w-5 h-5 text-green-400" />
              Recent Analyses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAnalyses.map((analysis, index) => (
                <div key={index} className="p-3 bg-white/5 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-white text-sm">{analysis.name}</h4>
                    <div className={`px-2 py-1 rounded-full text-xs ${
                      analysis.status === 'completed' 
                        ? 'bg-green-500/20 text-green-300' 
                        : 'bg-yellow-500/20 text-yellow-300'
                    }`}>
                      {analysis.status}
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>{analysis.type}</span>
                    <span>{analysis.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Settings className="w-5 h-5 text-teal-400" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                <BarChart3 className="w-4 h-4 mr-2" />
                Generate Statistical Report
              </Button>
              
              <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                <FileText className="w-4 h-4 mr-2" />
                Export Analysis Results
              </Button>
              
              <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                <Filter className="w-4 h-4 mr-2" />
                Create Custom Dataset
              </Button>
              
              <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Regular Analysis
              </Button>
              
              <div className="pt-2 border-t border-white/10">
                <p className="text-xs text-slate-400 mb-2">Need help?</p>
                <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                  <FileText className="w-4 h-4 mr-2" />
                  View Documentation
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}