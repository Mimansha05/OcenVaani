import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { askOceanQuestion, checkBackendHealth, OceanApiResponse, ConversationMessage } from "@shared/api";
import MarkdownRenderer from "../components/MarkdownRenderer";
import OceanDataCharts from "../components/OceanDataCharts";
import OceanMap from "../components/OceanMap";
import Ocean3DVisualization from "../components/Ocean3DVisualization";
import OceanDashboard from "../components/OceanDashboard";
import VoiceController from "../components/VoiceController";

interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
  sql?: string;
  results?: any[];
  isTyping?: boolean;
  visualizations?: {
    showCharts?: boolean;
    showMap?: boolean;
    show3D?: boolean;
    showDashboard?: boolean;
    chartType?: 'temperature' | 'salinity' | 'depth-profile' | 'scatter' | 'distribution' | 'comparison';
  };
}

function TypingIndicator({ hasHistory = false }: { hasHistory?: boolean }) {
  return (
    <div className="flex items-start gap-4">
      {/* Bot Avatar */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-ocean to-sky text-white shadow-lg flex items-center justify-center text-sm font-semibold">
        🌊
      </div>

      {/* Typing Message */}
      <div className="flex-1 max-w-[75%]">
        <div className="text-xs text-muted-foreground mb-2">
          <span className="font-medium">OceanVaani AI</span>
          <span className="ml-2 opacity-60">typing...</span>
        </div>
        <div className="rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm border bg-gradient-to-br from-ocean/20 to-sky/20 border-ocean/30 text-foreground rounded-bl-md">
          <div className="flex items-center space-x-1">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-ocean rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-ocean rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-ocean rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span className="text-sm text-muted-foreground ml-2">
              {hasHistory ? "Analyzing with conversation context..." : "Analyzing ocean data..."}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function ShipWheelSVG() {
  // Complete ship wheel with 8 spokes, rim, inner hub, and rounded handles
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-40 w-40 animate-[spin_10s_linear_infinite] drop-shadow-[0_0_25px_rgba(59,130,246,0.55)]"
    >
      <defs>
        <radialGradient id="helmGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="hsl(var(--sky))" stopOpacity="0.95" />
          <stop offset="100%" stopColor="hsl(var(--ocean))" stopOpacity="0.95" />
        </radialGradient>
        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer rim */}
      <circle cx="100" cy="100" r="56" fill="none" stroke="url(#helmGlow)" strokeWidth="10" filter="url(#softGlow)" />

      {/* Inner ring */}
      <circle cx="100" cy="100" r="26" fill="none" stroke="url(#helmGlow)" strokeWidth="6" opacity="0.9" />

      {/* Spokes */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45} 100 100)`}>
          <line x1="100" y1="100" x2="100" y2="54" stroke="url(#helmGlow)" strokeWidth="6" strokeLinecap="round" />
          {/* Handle (rounded bar) */}
          <rect x="95" y="18" width="10" height="26" rx="5" fill="url(#helmGlow)" />
        </g>
      ))}

      {/* Center hub */}
      <circle cx="100" cy="100" r="10" fill="url(#helmGlow)" />
    </svg>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(false);
  const [speakFunction, setSpeakFunction] = useState<((text: string, forceSpeak?: boolean) => void) | null>(null);
  
  // Visualization states
  const [showVisualizations, setShowVisualizations] = useState(false);
  const [visualizationMode, setVisualizationMode] = useState<'charts' | 'map' | '3d' | 'dashboard'>('charts');
  const listRef = useRef<HTMLDivElement>(null);
  const query = useQuery();

  // Check backend connection on mount
  useEffect(() => {
    const checkConnection = async () => {
      const isHealthy = await checkBackendHealth();
      setBackendConnected(isHealthy);
    };
    checkConnection();
    
    // Check connection every 30 seconds
    const interval = setInterval(checkConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const seed = query.get("prompt");
    if (seed) {
      send(seed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    listRef.current?.lastElementChild?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

    const greetingVisible = useMemo(() => messages.length === 0, [messages.length]);

  // Function to determine visualization needs based on data
  const shouldShowVisualizations = (results: any[]) => {
    if (!results || results.length === 0) return false;
    
    // Check if data has location, temperature, or salinity data
    const hasLocationData = results.some(r => r.latitude && r.longitude);
    const hasNumericData = results.some(r => r.temperature || r.salinity || r.depth);
    
    return hasLocationData || hasNumericData;
  };

  // Function to get visualization type based on query
  const getVisualizationType = (query: string, results: any[]) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('map') || lowerQuery.includes('location') || lowerQuery.includes('where')) {
      return 'map';
    } else if (lowerQuery.includes('dashboard') || lowerQuery.includes('monitor') || lowerQuery.includes('overview')) {
      return 'dashboard';
    } else if (lowerQuery.includes('3d') || lowerQuery.includes('globe') || lowerQuery.includes('interactive')) {
      return '3d';
    } else if (results.some(r => r.temperature && r.salinity)) {
      return 'charts';
    }
    
    return 'charts';
  };

  const add = (m: Message) => setMessages((prev) => [...prev, m]);

  const send = async (text?: string, isFromVoiceInput: boolean = false) => {
    const content = (text ?? input).trim();
    if (!content) return;
    
    // Add user message
    add({ id: crypto.randomUUID(), role: "user", content });
    setInput("");
    setIsLoading(true);

    try {
      // Build conversation history for continuity (convert our message format to API format)
      const conversationHistory: ConversationMessage[] = messages.map(msg => ({
        role: msg.role === "bot" ? "assistant" : "user",
        content: msg.content
      }));

      const response: OceanApiResponse = await askOceanQuestion(content, conversationHistory);
      
      // Determine visualizations
      const shouldVisualize = shouldShowVisualizations(response.results || []);
      const vizType = getVisualizationType(content, response.results || []);
      
      // Add bot response with visualization metadata
      const botMessage = {
        id: crypto.randomUUID(),
        role: "bot" as const,
        content: response.answer,
        sql: response.sql,
        results: response.results,
        visualizations: shouldVisualize ? {
          showCharts: vizType === 'charts',
          showMap: vizType === 'map',
          show3D: vizType === '3d',
          showDashboard: vizType === 'dashboard',
          chartType: 'temperature' as const
        } : undefined
      };
      
      add(botMessage);
      
      // Auto-speak bot response if voice is available
      // Force speak if input was from voice (even if voice output is normally disabled)
      if (speakFunction) {
        setTimeout(() => speakFunction(response.answer, isFromVoiceInput), 500);
      }
    } catch (error) {
      // Add error message
      const errorMessage = "Sorry, I encountered an error while analyzing ocean data. Please make sure the backend server is running.";
      add({
        id: crypto.randomUUID(),
        role: "bot",
        content: errorMessage
      });
      
      // Speak error message too (also force speak for voice input errors)
      if (speakFunction) {
        setTimeout(() => speakFunction(errorMessage, isFromVoiceInput), 500);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Voice handlers
  const handleSpeechRecognized = (text: string, wasVoiceInput: boolean) => {
    setInput(text);
    // If input was from voice, automatically send and enable voice output for this response
    if (wasVoiceInput) {
      setTimeout(() => {
        send(text, true); // Pass true to indicate this was from voice input
      }, 500);
    }
  };

  const handleSpeakFunction = (func: (text: string, forceSpeak?: boolean) => void) => {
    setSpeakFunction(() => func);
  };

  return (
    <div className="relative min-h-[calc(100vh-8rem)]">
      {/* Background radial glows */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(600px_600px_at_50%_0%,rgba(59,130,246,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_700px_at_10%_20%,rgba(56,189,248,0.14),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_900px_at_100%_10%,rgba(37,99,235,0.12),transparent_60%)]" />
      </div>

      {/* Greeting */}
      {greetingVisible && (
        <div className="container flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-6">
            <ShipWheelSVG />
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-sky via-ocean to-sky bg-clip-text text-transparent drop-shadow">OceanVaani</h1>
          <p className="mt-2 text-xl font-semibold text-ocean">AI-Powered Integrated Oceanographic & Fisheries Data Platform</p>
          <p className="mt-3 text-lg text-muted-foreground">Combining 5+ years of Argo float data with fisheries insights for sustainable marine management</p>
          
          {/* Connection Status */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <div className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm ${
              backendConnected 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              <div className={`w-2 h-2 rounded-full ${backendConnected ? 'bg-green-400' : 'bg-red-400'} ${backendConnected ? 'animate-pulse' : ''}`} />
              {backendConnected ? 'OceanVaani AI Connected' : 'OceanVaani AI Disconnected'}
            </div>
            
            <div className="flex items-center gap-2 rounded-full px-3 py-1 text-sm bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              1.47M Argo Records Active
            </div>
            
            <div className="flex items-center gap-2 rounded-full px-3 py-1 text-sm bg-teal-500/20 text-teal-400 border border-teal-500/30">
              <div className="w-2 h-2 rounded-full bg-teal-400" />
              Fisheries Data Integration Ready
            </div>
            
            <div className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm ${
              voiceOutputEnabled 
                ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                : 'bg-slate-500/20 text-slate-400 border border-slate-500/30'
            }`}>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                {voiceOutputEnabled ? (
                  <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
                ) : (
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
                )}
              </svg>
              {voiceOutputEnabled ? 'Voice Interface Active' : 'Voice Interface Disabled'}
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div ref={listRef} className="container max-w-4xl space-y-6 px-4 pb-40">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-4 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            {/* Avatar */}
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
              m.role === "bot"
                ? "bg-gradient-to-br from-ocean to-sky text-white shadow-lg"
                : "bg-gradient-to-br from-slate-600 to-slate-700 text-white shadow-lg"
            }`}>
              {m.role === "bot" ? "🌊" : "👤"}
            </div>

            {/* Message Content */}
            <div className={`flex-1 max-w-[75%] ${m.role === "user" ? "text-right" : "text-left"}`}>
              {/* Name and Time */}
              <div className={`text-xs text-muted-foreground mb-2 ${m.role === "user" ? "text-right" : "text-left"}`}>
                <span className="font-medium">
                  {m.role === "bot" ? "OceanVaani AI" : "You"}
                </span>
                <span className="ml-2 opacity-60">
                  {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>

              {/* Message Box */}
              <div
                className={`rounded-2xl px-4 py-3 shadow-lg backdrop-blur-sm border ${
                  m.role === "bot"
                    ? "bg-gradient-to-br from-ocean/20 to-sky/20 border-ocean/30 text-foreground rounded-bl-md"
                    : "bg-gradient-to-br from-white/10 to-white/5 border-white/20 text-foreground rounded-br-md"
                } transition-all duration-200 hover:shadow-xl`}
              >
                {/* Main Message Content */}
                <div className="text-sm leading-relaxed">
                  {m.role === "bot" ? (
                    <MarkdownRenderer content={m.content} />
                  ) : (
                    <div className="whitespace-pre-wrap">{m.content}</div>
                  )}
                </div>
                
                {/* SQL Query Display */}
                {m.sql && (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <details className="group">
                      <summary className="cursor-pointer text-xs flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="flex items-center gap-1">
                          <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full text-xs font-medium">
                            SQL
                          </span>
                          <span className="text-muted-foreground">View database query</span>
                        </div>
                        <span className="group-open:rotate-90 transition-transform">▶</span>
                      </summary>
                      <div className="mt-3 bg-slate-900/50 rounded-lg border border-white/10 overflow-hidden">
                        <div className="bg-slate-800/50 px-3 py-2 border-b border-white/10">
                          <span className="text-xs text-green-400 font-mono">Database Query</span>
                        </div>
                        <pre className="p-3 text-xs font-mono text-green-300 overflow-x-auto">
                          <code>{m.sql}</code>
                        </pre>
                      </div>
                    </details>
                  </div>
                )}
                
                {/* Results Display */}
                {m.results && m.results.length > 0 && (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <details className="group">
                      <summary className="cursor-pointer text-xs flex items-center gap-2 hover:opacity-80 transition-opacity">
                        <div className="flex items-center gap-1">
                          <span className="bg-cyan-500/20 text-cyan-300 px-2 py-1 rounded-full text-xs font-medium">
                            DATA
                          </span>
                          <span className="text-muted-foreground">{m.results.length} records found</span>
                        </div>
                        <span className="group-open:rotate-90 transition-transform">▶</span>
                      </summary>
                      <div className="mt-3 bg-slate-900/50 rounded-lg border border-white/10 overflow-hidden">
                        <div className="bg-slate-800/50 px-3 py-2 border-b border-white/10">
                          <span className="text-xs text-cyan-400 font-mono">Raw Data Results</span>
                        </div>
                        <div className="max-h-48 overflow-y-auto">
                          {m.results.slice(0, 5).map((row, index) => (
                            <div key={index} className="border-b border-white/5 last:border-b-0">
                              <pre className="p-3 text-xs font-mono text-slate-300 overflow-x-auto">
                                {JSON.stringify(row, null, 2)}
                              </pre>
                            </div>
                          ))}
                          {m.results.length > 5 && (
                            <div className="p-3 text-xs text-center text-muted-foreground italic bg-slate-800/30">
                              ... and {m.results.length - 5} more records
                            </div>
                          )}
                        </div>
                      </div>
                    </details>
                  </div>
                )}
                
                {/* Visualizations */}
                {m.results && m.results.length > 0 && m.visualizations && (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1">
                        <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full text-xs font-medium">
                          VISUALIZATIONS
                        </span>
                        <span className="text-muted-foreground text-xs">Interactive data visualization</span>
                      </div>
                      
                      {/* Visualization Mode Selector */}
                      <div className="flex gap-1">
                        <button
                          onClick={() => setVisualizationMode('charts')}
                          className={`px-2 py-1 rounded text-xs transition-all ${
                            visualizationMode === 'charts'
                              ? 'bg-blue-500 text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                        >
                          📊 Charts
                        </button>
                        <button
                          onClick={() => setVisualizationMode('map')}
                          className={`px-2 py-1 rounded text-xs transition-all ${
                            visualizationMode === 'map'
                              ? 'bg-green-500 text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                        >
                          🗺️ Map
                        </button>
                        <button
                          onClick={() => setVisualizationMode('3d')}
                          className={`px-2 py-1 rounded text-xs transition-all ${
                            visualizationMode === '3d'
                              ? 'bg-purple-500 text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                        >
                          🌍 3D
                        </button>
                        <button
                          onClick={() => setVisualizationMode('dashboard')}
                          className={`px-2 py-1 rounded text-xs transition-all ${
                            visualizationMode === 'dashboard'
                              ? 'bg-cyan-500 text-white'
                              : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }`}
                        >
                          📈 Dashboard
                        </button>
                      </div>
                    </div>

                    {/* Render Selected Visualization */}
                    {visualizationMode === 'charts' && (
                      <OceanDataCharts
                        data={m.results}
                        type="comparison"
                        title="Ocean Data Analysis"
                        height={300}
                      />
                    )}
                    
                    {visualizationMode === 'map' && (
                      <OceanMap
                        floats={m.results.filter(r => r.latitude && r.longitude)}
                        height={400}
                      />
                    )}
                    
                    {visualizationMode === '3d' && (
                      <Ocean3DVisualization
                        data={m.results.filter(r => r.latitude && r.longitude)}
                        height={500}
                      />
                    )}
                    
                    {visualizationMode === 'dashboard' && (
                      <OceanDashboard
                        data={m.results}
                        title="Real-time Ocean Monitoring"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isLoading && <TypingIndicator hasHistory={messages.length > 0} />}
      </div>

      {/* Input */}
      <div className="fixed inset-x-0 bottom-0 z-30 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/50">
        <div className="container py-4">
          <div className="mx-auto flex max-w-3xl items-center rounded-full border border-white/10 bg-white/10 px-2 shadow-xl backdrop-blur-2xl ring-1 ring-black/20">
            <VoiceController
              onSpeechRecognized={handleSpeechRecognized}
              onSpeakResponse={handleSpeakFunction}
              isListening={isListening}
              setIsListening={setIsListening}
              voiceOutputEnabled={voiceOutputEnabled}
              setVoiceOutputEnabled={setVoiceOutputEnabled}
            />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !isLoading && backendConnected) send();
              }}
              placeholder={
                backendConnected 
                  ? isListening 
                    ? "Listening... Speak now or type your question"
                    : "Ask about ocean temperature, salinity, or Argo float locations..."
                  : "Backend disconnected - please start the server on port 8002"
              }
              disabled={isLoading || !backendConnected}
              className="h-12 flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:opacity-50"
            />
            <button
              onClick={() => send()}
              disabled={isLoading || !backendConnected || !input.trim()}
              className="ml-2 inline-flex h-10 px-5 items-center justify-center rounded-full bg-gradient-to-r from-sky to-ocean text-background font-semibold shadow-[0_0_25px_rgba(59,130,246,0.45)] transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              aria-label="Ask"
            >
              {isLoading ? "..." : "Ask"}
            </button>
          </div>
          <p className="mx-auto mt-2 max-w-3xl px-6 text-xs text-white/40">
            Shift+Enter for newline. Data sources: NOAA, Copernicus, Argo floats. 
            {backendConnected && <span className="text-primary">Backend: Connected</span>}
            {!backendConnected && <span className="text-destructive">Backend: Disconnected</span>}
          </p>
        </div>
      </div>
    </div>
  );
}
