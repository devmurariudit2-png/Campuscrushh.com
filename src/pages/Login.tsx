import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { googleProvider, auth, db, isAllowedDomain } from '../lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setProfile } = useAuthStore();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      if (!user.email || !isAllowedDomain(user.email)) {
        await auth.signOut();
        toast.error('Only elite campus emails (.ac.in / .edu.in) are allowed for now! 🎓');
        return;
      }

      // Check if profile exists
      const profileDoc = await getDoc(doc(db, 'users', user.uid));
      if (profileDoc.exists()) {
        setProfile(profileDoc.data());
        navigate('/discover');
      } else {
        navigate('/onboarding');
      }
    } catch (error) {
      console.error(error);
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center p-8 bg-off-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-crush-pink/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-campus-amber/5 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10"
      >
        <div className="w-24 h-24 bg-crush-pink rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-xl rotate-12">
          <span className="text-white text-5xl font-bold">C</span>
        </div>
        <h1 className="text-5xl font-bold text-dark mb-4 tracking-tighter">CampusCrush</h1>
        <p className="text-muted text-lg mb-12 italic max-w-[280px] mx-auto">
          "Same campus, different story."
        </p>

        <button 
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-crush-pink text-white py-4 px-8 rounded-full font-bold text-lg pill-shadow shadow-crush-pink/20 flex items-center justify-center gap-3 transition-transform active:scale-95 disabled:opacity-50 mb-4"
        >
          {loading ? 'Entering campus...' : (
            <>
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5" />
              Sign in with Google
            </>
          )}
        </button>

        <button 
          onClick={() => {
            useAuthStore.getState().loginAsDemo();
            navigate('/discover');
            toast.success('Browsing in Demo Mode 🕵️');
          }}
          className="w-full bg-white text-muted py-4 px-8 rounded-full font-bold text-lg border border-muted/10 hover:bg-muted/5 transition-transform active:scale-95"
        >
          Try Demo Mode
        </button>
        
        <p className="mt-8 text-xs text-muted font-medium uppercase tracking-widest opacity-60">
          Exclusive to PDEU, DAIICT, IIIT-GN & more
        </p>
      </motion.div>
    </div>
  );
}
