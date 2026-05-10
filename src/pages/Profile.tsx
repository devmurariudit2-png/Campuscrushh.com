import { useAuthStore } from '../store/useAuthStore';
import { auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { Settings, PenBox, Shield, Ghost, Coins, LogOut, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

export default function Profile() {
  const { profile, user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.signOut();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-off-white pb-20">
      {/* Hero Section */}
      <div className="relative h-64 w-full">
        <img 
          src={profile.photoUrls[0] || 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=800'} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
          <h1 className="text-3xl font-bold">{profile.displayName}, {profile.age}</h1>
          <p className="opacity-90">{profile.college} • {profile.department}</p>
        </div>
        <button className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-2 rounded-full text-white">
          <PenBox size={20} />
        </button>
      </div>

      {/* Stats Row */}
      <div className="px-6 -mt-12 mb-8">
        <div className="bg-white rounded-[32px] p-8 flex justify-around shadow-bento border border-white">
          <div className="text-center">
            <span className="block text-3xl font-black text-crush-pink leading-none mb-1">12</span>
            <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-muted">Crushes</span>
          </div>
          <div className="w-px h-10 bg-muted/10 self-center" />
          <div className="text-center">
            <span className="block text-3xl font-black text-crush-pink leading-none mb-1">4</span>
            <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-muted">Matches</span>
          </div>
          <div className="w-px h-10 bg-muted/10 self-center" />
          <div className="text-center">
            <span className="block text-3xl font-black text-campus-amber leading-none mb-1">{profile.crushCoins}</span>
            <span className="text-[10px] uppercase font-bold tracking-[0.1em] text-muted">Coins</span>
          </div>
        </div>
      </div>

      {/* Menu / Settings */}
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
           <button className="bg-white p-6 rounded-[32px] shadow-bento border border-white flex flex-col gap-4 text-left">
              <div className="bg-campus-amber/10 p-3 rounded-2xl text-campus-amber w-fit"><Coins size={24} /></div>
              <span className="font-bold text-dark leading-tight">CrushCoins Wallet</span>
           </button>
           <button className="bg-white p-6 rounded-[32px] shadow-bento border border-white flex flex-col gap-4 text-left relative overflow-hidden">
              <div className="bg-crush-pink/10 p-3 rounded-2xl text-crush-pink w-fit"><Ghost size={24} /></div>
              <span className="font-bold text-dark leading-tight">Ghost Mode</span>
              <div className={`mt-auto w-10 h-5 rounded-full relative transition-colors ${profile.ghostMode ? 'bg-crush-pink' : 'bg-muted/20'}`}>
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${profile.ghostMode ? 'left-5.5' : 'left-0.5'}`} />
              </div>
           </button>
        </div>

        <button className="w-full bg-white p-6 rounded-[32px] shadow-bento border border-white flex items-center justify-between group">
           <div className="flex items-center gap-4">
              <div className="bg-late-night-purple/10 p-3 rounded-2xl text-late-night-purple transition-colors group-hover:bg-late-night-purple group-hover:text-white"><Shield size={24} /></div>
              <div className="text-left">
                <span className="font-bold text-dark block leading-none mb-1">Safe Meet 🛡️</span>
                <span className="text-[10px] text-muted font-bold uppercase tracking-wider">Trusted contacts</span>
              </div>
           </div>
           <ChevronRight size={20} className="text-muted" />
        </button>

        <button 
          onClick={handleLogout}
          className="w-full bg-white/50 p-6 rounded-[32px] border border-muted/5 flex items-center justify-center gap-3 font-bold text-muted hover:text-red-500 hover:bg-red-50 transition-all active:scale-95"
        >
          <LogOut size={20} /> Logout Account
        </button>
        
        <div className="text-center pt-8">
           <div className="inline-block px-4 py-2 bg-muted/5 rounded-full">
            <p className="text-[10px] text-muted font-black uppercase tracking-[0.3em]">
              CampusCrush v1.0.4
            </p>
           </div>
        </div>
      </div>
    </div>
  );
}
