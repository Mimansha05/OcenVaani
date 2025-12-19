import { useState } from "react";
import { 
  Settings, 
  User, 
  Bell, 
  Database, 
  Eye,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Globe,
  Download,
  Trash2,
  RefreshCw,
  Save,
  Shield
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function SettingsTab() {
  const [settings, setSettings] = useState({
    // Profile Settings
    userName: "Ocean Researcher",
    userEmail: "researcher@oceanvaani.com",
    userRole: "Marine Scientist",
    
    // Notification Preferences
    emailNotifications: true,
    pushNotifications: true,
    criticalAlerts: true,
    systemUpdates: false,
    fishingAlerts: true,
    temperatureAlerts: true,
    
    // Display Preferences
    darkMode: true,
    language: "English",
    timezone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",
    temperatureUnit: "Celsius",
    
    // Voice & Audio
    voiceEnabled: true,
    voiceSpeed: "normal",
    voiceGender: "female",
    soundEffects: true,
    
    // Data & Privacy
    dataRetention: "1year",
    analyticsEnabled: true,
    locationSharing: true,
    
    // Performance
    autoRefresh: true,
    refreshInterval: 15,
    maxDataPoints: 10000,
    enableCaching: true
  });

  const [hasChanges, setHasChanges] = useState(false);

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const saveSettings = () => {
    // Here you would typically save to backend
    console.log("Saving settings:", settings);
    setHasChanges(false);
  };

  const resetToDefaults = () => {
    // Reset to default values
    setHasChanges(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">Settings & Preferences</h3>
          <p className="text-slate-300">
            Customize your OceanVaani experience and manage your account settings
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="border-white/20 text-white hover:bg-white/10"
            onClick={resetToDefaults}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button 
            size="sm" 
            className="bg-blue-600 hover:bg-blue-700"
            onClick={saveSettings}
            disabled={!hasChanges}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {hasChanges && (
        <Card className="bg-blue-500/10 border-blue-400/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-blue-300">
              <Settings className="w-4 h-4" />
              <span className="text-sm">You have unsaved changes. Don't forget to save your settings.</span>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <User className="w-5 h-5 text-blue-400" />
              Profile Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">User Name</label>
              <Input 
                value={settings.userName}
                onChange={(e) => updateSetting('userName', e.target.value)}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Email</label>
              <Input 
                type="email"
                value={settings.userEmail}
                onChange={(e) => updateSetting('userEmail', e.target.value)}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Role</label>
              <select 
                value={settings.userRole}
                onChange={(e) => updateSetting('userRole', e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
              >
                <option value="Marine Scientist">Marine Scientist</option>
                <option value="Fisherman">Fisherman</option>
                <option value="Researcher">Researcher</option>
                <option value="Policy Maker">Policy Maker</option>
                <option value="Student">Student</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Bell className="w-5 h-5 text-yellow-400" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Email Notifications</label>
                <p className="text-xs text-slate-400">Receive alerts via email</p>
              </div>
              <Switch 
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => updateSetting('emailNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Critical Alerts</label>
                <p className="text-xs text-slate-400">High priority ocean conditions</p>
              </div>
              <Switch 
                checked={settings.criticalAlerts}
                onCheckedChange={(checked) => updateSetting('criticalAlerts', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Fishing Alerts</label>
                <p className="text-xs text-slate-400">Optimal fishing condition updates</p>
              </div>
              <Switch 
                checked={settings.fishingAlerts}
                onCheckedChange={(checked) => updateSetting('fishingAlerts', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Temperature Alerts</label>
                <p className="text-xs text-slate-400">Unusual temperature changes</p>
              </div>
              <Switch 
                checked={settings.temperatureAlerts}
                onCheckedChange={(checked) => updateSetting('temperatureAlerts', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">System Updates</label>
                <p className="text-xs text-slate-400">Platform maintenance notifications</p>
              </div>
              <Switch 
                checked={settings.systemUpdates}
                onCheckedChange={(checked) => updateSetting('systemUpdates', checked)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Display Settings */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Eye className="w-5 h-5 text-green-400" />
              Display Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Dark Mode</label>
                <p className="text-xs text-slate-400">Use dark theme interface</p>
              </div>
              <div className="flex items-center gap-2">
                <Sun className="w-4 h-4 text-slate-400" />
                <Switch 
                  checked={settings.darkMode}
                  onCheckedChange={(checked) => updateSetting('darkMode', checked)}
                />
                <Moon className="w-4 h-4 text-slate-400" />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Language</label>
              <select 
                value={settings.language}
                onChange={(e) => updateSetting('language', e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Tamil">Tamil</option>
                <option value="Bengali">Bengali</option>
                <option value="Telugu">Telugu</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Temperature Unit</label>
              <select 
                value={settings.temperatureUnit}
                onChange={(e) => updateSetting('temperatureUnit', e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
              >
                <option value="Celsius">Celsius (°C)</option>
                <option value="Fahrenheit">Fahrenheit (°F)</option>
                <option value="Kelvin">Kelvin (K)</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Timezone</label>
              <select 
                value={settings.timezone}
                onChange={(e) => updateSetting('timezone', e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
              >
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="Europe/London">Europe/London (GMT)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Voice & Audio Settings */}
        <Card className="bg-white/5 border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Volume2 className="w-5 h-5 text-purple-400" />
              Voice & Audio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Voice Responses</label>
                <p className="text-xs text-slate-400">Enable text-to-speech for AI responses</p>
              </div>
              <div className="flex items-center gap-2">
                <VolumeX className="w-4 h-4 text-slate-400" />
                <Switch 
                  checked={settings.voiceEnabled}
                  onCheckedChange={(checked) => updateSetting('voiceEnabled', checked)}
                />
                <Volume2 className="w-4 h-4 text-slate-400" />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Voice Speed</label>
              <select 
                value={settings.voiceSpeed}
                onChange={(e) => updateSetting('voiceSpeed', e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
                disabled={!settings.voiceEnabled}
              >
                <option value="slow">Slow</option>
                <option value="normal">Normal</option>
                <option value="fast">Fast</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Voice Type</label>
              <select 
                value={settings.voiceGender}
                onChange={(e) => updateSetting('voiceGender', e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
                disabled={!settings.voiceEnabled}
              >
                <option value="female">Female Voice</option>
                <option value="male">Male Voice</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Sound Effects</label>
                <p className="text-xs text-slate-400">UI sounds and notification audio</p>
              </div>
              <Switch 
                checked={settings.soundEffects}
                onCheckedChange={(checked) => updateSetting('soundEffects', checked)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance & Data Settings */}
      <Card className="bg-white/5 border-white/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Database className="w-5 h-5 text-teal-400" />
            Performance & Data
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Auto Refresh</label>
                <p className="text-xs text-slate-400">Automatically update data</p>
              </div>
              <Switch 
                checked={settings.autoRefresh}
                onCheckedChange={(checked) => updateSetting('autoRefresh', checked)}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Refresh Interval (minutes)</label>
              <Input 
                type="number"
                value={settings.refreshInterval}
                onChange={(e) => updateSetting('refreshInterval', parseInt(e.target.value))}
                className="bg-white/10 border-white/20 text-white"
                disabled={!settings.autoRefresh}
                min="1"
                max="60"
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Max Data Points</label>
              <select 
                value={settings.maxDataPoints}
                onChange={(e) => updateSetting('maxDataPoints', parseInt(e.target.value))}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
              >
                <option value={1000}>1,000 points</option>
                <option value={5000}>5,000 points</option>
                <option value={10000}>10,000 points</option>
                <option value={50000}>50,000 points</option>
              </select>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-300">Enable Caching</label>
                <p className="text-xs text-slate-400">Cache data for faster loading</p>
              </div>
              <Switch 
                checked={settings.enableCaching}
                onCheckedChange={(checked) => updateSetting('enableCaching', checked)}
              />
            </div>
            
            <div>
              <label className="text-sm font-medium text-slate-300 mb-2 block">Data Retention</label>
              <select 
                value={settings.dataRetention}
                onChange={(e) => updateSetting('dataRetention', e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded text-white"
              >
                <option value="1month">1 Month</option>
                <option value="3months">3 Months</option>
                <option value="6months">6 Months</option>
                <option value="1year">1 Year</option>
                <option value="forever">Forever</option>
              </select>
            </div>
            
            <div className="pt-4 space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start border-white/20 text-white hover:bg-white/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Export My Data
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start border-red-400/20 text-red-300 hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Data
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}