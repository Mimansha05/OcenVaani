import { useState } from "react";
import { 
  Home, 
  MessageSquare, 
  BarChart3, 
  Fish, 
  FlaskConical, 
  Info, 
  Bell,
  Settings,
  Waves,
  MapPin,
  TrendingUp,
  Database
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Simple placeholder components until we fix the imports
const DashboardHome = () => (
  <div className="space-y-6">
    <div className="mb-8">
      <h3 className="text-2xl font-bold text-white mb-2">Welcome to OceanVaani</h3>
      <p className="text-slate-300">
        Your AI-powered platform for integrated oceanographic and fisheries data analysis.
      </p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-white/5 border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-slate-300">Argo Float Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">1.47M</div>
          <p className="text-xs text-green-400">+2.3% from last month</p>
        </CardContent>
      </Card>
      
      <Card className="bg-white/5 border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-slate-300">Active Floats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">4,127</div>
          <p className="text-xs text-green-400">+156 new</p>
        </CardContent>
      </Card>
      
      <Card className="bg-white/5 border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-slate-300">Data Points Today</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">12,847</div>
          <p className="text-xs text-green-400">+8.1% increase</p>
        </CardContent>
      </Card>
      
      <Card className="bg-white/5 border-white/10">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-slate-300">Fishing Zones</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">89</div>
          <p className="text-xs text-green-400">+5 monitored</p>
        </CardContent>
      </Card>
    </div>
  </div>
);

const ChatbotTab = () => (
  <div className="text-center py-20">
    <MessageSquare className="w-16 h-16 text-blue-400 mx-auto mb-4" />
    <h3 className="text-xl font-semibold text-white mb-2">AI Chat Interface</h3>
    <p className="text-slate-400 mb-4">Ask questions about oceanography and fisheries data</p>
    <Button className="bg-blue-600 hover:bg-blue-700">Go to Chat</Button>
  </div>
);

const DataVisualizationsTab = () => (
  <div className="text-center py-20">
    <BarChart3 className="w-16 h-16 text-green-400 mx-auto mb-4" />
    <h3 className="text-xl font-semibold text-white mb-2">Data Visualizations</h3>
    <p className="text-slate-400">Interactive charts and maps coming soon</p>
  </div>
);

const FisheriesInsightsTab = () => (
  <div className="text-center py-20">
    <Fish className="w-16 h-16 text-teal-400 mx-auto mb-4" />
    <h3 className="text-xl font-semibold text-white mb-2">Fisheries Insights</h3>
    <p className="text-slate-400">Fishing zone predictions and catch analysis</p>
  </div>
);

const ResearchToolsTab = () => (
  <div className="text-center py-20">
    <FlaskConical className="w-16 h-16 text-purple-400 mx-auto mb-4" />
    <h3 className="text-xl font-semibold text-white mb-2">Research Tools</h3>
    <p className="text-slate-400">Dataset downloads and analysis tools</p>
  </div>
);

const AboutInfoTab = () => (
  <div className="text-center py-20">
    <Info className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
    <h3 className="text-xl font-semibold text-white mb-2">About OceanVaani</h3>
    <p className="text-slate-400">Project information and methodology</p>
  </div>
);

const NotificationsTab = () => (
  <div className="text-center py-20">
    <Bell className="w-16 h-16 text-orange-400 mx-auto mb-4" />
    <h3 className="text-xl font-semibold text-white mb-2">Notifications</h3>
    <p className="text-slate-400">Real-time alerts and system updates</p>
  </div>
);

const SettingsTab = () => (
  <div className="text-center py-20">
    <Settings className="w-16 h-16 text-slate-400 mx-auto mb-4" />
    <h3 className="text-xl font-semibold text-white mb-2">Settings</h3>
    <p className="text-slate-400">User preferences and configuration</p>
  </div>
);

const tabs = [
  {
    id: "home",
    label: "Dashboard",
    icon: Home,
    component: DashboardHome,
    description: "Platform overview and key metrics"
  },
  {
    id: "chatbot",
    label: "AI Query",
    icon: MessageSquare,
    component: ChatbotTab,
    description: "Ask questions about oceanography & fisheries"
  },
  {
    id: "visualizations",
    label: "Data Viz",
    icon: BarChart3,
    component: DataVisualizationsTab,
    description: "Interactive charts and geospatial maps"
  },
  {
    id: "fisheries",
    label: "Fisheries",
    icon: Fish,
    component: FisheriesInsightsTab,
    description: "Fishing zones and catch predictions"
  },
  {
    id: "research",
    label: "Research",
    icon: FlaskConical,
    component: ResearchToolsTab,
    description: "Advanced analysis and data downloads"
  },
  {
    id: "about",
    label: "About",
    icon: Info,
    component: AboutInfoTab,
    description: "Project info and methodology"
  },
  {
    id: "notifications",
    label: "Alerts",
    icon: Bell,
    component: NotificationsTab,
    description: "Real-time anomaly warnings"
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    component: SettingsTab,
    description: "User preferences and customization"
  }
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("home");
  
  const currentTab = tabs.find(tab => tab.id === activeTab);
  const ActiveComponent = currentTab?.component || DashboardHome;

  return (
    <div className="min-h-screen">
      {/* Ocean-themed background effects */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(600px_600px_at_50%_0%,rgba(59,130,246,0.15),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(800px_800px_at_20%_30%,rgba(56,189,248,0.12),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(1000px_1000px_at_80%_20%,rgba(37,99,235,0.1),transparent_60%)]" />
      </div>

      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-ocean via-sky to-blue-400 flex items-center justify-center shadow-lg">
                  <Waves className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-sky-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
                    OceanVaani
                  </h1>
                  <p className="text-xs text-blue-200/60">AI-Powered Ocean & Fisheries Platform</p>
                </div>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="hidden md:flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-green-300">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span>1.47M Argo Records</span>
              </div>
              <div className="flex items-center gap-2 text-blue-300">
                <Database className="w-4 h-4" />
                <span>Real-time Data</span>
              </div>
              <div className="flex items-center gap-2 text-purple-300">
                <TrendingUp className="w-4 h-4" />
                <span>AI Analytics</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-white/10 bg-black/10 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all duration-200 border-b-2 whitespace-nowrap ${
                    isActive
                      ? "text-sky-300 border-sky-400 bg-sky-400/10"
                      : "text-slate-300 border-transparent hover:text-sky-200 hover:bg-white/5"
                  }`}
                  title={tab.description}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="rounded-xl bg-black/20 backdrop-blur-sm border border-white/10 shadow-2xl min-h-[70vh]">
          <div className="p-6">
            {/* Tab Header */}
            <div className="mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                {currentTab && (
                  <>
                    <currentTab.icon className="w-6 h-6 text-sky-400" />
                    <div>
                      <h2 className="text-xl font-semibold text-white">{currentTab.label}</h2>
                      <p className="text-sm text-slate-300">{currentTab.description}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
            
            {/* Active Component */}
            <ActiveComponent />
          </div>
        </div>
      </main>
    </div>
  );
}