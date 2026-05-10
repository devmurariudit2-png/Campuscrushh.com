import { MapPin, Heart, X, Star, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProfileCardProps {
  user: any;
  onLike: (reactedToType?: string, reactedToId?: string) => void;
  onPass: () => void;
}

export default function ProfileCard({ user, onLike, onPass }: ProfileCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6 px-4 pb-28">
      {/* Hero Profile Bento Block */}
      <div className="bg-white rounded-[40px] border border-white shadow-bento-lg flex flex-col overflow-hidden">
        <div className="relative aspect-[4/5] bg-muted/10">
          <img 
            src={user.photoUrls[0]} 
            alt={user.displayName} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          <div className="absolute top-6 left-6">
            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full border border-white shadow-lg">
              <h3 className="text-xl font-bold flex items-center gap-2">
                {user.displayName}, {user.age} 
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </h3>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">📍 {user.college} • {user.department}</p>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Main Vibe Prompt */}
          {user.prompts?.[0] && (
            <div className="bg-rose-tint p-6 rounded-[24px] border-l-4 border-crush-pink shadow-sm">
              <p className="text-[10px] uppercase font-bold text-crush-pink mb-2 tracking-widest leading-none">Vibe Prompt</p>
              <h4 className="text-lg font-bold italic mb-2 leading-tight text-late-night-purple underline decoration-crush-pink/20">
                "{user.prompts[0].question}"
              </h4>
              <p className="text-base text-dark font-medium leading-relaxed">
                {user.prompts[0].answer}
              </p>
            </div>
          )}

          <div className="flex gap-3">
            <button 
              onClick={onPass}
              className="flex-1 h-16 rounded-full bg-off-white flex items-center justify-center text-2xl border border-muted/10 hover:bg-muted/20 transition-all active:scale-95"
            >
              <X size={24} className="text-muted" />
            </button>
            <button 
              onClick={() => onLike()}
              className="flex-[3] h-16 rounded-full bg-crush-pink text-white font-bold flex items-center justify-center gap-3 shadow-lg shadow-crush-pink/30 text-lg hover:scale-[1.02] active:scale-95 transition-all"
            >
              Send Crush <Heart size={24} className="fill-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Photos & Prompts as Bento Grid on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {user.photoUrls[1] && (
          <div className="bg-white p-2 rounded-[32px] border border-white shadow-bento overflow-hidden aspect-square relative group">
            <img src={user.photoUrls[1]} className="w-full h-full object-cover rounded-[24px]" />
            <button 
              onClick={() => onLike('photo', user.photoUrls[1])}
              className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm p-3 rounded-full text-crush-pink shadow-xl scale-0 group-hover:scale-100 transition-transform"
            >
              <Heart size={20} fill="currentColor" />
            </button>
          </div>
        )}

        {user.prompts?.[1] && (
          <div className="bg-late-night-purple rounded-[32px] p-6 text-white relative overflow-hidden flex flex-col justify-center min-h-[160px] shadow-lg shadow-late-night-purple/20">
            <p className="text-[10px] uppercase font-bold text-white/60 mb-3 tracking-widest">About Me</p>
            <h4 className="text-lg font-bold mb-2 leading-tight">
              {user.prompts[1].question}
            </h4>
            <p className="text-base text-white/90 font-medium">
              {user.prompts[1].answer}
            </p>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
          </div>
        )}

        {/* Third Photo / Spotlight like block */}
        <div className="bg-campus-amber rounded-[32px] p-6 text-white min-h-[160px] flex flex-col justify-between shadow-lg shadow-campus-amber/20">
          <div className="flex justify-between items-start">
            <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Spotlight</span>
            <Star className="fill-white" size={20} />
          </div>
          <div>
             <h4 className="font-bold text-lg leading-tight mb-1">Campus Legend</h4>
             <p className="text-xs text-white/80">Voted most vibey profile this week at {user.college}</p>
          </div>
        </div>

        {user.photoUrls[2] && (
          <div className="bg-white p-2 rounded-[32px] border border-white shadow-bento overflow-hidden aspect-[4/5]">
            <img src={user.photoUrls[2]} className="w-full h-full object-cover rounded-[24px]" />
          </div>
        )}
      </div>
    </div>
  );
}
