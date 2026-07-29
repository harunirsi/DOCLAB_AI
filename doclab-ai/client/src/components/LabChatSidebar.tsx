import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Bot, User, Loader2, Lightbulb, Search, Code, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';
import { chatWithCopilot } from '../services/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface LabChatSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  labId: string;
  questionId: string;
}

export default function LabChatSidebar({ isOpen, onClose, labId, questionId }: LabChatSidebarProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Merhaba! Ben DocLab Copilot. Bu soruda takıldığınız bir yer varsa size ipucu verebilirim.' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // When question changes, reset chat
  useEffect(() => {
    setMessages([{ role: 'assistant', content: 'Merhaba! Ben DocLab Copilot. Bu soruda takıldığınız bir yer varsa size ipucu verebilirim.' }]);
  }, [questionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const historyToSend = messages.map(m => ({ role: m.role, content: m.content }));
      
      const data = await chatWithCopilot(labId, {
        questionId,
        userMessage: text,
        chatHistory: historyToSend
      });

      setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', content: 'Üzgünüm, şu anda yanıt veremiyorum. Lütfen tekrar deneyin.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    { text: "Bu soruyu daha basit açıkla", icon: <Lightbulb size={16} /> },
    { text: "Neden A şıkkı yanlış?", icon: <Search size={16} /> },
    { text: "Kod için ipucu ver", icon: <Code size={16} /> }
  ];

  return (
    <>
      {/* Backdrop overlay for mobile or overall focus */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar Panel */}
      <div 
        className={clsx(
          "fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col border-l border-slate-200",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="bg-slate-900 text-white px-5 py-4 flex justify-between items-center shrink-0 shadow-md">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div className="bg-indigo-500 p-1.5 rounded-lg">
              <Bot size={20} className="text-white" />
            </div>
            DocLab Copilot
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-md hover:bg-slate-800"
          >
            <X size={24} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-slate-50 flex flex-col gap-4">
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={clsx(
                "flex max-w-[85%] animate-in slide-in-from-bottom-2 duration-300",
                msg.role === 'user' ? "ml-auto" : "mr-auto"
              )}
            >
              <div 
                className={clsx(
                  "p-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                  msg.role === 'user' 
                    ? "bg-indigo-600 text-white rounded-br-none" 
                    : "bg-slate-800 text-slate-100 rounded-bl-none border border-slate-700"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex max-w-[80%] mr-auto items-center gap-2 text-slate-500 text-sm p-3 bg-slate-200/50 rounded-2xl rounded-bl-none animate-pulse">
              <Bot size={16} /> <Sparkles size={14} className="animate-spin" /> Copilot düşünüyor...
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="px-4 py-3 bg-white border-t border-slate-100 flex flex-wrap gap-2 shrink-0">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(qp.text)}
              disabled={isLoading}
              className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-200 rounded-full px-3 py-1.5 transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              {qp.icon} {qp.text}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-200 shrink-0">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputMessage); }}
            className="relative flex items-center"
          >
            <input 
              type="text" 
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Soruyla ilgili yardım isteyin..."
              disabled={isLoading}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all disabled:opacity-50"
            />
            <button 
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              className="absolute right-2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:bg-slate-300 transition-colors"
            >
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
