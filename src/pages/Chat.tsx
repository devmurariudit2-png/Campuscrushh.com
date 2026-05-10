import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, MoreVertical, Send, Phone, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export default function Chat() {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, sender: 'them', text: 'Hey! I saw your post about the library. I completely agree, best chai spot!', type: 'text' },
    { id: 2, sender: 'me', text: 'Haha right? Everyone thinks I am crazy for eating there.', type: 'text' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: 'me', text: input, type: 'text' }]);
    setInput('');
  };

  return (
    <div className="h-screen flex flex-col bg-off-white">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-4 py-3 flex items-center justify-between border-b border-muted/10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-muted"><ChevronLeft size={24} /></button>
          <div className="w-10 h-10 rounded-full overflow-hidden bg-muted/10">
            <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="font-bold text-dark">Ananya</h2>
            <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-muted">
          <button className="p-1 hover:text-crush-pink transition-colors"><Shield size={20} /></button>
          <button className="p-1 hover:text-crush-pink transition-colors"><MoreVertical size={20} /></button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Match Opener */}
        <div className="bg-rose-tint p-4 rounded-3xl border border-crush-pink/10 mb-8 max-w-[80%] mx-auto text-center">
           <span className="text-[10px] uppercase font-bold tracking-widest text-crush-pink block mb-2">Responded to your prompt</span>
           <p className="text-xs text-muted italic mb-3">"The library is actually the best place to eat."</p>
           <div className="w-12 h-1 bg-crush-pink/10 mx-auto rounded-full" />
        </div>

        {messages.map((msg) => (
          <motion.div 
            key={msg.id}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[75%] p-4 rounded-2xl ${
              msg.sender === 'me' 
                ? 'bg-crush-pink text-white rounded-br-none' 
                : 'bg-white text-dark rounded-bl-none shadow-sm border border-muted/5'
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <footer className="p-6 bg-off-white">
         <div className="flex items-center gap-2 bg-white rounded-full p-1.5 shadow-lg border border-muted/10">
            <input 
              type="text" 
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-transparent px-4 py-2 focus:outline-none text-dark"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-crush-pink text-white p-3 rounded-full pill-shadow disabled:opacity-50 transition-all active:scale-90"
            >
              <Send size={20} className="ml-0.5" />
            </button>
         </div>
      </footer>
    </div>
  );
}
