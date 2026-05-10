import { useState, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { collection, getDocs, query, where, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import ProfileCard from '../components/discover/ProfileCard';
import { useAuthStore } from '../store/useAuthStore';
import { Coins, Filter, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

const MOCK_PROFILES = [
  {
    id: 'mock1',
    displayName: 'Ananya',
    age: 20,
    college: 'PDEU Gandhinagar',
    department: 'Design',
    bio: 'Looking for someone to share 3am chai with.',
    photoUrls: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800'
    ],
    prompts: [
      { question: 'Hot take about canteen food:', answer: 'The library is actually the best place to eat.' },
      { question: '3AM canteen or sunrise run?', answer: 'Canteen. Always canteen.' }
    ],
    isVerified: true
  },
  {
    id: 'mock2',
    displayName: 'Rahul',
    age: 21,
    college: 'DAIICT',
    department: 'CS',
    bio: 'Bugs and bytes.',
    photoUrls: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800'
    ],
    prompts: [
      { question: 'My department in 3 words:', answer: 'Sleep is optional.' },
      { question: 'My GPA vs my vibe:', answer: 'One is high, one is crying.' }
    ],
    isVerified: false
  }
];

export default function Discover() {
  const { profile } = useAuthStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const { data: profiles, isLoading } = useQuery({
    queryKey: ['feed'],
    queryFn: async () => {
      // In real app, fetch from Firestore with filters
      // const q = query(collection(db, 'users'), limit(10));
      // const snapshot = await getDocs(q);
      // return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      return MOCK_PROFILES;
    }
  });

  const handleLike = (reactedToType?: string, reactedToId?: string) => {
    toast.success(`Sent a Crush to ${profiles?.[currentIndex]?.displayName}! ❤️`);
    setCurrentIndex(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handlePass = () => {
    setCurrentIndex(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (isLoading) return <div className="p-6">Crunching profiles...</div>;

  if (!profiles || currentIndex >= profiles.length) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center bg-off-white">
        <div className="bg-rose-tint p-8 rounded-full mb-6">
          <Sparkles size={48} className="text-crush-pink" />
        </div>
        <h2 className="text-2xl font-bold mb-2">You've seen everyone!</h2>
        <p className="text-muted mb-8 italic">"Maybe it's time to actually go to the library?"</p>
        <button 
          onClick={() => setCurrentIndex(0)}
          className="bg-crush-pink text-white px-8 py-3 rounded-full font-bold pill-shadow transition-transform active:scale-95"
        >
          Reload Feed
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Top Bar */}
      <header className="sticky top-0 left-0 right-0 bg-off-white/80 backdrop-blur-md z-40 px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-crush-pink rounded-xl flex items-center justify-center shadow-lg shadow-crush-pink/20">
            <span className="text-white font-bold text-2xl">C</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-extrabold tracking-tight leading-none">CampusCrush</h1>
            <p className="text-[10px] uppercase tracking-widest font-semibold text-crush-pink">Elite University Network</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-4 py-2 rounded-full border border-crush-pink/10 flex items-center gap-2 shadow-sm">
            <div className="w-5 h-5 bg-campus-amber rounded-full flex items-center justify-center text-[10px] font-bold text-white leading-none">C</div>
            <span className="font-bold text-sm text-dark">{profile?.crushCoins || 0}</span>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={profiles[currentIndex].id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          <ProfileCard 
            user={profiles[currentIndex]} 
            onLike={handleLike} 
            onPass={handlePass} 
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
