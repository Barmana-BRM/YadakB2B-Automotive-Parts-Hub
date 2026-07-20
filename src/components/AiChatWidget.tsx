import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Send, X, MessageSquare, Bot, ArrowLeft, RefreshCw, CornerDownLeft } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AiChatWidgetProps {
  lang: 'fa' | 'en';
}

export default function AiChatWidget({ lang }: AiChatWidgetProps) {
  const isRtl = lang === 'fa';
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: isRtl 
        ? 'سلام! من یاور یدک (یار هوشمند کاتالوگ YadakB2B) هستم. چطور می‌توانم در پیدا کردن کدهای فنی، بررسی سازگاری قطعات خودرو یا کار با پنل به شما کمک کنم؟' 
        : 'Hello! I am Yadak AI, your expert catalog companion. How can I help you find OEM technical codes, verify vehicle compatibility, or navigate the wholesale platform today?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputValue.trim();
    if (!text) return;

    if (!textToSend) {
      setInputValue('');
    }

    const newUserMessage: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      // Fetch response from server-side Express API
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: text,
          history: messages.slice(1), // Exclude initial greeting from history to prevent clutter
        })
      });

      const data = await response.json();
      
      if (response.ok && data.reply) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        throw new Error(data.error || 'Server returned an error');
      }
    } catch (error) {
      console.error('Chat widget error:', error);
      setMessages(prev => [
        ...prev, 
        { 
          role: 'assistant', 
          content: isRtl 
            ? '⚠️ متأسفم، در حال حاضر اتصال با سرور هوش مصنوعی برقرار نشد. لطفاً بعداً تلاش فرمایید.' 
            : '⚠️ Sorry, there was an issue establishing communication with the AI server. Please try again later.' 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const suggestedQuestions = isRtl 
    ? [
        'شمع سوزنی کیا سراتو چه کد فنی دارد؟',
        'چطور فاکتورهای سپیدار را به صورت اکسل دانلود کنم؟',
        'تفاوت تخفیف بنکدار و تعمیرگاه چقدر است؟',
        'چطور از بخش استعلام قیمت (RFQ) استفاده کنم؟'
      ]
    : [
        'What is the OEM code for Santa Fe oil filters?',
        'How do I export my synced orders to CSV?',
        'What is the discount rate for wholesalers?',
        'How does the VIN decoding feature work?'
      ];

  return (
    <div className="fixed bottom-6 right-6 left-6 md:left-auto z-40" dir={isRtl ? 'rtl' : 'ltr'} id="ai-chat-root">
      <AnimatePresence>
        {isOpen ? (
          /* Chat Window Panel */
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden w-full md:w-96 h-[500px] flex flex-col"
            id="ai-chat-window"
          >
            {/* Header */}
            <div className="bg-slate-900 dark:bg-slate-950 text-white p-4 flex items-center justify-between" id="ai-chat-header">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-orange-600 rounded-xl flex items-center justify-center relative">
                  <Bot size={18} className="text-white" />
                  <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 rounded-full border border-slate-900 animate-pulse"></span>
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-white flex items-center gap-1">
                    {isRtl ? 'یاور هوشمند یدک (یار فنی)' : 'Yadak AI Assistant'}
                    <Sparkles size={12} className="text-orange-400 animate-pulse" />
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold">
                    {isRtl ? 'متصل به هسته هوشمند Gemini 3.5' : 'Powered by Gemini 3.5 Flash'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-slate-400 hover:text-white"
                id="btn-close-ai-chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 dark:bg-slate-950" id="ai-chat-messages-container">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-orange-600 text-white rounded-br-none'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800 rounded-bl-none'
                    }`}
                  >
                    {/* Render message body with a fallback simple markdown rendering */}
                    <div className="whitespace-pre-wrap font-medium">
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start items-center gap-2.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-3 w-fit text-xs text-slate-500 rounded-bl-none">
                  <Bot size={14} className="text-orange-500 animate-spin" />
                  <span className="font-bold">{isRtl ? 'در حال پردازش کد فنی...' : 'AI is decoding...'}</span>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestion list if message log is short */}
            {messages.length === 1 && (
              <div className="px-4 py-2 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-2" id="ai-suggestions">
                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">{isRtl ? 'سوالات پیشنهادی عمده‌فروشان:' : 'Suggested B2B Queries:'}</p>
                <div className="flex flex-col gap-1.5">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(q)}
                      className="text-right text-left text-[11px] text-slate-600 dark:text-slate-400 hover:text-orange-600 dark:hover:text-orange-400 font-semibold bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 px-3 py-1.5 rounded-xl hover:border-orange-500/20 transition-all cursor-pointer truncate"
                    >
                      💡 {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input area */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2" id="ai-chat-input-row">
              <input
                type="text"
                placeholder={isRtl ? 'کد فنی یا سوال خودرویی خود را بپرسید...' : 'Ask about parts or system help...'}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isLoading}
                className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-orange-500 disabled:opacity-50 dark:text-white"
              />
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !inputValue.trim()}
                className="p-2 bg-orange-600 hover:bg-orange-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl transition-all shadow-sm cursor-pointer"
                id="btn-ai-chat-send"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        ) : (
          /* Floating Circular Trigger button with ambient pulse rings */
          <motion.button
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-3 bg-slate-900 hover:bg-orange-600 text-white rounded-full shadow-2xl transition-all duration-300 relative border border-slate-800 group cursor-pointer"
            id="btn-floating-ai-trigger"
          >
            {/* Ambient pulse ring */}
            <span className="absolute -inset-1 bg-orange-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            
            <Sparkles size={16} className="text-orange-500 animate-pulse group-hover:text-white shrink-0" />
            <span className="text-xs font-black tracking-wide leading-none">
              {isRtl ? 'یاور فنی (هوشمند)' : 'Yadak AI assistant'}
            </span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
