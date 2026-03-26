import React, { useState, useEffect } from 'react';
import { Utensils, AlertTriangle, Star, ShieldAlert, ChevronRight, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { Pet, CareLog, Toy } from '../types';
import { subscribeToCareLogs, subscribeToToys } from '../services/dataService';
import { auth } from '../firebase';

interface JournalProps {
  pet: Pet | null;
}

export default function Journal({ pet }: JournalProps) {
  const [logs, setLogs] = useState<CareLog[]>([]);
  const [toys, setToys] = useState<Toy[]>([]);

  useEffect(() => {
    if (pet && auth.currentUser) {
      const unsubscribeLogs = subscribeToCareLogs(auth.currentUser.uid, pet.id, (fetchedLogs) => {
        setLogs(fetchedLogs);
      });
      const unsubscribeToys = subscribeToToys(auth.currentUser.uid, pet.id, (fetchedToys) => {
        setToys(fetchedToys);
      });
      return () => {
        unsubscribeLogs();
        unsubscribeToys();
      };
    }
  }, [pet]);

  if (!pet) return null;

  const feedingLogs = logs.filter(l => l.type === 'feeding');
  
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Feeding Log */}
      <section className="space-y-6">
        <div className="flex justify-between items-end px-2">
          <div className="space-y-1">
            <h3 className="text-2xl font-headline font-bold tracking-tight text-primary">喂食记录</h3>
            <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">今日摄入统计</p>
          </div>
          <button className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center shadow-sm active:scale-90 transition-transform">
            <Plus size={20} />
          </button>
        </div>
        
        <div className="space-y-4">
          {feedingLogs.length > 0 ? feedingLogs.map((log) => (
            <div key={log.id} className="bg-surface-container-low rounded-[2rem] p-6 flex gap-4 shadow-sm border border-outline-variant/10">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Utensils size={24} />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-on-surface">{log.title}</h4>
                  <span className="text-xs font-mono font-bold text-on-surface-variant/40">
                    {new Date(log.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant/70 leading-relaxed">{log.notes}</p>
                <div className="flex gap-2 pt-1">
                  {log.value && (
                    <span className="px-3 py-1 rounded-full bg-surface-container-highest text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                      {log.value}{log.unit}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-8 text-on-surface-variant/40 text-sm italic">
              暂无喂食记录
            </div>
          )}
        </div>
      </section>

      {/* Adverse Reaction Log */}
      <section className="space-y-6">
        <div className="px-2 space-y-1">
          <h3 className="text-2xl font-headline font-bold tracking-tight text-error">过敏与禁忌</h3>
          <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">身体反应监控</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-error-container/30 rounded-[2.5rem] p-8 border border-error/10 space-y-4">
            <div className="flex items-center gap-3 text-error">
              <ShieldAlert size={24} />
              <h4 className="font-bold text-lg">高敏清单</h4>
            </div>
            <ul className="space-y-2">
              {['牛肉 (软便)', '深海鱼 (过敏)', '乳制品 (拉稀)'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm font-medium text-on-surface-variant">
                  <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="bg-surface-container-highest rounded-[2.5rem] p-8 space-y-4">
            <div className="flex items-center gap-3 text-on-surface">
              <AlertTriangle size={24} />
              <h4 className="font-bold text-lg">绝对禁忌</h4>
            </div>
            <ul className="space-y-2">
              {['巧克力', '洋葱/大蒜', '葡萄/提子'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm font-medium text-on-surface-variant">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-surface"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Toy Library */}
      <section className="space-y-6">
        <div className="flex justify-between items-end px-2">
          <div className="space-y-1">
            <h3 className="text-2xl font-headline font-bold tracking-tight text-secondary">玩具库</h3>
            <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">互动与偏好</p>
          </div>
          <button className="text-sm font-bold text-secondary uppercase tracking-widest flex items-center gap-1">
            全部玩具 <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {toys.length > 0 ? toys.map((toy) => (
            <div key={toy.id} className="bg-surface-container-low rounded-[2.5rem] p-5 space-y-4 shadow-sm border border-outline-variant/10 group cursor-pointer active:scale-[0.98] transition-all">
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container-highest">
                <img 
                  src={toy.photoUrl} 
                  alt={toy.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-on-surface leading-tight">{toy.name}</h4>
                  <div className="flex items-center gap-0.5 text-secondary">
                    <Star size={12} fill="currentColor" />
                    <span className="text-[10px] font-bold">{toy.rating}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {toy.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-full bg-surface-container-highest text-[8px] font-bold text-on-surface-variant uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className={cn(
                  "text-[10px] font-bold uppercase tracking-widest pt-1",
                  toy.risk === 'low' ? "text-secondary" : "text-error"
                )}>
                  风险：{toy.risk === 'low' ? '低' : '高'}
                </div>
              </div>
            </div>
          )) : (
            <div className="col-span-2 text-center py-8 text-on-surface-variant/40 text-sm italic">
              暂无玩具记录
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
