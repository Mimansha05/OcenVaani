import { useState } from "react";
import { 
  Bell, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  XCircle,
  Clock,
  MapPin,
  Thermometer,
  Fish,
  Waves,
  Settings,
  Filter,
  Check
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotificationsTab() {
  const [filter, setFilter] = useState("all");
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "warning",
      title: "Temperature Anomaly Detected",
      message: "Unusual temperature spike of +3.2°C detected in Arabian Sea region near Mumbai coast",
      location: "19.0760° N, 72.8777° E",
      time: "2 hours ago",
      category: "ocean",
      read: false,
      severity: "high"
    },
    {
      id: 2,
      type: "success",
      title: "Optimal Fishing Conditions",
      message: "AI model predicts excellent fishing conditions for tuna in Bay of Bengal for next 48 hours",
      location: "15.0000° N, 88.0000° E",
      time: "4 hours ago",
      category: "fisheries",
      read: false,
      severity: "low"
    },
    {
      id: 3,
      type: "info",
      title: "New Argo Float Deployment",
      message: "Float ID ARG-2025-0834 successfully deployed and transmitting data from Indian Ocean",
      location: "12.0000° S, 75.0000° E",
      time: "6 hours ago",
      category: "system",
      read: true,
      severity: "low"
    },
    {
      id: 4,
      type: "error",
      title: "Data Transmission Issue",
      message: "Float ARG-2024-1247 has not transmitted data for 72 hours. Investigating potential malfunction",
      location: "8.5000° N, 78.0000° E",
      time: "1 day ago",
      category: "system",
      read: true,
      severity: "medium"
    },
    {
      id: 5,
      type: "info",
      title: "Seasonal Migration Alert",
      message: "Sardine migration patterns indicate movement toward western coastal waters",
      location: "Multiple locations",
      time: "2 days ago",
      category: "fisheries",
      read: true,
      severity: "low"
    },
    {
      id: 6,
      type: "warning",
      title: "Current Speed Anomaly",
      message: "Unusually strong currents detected (0.85 m/s) in shipping lanes near Chennai",
      location: "13.0827° N, 80.2707° E",
      time: "3 days ago",
      category: "ocean",
      read: true,
      severity: "medium"
    }
  ]);

  const filterTypes = [
    { id: "all", label: "All Notifications", count: notifications.length },
    { id: "unread", label: "Unread", count: notifications.filter(n => !n.read).length },
    { id: "ocean", label: "Ocean Conditions", count: notifications.filter(n => n.category === "ocean").length },
    { id: "fisheries", label: "Fisheries Alerts", count: notifications.filter(n => n.category === "fisheries").length },
    { id: "system", label: "System Updates", count: notifications.filter(n => n.category === "system").length }
  ];

  const filteredNotifications = notifications.filter(notification => {
    if (filter === "all") return true;
    if (filter === "unread") return !notification.read;
    return notification.category === filter;
  });

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "warning": return AlertTriangle;
      case "error": return XCircle;
      case "success": return CheckCircle;
      default: return Info;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "warning": return "text-yellow-400";
      case "error": return "text-red-400";
      case "success": return "text-green-400";
      default: return "text-blue-400";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "border-l-red-400";
      case "medium": return "border-l-yellow-400";
      default: return "border-l-blue-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Notifications & Alerts</h3>
          <p className="text-slate-300">
            Real-time alerts for ocean conditions, fisheries updates, and system notifications
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="border-white/20 text-white hover:bg-white/10"
            onClick={markAllAsRead}
          >
            <Check className="w-4 h-4 mr-2" />
            Mark All Read
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="border-white/20 text-white hover:bg-white/10"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-red-500/10 border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <div>
                <div className="text-lg font-bold text-white">3</div>
                <div className="text-xs text-red-300">Critical Alerts</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-yellow-500/10 border-yellow-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-yellow-400" />
              <div>
                <div className="text-lg font-bold text-white">{notifications.filter(n => !n.read).length}</div>
                <div className="text-xs text-yellow-300">Unread</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-green-500/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <div>
                <div className="text-lg font-bold text-white">12</div>
                <div className="text-xs text-green-300">Resolved Today</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-blue-500/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Waves className="w-5 h-5 text-blue-400" />
              <div>
                <div className="text-lg font-bold text-white">24/7</div>
                <div className="text-xs text-blue-300">Monitoring Active</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Tabs */}
      <Card className="bg-white/5 border-white/10">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
            {filterTypes.map((filterType) => (
              <button
                key={filterType.id}
                onClick={() => setFilter(filterType.id)}
                className={`px-3 py-1.5 text-sm rounded-full whitespace-nowrap transition-all ${
                  filter === filterType.id
                    ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 border border-transparent"
                }`}
              >
                {filterType.label} ({filterType.count})
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.map((notification) => {
          const Icon = getNotificationIcon(notification.type);
          const iconColor = getNotificationColor(notification.type);
          const severityColor = getSeverityColor(notification.severity);
          
          return (
            <Card 
              key={notification.id} 
              className={`bg-white/5 border-white/10 border-l-4 ${severityColor} ${
                !notification.read ? 'shadow-lg bg-white/8' : ''
              }`}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-full bg-white/10 ${iconColor}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className={`font-medium ${
                          !notification.read ? 'text-white' : 'text-slate-300'
                        }`}>
                          {notification.title}
                          {!notification.read && (
                            <span className="ml-2 w-2 h-2 bg-blue-400 rounded-full inline-block" />
                          )}
                        </h4>
                        <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {notification.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {notification.location}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs ${
                            notification.category === 'ocean' ? 'bg-blue-500/20 text-blue-300' :
                            notification.category === 'fisheries' ? 'bg-green-500/20 text-green-300' :
                            'bg-purple-500/20 text-purple-300'
                          }`}>
                            {notification.category}
                          </span>
                        </div>
                      </div>
                      
                      {!notification.read && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-blue-300 hover:text-blue-200 hover:bg-blue-500/10"
                          onClick={() => markAsRead(notification.id)}
                        >
                          Mark as read
                        </Button>
                      )}
                    </div>
                    
                    <p className={`text-sm ${
                      !notification.read ? 'text-slate-300' : 'text-slate-400'
                    }`}>
                      {notification.message}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredNotifications.length === 0 && (
        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-8 text-center">
            <Bell className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No notifications</h3>
            <p className="text-slate-400">No notifications found for the selected filter.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}