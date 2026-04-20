import React, { useState, useRef, useEffect } from 'react';
import {
  PaperAirplaneIcon,
  PaperClipIcon,
  MicrophoneIcon,
  StopIcon,
  PhotoIcon,
  XMarkIcon,
  SparklesIcon,
  GlobeAltIcon,
  CloudIcon,
} from '@heroicons/react/24/outline';

const EnhancedChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Welcome to your AI Assistant! I'm here to provide advanced support with image analysis, voice recognition, and multilingual support. How may I assist you today?",
      user: 'bot',
      timestamp: new Date(),
      type: 'text',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isGeminiMode, setIsGeminiMode] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ar', name: 'Arabic' },
    { code: 'ja', name: 'Japanese' },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!input.trim() && !uploadedImage) return;

    const userMessage = {
      id: messages.length + 1,
      text: input || 'Image uploaded',
      user: 'user',
      timestamp: new Date(),
      type: uploadedImage ? 'image' : 'text',
      image: uploadedImage,
      language: selectedLanguage,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setUploadedImage(null);
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: "Thank you for your message! I'm analyzing your request. Our AI system is processing your query and will provide you with a comprehensive solution shortly. Is there anything specific you'd like to know more about?",
        user: 'bot',
        timestamp: new Date(),
        type: 'text',
        language: selectedLanguage,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Welcome to your AI Assistant! I'm here to provide advanced support with image analysis, voice recognition, and multilingual support. How may I assist you today?",
        user: 'bot',
        timestamp: new Date(),
        type: 'text',
      },
    ]);
  };

  const quickQuestions = [
    "How do I troubleshoot HVAC issues?",
    "What are the safety protocols for electrical work?",
    "Explain the maintenance schedule",
    "How to handle emergency repairs?"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <SparklesIcon className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">AI Assistant</h1>
        </div>
        <p className="text-gray-400">Get instant help with image analysis, voice input, and multilingual support</p>
      </div>

      {/* Main Chat Container */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Chat Area */}
        <div className="lg:col-span-3">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden h-[calc(100vh-220px)] flex flex-col">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.user === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl p-4 ${
                      message.user === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white'
                        : 'bg-white/10 border border-white/10 text-gray-100'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    {message.image && (
                      <img
                        src={message.image}
                        alt="Uploaded"
                        className="mt-2 rounded-lg max-w-full"
                      />
                    )}
                    <span className="text-xs opacity-70 block mt-1">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/10 border border-white/10 rounded-2xl p-4">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Uploaded Image Preview */}
            {uploadedImage && (
              <div className="px-4 pb-2">
                <div className="relative inline-block">
                  <img
                    src={uploadedImage}
                    alt="Preview"
                    className="h-20 rounded-lg"
                  />
                  <button
                    onClick={() => setUploadedImage(null)}
                    className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1"
                  >
                    <XMarkIcon className="h-3 w-3 text-white" />
                  </button>
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-white/5">
              <div className="flex items-center gap-3">
                {/* Image Upload */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 transition-colors"
                >
                  <PhotoIcon className="h-5 w-5" />
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />

                {/* Voice Input */}
                <button
                  className={`p-2 rounded-lg transition-colors ${
                    isRecording
                      ? 'bg-red-500 text-white animate-pulse'
                      : 'bg-white/10 hover:bg-white/20 text-gray-300'
                  }`}
                >
                  <MicrophoneIcon className="h-5 w-5" />
                </button>

                {/* Message Input */}
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />

                {/* Send Button */}
                <button
                  onClick={handleSendMessage}
                  className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                  <PaperAirplaneIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Questions */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Quick Questions</h3>
            <div className="space-y-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-sm transition-all hover:border-blue-500/30"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Settings</h3>
            
            {/* Language Selection */}
            <div className="mb-4">
              <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <GlobeAltIcon className="h-4 w-4" />
                Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-gray-800">
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* AI Mode Toggle */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-400">
                <CloudIcon className="h-4 w-4" />
                AI Mode
              </label>
              <button
                onClick={() => setIsGeminiMode(!isGeminiMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isGeminiMode ? 'bg-blue-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isGeminiMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Clear Chat */}
            <button
              onClick={clearChat}
              className="w-full mt-4 py-2 px-4 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors text-sm"
            >
              Clear Chat History
            </button>
          </div>

          {/* Stats */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Session Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Messages</span>
                <span className="text-white font-medium">{messages.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Images Shared</span>
                <span className="text-white font-medium">
                  {messages.filter(m => m.type === 'image').length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedChatbot;
