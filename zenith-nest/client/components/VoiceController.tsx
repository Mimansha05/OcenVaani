import { useState, useEffect, useRef } from "react";

interface VoiceControllerProps {
  onSpeechRecognized: (text: string, wasVoiceInput: boolean) => void;
  onSpeakResponse: (speakFunction: (text: string, forceSpeak?: boolean) => void) => void;
  isListening: boolean;
  setIsListening: (listening: boolean) => void;
  voiceOutputEnabled: boolean;
  setVoiceOutputEnabled: (enabled: boolean) => void;
}

// Type definitions for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: ((this: SpeechRecognition, ev: Event) => any) | null;
  onend: ((this: SpeechRecognition, ev: Event) => any) | null;
  onresult: ((this: SpeechRecognition, ev: any) => any) | null;
  onerror: ((this: SpeechRecognition, ev: any) => any) | null;
}

interface SpeechRecognitionEvent extends Event {
  results: any;
  resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

export default function VoiceController({ 
  onSpeechRecognized, 
  onSpeakResponse, 
  isListening, 
  setIsListening,
  voiceOutputEnabled,
  setVoiceOutputEnabled
}: VoiceControllerProps) {
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const speechSynthesisRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const speechSynthesis = window.speechSynthesis;
    
    if (SpeechRecognition && speechSynthesis) {
      setIsSupported(true);
      
      // Initialize speech recognition
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => {
        console.log('Voice recognition started');
        setTranscript("");
      };
      
      recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        
        setTranscript(finalTranscript + interimTranscript);
        
        if (finalTranscript) {
          onSpeechRecognized(finalTranscript.trim(), true); // true indicates voice input
          setIsListening(false);
        }
      };
      
      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        console.log('Voice recognition ended');
        setIsListening(false);
      };
      
      recognitionRef.current = recognition;
    }
  }, [onSpeechRecognized, setIsListening]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speakText = (text: string, forceSpeak: boolean = false) => {
    if (!window.speechSynthesis) return;
    
    // Only speak if voice output is enabled OR if forceSpeak is true (for voice input responses)
    if (!voiceOutputEnabled && !forceSpeak) return;
    
    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    
    // Remove highlighted keywords and structural elements for better speech
    const cleanText = text
      // Remove only Statistics sections and their numerical content
      .replace(/\*\*Statistics\*\*:?.*?(?=\*\*|$)/gis, '') // Remove Statistics section until next ** section or end
      .replace(/(?<=\n|^)Statistics:?.*?(?=\n\*\*|\n[A-Z]|$)/gis, '') // Remove Statistics lines without bold
      // Remove only the labels, keep all content
      .replace(/\*\*Key Finding\*\*:?\s*/gi, '') // Remove "Key Finding" label only
      .replace(/\*\*Summary\*\*:?\s*/gi, '') // Remove "Summary" label only
      .replace(/\*\*Analysis\*\*:?\s*/gi, '') // Remove "Analysis" label only  
      .replace(/\*\*Geographic Analysis\*\*:?\s*/gi, '') // Remove "Geographic Analysis" label only
      .replace(/\*\*Temperature\*\*:?\s*/gi, '') // Remove "Temperature" label only
      .replace(/\*\*Salinity\*\*:?\s*/gi, '') // Remove "Salinity" label only
      .replace(/\*\*Findings\*\*:?\s*/gi, '') // Remove "Findings" label only
      .replace(/\*\*Results\*\*:?\s*/gi, '') // Remove "Results" label only
      .replace(/\*\*Data\*\*:?\s*/gi, '') // Remove "Data" label only
      .replace(/\*\*Insights\*\*:?\s*/gi, '') // Remove "Insights" label only
      .replace(/\*\*Observations\*\*:?\s*/gi, '') // Remove "Observations" label only
      .replace(/\*\*Conclusion\*\*:?\s*/gi, '') // Remove "Conclusion" label only
      // Remove emoji indicators commonly used in responses
      .replace(/📊/g, '') // Remove chart emoji
      .replace(/📍/g, '') // Remove location emoji
      .replace(/🌊/g, '') // Remove wave emoji
      .replace(/🔍/g, '') // Remove magnifying glass emoji
      .replace(/⚠️/g, '') // Remove warning emoji
      .replace(/✅/g, '') // Remove check mark emoji
      .replace(/🎯/g, '') // Remove target emoji
      // Remove other markdown formatting
      .replace(/\*\*(.*?)\*\*/g, '$1') // Remove remaining bold markdown
      .replace(/\*(.*?)\*/g, '$1') // Remove italic markdown
      .replace(/#{1,6}\s/g, '') // Remove headers
      .replace(/`(.*?)`/g, '$1') // Remove code formatting
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // Remove links
      .replace(/\n+/g, ' ') // Replace newlines with spaces
      .replace(/\s+/g, ' ') // Clean up multiple spaces
      .trim();
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.volume = 0.8;
    
    // Try to use a nice voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
      voice.name.includes('Google') || 
      voice.name.includes('Microsoft') || 
      voice.lang === 'en-US'
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    speechSynthesisRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // Expose speak function to parent
  useEffect(() => {
    onSpeakResponse(speakText);
  }, [onSpeakResponse]);

  if (!isSupported) {
    return null; // Don't render anything if not supported
  }

  return (
    <div className="flex items-center gap-2">
      {/* Voice Input Button */}
      <button
        onClick={isListening ? stopListening : startListening}
        disabled={isSpeaking}
        className={`p-2 rounded-full transition-all duration-200 ${
          isListening 
            ? 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse' 
            : 'bg-ocean/20 text-ocean border border-ocean/30 hover:bg-ocean/30'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
        title={isListening ? 'Stop listening' : 'Start voice input'}
      >
        {isListening ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 6h12v12H6z"/>
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"/>
          </svg>
        )}
      </button>

      {/* Voice Output Toggle Button */}
      <button
        onClick={() => setVoiceOutputEnabled(!voiceOutputEnabled)}
        disabled={isSpeaking}
        className={`p-2 rounded-full transition-all duration-200 ${
          voiceOutputEnabled 
            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
            : 'bg-slate-500/20 text-slate-400 border border-slate-500/30 hover:bg-slate-500/30'
        } disabled:opacity-50 disabled:cursor-not-allowed`}
        title={voiceOutputEnabled ? 'Voice output enabled (click to disable)' : 'Voice output disabled (click to enable)'}
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          {voiceOutputEnabled ? (
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          ) : (
            <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
          )}
        </svg>
      </button>

      {/* Stop Speaking Button (only show when speaking) */}
      {isSpeaking && (
        <button
          onClick={stopSpeaking}
          className="p-2 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 animate-pulse transition-all duration-200"
          title="Stop speaking"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 6h12v12H6z"/>
          </svg>
        </button>
      )}

      {/* Transcript Display */}
      {transcript && (
        <div className="ml-2 text-xs text-muted-foreground bg-ocean/10 px-2 py-1 rounded-full border border-ocean/20">
          {transcript.length > 30 ? transcript.substring(0, 30) + '...' : transcript}
        </div>
      )}
    </div>
  );
}