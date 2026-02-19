import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Updated Initial Greeting
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Welcome to the digital studio. I am Tanvir's AI assistant. What can I help you with today?" }
  ]);
  
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // 1. Add user message to screen
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // 2. Add "Thinking..." bubble
    setMessages(prev => [...prev, { role: 'model', text: "", isThinking: true }]);

    // 3. Wait 1.5 seconds for realism, then deliver the exact custom message
    setTimeout(() => {
        const customResponse = "Hello! I am Tanvir’s AI assistant. I could chat with you, but he currently has me using 100% of my processing power to render a cinematic ad campaign. I'm taking a break from small talk today. To speak with the actual human brain behind these videos, email the creative director himself at freelancerabirhassan@gmail.com.";
        
        setMessages(prev => {
            const newArr = [...prev];
            // Replace the thinking bubble with the real text
            const lastMsg = newArr[newArr.length - 1];
            lastMsg.text = customResponse;
            lastMsg.isThinking = false;
            return newArr;
        });
        setIsTyping(false);
    }, 1500); // 1500ms = 1.5 seconds delay
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 group
          ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}
          bg-[#18181b] border border-zinc-700 hover:border-[#38bdf8] hover:shadow-[0_0_20px_rgba(56,189,248,0.5)]`}
      >
        <Sparkles className="w-6 h-6 text-[#38bdf8] animate-pulse-slow" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[90vw] md:w-96 bg-[#18181b]/95 backdrop-blur-xl rounded-2xl shadow-2xl transition-all duration-500 origin-bottom-right flex flex-col overflow-hidden border border-zinc-800
        ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'}`}
        style={{ height: '500px', maxHeight: '80vh' }}
      >
        {/* Header */}
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-black/40">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#38bdf8]" />
            <span className="text-sm font-mono tracking-widest text-zinc-300">AI ASSISTANT</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed
                ${
                  msg.role === 'user'
                    ? 'bg-[#38bdf8]/20 border border-[#38bdf8]/30 text-zinc-100 rounded-tr-none'
                    : 'bg-zinc-800/50 border border-zinc-700 text-zinc-300 rounded-tl-none'
                }`}
              >
                {/* Format email as a clickable link if it exists in the message */}
                {msg.text.includes('freelancerabirhassan@gmail.com') ? (
                  <span>
                    Hello! I am Tanvir’s AI assistant. I could chat with you, but he currently has me using 100% of my processing power to render a cinematic ad campaign. I'm taking a break from small talk today. To speak with the actual human brain behind these videos, email the creative director himself at <a href="mailto:freelancerabirhassan@gmail.com" className="text-[#38bdf8] hover:underline font-semibold">freelancerabirhassan@gmail.com</a>.
                  </span>
                ) : (
                  msg.text
                )}
                {msg.isThinking && <span className="animate-pulse ml-1 text-[#38bdf8]">...</span>}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-black/40 border-t border-zinc-800">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question..."
              className="flex-1 bg-zinc-900/50 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#38bdf8] transition-colors placeholder-zinc-600"
            />
            <button
              onClick={handleSend}
              disabled={isTyping || !input.trim()}
              className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-[#38bdf8] disabled:opacity-50 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};