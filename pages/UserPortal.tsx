import React, { useState, useRef, useEffect } from 'react';
import { ayurscan as apiAyurScan, fileToBase64, storage, activateRoutine as apiActivateRoutine, chat as apiChat } from '../api';
import { View, ScanResult } from '../types';
import { Card, Button, Badge, cn } from '../components/UI';
import { MOCK_REMEDY } from '../constants';
import { 
  Camera, 
  Leaf, 
  Sun, 
  Moon, 
  Clock, 
  AlertCircle,
  Send,
  Sparkles,
  ChevronRight,
  Scan,
  Flower
} from 'lucide-react';

interface UserPortalProps {
  currentView: View;
  onNavigate: (view: View) => void;
  setScanResult: (result: ScanResult | null) => void;
  scanResult: ScanResult | null;
}

// --- DASHBOARD ---
const UserDashboard: React.FC<{ onNavigate: (view: View) => void }> = ({ onNavigate }) => (
  <>
    <header className="mb-10 text-center md:text-left relative">
      <div className="absolute -top-6 -left-6 text-6xl opacity-10 font-serif text-ojas-rose pointer-events-none">Namaste</div>
      <h2 className="text-5xl font-serif text-ojas-dark mb-3 italic">Welcome, <span className="text-ojas-rose not-italic">Priya</span></h2>
      <p className="text-xl text-ojas-olive font-serif italic">The moon is waxing. It is a good time for nourishment.</p>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Hero Card - Art Style */}
      <div className="md:col-span-2 group cursor-pointer" onClick={() => onNavigate(View.USER_REMEDY)}>
        <div className="relative h-80 rounded-sm overflow-hidden border-8 border-white shadow-lg rotate-1 transition-transform duration-500 group-hover:rotate-0">
          <img 
            src="https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=2500&auto=format&fit=crop" 
            alt="Vintage Flowers" 
            className="absolute inset-0 w-full h-full object-cover filter sepia-[0.3] contrast-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ojas-dark/90 via-transparent to-transparent opacity-90" />
          
          <div className="absolute bottom-0 left-0 p-8 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm border border-white/30 text-xs tracking-widest uppercase font-sans">Daily Ritual</span>
            </div>
            <h3 className="text-4xl font-serif mb-2 text-ojas-gold italic">Pacifying Pitta</h3>
            <p className="font-sans text-sm opacity-90 max-w-md leading-relaxed">
              Cooling mint and fennel tea to balance the midday heat. Click to view your full botanical timeline.
            </p>
          </div>
        </div>
      </div>

      {/* Routine Summary - Paper Note Style */}
      <Card className="bg-[#fefcf8] rotate-[-1deg] border-l-4 border-l-ojas-gold flex flex-col justify-between relative">
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-ojas-paper to-transparent transform translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-l border-ojas-sage/20 opacity-50"></div>
        <div>
          <h4 className="text-2xl font-serif text-ojas-dark mb-6 flex items-center gap-2 border-b border-dashed border-ojas-sage/30 pb-2">
            <Clock className="w-5 h-5 text-ojas-rose" /> Coming Up
          </h4>
          <div className="space-y-6">
            <div className="flex items-start gap-4 group">
              <div className="mt-1"><Sun className="w-5 h-5 text-amber-500" /></div>
              <div>
                <p className="text-xl font-serif text-ojas-dark group-hover:text-ojas-rose transition-colors">Afternoon Tea</p>
                <p className="text-sm font-sans text-ojas-olive italic">03:00 PM • Fennel & Rose</p>
              </div>
            </div>
            <div className="flex items-start gap-4 group opacity-70">
              <div className="mt-1"><Moon className="w-5 h-5 text-indigo-400" /></div>
              <div>
                <p className="text-xl font-serif text-ojas-dark">Evening Rest</p>
                <p className="text-sm font-sans text-ojas-olive italic">08:30 PM • Trataka</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-auto pt-6 text-center">
            <span className="text-xs text-ojas-olive uppercase tracking-widest border-t border-ojas-sage/20 pt-2 block w-1/2 mx-auto">Your Rhythm</span>
        </div>
      </Card>

      {/* Scan CTA - Vintage Label Style */}
      <div className="md:col-span-3 bg-white border-2 border-ojas-rose/20 p-1 rounded-lg">
        <div className="bg-ojas-paper border border-dashed border-ojas-rose/30 p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <div className="w-24 h-24 rounded-full bg-ojas-rose/10 flex items-center justify-center border-2 border-ojas-rose/20 relative">
               <Scan className="w-10 h-10 text-ojas-rose" />
               <div className="absolute -inset-2 border border-dashed border-ojas-rose/40 rounded-full animate-spin-slow"></div>
            </div>
            <div>
              <h3 className="text-3xl font-serif text-ojas-dark">Consult the Apothecary</h3>
              <p className="text-ojas-olive font-serif italic text-lg mt-1">Identify herbs or analyze skin imbalances with AI.</p>
            </div>
          </div>
          <Button onClick={() => onNavigate(View.USER_SCAN)} variant="primary" className="px-10 py-4 shadow-lg shadow-ojas-rose/20">
            Open Scanner
          </Button>
        </div>
      </div>
    </div>
  </>
);

// --- SCAN PAGE ---
const AyurScan: React.FC<{ onResult: (res: ScanResult) => void }> = ({ onResult }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File) => {
    setIsAnalyzing(true);
    try {
      const userId = storage.getUserId() || 'guest';
      const imageBase64 = await fileToBase64(file);
      const resp = await apiAyurScan({
        userId,
        conditionMode: 'scalp',
        imageBase64
      });
      // Save remedy for later activation
      storage.saveRemedy(resp.remedy);
      onResult({
        condition: resp.interpretation || 'Observed Pattern',
        interpretation: resp.interpretation || 'Pattern detected',
        remedyId: 'latest',
        confidence: 0.9
      });
    } catch (err) {
      console.error(err);
      alert('Scan failed. Please try another image.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto text-center py-12">
      <div className="mb-8 inline-block">
        <div className="w-16 h-1 border-t-2 border-b-2 border-ojas-rose mb-2 mx-auto"></div>
        <h2 className="text-4xl font-serif text-ojas-dark">Ayurvedic Vision</h2>
        <div className="w-16 h-1 border-t-2 border-b-2 border-ojas-rose mt-2 mx-auto"></div>
      </div>
      <p className="text-ojas-olive text-xl font-serif italic mb-12">"Show me your nature, and I shall tell you your balance."</p>

      {isAnalyzing ? (
        <Card className="h-96 flex flex-col items-center justify-center space-y-8 bg-white/80 border-ojas-gold">
          <div className="relative">
            <div className="w-32 h-32 rounded-full border-4 border-dotted border-ojas-rose animate-spin-slow" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-ojas-gold animate-pulse" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-ojas-dark">Consulting Ancient Texts...</h3>
            <p className="text-ojas-olive font-serif italic">Analyzing qualities (Gunas)</p>
          </div>
        </Card>
      ) : (
        <div 
          className={cn(
            "relative h-96 border-4 border-dashed rounded-lg transition-all duration-300 flex flex-col items-center justify-center p-8 bg-[#fefefe]",
            dragActive ? "border-ojas-rose bg-ojas-rose/5" : "border-ojas-sage/40 hover:border-ojas-rose/50"
          )}
        >
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-50 pointer-events-none"></div>
          <input 
            type="file" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
            onChange={(e) => e.target.files && handleFile(e.target.files[0])}
            accept="image/*"
          />
          
          <div className="w-24 h-24 mb-6 relative">
             <div className="absolute inset-0 bg-ojas-olive/10 rounded-full blur-xl"></div>
             <Camera className="w-full h-full text-ojas-dark relative z-10 p-4" strokeWidth={1} />
          </div>
          
          <h3 className="text-3xl font-serif text-ojas-dark mb-3">Capture or Upload</h3>
          <p className="text-ojas-olive font-serif italic text-lg max-w-sm">
            Botanicals, Skin Texture, or Ingredients
          </p>
        </div>
      )}
    </div>
  );
};

// --- RESULTS & REMEDY ---
const ResultsAndRemedy: React.FC<{ result: ScanResult | null, onViewRemedy: () => void }> = ({ result, onViewRemedy }) => {
  if (!result) return null;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Decorative Header */}
      <div className="text-center mb-16 relative">
        <Flower className="w-12 h-12 text-ojas-rose mx-auto mb-4 opacity-80" />
        <h2 className="text-5xl font-serif text-ojas-dark mb-4">{result.condition}</h2>
        <div className="w-24 h-1 bg-ojas-gold mx-auto mb-6"></div>
        <p className="text-2xl text-ojas-olive font-serif italic max-w-2xl mx-auto leading-relaxed">
          "{result.interpretation}"
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <Card className="bg-[#fffbf0] border-amber-200 rotate-1">
          <div className="flex items-start gap-5">
             <AlertCircle className="w-8 h-8 text-amber-600 mt-1" strokeWidth={1.5} />
             <div>
                <h3 className="text-2xl font-serif text-amber-900 mb-3">The Imbalance</h3>
                <p className="text-amber-800/80 font-serif leading-relaxed text-lg">
                  Heat (Pitta) is rising, drying out the moisture (Kapha). The body is asking for cooling, grounding energy.
                </p>
             </div>
          </div>
        </Card>

        <Card className="bg-[#f0fff4] border-emerald-200 -rotate-1">
          <div className="flex items-start gap-5">
             <Leaf className="w-8 h-8 text-emerald-600 mt-1" strokeWidth={1.5} />
             <div>
                <h3 className="text-2xl font-serif text-emerald-900 mb-3">The Path</h3>
                <p className="text-emerald-800/80 font-serif leading-relaxed text-lg">
                  We introduce "Sheetal" (Cooling) qualities through sweet, bitter, and astringent tastes.
                </p>
             </div>
          </div>
        </Card>
      </div>

      <div className="flex justify-center">
        <Button onClick={onViewRemedy} variant="primary" className="px-12 py-5 text-xl shadow-xl shadow-ojas-rose/20">
          Reveal The Remedy <ChevronRight className="w-6 h-6 ml-2" />
        </Button>
      </div>
    </div>
  );
};

const RemedyTimeline: React.FC = () => {
  const saved = storage.getRemedy();
  const remedy = saved ? {
    id: 'latest',
    title: saved.title || 'Personalized Routine',
    condition: '',
    description: saved.description || 'Your personalized daily routine.',
    ingredients: saved.ingredients || [],
    timeline: (saved.timeline || []).map((s: any) => ({
      time: `${s.time}`,
      action: s.action,
      duration: s.duration || undefined
    }))
  } : MOCK_REMEDY;

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-12 text-center">
        <Badge variant="default" className="mb-4">Personalized Protocol</Badge>
        <h2 className="text-5xl font-serif text-ojas-dark mb-4">{remedy.title}</h2>
        <p className="text-xl text-ojas-olive font-serif italic max-w-2xl mx-auto">{remedy.description}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Ingredient List - Receipt Style */}
        <div className="lg:col-span-4">
          <div className="bg-white p-6 border-t-8 border-ojas-rose shadow-sm relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-ojas-paper border border-ojas-rose"></div>
            <h3 className="text-center font-serif text-2xl text-ojas-dark mb-6 tracking-widest border-b border-dashed border-ojas-sage/30 pb-4">INGREDIENTS</h3>
            <ul className="space-y-4">
              {remedy.ingredients.map((ing, i) => (
                <li key={i} className="flex items-center justify-between text-lg font-serif text-ojas-dark">
                  <span>{ing}</span>
                  <Leaf className="w-4 h-4 text-ojas-olive" />
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-dashed border-ojas-sage/30">
               <p className="text-sm font-sans text-ojas-olive italic text-center">
                 "If Sandalwood is scarce, pure Aloe serves the spirit well."
               </p>
            </div>
            {/* Jagged bottom edge simulation */}
            <div className="h-4 bg-[url('https://www.transparenttextures.com/patterns/zigzag.png')] absolute -bottom-4 left-0 w-full opacity-20"></div>
          </div>
        </div>

        {/* Timeline - Storybook Style */}
        <div className="lg:col-span-8">
           <div className="relative border-l-2 border-ojas-rose/30 ml-8 space-y-12 py-4">
             {remedy.timeline.map((step, idx) => (
               <div key={idx} className="relative pl-12">
                 {/* Icon Node */}
                 <div className="absolute -left-5 top-0 w-10 h-10 rounded-full bg-ojas-paper border-2 border-ojas-rose flex items-center justify-center z-10">
                    {idx === 0 || idx === 1 ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-indigo-400" />}
                 </div>
                 
                 <div className="group">
                   <span className="text-sm font-sans font-bold text-ojas-rose tracking-widest uppercase mb-1 block">{step.time}</span>
                   <h4 className="text-3xl font-serif text-ojas-dark mb-2 group-hover:text-ojas-rose transition-colors cursor-default">{step.action}</h4>
                   {step.duration && <span className="inline-block px-3 py-1 bg-ojas-sage/10 text-ojas-dark text-sm font-sans rounded-full">{step.duration}</span>}
                 </div>
               </div>
             ))}
           </div>
           
           <div className="mt-12 ml-12">
             <Button className="w-full py-4 text-xl bg-ojas-dark text-white hover:bg-ojas-rose border-none"
               onClick={async () => {
                 try {
                   const userId = storage.getUserId() || 'guest';
                   const res = await apiActivateRoutine(userId, saved || remedy);
                   alert(`Routine activated. Schedule: ${res.scheduleId || 'created'}`);
                 } catch (err) {
                   console.error(err);
                   alert('Failed to activate routine.');
                 }
               }}
             >Begin Routine</Button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- CHAT ---
const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user'|'ai', text: string}[]>([
    {role: 'ai', text: 'Namaste. I am your guide to ancient wisdom. What seeks balance today?'}
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, {role: 'user', text: input}]);
    setInput('');
    setIsTyping(true);

    (async () => {
      try {
        const userId = storage.getUserId() || 'guest';
        const res = await apiChat(userId, input);
        setMessages(prev => [...prev, {role: 'ai', text: res.reply}]);
      } catch (err) {
        console.error(err);
        setMessages(prev => [...prev, {role: 'ai', text: 'Unable to answer right now. Please try again.'}]);
      } finally {
        setIsTyping(false);
      }
    })();
  };

  return (
    <div className="max-w-3xl mx-auto h-[600px] flex flex-col relative">
      <div className="absolute inset-0 border-8 border-double border-ojas-sage/20 pointer-events-none rounded-lg z-20"></div>
      
      <div className="flex-1 bg-white p-8 overflow-y-auto shadow-inner rounded-t-lg" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={cn("mb-6 flex", m.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[80%] p-6 text-lg font-serif leading-relaxed shadow-sm border relative",
              m.role === 'user' 
                ? "bg-ojas-rose/10 border-ojas-rose/20 text-ojas-dark rounded-t-xl rounded-bl-xl" 
                : "bg-[#f9f9f9] border-gray-100 text-ojas-dark rounded-t-xl rounded-br-xl"
            )}>
              {m.text}
              {/* Little triangle tail */}
              <div className={cn("absolute bottom-0 w-4 h-4 transform rotate-45 border-b border-r", 
                 m.role === 'user' ? "-right-2 bg-ojas-rose/10 border-ojas-rose/20" : "-left-2 bg-[#f9f9f9] border-gray-100"
              )}></div>
            </div>
          </div>
        ))}
        {isTyping && <div className="text-ojas-olive italic pl-4 animate-pulse">The guide is consulting the texts...</div>}
      </div>

      <div className="p-4 bg-ojas-paper border-t border-ojas-sage/20 rounded-b-lg">
         <div className="flex gap-4">
           <input 
             className="flex-1 bg-white border border-ojas-sage/30 p-4 font-serif text-lg focus:outline-none focus:border-ojas-rose"
             placeholder="Write your query here..."
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={(e) => e.key === 'Enter' && handleSend()}
           />
           <button onClick={handleSend} className="px-6 bg-ojas-rose text-white font-serif hover:bg-ojas-dark transition-colors">
             <Send className="w-6 h-6" />
           </button>
         </div>
      </div>
    </div>
  );
};

export const UserPortal: React.FC<UserPortalProps> = ({ currentView, onNavigate, scanResult, setScanResult }) => {
  switch (currentView) {
    case View.USER_DASHBOARD: return <UserDashboard onNavigate={onNavigate} />;
    case View.USER_SCAN: return <AyurScan onResult={(res) => { setScanResult(res); onNavigate(View.USER_RESULTS); }} />;
    case View.USER_RESULTS: return <ResultsAndRemedy result={scanResult} onViewRemedy={() => onNavigate(View.USER_REMEDY)} />;
    case View.USER_REMEDY: return <RemedyTimeline />;
    case View.USER_CHAT: return <ChatAssistant />;
    default: return <UserDashboard onNavigate={onNavigate} />;
  }
};
