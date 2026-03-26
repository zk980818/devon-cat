import { useState, useEffect } from 'react';
import { Plus, X, Utensils, Syringe, Bug, ToyBrick, LogIn, LogOut, HeartPulse } from 'lucide-react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth, signInWithGoogle, logout } from './firebase';
import { ensureUserExists, subscribeToPets } from './services/dataService';
import { Pet } from './types';
import Layout from './components/Layout';
import Home from './components/Home';
import Health from './components/Health';
import Journal from './components/Journal';
import Profile from './components/Profile';
import AddRecord from './components/AddRecord';
import ErrorBoundary from './components/ErrorBoundary';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showAddModal, setShowAddModal] = useState<'feeding' | 'vaccine' | 'deworming' | 'toy' | null>(null);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [pets, setPets] = useState<Pet[]>([]);
  const [currentPet, setCurrentPet] = useState<Pet | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
    if (isLoggingIn) return;
    setIsLoggingIn(true);
    try {
      await signInWithGoogle();
    } catch (error: any) {
      if (error.code === 'auth/cancelled-popup-request') {
        console.log('Popup request was cancelled by a newer request or closed by user.');
      } else if (error.code === 'auth/popup-closed-by-user') {
        console.log('Login popup was closed by the user.');
      } else {
        console.error('Login error:', error);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        await ensureUserExists(user.uid, user.email || '');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      const unsubscribe = subscribeToPets(user.uid, (fetchedPets) => {
        setPets(fetchedPets);
        if (fetchedPets.length > 0 && !currentPet) {
          setCurrentPet(fetchedPets[0]);
        }
      });
      return () => unsubscribe();
    }
  }, [user]);

  const renderContent = () => {
    if (!currentPet && pets.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <Plus size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-headline font-bold">欢迎使用 Devon Care</h3>
            <p className="text-on-surface-variant text-sm">点击下方按钮添加您的第一个德文精灵</p>
          </div>
          <button 
            onClick={() => {/* TODO: Add Pet Modal */}}
            className="px-8 py-4 bg-primary text-on-primary rounded-full font-bold shadow-lg"
          >
            添加精灵
          </button>
        </div>
      );
    }

    switch (activeTab) {
      case 'home':
        return <Home pet={currentPet} />;
      case 'health':
        return <Health pet={currentPet} />;
      case 'journal':
        return <Journal pet={currentPet} />;
      case 'profile':
        return <Profile pet={currentPet} />;
      default:
        return <Home pet={currentPet} />;
    }
  };

  const quickActions = [
    { id: 'feeding', label: '喂食', icon: Utensils, color: 'bg-primary' },
    { id: 'vaccine', label: '疫苗', icon: Syringe, color: 'bg-secondary' },
    { id: 'deworming', label: '驱虫', icon: Bug, color: 'bg-tertiary' },
    { id: 'toy', label: '玩具', icon: ToyBrick, color: 'bg-primary-container text-primary' },
  ];

  const activePet = pets.length > 0 ? pets[0] : null;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-container-low">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-surface-container-low">
        <div className="max-w-md w-full bg-surface-container-highest rounded-[3rem] p-10 shadow-2xl space-y-8 border border-outline-variant/10 text-center animate-in fade-in zoom-in duration-700">
          <div className="w-24 h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mx-auto">
            <HeartPulse size={48} />
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-headline font-bold text-on-surface tracking-tight">Devon Care</h1>
            <p className="text-on-surface-variant font-medium leading-relaxed">
              精灵档案局：德文卷毛猫专属健康与成长记录中心
            </p>
          </div>
          <button
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full py-5 bg-primary text-on-primary rounded-full font-bold flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg hover:shadow-primary/20 disabled:opacity-50"
          >
            <LogIn size={20} />
            {isLoggingIn ? '正在登录...' : '使用 Google 账号登录'}
          </button>
          <p className="text-[10px] font-bold text-on-surface-variant/30 uppercase tracking-widest">
            Securely powered by Firebase
          </p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Layout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onAddClick={() => setShowQuickActions(true)}
        user={user}
        onLogout={logout}
      >
        {renderContent()}
      </Layout>

      {/* Quick Actions Overlay */}
      {showQuickActions && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-6 pb-32">
          <div 
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
            onClick={() => setShowQuickActions(false)}
          ></div>
          <div className="relative w-full max-w-sm grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-10 duration-300">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => {
                  setShowAddModal(action.id as any);
                  setShowQuickActions(false);
                }}
                className="flex flex-col items-center gap-3 p-6 bg-surface-container-low rounded-3xl shadow-xl hover:bg-surface-container transition-all active:scale-95"
              >
                <div className={cn("w-14 h-14 rounded-full flex items-center justify-center text-white", action.color)}>
                  <action.icon size={28} />
                </div>
                <span className="font-headline font-bold text-on-surface">{action.label}</span>
              </button>
            ))}
            <button 
              onClick={() => setShowQuickActions(false)}
              className="col-span-2 mt-4 w-14 h-14 bg-surface-container-highest text-on-surface rounded-full shadow-lg flex items-center justify-center mx-auto active:scale-90 transition-transform"
            >
              <X size={28} />
            </button>
          </div>
        </div>
      )}

      {showAddModal && (
        <AddRecord 
          type={showAddModal} 
          onClose={() => setShowAddModal(null)} 
          pet={activePet}
          user={user}
        />
      )}
    </ErrorBoundary>
  );
}
