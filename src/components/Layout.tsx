import React from 'react';
import { Home as HomeIcon, HeartPulse, BookOpen, User, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

import { User as FirebaseUser } from 'firebase/auth';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onAddClick: () => void;
  user: FirebaseUser | null;
  onLogout: () => Promise<void>;
}

export default function Layout({ children, activeTab, setActiveTab, onAddClick, user, onLogout }: LayoutProps) {
  const tabs = [
    { id: 'home', label: '首页', icon: HomeIcon },
    { id: 'health', label: '健康', icon: HeartPulse },
    { id: 'journal', label: '生活志', icon: BookOpen },
    { id: 'profile', label: '百科', icon: User },
  ];

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-qZLLQUpOSgbCKV7OXnKUhne3mYwgaiY-r1xN6Q0pR7f7ZtJhkYhk9SdkvkVPAW2cokuhS3OVDJSbUCzzW1KwFeg3WkNryBjQRLmPzhHF59H4CSDf76tHEPatgVKwNkLh7XU3sptmUr52ocwuuvW2rIBo1YjEb70_aRGea4_NPAuylMQn2RsOz2-aM1kwamc0KcseQ2d5x4GrSRoKMME2Wz2gf59NkdVqSuS1_PGu4YQSNVLDwuhLllY4XS2WWluNtFxF9UcfB2g" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-2xl font-headline font-extrabold tracking-tight text-primary">Devon Care</span>
        </div>
        <button className="text-primary hover:opacity-80 transition-opacity">
          <div className="relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full"></span>
          </div>
        </button>
      </header>

      <main className="px-6 max-w-4xl mx-auto mt-6">
        {children}
      </main>

      <button 
        onClick={onAddClick}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform z-40"
      >
        <Plus size={28} />
      </button>

      <nav className="fixed bottom-0 left-0 w-full z-50 bg-background/80 backdrop-blur-xl border-t border-outline-variant/10 px-4 pb-8 pt-3 flex justify-around items-center rounded-t-[2rem] shadow-[0_-10px_30px_rgba(119,90,0,0.05)]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex flex-col items-center justify-center px-5 py-2 transition-all duration-300 rounded-full",
              activeTab === tab.id 
                ? "bg-primary text-on-primary scale-105" 
                : "text-outline hover:text-primary"
            )}
          >
            <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            <span className="text-[11px] font-medium mt-1">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
