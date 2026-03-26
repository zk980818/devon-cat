import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, ChevronRight, Clock, Utensils, ToyBrick, HeartPulse, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import { Pet, CareLog } from '../types';
import { subscribeToCareLogs, updateCareLog } from '../services/dataService';
import { auth } from '../firebase';

interface HomeProps {
  pet: Pet | null;
}

export default function Home({ pet }: HomeProps) {
  const [logs, setLogs] = useState<CareLog[]>([]);
  const [sopTasks, setSopTasks] = useState<CareLog[]>([]);

  useEffect(() => {
    if (pet && auth.currentUser) {
      const unsubscribe = subscribeToCareLogs(auth.currentUser.uid, pet.id, (fetchedLogs) => {
        setLogs(fetchedLogs);
        // Filter for SOP tasks for today
        const today = new Date().toISOString().split('T')[0];
        const sops = fetchedLogs.filter(log => log.type === 'sop' && log.date.startsWith(today));
        setSopTasks(sops);
      });
      return () => unsubscribe();
    }
  }, [pet]);

  const toggleTask = async (logId: string, currentStatus: boolean) => {
    await updateCareLog(logId, { completed: !currentStatus });
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'feeding': return Utensils;
      case 'play': return ToyBrick;
      case 'health': return HeartPulse;
      default: return Activity;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'feeding': return 'text-primary';
      case 'play': return 'text-secondary';
      case 'health': return 'text-tertiary';
      default: return 'text-on-surface-variant';
    }
  };

  if (!pet) return null;

  // Filter logs for today's timeline (excluding SOPs for the timeline view)
  const today = new Date().toISOString().split('T')[0];
  const timelineEvents = logs
    .filter(log => log.type !== 'sop' && log.date.startsWith(today))
    .slice(0, 4);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-surface-container-low p-8 shadow-sm">
        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden">
              <img 
                src={pet.avatar || pet.photoUrl} 
                alt={pet.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">{pet.name}</h2>
              <p className="text-on-surface-variant font-medium opacity-80">{pet.breed} • {pet.age}</p>
            </div>
          </div>
          <div className="bg-white/40 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <p className="text-sm font-medium text-on-surface-variant leading-relaxed italic">
              "精灵般的德文，家中的快乐源泉。今天也要好好记录哦！"
            </p>
          </div>
        </div>
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      </section>

      {/* Daily Timeline */}
      <section className="space-y-4">
        <div className="flex justify-between items-end px-2">
          <h3 className="text-xl font-headline font-bold tracking-tight text-primary">今日动态</h3>
          <button className="text-sm font-bold text-on-surface-variant/60 uppercase tracking-widest flex items-center gap-1">
            查看全部 <ChevronRight size={14} />
          </button>
        </div>
        <div className="bg-surface-container-low rounded-[2rem] p-6 space-y-6">
          {timelineEvents.length > 0 ? timelineEvents.map((event, idx) => {
            const Icon = getEventIcon(event.type);
            const color = getEventColor(event.type);
            const time = new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            return (
              <div key={event.id} className="flex gap-4 relative">
                {idx !== timelineEvents.length - 1 && (
                  <div className="absolute left-[1.2rem] top-10 bottom-[-1.5rem] w-0.5 bg-outline-variant/20"></div>
                )}
                <div className={cn("w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0 z-10", color)}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-on-surface">{event.title}</h4>
                    <span className="text-xs font-mono font-bold text-on-surface-variant/40">{time}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant/70 mt-0.5">{event.notes || event.value + (event.unit || '')}</p>
                </div>
              </div>
            );
          }) : (
            <div className="text-center py-4 text-on-surface-variant/40 text-sm italic">
              今天还没有记录动态哦
            </div>
          )}
        </div>
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* SOP Task List */}
        <section className="col-span-2 bg-surface-container-low rounded-[2rem] p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-headline font-bold tracking-tight text-primary">SOP 待办</h3>
            <span className="text-xs font-bold bg-primary-container text-on-primary-container px-2 py-1 rounded-full">
              {sopTasks.filter(t => t.completed).length}/{sopTasks.length}
            </span>
          </div>
          <div className="space-y-3">
            {sopTasks.length > 0 ? sopTasks.map(task => (
              <div 
                key={task.id} 
                onClick={() => toggleTask(task.id, !!task.completed)}
                className={cn(
                  "flex items-center justify-between p-4 rounded-2xl transition-all cursor-pointer active:scale-[0.98]",
                  task.completed ? "bg-surface-container-highest opacity-60" : "bg-white shadow-sm hover:shadow-md"
                )}
              >
                <div className="flex items-center gap-3">
                  {task.completed ? (
                    <CheckCircle2 className="text-secondary" size={20} />
                  ) : (
                    <Circle className="text-outline-variant" size={20} />
                  )}
                  <div>
                    <p className={cn("font-bold text-sm", task.completed && "line-through")}>{task.title}</p>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant/40">
                      {new Date(task.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  task.priority === 'high' ? "bg-error" : task.priority === 'medium' ? "bg-secondary" : "bg-outline-variant"
                )}></div>
              </div>
            )) : (
              <div className="text-center py-4 text-on-surface-variant/40 text-sm italic">
                暂无今日 SOP 任务
              </div>
            )}
          </div>
        </section>

        {/* Mood Tracker */}
        <section className="bg-secondary-container rounded-[2rem] p-6 flex flex-col justify-between aspect-square">
          <h3 className="text-on-secondary-container font-headline font-bold text-lg leading-tight">今日心情指数</h3>
          <div className="flex flex-col items-center gap-2">
            <span className="text-5xl">😺</span>
            <span className="text-on-secondary-container font-bold text-sm">活泼好动</span>
          </div>
          <button className="w-full py-2 bg-white/30 backdrop-blur-md rounded-full text-xs font-bold text-on-secondary-container uppercase tracking-widest">
            打卡记录
          </button>
        </section>

        {/* Wiki Quick Access */}
        <section className="bg-tertiary-container rounded-[2rem] p-6 flex flex-col justify-between aspect-square">
          <h3 className="text-on-tertiary-container font-headline font-bold text-lg leading-tight">百科知识</h3>
          <div className="space-y-1">
            <p className="text-on-tertiary-container font-bold text-sm">德文卷毛猫</p>
            <p className="text-on-tertiary-container/60 text-[10px] uppercase tracking-tighter">洗澡与护理指南</p>
          </div>
          <div className="flex justify-end">
            <div className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-on-tertiary-container">
              <ChevronRight size={20} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
