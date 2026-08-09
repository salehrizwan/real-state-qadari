import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Mic, Phone, XCircle, Loader2 } from 'lucide-react';
import Markdown from 'react-markdown';

export default function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [messages, setMessages] = useState<{role: string, content: string}[]>([
    { role: 'model', content: 'Hello, welcome to Qadri Real Estate. I am the Qadri AI Assistant. How can I help you today? Are you looking to buy, sell, or invest?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const messagesRef = useRef(messages);
  const isVoiceModeRef = useRef(isVoiceMode);

  useEffect(() => {
    messagesRef.current = messages;
    isVoiceModeRef.current = isVoiceMode;
  }, [messages, isVoiceMode]);
  
  // Voice State
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Init Speech APIs
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        // Try to capture multiple languages, though Web Speech API is typically limited to one primary language. We'll set the primary to English, but let the system decide or rely on browser defaults which might support multilingual input in some modern browsers.
        // recognitionRef.current.lang = 'en-US'; 
        
        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (recognitionRef.current) recognitionRef.current.stop();
          setIsListening(false);
          handleSend(transcript, "Voice Agent");
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
      
      synthRef.current = window.speechSynthesis;
      
      // Load voices properly
      if (synthRef.current.onvoiceschanged !== undefined) {
        synthRef.current.onvoiceschanged = () => {
          // just to trigger voice loading in some browsers
          synthRef.current?.getVoices();
        };
      }
    }
  }, []);

  const speak = (text: string) => {
    if (!synthRef.current) return;
    
    // Cancel any ongoing speech
    synthRef.current.cancel();
    
    setIsSpeaking(true);
    const cleanText = text.replace(/\*\*/g, ''); // Basic markdown removal for speech
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Find a male/young boy voice if available
    const voices = synthRef.current.getVoices();
    let selectedVoice = null;

    // 1. Try to find a male voice
    selectedVoice = voices.find(v => 
      !v.name.toLowerCase().includes('female') &&
      !v.name.toLowerCase().includes('girl') &&
      !v.name.toLowerCase().includes('woman') &&
      !v.name.toLowerCase().includes('zira') &&
      (v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('boy'))
    );

    // 2. Fallback to Google voice that is not female
    if (!selectedVoice) {
      selectedVoice = voices.find(v => 
        v.name.includes('Google') && 
        !v.name.toLowerCase().includes('female') &&
        !v.name.toLowerCase().includes('girl') &&
        !v.name.toLowerCase().includes('woman') &&
        !v.name.toLowerCase().includes('zira')
      );
    }

    // 3. Fallback to any non-female voice
    if (!selectedVoice) {
      selectedVoice = voices.find(v => 
        !v.name.toLowerCase().includes('female') &&
        !v.name.toLowerCase().includes('girl') &&
        !v.name.toLowerCase().includes('woman') &&
        !v.name.toLowerCase().includes('zira')
      );
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    // Adjust pitch to sound slightly younger
    utterance.pitch = 1.3; 
    
    utterance.onend = () => {
      setIsSpeaking(false);
      // Automatically start listening again after AI finishes speaking in voice mode
      if (isVoiceModeRef.current && recognitionRef.current) {
        try {
          setIsListening(true);
          recognitionRef.current.start();
        } catch (e) {
          console.error("Error starting recognition:", e);
          setIsListening(false);
        }
      }
    };
    
    // Safety check in case it gets stuck
    utterance.onerror = (e) => {
      console.error("Speech synthesis error", e);
      setIsSpeaking(false);
    };

    synthRef.current.speak(utterance);
  };

  const stopVoice = () => {
    if (synthRef.current) synthRef.current.cancel();
    if (recognitionRef.current && isListening) recognitionRef.current.stop();
    setIsSpeaking(false);
    setIsListening(false);
  };

  const handleSend = async (text: string, source: string = "Website Chatbot") => {
    if (!text.trim()) return;
    
    const newMessages = [...messagesRef.current, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, source })
      });
      
      const data = await res.json();
      setMessages([...newMessages, { role: 'model', content: data.text }]);
      
      if (source === "Voice Agent" || isVoiceModeRef.current) {
        speak(data.text);
      }
    } catch (e) {
      console.error(e);
      setMessages([...newMessages, { role: 'model', content: "I'm having trouble connecting to the server. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleVoiceMode = () => {
    if (!isVoiceMode) {
      setIsOpen(true);
      setIsVoiceMode(true);
      isVoiceModeRef.current = true;
      // Welcome speech
      speak(messagesRef.current[0].content);
    } else {
      setIsVoiceMode(false);
      isVoiceModeRef.current = false;
      stopVoice();
    }
  };

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        setIsListening(true);
        recognitionRef.current?.start();
      } catch (e) {
        console.error("Error starting recognition", e);
        setIsListening(false);
      }
    }
  };

  return (
    <>
      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={toggleVoiceMode}
            className="flex items-center gap-2 bg-brand-charcoal text-white px-5 py-3 rounded-full shadow-lg border border-brand-gold/30 hover:border-brand-gold hover:text-brand-gold transition-all"
          >
            <Mic className="w-5 h-5" />
            <span className="font-semibold uppercase tracking-widest text-xs hidden sm:block">Talk to Qadri AI</span>
          </motion.button>
        )}
        
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 bg-brand-gold text-brand-black px-6 py-4 rounded-full shadow-2xl hover:scale-105 transition-transform"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="font-bold uppercase tracking-widest text-sm">Ask Qadri AI</span>
          </motion.button>
        )}
      </div>

      {/* Chat / Voice Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className={`fixed ${isVoiceMode ? 'inset-0 z-[100] flex items-center justify-center bg-brand-black/95 backdrop-blur-sm' : 'bottom-24 right-6 w-[380px] h-[600px] max-h-[80vh] z-50 bg-white border border-gray-200 shadow-2xl rounded-sm flex flex-col'}`}
          >
            {isVoiceMode ? (
              // Voice UI
              <div className="text-center w-full max-w-md p-8 relative">
                <button onClick={() => { setIsVoiceMode(false); stopVoice(); setIsOpen(false); }} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                  <XCircle className="w-8 h-8" />
                </button>
                
                <div className="mb-8">
                  <div className="font-serif text-3xl text-brand-gold tracking-widest uppercase mb-2">Qadri AI</div>
                  <div className="text-white text-sm font-light uppercase tracking-[0.2em]">Voice Assistant</div>
                </div>

                <div className="relative w-48 h-48 mx-auto mb-12 flex items-center justify-center">
                  {/* Pulsing rings */}
                  {(isListening || isSpeaking) && (
                    <>
                      <div className="absolute inset-0 bg-brand-gold/20 rounded-full animate-ping"></div>
                      <div className="absolute inset-2 bg-brand-gold/30 rounded-full animate-pulse"></div>
                    </>
                  )}
                  <button 
                    onClick={toggleListen}
                    className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                      isListening ? 'bg-red-500 text-white' : 
                      isSpeaking ? 'bg-brand-gold text-brand-black' : 
                      'bg-brand-charcoal text-brand-gold border-2 border-brand-gold'
                    }`}
                  >
                    {isListening ? <Loader2 className="w-10 h-10 animate-spin" /> : <Mic className="w-10 h-10" />}
                  </button>
                </div>

                <div className="text-white text-lg font-light mb-8 h-20">
                  {isListening ? "Listening..." : isSpeaking ? "Qadri AI is speaking..." : "Tap the microphone to speak."}
                </div>

                <button 
                  onClick={() => { setIsVoiceMode(false); stopVoice(); }}
                  className="bg-brand-charcoal border border-white/20 text-white px-8 py-3 rounded-full uppercase tracking-widest text-xs font-semibold hover:border-brand-gold hover:text-brand-gold transition-colors"
                >
                  Switch to Text Chat
                </button>
              </div>
            ) : (
              // Text Chat UI
              <>
                <div className="bg-brand-charcoal text-white p-4 flex justify-between items-center rounded-t-sm">
                  <div>
                    <h3 className="font-serif text-lg text-brand-gold">Qadri AI Assistant</h3>
                    <p className="text-xs font-light text-brand-gray/80">Your Real Estate Assistant</p>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="text-brand-gray/80 hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-4">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-sm text-sm ${
                        msg.role === 'user' 
                          ? 'bg-brand-gold text-brand-black font-medium' 
                          : 'bg-white border border-gray-200 text-brand-charcoal shadow-sm'
                      }`}>
                        {msg.role === 'model' ? (
                          <div className="markdown-body text-sm prose prose-sm max-w-none">
                            <Markdown>{msg.content}</Markdown>
                          </div>
                        ) : (
                          msg.content
                        )}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-gray-200 p-3 rounded-sm text-brand-charcoal flex gap-2 items-center shadow-sm">
                        <div className="w-2 h-2 bg-brand-gold rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-brand-gold rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-brand-gold rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3 bg-white border-t border-gray-200 rounded-b-sm">
                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      placeholder="Ask about properties, buying, selling..."
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-brand-gold text-brand-charcoal"
                    />
                    <button 
                      type="submit" 
                      disabled={!input.trim() || isLoading}
                      className="bg-brand-charcoal text-brand-gold p-2 rounded-sm disabled:opacity-50 hover:bg-black transition-colors"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                  <div className="mt-2 text-center">
                    <button 
                      onClick={() => setIsVoiceMode(true)}
                      className="text-xs text-brand-charcoal/60 hover:text-brand-gold transition-colors inline-flex items-center gap-1"
                    >
                      <Mic className="w-3 h-3" /> Switch to Voice Agent
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
