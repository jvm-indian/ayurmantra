import React, { useState } from 'react';
import { UserRole } from '../types';
import { Button, Input, Card } from '../components/UI';
import { ArrowRight, Flower, ArrowLeft } from 'lucide-react';

interface AuthProps {
  onLogin: (role: UserRole) => void;
  onBack?: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.USER);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Use email as userId for prototype
      const userId = email.trim().toLowerCase();
      const { sessionToken } = await (await import('../api')).login(userId, selectedRole);
      const { storage } = await import('../api');
      storage.setUser(userId, selectedRole, sessionToken);
      onLogin(selectedRole);
    } catch (err) {
      console.error(err);
      alert('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-6 bg-ojas-paper/70">
      {/* Vintage Background Collage Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'url(https://www.transparenttextures.com/patterns/floral-linen.png)' }}>
      </div>
      
      {/* Back Button */}
      {onBack && (
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 flex items-center gap-2 text-ojas-olive hover:text-ojas-rose font-serif italic z-20 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Garden
        </button>
      )}

      {/* Decorative Corners */}
      <div className="fixed top-10 left-10 w-32 h-32 border-t-4 border-l-4 border-ojas-rose opacity-20 hidden md:block"></div>
      <div className="fixed bottom-10 right-10 w-32 h-32 border-b-4 border-r-4 border-ojas-rose opacity-20 hidden md:block"></div>

      <Card className="w-full max-w-md relative z-10 border-4 border-double border-ojas-gold bg-white shadow-2xl p-10">
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto mb-6 bg-ojas-rose/10 rounded-full flex items-center justify-center border border-dashed border-ojas-rose">
            <Flower className="w-10 h-10 text-ojas-rose" strokeWidth={1} />
          </div>
          <h1 className="text-5xl font-serif text-ojas-dark mb-2 tracking-tight">OJAS.AI</h1>
          <div className="h-px w-24 bg-ojas-gold mx-auto my-4"></div>
          <p className="text-ojas-olive font-serif italic text-lg">Ancient Wisdom, Digital Harmony</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Role Toggle - Segmented Control Style */}
          <div className="flex border-b border-ojas-sage/30 pb-4">
            <button
              type="button"
              onClick={() => setSelectedRole(UserRole.USER)}
              className={`flex-1 pb-2 text-lg font-serif transition-all ${selectedRole === UserRole.USER ? 'text-ojas-rose border-b-2 border-ojas-rose font-bold' : 'text-ojas-sage hover:text-ojas-dark'}`}
            >
              Member
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole(UserRole.ADMIN)}
              className={`flex-1 pb-2 text-lg font-serif transition-all ${selectedRole === UserRole.ADMIN ? 'text-ojas-rose border-b-2 border-ojas-rose font-bold' : 'text-ojas-sage hover:text-ojas-dark'}`}
            >
              Apothecary
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <Input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="text-center"
              />
            </div>
            <div>
              <Input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="text-center"
              />
            </div>
          </div>

          <Button type="submit" className="w-full py-4 text-xl shadow-lg shadow-ojas-rose/20">
            {isLogin ? 'Enter Journal' : 'Begin Journey'} 
          </Button>

          <div className="text-center pt-4">
            <button 
              type="button" 
              onClick={() => setIsLogin(!isLogin)}
              className="text-ojas-olive hover:text-ojas-rose transition-colors font-serif italic underline decoration-dotted underline-offset-4"
            >
              {isLogin ? "Join our wellness circle" : "Already have a journal?"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};