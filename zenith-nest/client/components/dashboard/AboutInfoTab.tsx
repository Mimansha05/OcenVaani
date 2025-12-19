import { 
  Info, 
  Target, 
  Users, 
  Database, 
  Brain, 
  Globe,
  Mail,
  Github,
  ExternalLink,
  BookOpen,
  Award,
  Zap,
  Shield
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AboutInfoTab() {
  const teamMembers = [
    { name: "Data Science Team", role: "AI & Analytics Development", icon: Brain },
    { name: "Marine Research Team", role: "Oceanographic Expertise", icon: Globe },
    { name: "Software Engineering", role: "Platform Development", icon: Zap },
    { name: "Fisheries Specialists", role: "Domain Knowledge", icon: Target }
  ];

  const technologies = [
    { name: "React & TypeScript", category: "Frontend", icon: "⚛️" },
    { name: "FastAPI & Python", category: "Backend", icon: "🐍" },
    { name: "Groq AI / OpenAI", category: "AI Engine", icon: "🤖" },
    { name: "SQLite Database", category: "Data Storage", icon: "🗄️" },
    { name: "Leaflet & Three.js", category: "Visualization", icon: "📊" },
    { name: "Argo Float Network", category: "Data Source", icon: "🌊" }
  ];

  const achievements = [
    { title: "1.47M+ Ocean Data Points", description: "Comprehensive Argo float database integration" },
    { title: "Real-time AI Analysis", description: "Advanced chatbot with domain expertise" },
    { title: "Interactive Visualizations", description: "3D ocean maps and statistical dashboards" },
    { title: "Fisheries Integration", description: "Predictive models for sustainable fishing" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ocean via-sky to-blue-400 flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Globe className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-3xl font-bold text-white mb-2">OceanVaani</h3>
        <p className="text-xl text-blue-300 mb-4">AI-Powered Integrated Oceanographic & Fisheries Data Platform</p>
        <p className="text-slate-300 max-w-3xl mx-auto">
          Combining 5+ years of Argo float data with fisheries insights to enable sustainable marine resource management 
          through advanced AI analytics and interactive visualizations.
        </p>
      </div>

      {/* Project Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Target className="w-5 h-5 text-blue-400" />
              Project Objectives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-400 mt-2" />
                <div>
                  <h4 className="font-medium text-white text-sm mb-1">Data Integration</h4>
                  <p className="text-xs text-slate-400">Combine 5+ years of Argo float data with fisheries datasets to create a unified oceanographic knowledge base</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-400 mt-2" />
                <div>
                  <h4 className="font-medium text-white text-sm mb-1">AI-Powered Insights</h4>
                  <p className="text-xs text-slate-400">Use a chatbot to answer scientific and practical questions about the ocean and marine life</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-purple-400 mt-2" />
                <div>
                  <h4 className="font-medium text-white text-sm mb-1">Decision Support</h4>
                  <p className="text-xs text-slate-400">Provide insights for fishermen, researchers, and policymakers for sustainable management</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-400 mt-2" />
                <div>
                  <h4 className="font-medium text-white text-sm mb-1">Visualization & Reporting</h4>
                  <p className="text-xs text-slate-400">Generate interactive plots and charts to understand ocean conditions over time</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <BookOpen className="w-5 h-5 text-green-400" />
              Methodology
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-2">Data Processing Pipeline</h4>
                <p className="text-xs text-slate-400">Automated collection, cleaning, and normalization of Argo float data with fisheries information integration</p>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-2">AI Analysis Engine</h4>
                <p className="text-xs text-slate-400">Advanced language models trained on oceanographic domain knowledge for intelligent query processing</p>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-2">Predictive Modeling</h4>
                <p className="text-xs text-slate-400">Machine learning algorithms correlating ocean conditions with fisheries productivity patterns</p>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-2">Real-time Visualization</h4>
                <p className="text-xs text-slate-400">Interactive maps, charts, and 3D visualizations for comprehensive data exploration</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Technologies & Team */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Zap className="w-5 h-5 text-yellow-400" />
              Technologies Used
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {technologies.map((tech, index) => (
                <div key={index} className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{tech.icon}</span>
                    <span className="font-medium text-white text-sm">{tech.name}</span>
                  </div>
                  <span className="text-xs text-slate-400">{tech.category}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Users className="w-5 h-5 text-purple-400" />
              Development Team
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teamMembers.map((member, index) => {
                const Icon = member.icon;
                return (
                  <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <Icon className="w-5 h-5 text-blue-400" />
                    <div>
                      <h4 className="font-medium text-white text-sm">{member.name}</h4>
                      <p className="text-xs text-slate-400">{member.role}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Achievements */}
      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Award className="w-5 h-5 text-yellow-400" />
            Key Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-400/20 rounded-lg">
                <h4 className="font-semibold text-blue-300 text-sm mb-2">{achievement.title}</h4>
                <p className="text-xs text-slate-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Data Sources & Contact */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Database className="w-5 h-5 text-teal-400" />
              Data Sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-1">Argo Float Network</h4>
                <p className="text-xs text-slate-400 mb-2">Global array of autonomous profiling floats measuring ocean temperature, salinity, and currents</p>
                <a href="#" className="text-xs text-blue-300 hover:text-blue-200 flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" />
                  Visit Argo Program
                </a>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-1">Fisheries Data</h4>
                <p className="text-xs text-slate-400 mb-2">Regional and global fisheries statistics, catch data, and marine biodiversity information</p>
                <a href="#" className="text-xs text-blue-300 hover:text-blue-200 flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" />
                  FAO Fisheries Database
                </a>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-1">Satellite Data</h4>
                <p className="text-xs text-slate-400 mb-2">Ocean surface temperature, chlorophyll, and sea level measurements from satellite missions</p>
                <a href="#" className="text-xs text-blue-300 hover:text-blue-200 flex items-center gap-1">
                  <ExternalLink className="w-3 h-3" />
                  NASA Ocean Data
                </a>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Mail className="w-5 h-5 text-green-400" />
              Contact & Support
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-2">Get in Touch</h4>
                <p className="text-xs text-slate-400 mb-3">Have questions or feedback? We'd love to hear from you.</p>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Feedback
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                    <Github className="w-4 h-4 mr-2" />
                    View Source Code
                  </Button>
                </div>
              </div>
              
              <div className="p-3 bg-white/5 rounded-lg">
                <h4 className="font-medium text-white text-sm mb-2">Documentation</h4>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                    <BookOpen className="w-4 h-4 mr-2" />
                    User Guide
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start border-white/20 text-white hover:bg-white/10">
                    <Shield className="w-4 h-4 mr-2" />
                    API Documentation
                  </Button>
                </div>
              </div>
              
              <div className="text-center pt-4 border-t border-white/10">
                <p className="text-xs text-slate-400">
                  © 2025 OceanVaani. Built for Smart India Hackathon.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}