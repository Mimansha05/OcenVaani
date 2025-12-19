import { useState } from "react";
import { 
  Fish, 
  MapPin, 
  TrendingUp, 
  AlertCircle, 
  Calendar,
  Thermometer,
  Droplets,
  Wind,
  Target,
  BarChart3,
  Clock,
  Anchor
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FisheriesInsightsTab() {
  const [selectedRegion, setSelectedRegion] = useState("arabian-sea");

  const fishingZones = [
    {
      id: "arabian-sea",
      name: "Arabian Sea",
      status: "optimal",
      temperature: "24.5°C",
      conditions: "Excellent for tuna fishing",
      prediction: "High productivity next 7 days",
      coordinates: "19.0760° N, 72.8777° E"
    },
    {
      id: "bay-of-bengal",
      name: "Bay of Bengal",
      status: "good",
      temperature: "26.2°C",
      conditions: "Good for sardine and mackerel",
      prediction: "Moderate productivity",
      coordinates: "15.0000° N, 88.0000° E"
    },
    {
      id: "indian-ocean",
      name: "Indian Ocean (South)",
      status: "moderate",
      temperature: "22.1°C",
      conditions: "Variable conditions",
      prediction: "Improving conditions expected",
      coordinates: "10.0000° S, 75.0000° E"
    }
  ];

  const catchTrends = [
    { species: "Tuna", current: "2,847 tons", trend: "+12%", status: "increasing" },
    { species: "Sardine", current: "1,532 tons", trend: "-3%", status: "stable" },
    { species: "Mackerel", current: "985 tons", trend: "+8%", status: "increasing" },
    { species: "Pomfret", current: "456 tons", trend: "+15%", status: "increasing" }
  ];

  const alerts = [
    {
      type: "success",
      message: "Optimal fishing conditions detected in Arabian Sea Zone 3",
      time: "2 hours ago",
      coordinates: "19.5° N, 71.2° E"
    },
    {
      type: "warning",
      message: "Strong currents affecting Bay of Bengal fishing zones",
      time: "6 hours ago",
      coordinates: "16.1° N, 85.4° E"
    },
    {
      type: "info",
      message: "New fish aggregation detected via satellite data",
      time: "1 day ago",
      coordinates: "12.8° N, 74.9° E"
    }
  ];

  const selectedZone = fishingZones.find(zone => zone.id === selectedRegion);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Fisheries Insights & Predictions</h3>
        <p className="text-slate-300">
          AI-powered analysis of fishing zones, catch predictions, and marine conditions affecting fisheries productivity
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-green-500/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Fish className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-lg font-bold text-white">89</div>
                <div className="text-xs text-green-300">Active Fishing Zones</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-500/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-lg font-bold text-white">34</div>
                <div className="text-xs text-blue-300">Optimal Zones Today</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-purple-500/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <div>
                <div className="text-lg font-bold text-white">+8.2%</div>
                <div className="text-xs text-purple-300">Productivity Increase</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-teal-500/10 border-teal-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-teal-400" />
              <div>
                <div className="text-lg font-bold text-white">12</div>
                <div className="text-xs text-teal-300">Active Alerts</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fishing Zones */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <MapPin className="w-5 h-5 text-blue-400" />
              Fishing Zones Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {fishingZones.map((zone) => (
                <div 
                  key={zone.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedRegion === zone.id 
                      ? 'bg-blue-500/20 border-blue-400/50' 
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedRegion(zone.id)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-white">{zone.name}</h4>
                    <div className={`px-2 py-1 rounded-full text-xs ${
                      zone.status === 'optimal' ? 'bg-green-500/20 text-green-300' :
                      zone.status === 'good' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-slate-500/20 text-slate-300'
                    }`}>
                      {zone.status.toUpperCase()}
                    </div>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Thermometer className="w-3 h-3" />
                      <span>{zone.temperature}</span>
                    </div>
                    <div className="text-slate-400">{zone.conditions}</div>
                    <div className="text-blue-300 text-xs">{zone.prediction}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Zone Details */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Anchor className="w-5 h-5 text-teal-400" />
              {selectedZone?.name || "Zone Details"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedZone && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Thermometer className="w-4 h-4 text-red-400" />
                      <span className="text-sm text-slate-300">Temperature</span>
                    </div>
                    <div className="text-lg font-semibold text-white">{selectedZone.temperature}</div>
                  </div>
                  
                  <div className="bg-white/5 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-blue-400" />
                      <span className="text-sm text-slate-300">Coordinates</span>
                    </div>
                    <div className="text-sm font-mono text-white">{selectedZone.coordinates}</div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-blue-500/10 to-teal-500/10 p-4 rounded-lg border border-blue-400/20">
                  <h5 className="font-medium text-blue-300 mb-2">AI Prediction</h5>
                  <p className="text-slate-300 text-sm">{selectedZone.prediction}</p>
                  <p className="text-slate-400 text-xs mt-2">{selectedZone.conditions}</p>
                </div>
                
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Get Detailed Fishing Report
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Catch Trends & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Catch Trends */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <BarChart3 className="w-5 h-5 text-green-400" />
              Recent Catch Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {catchTrends.map((trend, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Fish className="w-4 h-4 text-teal-400" />
                    <span className="text-white font-medium">{trend.species}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-semibold">{trend.current}</div>
                    <div className={`text-xs ${
                      trend.status === 'increasing' ? 'text-green-400' : 'text-slate-400'
                    }`}>
                      {trend.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              Fisheries Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert, index) => (
                <div key={index} className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      alert.type === 'success' ? 'bg-green-400' :
                      alert.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                    }`} />
                    <div className="flex-1">
                      <p className="text-slate-300 text-sm mb-1">{alert.message}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {alert.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {alert.coordinates}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}