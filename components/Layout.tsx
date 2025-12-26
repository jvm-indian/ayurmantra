import React from 'react';
import { 
  LayoutDashboard, 
  Scan, 
  MessageSquare, 
  Settings, 
  Users, 
  Database, 
  ShieldAlert, 
  LogOut,
  Menu,
  X,
  Flower
} from 'lucide-react';
import { View, UserRole } from '../types';
import { Button, cn } from './UI';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  role: UserRole;
  onNavigate: (view: View) => void;
  onLogout: () => void;
}

export const PortalLayout: React.FC<LayoutProps> = ({ 
  children, 
  currentView, 
  role, 
  onNavigate, 
  onLogout 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const UserNav = [
    { label: 'Journal', icon: LayoutDashboard, view: View.USER_DASHBOARD },
    { label: 'AyurScan', icon: Scan, view: View.USER_SCAN },
    { label: 'Guide', icon: MessageSquare, view: View.USER_CHAT },
  ];

  const AdminNav = [
    { label: 'Overview', icon: LayoutDashboard, view: View.ADMIN_DASHBOARD },
    { label: 'Users', icon: Users, view: View.ADMIN_USERS },
    { label: 'Apothecary', icon: Database, view: View.ADMIN_KNOWLEDGE },
    { label: 'Safety', icon: ShieldAlert, view: View.ADMIN_PROMPTS },
  ];

  const navItems = role === UserRole.ADMIN ? AdminNav : UserNav;

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative bg-ojas-paper/60">
      {/* Decorative Border Frame */}
      <div className="fixed inset-0 border-[12px] border-white pointer-events-none z-50 hidden md:block opacity-50"></div>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-ojas-paper border-b border-ojas-sage/30 z-20 sticky top-0">
        <div className="flex items-center gap-2">
          <Flower className="w-6 h-6 text-ojas-rose" />
          <span className="text-xl font-serif tracking-tight text-ojas-dark">AyurMantra</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-ojas-dark">
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar / Book Spine */}
      <aside className={cn(
        "fixed md:sticky md:top-0 h-screen w-64 bg-ojas-paper border-r border-dashed border-ojas-sage/50 flex flex-col transition-transform duration-300 z-10",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-8 flex flex-col items-center text-center border-b border-dashed border-ojas-sage/30">
          <div className="w-16 h-16 rounded-full border-2 border-ojas-rose p-1 mb-3">
             <div className="w-full h-full rounded-full bg-ojas-rose/10 flex items-center justify-center">
               <span className="font-serif text-3xl text-ojas-rose italic">A</span>
             </div>
          </div>
          <h1 className="text-2xl font-serif text-ojas-dark tracking-wide">AyurMantra</h1>
          <p className="text-sm italic text-ojas-olive mt-1 font-serif">Ayurvedic Wisdom</p>
        </div>

        <nav className="flex-1 px-6 py-8 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                onNavigate(item.view);
                setMobileMenuOpen(false);
              }}
              className={cn(
                "flex items-center gap-4 w-full px-2 py-2 transition-all duration-300 group relative overflow-hidden",
                currentView === item.view 
                  ? "text-ojas-rose font-semibold" 
                  : "text-ojas-dark/70 hover:text-ojas-dark"
              )}
            >
              {/* Decorative Leaf on active */}
              {currentView === item.view && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-ojas-rose rounded-full" />
              )}
              
              <item.icon className={cn("w-5 h-5", currentView === item.view ? "text-ojas-rose" : "text-ojas-sage group-hover:text-ojas-olive")} />
              <span className="font-serif text-lg tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-8 mt-auto border-t border-dashed border-ojas-sage/30">
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 w-full text-ojas-rose/80 hover:text-ojas-rose transition-colors font-serif italic"
          >
            <LogOut className="w-5 h-5" />
            <span>Close Journal</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-12 overflow-y-auto relative z-0 bg-ojas-paper">
        {/* Subtle background illustration */}
        <div className="absolute top-10 right-10 w-64 h-64 opacity-[0.03] pointer-events-none">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Köhler%27s_Medizinal-Pflanzen_in_naturgetreuen_Abbildungen_mit_kurz_erklärendem_Texte_%28Plate_28%29_%286940843992%29.jpg/449px-Köhler%27s_Medizinal-Pflanzen_in_naturgetreuen_Abbildungen_mit_kurz_erklärendem_Texte_%28Plate_28%29_%286940843992%29.jpg" className="w-full h-full object-contain mix-blend-multiply filter sepia" alt="botanical" />
        </div>

        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
          {children}
        </div>
      </main>
    </div>
  );
};
