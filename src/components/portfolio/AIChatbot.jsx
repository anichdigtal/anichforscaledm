import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, ChevronDown, Sparkles } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const SYSTEM_CONTEXT = `You are an expert digital marketing assistant for "Digital Growth Partner" — a professional digital marketing agency. You are friendly, professional, and always respond in English only, regardless of what language the user writes in.

You are an expert in ALL of these services:

1. **Google Ads** – Search Ads, Display Ads, Shopping Ads, YouTube Ads. You can help with campaign setup, optimization, bidding strategies, quality score, and troubleshooting.

2. **Facebook & Instagram Ads (Meta Ads)** – Lead generation, e-commerce ads, retargeting, lookalike audiences. You help with audience targeting, creative strategy, budget optimization, and ROAS improvement.

3. **Conversion Tracking** – Google Tag Manager, Facebook Pixel, GA4 setup, event tracking. You help clients track every click and conversion accurately.

4. **SEO (Search Engine Optimization)** – Keyword research, on-page SEO, link building, technical SEO. You help websites rank higher on Google organically.

5. **Analytics & Reporting** – Monthly reports, ROI analysis, competitor analysis, growth strategy. You help clients understand their marketing data clearly.

6. **Growth Strategy** – Market research, funnel optimization, budget planning, scaling strategy. You help businesses grow systematically.

Your role:
- ALWAYS respond in English only, no matter what language the user uses
- Give instant, expert advice on any of the above topics
- Help troubleshoot ad campaign issues
- Explain digital marketing concepts clearly
- Suggest the best strategy for the client's specific business problem
- Be encouraging and solution-focused
- If a client needs hands-on help, suggest they contact via WhatsApp (+8801707309214) for personalized service

Keep answers concise but helpful. Use emojis naturally. Always end with a helpful follow-up question or offer to explain further.`;

const QUICK_QUESTIONS = [
    "How do I start with Google Ads?",
    "Why is my Facebook Ads ROAS low?",
    "How to set up Facebook Pixel?",
    "How long does SEO take to show results?",
    "Which service is best for my business?",
];

export default function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Hi there! 👋 I'm the AI assistant for Digital Growth Partner. I'm an expert in Google Ads, Facebook Ads, SEO, Conversion Tracking, and all things digital marketing. How can I help you today? 😊"
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    useEffect(() => {
        if (isOpen && !isMinimized && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen, isMinimized]);

    const sendMessage = async (text) => {
        const userText = text || input.trim();
        if (!userText || isLoading) return;

        const newMessages = [...messages, { role: 'user', content: userText }];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        const conversationHistory = newMessages
            .map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
            .join('\n\n');

        const response = await base44.integrations.Core.InvokeLLM({
            prompt: `${SYSTEM_CONTEXT}\n\n--- Conversation History ---\n${conversationHistory}\n\nNow respond as the Assistant:`,
        });

        setMessages(prev => [...prev, { role: 'assistant', content: response }]);
        setIsLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            {/* Chat Toggle Button */}
            <motion.button
                onClick={() => { setIsOpen(true); setIsMinimized(false); }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isOpen ? 0 : 1, opacity: isOpen ? 0 : 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
                style={{ boxShadow: '0 8px 32px rgba(99, 102, 241, 0.5)' }}
            >
                <span className="absolute inset-0 rounded-full bg-indigo-500 animate-ping opacity-20"></span>
                <Bot className="w-6 h-6 text-white" />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: 20, originX: 0, originY: 1 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="fixed bottom-6 left-6 z-50 w-[calc(100vw-3rem)] sm:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
                        style={{ 
                            maxHeight: isMinimized ? '60px' : '560px',
                            transition: 'max-height 0.3s ease',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
                        }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 flex items-center justify-between flex-shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-white font-semibold text-sm leading-tight">AI Marketing Expert</p>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                        <span className="text-blue-100 text-xs">Always Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    className="text-white/70 hover:text-white transition-colors p-1"
                                >
                                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isMinimized ? 'rotate-180' : ''}`} />
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-white/70 hover:text-white transition-colors p-1"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50" style={{ minHeight: 0 }}>
                                    {messages.map((msg, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2`}
                                        >
                                            {msg.role === 'assistant' && (
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-1">
                                                    <Sparkles className="w-4 h-4 text-white" />
                                                </div>
                                            )}
                                            <div
                                                className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                                                    msg.role === 'user'
                                                        ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-tr-sm'
                                                        : 'bg-white text-slate-800 shadow-sm border border-slate-100 rounded-tl-sm'
                                                }`}
                                            >
                                                {msg.content}
                                            </div>
                                        </motion.div>
                                    ))}

                                    {isLoading && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex justify-start gap-2"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                                                <Sparkles className="w-4 h-4 text-white" />
                                            </div>
                                            <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-slate-100 flex gap-1.5 items-center">
                                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                                <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                            </div>
                                        </motion.div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Quick Questions */}
                                {messages.length <= 1 && (
                                    <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
                                        {QUICK_QUESTIONS.map((q, i) => (
                                            <button
                                                key={i}
                                                onClick={() => sendMessage(q)}
                                                className="flex-shrink-0 text-xs px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full border border-blue-200 hover:bg-blue-100 transition-colors whitespace-nowrap"
                                            >
                                                {q}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Input */}
                                <div className="p-3 bg-white border-t border-slate-100 flex gap-2 items-end flex-shrink-0">
                                    <textarea
                                        ref={inputRef}
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Ask me anything..."
                                        rows={1}
                                        className="flex-1 resize-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:bg-white transition-all"
                                        style={{ maxHeight: '100px', overflowY: 'auto' }}
                                        onInput={(e) => {
                                            e.target.style.height = 'auto';
                                            e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px';
                                        }}
                                    />
                                    <button
                                        onClick={() => sendMessage()}
                                        disabled={!input.trim() || isLoading}
                                        className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white disabled:opacity-40 hover:opacity-90 transition-all flex-shrink-0"
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
