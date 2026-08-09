import React, { useState } from 'react';
import { X, Send, MessageCircle, Store, Check, Sparkles } from 'lucide-react';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  sellerName?: string;
}

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  sellerName = 'TechStore Brasil BR',
}) => {
  if (!isOpen) return null;

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'vendedor',
      text: `Olá! Sou o atendimento oficial da ${sellerName}. Como posso te ajudar com seu pedido ou dúvidas sobre frete hoje?`,
      time: '10:30'
    }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Auto reply
    setTimeout(() => {
      const autoReply = {
        id: Date.now() + 1,
        sender: 'vendedor',
        text: 'Obrigado pela mensagem! Nossos atendentes já estão verificando sua solicitação. O envio do seu produto é feito via PIX com aprovação instantânea e nota fiscal!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, autoReply]);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full h-[550px] shadow-2xl border border-gray-100 flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="bg-[#EE4D2D] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white text-[#EE4D2D] rounded-xl font-bold">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">{sellerName}</h3>
              <p className="text-[11px] text-orange-100 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400"></span> Responde em menos de 5 minutos
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-orange-600 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl text-xs space-y-1 shadow-sm ${
                  m.sender === 'user'
                    ? 'bg-[#EE4D2D] text-white rounded-tr-none'
                    : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
                }`}
              >
                <p>{m.text}</p>
                <span
                  className={`text-[9px] block text-right ${
                    m.sender === 'user' ? 'text-orange-200' : 'text-gray-400'
                  }`}
                >
                  {m.time}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-200 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Digite sua mensagem ao vendedor..."
            className="flex-1 bg-gray-100 border border-gray-200 p-2.5 rounded-xl text-xs outline-none focus:border-[#EE4D2D]"
          />
          <button
            type="submit"
            className="bg-[#EE4D2D] hover:bg-orange-600 text-white p-2.5 rounded-xl transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
