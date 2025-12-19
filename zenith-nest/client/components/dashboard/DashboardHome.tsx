import { 
  Activity, 
  Database, 
  TrendingUp, 
  Users, 
  MapPin, 
  Thermometer, 
  Droplets, 
  Wind,
  Fish,
  BarChart3,
  Globe,
  Calendar,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardHome() {
  const stats = [
    {
      title: "Argo Float Records",
      value: "1.47M",
      change: "+2.3%",
      icon: Database,
      color: "text-blue-400"
    },
    {
      title: "Active Floats",
      value: "4,127",
      change: "+156",
      icon: Activity,
      color: "text-green-400"
    },
    {
      title: "Data Points Today",
      value: "12,847",
      change: "+8.1%",
      icon: TrendingUp,
      color: "text-purple-400"
    },
    {
      title: "Fishing Zones Monitored",
      value: "89",
      change: "+5",
      icon: Fish,
      color: "text-teal-400"
    }
  ];

  const recentTrends = [
    { parameter: "Temperature", value: "18.4°C", trend: "+0.2°C", status: "normal" },
    { parameter: "Salinity", value: "35.1 PSU", trend: "-0.1 PSU", status: "normal" },
    { parameter: "Current Speed", value: "0.15 m/s", trend: "+0.03 m/s", status: "normal" },
    { parameter: "Fish Activity", value: "High", trend: "+15%", status: "optimal" }
  ];

  const alerts = [
    { type: "info", message: "New Argo float deployed in Arabian Sea", time: "2 hours ago" },
    { type: "warning", message: "Temperature anomaly detected near Mumbai coast", time: "5 hours ago" },
    { type: "success", message: "Optimal fishing conditions predicted for Bay of Bengal", time: "1 day ago" }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Welcome to OceanVaani</h3>
        <p className="text-slate-300">
          Your AI-powered platform for integrated oceanographic and fisheries data analysis.
          Monitor ocean conditions, predict fisheries trends, and make data-driven decisions.
        </p>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-300">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <p className="text-xs text-green-400">
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Trends & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Ocean Trends */}
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              Recent Ocean Conditions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTrends.map((trend, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {trend.parameter === "Temperature" && <Thermometer className="w-4 h-4 text-red-400" />}
                    {trend.parameter === "Salinity" && <Droplets className="w-4 h-4 text-blue-400" />}
                    {trend.parameter === "Current Speed" && <Wind className="w-4 h-4 text-cyan-400" />}
                    {trend.parameter === "Fish Activity" && <Fish className="w-4 h-4 text-green-400" />}
                    <span className="text-slate-300">{trend.parameter}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium">{trend.value}</div>
                    <div className={`text-xs ${
                      trend.status === "optimal" ? "text-green-400" : 
                      trend.status === "warning" ? "text-yellow-400" : "text-slate-400"
                    }`}>
                      {trend.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <AlertTriangle className="w-5 h-5 text-yellow-400" />
              Recent Alerts & Updates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    alert.type === "success" ? "bg-green-400" :
                    alert.type === "warning" ? "bg-yellow-400" : "bg-blue-400"
                  }`} />
                  <div className="flex-1">
                    <p className="text-slate-300 text-sm">{alert.message}</p>
                    <p className="text-xs text-slate-500">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-400/20 backdrop-blur-sm hover:scale-105 transition-transform cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-300">
              <MapPin className="w-5 h-5" />
              Explore Ocean Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 text-sm">
              Interactive maps and visualizations of global ocean conditions
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-teal-500/10 border-green-400/20 backdrop-blur-sm hover:scale-105 transition-transform cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-300">
              <Fish className="w-5 h-5" />
              Fisheries Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 text-sm">
              AI-powered predictions for optimal fishing zones and conditions
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-400/20 backdrop-blur-sm hover:scale-105 transition-transform cursor-pointer">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-300">
              <Users className="w-5 h-5" />
              AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 text-sm">
              Ask questions and get intelligent insights about ocean data
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}