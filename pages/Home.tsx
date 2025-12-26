import React from 'react';
import { View } from '../types';
import { Button } from '../components/UI';
import { Flower, Leaf, Scan, Sparkles, ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: View) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen text-ojas-dark font-sans selection:bg-ojas-rose selection:text-white overflow-x-hidden bg-white/60">
        {/* Nav */}
        <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto relative z-20">
            <div className="flex items-center gap-2">
                 <div className="w-10 h-10 bg-ojas-rose/10 rounded-full flex items-center justify-center border border-dashed border-ojas-rose">
                    <Flower className="w-6 h-6 text-ojas-rose" strokeWidth={1.5} />
                 </div>
                 <span className="text-2xl font-serif tracking-tight font-bold text-ojas-dark">OJAS.AI</span>
            </div>
            <div className="flex gap-4 items-center">
                 <button onClick={() => onNavigate(View.LOGIN)} className="font-serif text-lg text-ojas-olive hover:text-ojas-rose transition-colors underline decoration-dotted underline-offset-4 hidden sm:block">Sign In</button>
                 <Button onClick={() => onNavigate(View.LOGIN)} className="shadow-lg shadow-ojas-rose/10">Join the Circle</Button>
            </div>
        </nav>

        {/* Hero */}
        <header className="relative py-20 md:py-32 px-6 text-center overflow-hidden">
             {/* Decorative Background Elements */}
             <div className="absolute top-0 left-0 w-96 h-96 bg-ojas-rose/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
             <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-ojas-olive/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
             
             {/* Vintage Border Frame */}
             <div className="absolute inset-4 border border-ojas-gold/30 rounded-3xl pointer-events-none m-4 md:m-8"></div>

             <div className="relative z-10 max-w-5xl mx-auto">
                 <div className="inline-block border border-ojas-gold rounded-full px-5 py-2 mb-8 bg-white/60 backdrop-blur-sm shadow-sm">
                     <span className="text-sm font-serif italic tracking-wider text-ojas-olive flex items-center gap-2">
                        <Sparkles className="w-3 h-3 text-ojas-gold" /> The Digital Apothecary
                     </span>
                 </div>
                 <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-8 text-ojas-dark leading-[0.85] tracking-tight">
                     Restore Your <br/>
                     <span className="italic text-ojas-rose relative inline-block">
                        Natural Rhythm
                        <span className="absolute -bottom-2 left-0 w-full h-1 bg-ojas-gold/30 rounded-full transform -rotate-1"></span>
                     </span>
                 </h1>
                 <p className="text-xl md:text-2xl font-serif text-ojas-olive mb-12 max-w-2xl mx-auto leading-relaxed">
                     Ancient Ayurvedic wisdom meets modern vision. <br className="hidden md:block"/>Scan your unique nature and receive handcrafted daily rituals.
                 </p>
                 <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                     <Button onClick={() => onNavigate(View.LOGIN)} className="text-xl px-12 py-5 shadow-xl shadow-ojas-rose/20 bg-ojas-rose hover:bg-ojas-dark border-none text-white">
                         Begin Your Journey
                     </Button>
                 </div>
                 <p className="text-sm italic text-ojas-sage mt-6 font-serif">Join 1,200+ seekers finding balance</p>
             </div>
             
             {/* Collage Image Strip */}
             <div className="mt-24 flex justify-center gap-6 md:gap-8 rotate-1 hover:rotate-0 transition-transform duration-700 ease-out max-w-5xl mx-auto px-4">
                 <div className="relative group">
                    <div className="absolute inset-0 bg-ojas-dark/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                    <img src="https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=400&auto=format&fit=crop" className="w-40 md:w-56 h-56 md:h-72 object-cover rounded-sm border-[6px] border-white shadow-lg filter sepia-[0.3] contrast-110 transform -rotate-2 group-hover:rotate-0 transition-transform duration-500" alt="Vintage Flower" />
                 </div>
                 <div className="relative group mt-8 md:mt-12">
                     <div className="absolute inset-0 bg-ojas-dark/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                     <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=400&auto=format&fit=crop" className="w-40 md:w-56 h-56 md:h-72 object-cover rounded-sm border-[6px] border-white shadow-lg filter sepia-[0.3] contrast-110 transform rotate-1 group-hover:rotate-0 transition-transform duration-500" alt="Herbs" />
                 </div>
                 <div className="relative group hidden sm:block">
                     <div className="absolute inset-0 bg-ojas-dark/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                     <img src="https://images.unsplash.com/photo-1606041008023-472dfb5e530f?q=80&w=400&auto=format&fit=crop" className="w-40 md:w-56 h-56 md:h-72 object-cover rounded-sm border-[6px] border-white shadow-lg filter sepia-[0.3] contrast-110 transform -rotate-1 group-hover:rotate-0 transition-transform duration-500" alt="Texture" />
                 </div>
             </div>
        </header>

        {/* Features - "The Collection" */}
        <section className="py-24 px-6 bg-[#fffbf0] relative border-t border-ojas-gold/20">
            {/* Paper Texture Overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-50 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <span className="text-ojas-rose text-sm font-bold tracking-[0.2em] uppercase mb-2 block">Our Offerings</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-ojas-dark mb-6">A Collection of Remedies</h2>
                    <div className="flex justify-center items-center gap-4 opacity-50">
                        <div className="h-px w-12 bg-ojas-gold"></div>
                        <Flower className="w-4 h-4 text-ojas-gold" />
                        <div className="h-px w-12 bg-ojas-gold"></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: Scan, title: "AyurScan AI", desc: "Show us your skin, tongue, or ingredients. We reveal their nature." },
                        { icon: Sparkles, title: "Daily Rituals", desc: "A personalized Dinacharya (routine) tuned to the sun and moon." },
                        { icon: Leaf, title: "Herbal Wisdom", desc: "An encyclopedia of remedies distilled from the ancient texts." }
                    ].map((feature, i) => (
                        <div key={i} className="group p-8 bg-white border border-ojas-sand shadow-sm hover:shadow-xl hover:border-ojas-rose/30 transition-all duration-500 relative overflow-hidden rounded-sm">
                             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-ojas-gold to-ojas-rose transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                             <div className="mb-6 inline-block p-4 bg-ojas-paper rounded-full group-hover:bg-ojas-rose/10 transition-colors duration-300">
                                <feature.icon className="w-8 h-8 text-ojas-rose" strokeWidth={1} />
                             </div>
                             <h3 className="text-2xl font-serif mb-3 text-ojas-dark group-hover:text-ojas-rose transition-colors">{feature.title}</h3>
                             <p className="text-lg font-serif text-ojas-olive italic leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="bg-ojas-dark text-ojas-paper py-20 px-6 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
                <Flower className="w-16 h-16 text-ojas-rose mx-auto mb-8 opacity-90 animate-pulse" style={{ animationDuration: '3s' }} />
                <h2 className="text-4xl md:text-5xl font-serif mb-8 italic text-ojas-gold">"Let food be thy medicine."</h2>
                <div className="flex justify-center gap-8 text-xs font-sans tracking-[0.2em] uppercase opacity-60 mb-12 text-ojas-paper/80">
                    <span>Balance</span> 
                    <span>•</span> 
                    <span>Harmony</span> 
                    <span>•</span> 
                    <span>Vitality</span>
                </div>
                <div className="border-t border-white/10 pt-8">
                    <p className="text-sm opacity-40 font-serif">© 2024 OJAS.AI — Crafted with digital spirit.</p>
                </div>
            </div>
            {/* Texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            {/* Decorative Corner */}
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-ojas-rose/10 rounded-full blur-[80px]"></div>
        </footer>
    </div>
  );
};