import { create } from 'zustand';
import { User } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

interface AuthState {
  user: User | null | { uid: string; email: string; displayName: string };
  profile: any | null;
  loading: boolean;
  initialized: boolean;
  setUser: (user: any) => void;
  setProfile: (profile: any) => void;
  init: () => void;
  loginAsDemo: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  loading: true,
  initialized: false,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  loginAsDemo: () => {
    const demoUser = {
      uid: 'demo-user-123',
      email: 'demo@pdpu.ac.in',
      displayName: 'Demo User',
    };
    const demoProfile = {
      displayName: 'Demo Sky',
      age: 22,
      college: 'PDEU Gandhinagar',
      department: 'Design',
      bio: 'Just here for the demo vibe! ✨',
      photoUrls: [
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800'
      ],
      prompts: [
        { question: 'Hot take about canteen food:', answer: 'The samosas are actually hidden gems.' },
        { question: 'My GPA vs my vibe:', answer: 'My vibe is definitely on the Dean list.' }
      ],
      crushCoins: 100,
      isVerified: true,
      ghostMode: false,
    };
    set({ user: demoUser as any, profile: demoProfile, loading: false, initialized: true });
  },
  init: () => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        const profileDoc = await getDoc(doc(db, 'users', user.uid));
        set({ user, profile: profileDoc.exists() ? profileDoc.data() : null, loading: false, initialized: true });
      } else {
        set({ user: null, profile: null, loading: false, initialized: true });
      }
    });
  },
}));
