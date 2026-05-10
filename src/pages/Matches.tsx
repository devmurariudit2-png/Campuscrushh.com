import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Ghost, MessageCircle, Star } from 'lucide-react';
import { clsx } from 'clsx';

export default function Matches() {
  const [activeTab, setActiveTab] = useState<'likes' | 'matches'>('likes');

  return (
    <div className="min-h-screen bg-off-white">
      {/* Header Tabs */}
      <div className="sticky top-0 bg-off-white/80 backdrop-blur-md z-40 px-6 pt-6 pb-2 border-b border-muted/10">
        <div className="flex gap-8">
          <button 
            onClick={() => setActiveTab('likes')}
            className={clsx(
              "pb-3 text-lg font-bold transition-all relative",
              activeTab === 'likes' ? "text-crush-pink" : "text-muted"
            )}
          >
            Likes You
            {activeTab === 'likes' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-crush-pink rounded-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('matches')}
            className={clsx(
              "pb-3 text-lg font-bold transition-all relative",
              activeTab === 'matches' ? "text-crush-pink" : "text-muted"
            )}
          >
            Matches
            {activeTab === 'matches' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-crush-pink rounded-full" />}
          </button>
        </div>
      </div>

      <div className="p-6">
        {activeTab === 'likes' ? (
          <div className="grid grid-cols-2 gap-6">
            {/* Free Unblurred Like */}
            <div className="relative aspect-[3/4] rounded-[32px] overflow-hidden shadow-bento-lg group bg-white p-2 border border-white">
              <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800" className="w-full h-full object-cover rounded-[24px]" />
              <div className="absolute inset-x-2 bottom-2 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-[24px]">
                <span className="text-white font-bold block">Priya, 19</span>
                <div className="flex items-center gap-1 text-[10px] text-white/80 uppercase font-bold tracking-widest mt-1">
                  <Star size={10} fill="white" className="text-campus-amber" /> Spotlight
                </div>
              </div>
              <div className="absolute top-4 left-4 bg-crush-pink/90 backdrop-blur-sm p-1.5 rounded-full text-white shadow-lg">
                <Heart size={14} fill="white" />
              </div>
            </div>

            {/* Blurred Likes */}
            {[1, 2, 3].map(i => (
              <div key={i} className="relative aspect-[3/4] rounded-[32px] overflow-hidden cursor-pointer bg-white p-2 border border-white shadow-bento">
                <div className="absolute inset-2 bg-muted/20 backdrop-blur-xl z-20 rounded-[24px]" />
                <img src={`https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=${i}`} className="w-full h-full object-cover rounded-[24px]" />
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 text-center">
                  <Ghost className="text-muted/40 mb-2" size={32} />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-muted">Mystery Crush</span>
                </div>
              </div>
            ))}
            
            {/* Upgrade CTA */}
            <div className="col-span-2 mt-4 bg-late-night-purple p-8 rounded-[40px] text-center text-white relative overflow-hidden shadow-xl shadow-late-night-purple/20">
              <div className="relative z-10">
                <h3 className="font-bold text-xl mb-1">Want to see who likes you?</h3>
                <p className="text-sm text-white/70 mb-6 italic">Unlock all for 100 CrushCoins</p>
                <button className="bg-campus-amber text-white px-8 py-3 rounded-full font-bold text-sm shadow-lg shadow-campus-amber/20">
                  Boost Your Vibe ⭐
                </button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
             <div className="flex items-center gap-4 p-4 bg-white rounded-[32px] border border-white shadow-bento hover:bg-muted/5 transition-all cursor-pointer">
                <div className="w-16 h-16 rounded-[20px] overflow-hidden bg-muted/10 relative shrink-0">
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                </div>
                <div className="flex-1">
                   <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-lg text-dark">Ananya</h4>
                      <span className="text-[10px] font-bold text-muted uppercase tracking-widest">12:30 PM</span>
                   </div>
                   <p className="text-sm text-crush-pink font-semibold">You matched! Start with a "Hi" 💖</p>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
