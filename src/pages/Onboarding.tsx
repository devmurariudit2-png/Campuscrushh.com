import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuthStore } from '../store/useAuthStore';
import { db, isAllowedDomain } from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Upload, X } from 'lucide-react';
import { toast } from 'sonner';

const STEPS = [
  'College',
  'Basics',
  'Photos',
  'Prompts',
  'Preferences'
];

export default function Onboarding() {
  const { user, setProfile } = useAuthStore();
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    displayName: '',
    age: 18,
    gender: 'Woman',
    interestedIn: 'Men',
    yearOfStudy: 1,
    department: '',
    college: '',
    photoUrls: [] as string[],
    prompts: [] as { question: string; answer: string }[],
    ghostMode: false,
    discoveryRange: 'College',
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 5));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    if (!user) return;
    try {
      const profile = {
        ...formData,
        email: user.email,
        crushCoins: 20, // Initial coins
        isVerified: false,
        isBanned: false,
        spotlightOptIn: true,
        lastActive: serverTimestamp(),
        createdAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'users', user.uid), profile);
      setProfile(profile);
      toast.success('Welcome to CampusCrush! 💖');
      navigate('/discover');
    } catch (err) {
      toast.error('Failed to save profile. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-off-white p-6 pt-12 flex flex-col">
      {/* Progress Bar */}
      <div className="flex gap-2 mb-12">
        {STEPS.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 flex-1 rounded-full transition-colors ${i + 1 <= step ? 'bg-crush-pink' : 'bg-muted/20'}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="flex-1 flex flex-col"
        >
          {step === 1 && (
            <div className="flex flex-col flex-1">
              <h2 className="text-3xl font-bold mb-2">Welcome to CampusCrush</h2>
              <p className="text-muted mb-8">We've auto-detected your college based on your email domain.</p>
              <div className="bg-rose-tint p-6 rounded-3xl border border-crush-pink/10 mb-8">
                <span className="text-xs uppercase tracking-widest text-crush-pink font-bold block mb-1">Your College</span>
                <span className="text-2xl font-semibold text-dark">
                  {user?.email?.split('@')[1].includes('pdpu') ? 'PDEU Gandhinagar' : 
                   user?.email?.split('@')[1].includes('daiict') ? 'DAIICT' : 'Elite University'}
                </span>
              </div>
              <p className="text-sm text-muted italic">Only students from this domain can access your campus feed.</p>
              <div className="mt-auto">
                <button onClick={nextStep} className="w-full bg-crush-pink text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 pill-shadow mb-8">
                  Get Started <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold mb-8">Tell us about you</h2>
              <div>
                <label className="block text-xs uppercase font-bold text-muted mb-2 tracking-widest">Display Name</label>
                <input 
                  type="text" 
                  value={formData.displayName}
                  onChange={e => setFormData({ ...formData, displayName: e.target.value })}
                  placeholder="The name they'll crush on..."
                  className="w-full bg-white px-6 py-4 rounded-2xl border border-muted/20 focus:border-crush-pink focus:outline-none text-lg"
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs uppercase font-bold text-muted mb-2 tracking-widest">Age</label>
                  <input 
                    type="number" 
                    value={formData.age}
                    onChange={e => setFormData({ ...formData, age: parseInt(e.target.value) })}
                    className="w-full bg-white px-6 py-4 rounded-2xl border border-muted/20 focus:border-crush-pink focus:outline-none text-lg"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs uppercase font-bold text-muted mb-2 tracking-widest">Year</label>
                  <select 
                    value={formData.yearOfStudy}
                    onChange={e => setFormData({ ...formData, yearOfStudy: parseInt(e.target.value) })}
                    className="w-full bg-white px-6 py-4 rounded-2xl border border-muted/20 focus:border-crush-pink focus:outline-none text-lg"
                  >
                    {[1, 2, 3, 4, 5].map(y => <option key={y} value={y}>{y}{y === 1 ? 'st' : y === 2 ? 'nd' : y === 3 ? 'rd' : 'th'} Year</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase font-bold text-muted mb-2 tracking-widest">Department</label>
                <input 
                  type="text" 
                  placeholder="CS, Design, Humanities..."
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  className="w-full bg-white px-6 py-4 rounded-2xl border border-muted/20 focus:border-crush-pink focus:outline-none text-lg"
                />
              </div>
              <div className="flex gap-4 mt-8">
                <button onClick={prevStep} className="flex-1 bg-muted/10 text-dark py-4 rounded-full font-bold">Back</button>
                <button 
                  onClick={nextStep} 
                  disabled={!formData.displayName || !formData.department}
                  className="flex-[2] bg-crush-pink text-white py-4 rounded-full font-bold pill-shadow disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold mb-4">Your best shots</h2>
              <p className="text-muted mb-6">Upload 2-6 photos. Hinge style: first one is your hero.</p>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-3 aspect-[4/5] bg-muted/10 rounded-3xl border-2 border-dashed border-muted/40 flex flex-col items-center justify-center relative overflow-hidden group">
                  {formData.photoUrls[0] ? (
                    <img src={formData.photoUrls[0]} className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <Upload className="text-muted mb-2" />
                      <span className="text-sm font-medium text-muted">Hero Photo</span>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          // In real app, upload to R2/Storage. Here we use object URL
                          const url = URL.createObjectURL(file);
                          setFormData(prev => ({ ...prev, photoUrls: [url, ...prev.photoUrls.slice(1)] }));
                        }
                      }} />
                    </>
                  )}
                </div>
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="aspect-square bg-muted/10 rounded-2xl border-2 border-dashed border-muted/40 flex items-center justify-center relative overflow-hidden">
                    {formData.photoUrls[i] ? (
                      <img src={formData.photoUrls[i]} className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Upload size={16} className="text-muted" />
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const url = URL.createObjectURL(file);
                            const newPhotos = [...formData.photoUrls];
                            newPhotos[i] = url;
                            setFormData(prev => ({ ...prev, photoUrls: newPhotos }));
                          }
                        }} />
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-auto py-8">
                <button onClick={prevStep} className="flex-1 bg-muted/10 text-dark py-4 rounded-full font-bold">Back</button>
                <button 
                  onClick={nextStep}
                  disabled={formData.photoUrls.filter(Boolean).length < 2}
                  className="flex-[2] bg-crush-pink text-white py-4 rounded-full font-bold pill-shadow disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold mb-2">Vibe Prompts</h2>
              <p className="text-muted mb-8">Pick 3 questions to break the ice.</p>
              
              <div className="space-y-4">
                {[0, 1, 2].map(i => (
                  <div key={i} className="bg-white p-6 rounded-3xl border border-muted/20 hinge-card-shadow">
                    <select 
                      className="w-full text-crush-pink font-semibold bg-transparent border-none focus:outline-none mb-3 text-lg"
                      value={formData.prompts[i]?.question || ''}
                      onChange={(e) => {
                        const newPrompts = [...formData.prompts];
                        newPrompts[i] = { ...newPrompts[i], question: e.target.value };
                        setFormData({ ...formData, prompts: newPrompts });
                      }}
                    >
                      <option value="">Select a prompt...</option>
                      <option value="Hot take about canteen food:">Hot take about canteen food:</option>
                      <option value="My department in 3 words:">My department in 3 words:</option>
                      <option value="3AM canteen or sunrise run?">3AM canteen or sunrise run?</option>
                      <option value="The library is a myth because:">The library is a myth because:</option>
                      <option value="My GPA vs my vibe:">My GPA vs my vibe:</option>
                    </select>
                    <textarea 
                      placeholder="Type your answer here..."
                      className="w-full bg-muted/5 p-4 rounded-xl border-none focus:ring-1 focus:ring-crush-pink focus:outline-none text-dark min-h-[80px]"
                      value={formData.prompts[i]?.answer || ''}
                      onChange={(e) => {
                        const newPrompts = [...formData.prompts];
                        newPrompts[i] = { ...newPrompts[i], answer: e.target.value };
                        setFormData({ ...formData, prompts: newPrompts });
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-auto py-8">
                <button onClick={prevStep} className="flex-1 bg-muted/10 text-dark py-4 rounded-full font-bold">Back</button>
                <button 
                  onClick={nextStep}
                  disabled={formData.prompts.filter(p => p.question && p.answer).length < 3}
                  className="flex-[2] bg-crush-pink text-white py-4 rounded-full font-bold pill-shadow disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-4">Last bits...</h2>
              
              <div className="bg-white p-6 rounded-3xl border border-muted/20 hinge-card-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Ghost Mode 👻</h3>
                    <p className="text-sm text-muted">Hide from your department mates.</p>
                  </div>
                  <button 
                    onClick={() => setFormData({ ...formData, ghostMode: !formData.ghostMode })}
                    className={`w-14 h-8 rounded-full transition-colors relative ${formData.ghostMode ? 'bg-crush-pink' : 'bg-muted/30'}`}
                  >
                    <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${formData.ghostMode ? 'left-7' : 'left-1'}`} />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-bold text-muted mb-4 tracking-widest">Discovery Range</label>
                <div className="grid grid-cols-2 gap-4">
                  {['My College', 'Gandhinagar'].map(range => (
                    <button 
                      key={range}
                      onClick={() => setFormData({ ...formData, discoveryRange: range })}
                      className={`py-4 rounded-2xl font-bold border-2 transition-all ${formData.discoveryRange === range ? 'border-crush-pink bg-rose-tint text-crush-pink' : 'border-muted/10 bg-white text-muted'}`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-auto py-8">
                <button onClick={prevStep} className="flex-1 bg-muted/10 text-dark py-4 rounded-full font-bold">Back</button>
                <button 
                  onClick={handleSubmit}
                  className="flex-[2] bg-crush-pink text-white py-4 rounded-full font-bold pill-shadow"
                >
                  Let's Go! 💖
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
