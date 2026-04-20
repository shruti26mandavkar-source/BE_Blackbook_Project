import React, { useState, useRef, useEffect } from 'react';
import { getKnowledgeCases } from '../services/knowledgeCases';
import { mlService, getTechnicalCases } from '../services/mockData';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

import { 
  MessageCircle, Mic, StopCircle, Send, ChevronDown,
  AlertCircle, CheckCircle, Wrench, HardDrive
} from 'lucide-react';

const Chatbot = ({ userRole }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (listening && !isListening) {
      setIsListening(true);
    } else if (!listening && isListening) {
      setIsListening(false);
    }
  }, [listening, isListening]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { text: userMessage, type: 'user' }]);
    setIsTyping(true);

    try {
      // 1. IMPROVED SEARCH: Check Technical Cases with keyword matching
      const cases = getTechnicalCases(userMessage);
      let botResponse = '';

      if (cases.length > 0) {
        // Logic: Find the best match instead of just the first one if possible
        const bestCase = cases.find(c => 
          userMessage.toLowerCase().includes(c.category.toLowerCase()) || 
          c.tags.some(tag => userMessage.toLowerCase().includes(tag.toLowerCase()))
        ) || cases[0];

        botResponse = `**📋 STEP-BY-STEP SOLUTION: ${bestCase.problem_statement.toUpperCase()}**

**Category**: ${bestCase.category}

🔴 **IMMEDIATE ACTIONS**:
${bestCase.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')}

🛠️ **PRIMARY SOLUTION**:
${bestCase.solution}

✅ **VERIFICATION**:
Ensure all safety checks are clear before testing the fix.`;
      } else {
        // 2. Fallback to Backend ML API
        let mlResponse;
        try {
          const response = await fetch('http://localhost:5001/api/ml/search/semantic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: userMessage, maxResults: 3 }),
          });
          mlResponse = await response.json();
        } catch (err) {
          console.warn('Backend unavailable, using keyword fallback');
        }

        botResponse = mlResponse?.results?.[0]?.text;

        // 3. Final Keyword Fallback if nothing else matched
        if (!botResponse) {
          const lowerMsg = userMessage.toLowerCase();
          if (lowerMsg.includes('pipe') || lowerMsg.includes('leak')) {
            botResponse = `**🔧 PIPE LEAK REPAIR**\n1. Shut main valve\n2. Dry area\n3. Apply clamp/epoxy\n4. Test flow.`;
          } else if (lowerMsg.includes('hvac') || lowerMsg.includes('ac')) {
            botResponse = `**❄️ HVAC TROUBLESHOOTING**\n1. Check filter\n2. Inspect coils\n3. Verify thermostat power\n4. Clean debris.`;
          } else {
            botResponse = `**🔧 TECHNICAL GUIDANCE**\n1. Perform visual scan\n2. Verify power/LOTO\n3. Check OEM manual\n4. Escalate if fix is not immediate.`;
          }
        }
      }

      setMessages(prev => [...prev, { text: botResponse, type: 'bot' }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        text: 'Sorry, having technical issues. Try: "pipe leak", "hvac filter", or "electrical safety".', 
        type: 'bot' 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleVoice = () => {
    if (isListening) {
      SpeechRecognition.stopListening();
      resetTranscript();
    } else {
      SpeechRecognition.startListening();
    }
  };

  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  if (!browserSupportsSpeechRecognition) {
    return <div className="flex items-center justify-center h-64 text-red-400">
      <AlertCircle className="w-12 h-12 mr-4" />
      <div>
        <h3>Speech Recognition Not Supported</h3>
        <p>Use text input instead</p>
      </div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-blue-500/20 border border-blue-500/50 rounded-2xl p-4 mb-6">
            <HardDrive className="w-12 h-12 text-blue-400 mr-4" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent mb-2">
                FieldWisdom AI Assistant
              </h1>
              <p className="text-blue-200 text-lg">Technical solutions for field technicians</p>
            </div>
          </div>
          <div className="flex justify-center items-center space-x-4 text-sm text-gray-400">
            <button 
              onClick={toggleVoice}
              className="p-2 hover:text-blue-400 transition-colors flex items-center space-x-1"
              title={isListening ? "Stop Listening" : "Voice Input"}
            >
              {isListening ? <StopCircle className="w-5 h-5 animate-pulse" /> : <Mic className="w-5 h-5" />}
              <span>{isListening ? 'Listening...' : 'Voice'}</span>
            </button>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden max-h-[70vh] flex flex-col">
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Ask me about pipe leaks, electrical issues, HVAC maintenance, or safety protocols</p>
                <div className="mt-6 grid grid-cols-2 gap-4 max-w-md mx-auto">
                  <button onClick={() => { setInput('Pipe leak repair'); sendMessage(); }} className="p-3 bg-blue-500/20 hover:bg-blue-500/30 rounded-xl transition-all border border-blue-500/30">
                    Pipe leak repair
                  </button>
                  <button onClick={() => { setInput('HVAC filter change'); sendMessage(); }} className="p-3 bg-green-500/20 hover:bg-green-500/30 rounded-xl transition-all border border-green-500/30">
                    HVAC filter change
                  </button>
                </div>
              </div>
            )}
            
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-2xl p-4 rounded-2xl shadow-lg ${msg.type === 'user' ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white' : 'bg-white/10 backdrop-blur-sm border border-white/20 text-gray-100'}`}>
                  <pre className="whitespace-pre-wrap text-sm leading-relaxed font-medium font-sans">{msg.text}</pre>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 max-w-lg">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}} />
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
                    </div>
                    <span className="text-blue-300">FieldWisdom AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <div className="p-6 border-t border-white/10">
            <div className="flex space-x-3">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Describe the technical issue... (pipe leak, breaker trip, AC not cooling)"
                rows="1"
                className="flex-1 min-h-[44px] max-h-24 resize-none bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all placeholder-gray-400 text-white"
              />
              <button
                onClick={sendMessage}
                disabled={isTyping || !input.trim()}
                className="p-4 bg-gradient-to-r from-blue-500 to-violet-600 hover:from-blue-600 hover:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl border border-blue-500/50 shadow-lg hover:shadow-xl transition-all flex-shrink-0 flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;