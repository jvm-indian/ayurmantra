import React, { useEffect, useState } from 'react';
import { View, UserRole } from '../types';
import { Card, Button, Input, Badge } from '../components/UI';
import { MOCK_USERS, DASHBOARD_STATS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, MoreVertical, Edit2, Trash2, Plus, AlertTriangle, Flower } from 'lucide-react';

import { stats as apiStats } from '../api';
const SimpleBarChart = () => {
  const data = [
    { name: 'Mon', scans: 40 },
    { name: 'Tue', scans: 30 },
    { name: 'Wed', scans: 20 },
    { name: 'Thu', scans: 27 },
    { name: 'Fri', scans: 18 },
    { name: 'Sat', scans: 23 },
    { name: 'Sun', scans: 34 },
  ];
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#8f9e8a" fontSize={12} tickLine={false} axisLine={false} fontFamily="Alice" />
        <Tooltip 
          contentStyle={{ backgroundColor: '#fff', borderColor: '#e6e2d3', color: '#2c3e2c', fontFamily: 'Cormorant Garamond' }}
          itemStyle={{ color: '#c25e4e' }}
          cursor={{ fill: 'rgba(74, 93, 67, 0.05)' }}
        />
        <Bar dataKey="scans" fill="#c25e4e" radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

const AdminDashboard: React.FC = () => {
  const [overview, setOverview] = useState<{totalUsers:number; totalScans:number; activeRoutines:number} | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await apiStats();
        setOverview(res.overview);
      } catch {}
    })();
  }, []);

  const cards = overview ? [
    { label: 'Total Users', value: String(overview.totalUsers), change: '' },
    { label: 'Scans Processed', value: String(overview.totalScans), change: '' },
    { label: 'Active Routines', value: String(overview.activeRoutines), change: '' },
    { label: 'Engagement', value: '—', change: '' }
  ] : DASHBOARD_STATS;

  return (<>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((stat, i) => (
        <Card key={i} className="p-6 border-t-4 border-t-ojas-rose">
          <p className="text-ojas-olive font-serif text-lg italic">{stat.label}</p>
          <div className="flex items-end justify-between mt-2">
            <h3 className="text-4xl font-serif text-ojas-dark">{stat.value}</h3>
            {stat.change && <span className="text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full text-xs font-bold border border-emerald-100">{stat.change}</span>}
          </div>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <h3 className="text-2xl font-serif text-ojas-dark mb-6">Weekly Pulse</h3>
        <SimpleBarChart />
      </Card>
      <Card>
        <h3 className="text-2xl font-serif text-ojas-dark mb-6">Prevalent Doshas</h3>
        <div className="space-y-6">
          {[
            { label: 'Pitta Imbalance', pct: 45, color: 'bg-amber-400' },
            { label: 'Vata Disturbance', pct: 30, color: 'bg-indigo-400' },
            { label: 'Kapha Accumulation', pct: 25, color: 'bg-emerald-400' }
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-lg font-serif mb-2">
                <span className="text-ojas-dark">{item.label}</span>
                <span className="text-ojas-olive">{item.pct}%</span>
              </div>
              <div className="h-3 bg-ojas-sage/20 rounded-full overflow-hidden border border-ojas-sage/10">
                <div className={`h-full ${item.color} opacity-80`} style={{ width: `${item.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </>);
};

const AdminUsers: React.FC = () => (
  <Card className="overflow-hidden p-0 border-none shadow-none bg-transparent">
    <div className="p-6 bg-white border border-ojas-sage/30 rounded-t-lg flex justify-between items-center">
      <h3 className="text-2xl font-serif text-ojas-dark">Community</h3>
      <div className="relative w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ojas-olive" />
        <Input placeholder="Find a member..." className="pl-10 h-10 text-sm" />
      </div>
    </div>
    <div className="bg-white border-x border-b border-ojas-sage/30 rounded-b-lg overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-ojas-paper text-ojas-olive font-serif uppercase tracking-wider text-sm border-b border-ojas-sage/20">
          <tr>
            <th className="px-6 py-4 font-normal">Name</th>
            <th className="px-6 py-4 font-normal">Status</th>
            <th className="px-6 py-4 font-normal">Last Visit</th>
            <th className="px-6 py-4 font-normal text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ojas-sage/10">
          {MOCK_USERS.map((user) => (
            <tr key={user.id} className="hover:bg-ojas-paper/50 transition-colors">
              <td className="px-6 py-4">
                <div>
                  <div className="font-serif text-lg text-ojas-dark">{user.name}</div>
                  <div className="text-sm text-ojas-olive italic">{user.email}</div>
                </div>
              </td>
              <td className="px-6 py-4">
                <Badge variant={user.status === 'Active' ? 'success' : 'warning'}>{user.status}</Badge>
              </td>
              <td className="px-6 py-4 text-ojas-dark font-sans text-sm">{user.lastActivity}</td>
              <td className="px-6 py-4 text-right">
                <Button variant="ghost" className="h-8 w-8 p-0"><MoreVertical className="w-4 h-4" /></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Card>
);

const AdminKnowledge: React.FC = () => (
  <>
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-4xl font-serif text-ojas-dark">Apothecary</h2>
      <Button><Plus className="w-5 h-5 mr-2" /> New Entry</Button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i} className="group hover:shadow-md transition-all border-dashed bg-[#fcfcfc]">
          <div className="flex justify-between items-start mb-4">
            <Badge>Skin Care</Badge>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 hover:bg-ojas-paper rounded text-ojas-olive"><Edit2 className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="flex gap-4">
             <div className="w-16 h-16 bg-ojas-sage/10 flex items-center justify-center rounded-full border border-ojas-sage/20 shrink-0">
               <Flower className="w-8 h-8 text-ojas-sage" />
             </div>
             <div>
                <h3 className="text-xl font-serif text-ojas-dark mb-1">Cooling Neem Paste</h3>
                <p className="text-ojas-olive text-sm line-clamp-2 leading-relaxed italic mb-3">A traditional application for soothing inflamed skin conditions using crushed Neem leaves and turmeric.</p>
                <div className="flex items-center gap-3 text-xs text-ojas-dark font-bold tracking-widest uppercase opacity-60">
                    <span>4 Ingredients</span>
                    <span>•</span>
                    <span>30 min</span>
                </div>
             </div>
          </div>
        </Card>
      ))}
    </div>
  </>
);

const AdminPrompts: React.FC = () => (
  <div className="max-w-4xl space-y-8">
    <Card className="bg-[#fff5f5] border-red-100">
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-red-100 rounded-full text-red-500 border border-red-200"><AlertTriangle className="w-6 h-6" /></div>
        <div>
          <h3 className="text-2xl font-serif text-ojas-dark">AI Guardian</h3>
          <p className="text-ojas-olive italic">Set the boundaries for the digital spirit.</p>
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white rounded border border-red-100 shadow-sm">
           <div>
             <h4 className="text-ojas-dark font-serif text-lg">Medical Disclaimer</h4>
             <p className="text-ojas-olive text-sm italic">Ensure all wisdom is framed as lifestyle advice, not medicine.</p>
           </div>
           <div className="w-12 h-6 bg-ojas-rose rounded-full relative cursor-pointer border border-red-200">
             <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
           </div>
        </div>
      </div>
    </Card>

    <Card>
      <h3 className="text-2xl font-serif text-ojas-dark mb-4">System Personality</h3>
      <textarea 
        className="w-full h-64 bg-ojas-paper border-2 border-dashed border-ojas-sage/40 rounded p-6 text-ojas-dark font-serif text-lg leading-relaxed focus:border-ojas-rose focus:outline-none resize-none"
        defaultValue={`You are an expert Ayurvedic assistant. 
Your goal is to provide educational, preventive lifestyle suggestions based on visual inputs or user queries.
NEVER provide medical diagnoses.
ALWAYS use terms like "imbalance" instead of "disease".
Focus on diet, routine (Dinacharya), and natural kitchen ingredients.`}
      />
      <div className="mt-6 flex justify-end">
        <Button>Prescribe Configuration</Button>
      </div>
    </Card>
  </div>
);

export const AdminPortal: React.FC<{ currentView: View }> = ({ currentView }) => {
  switch (currentView) {
    case View.ADMIN_DASHBOARD: return <AdminDashboard />;
    case View.ADMIN_USERS: return <AdminUsers />;
    case View.ADMIN_KNOWLEDGE: return <AdminKnowledge />;
    case View.ADMIN_PROMPTS: return <AdminPrompts />;
    default: return <AdminDashboard />;
  }
};
