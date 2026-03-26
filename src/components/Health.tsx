import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ShieldCheck, Bug, Activity, ChevronRight, Info, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { Pet, CareLog } from '../types';
import { subscribeToCareLogs } from '../services/dataService';
import { auth } from '../firebase';

interface HealthProps {
  pet: Pet | null;
}

export default function Health({ pet }: HealthProps) {
  const [logs, setLogs] = useState<CareLog[]>([]);
  const [weightData, setWeightData] = useState<{ month: string, weight: number, standard: number }[]>([]);

  useEffect(() => {
    if (pet && auth.currentUser) {
      const unsubscribe = subscribeToCareLogs(auth.currentUser.uid, pet.id, (fetchedLogs) => {
        setLogs(fetchedLogs);
        
        // Process weight data for the chart
        const weightLogs = fetchedLogs
          .filter(log => log.type === 'sop' && log.title.includes('体重') && log.value)
          .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        const chartData = weightLogs.map(log => ({
          month: new Date(log.date).toLocaleDateString([], { month: 'short' }),
          weight: Number(log.value),
          standard: 3.2 // Mock standard for now
        })).slice(-6); // Last 6 entries

        setWeightData(chartData);
      });
      return () => unsubscribe();
    }
  }, [pet]);

  if (!pet) return null;

  const currentWeight = pet.weight;
  const healthScore = 98; // Mock score

  // Filter for medical logs
  const medicalLogs = logs.filter(log => log.type === 'medical');
  const vaccineLog = medicalLogs.find(log => log.title.includes('疫苗'));
  const dewormingLog = medicalLogs.find(log => log.title.includes('驱虫'));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      {/* Health Score & Weight */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-primary-container rounded-[2.5rem] p-6 flex flex-col justify-between aspect-square shadow-sm">
          <div className="flex justify-between items-start">
            <h3 className="text-on-primary-container font-headline font-bold text-lg leading-tight">当前体重</h3>
            <Activity className="text-on-primary-container/40" size={20} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-extrabold text-on-primary-container tracking-tighter">{currentWeight}</span>
            <span className="text-xl font-bold text-on-primary-container/60">kg</span>
          </div>
          <div className="flex items-center gap-1 text-on-primary-container/80 text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse"></span>
            成长中
          </div>
        </div>
        <div className="bg-surface-container-low rounded-[2.5rem] p-6 flex flex-col justify-between aspect-square shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-start">
            <h3 className="text-on-surface font-headline font-bold text-lg leading-tight">健康评分</h3>
            <Info className="text-outline" size={20} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-extrabold text-primary tracking-tighter">{healthScore}</span>
            <span className="text-xl font-bold text-outline">/100</span>
          </div>
          <p className="text-xs font-bold text-secondary uppercase tracking-widest">状态：极佳</p>
        </div>
      </section>

      {/* Growth Curve */}
      <section className="bg-surface-container-low rounded-[2.5rem] p-8 space-y-6 shadow-sm border border-outline-variant/10">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h3 className="text-xl font-headline font-bold tracking-tight text-primary">成长曲线</h3>
            <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">对比品种标准</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase">实际</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-outline-variant"></div>
              <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase">标准</span>
            </div>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weightData.length > 0 ? weightData : [{month: '无数据', weight: 0, standard: 3.2}]}>
              <defs>
                <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#775a00" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#775a00" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" opacity={0.5} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#7d766d', fontSize: 10, fontWeight: 700}}
                dy={10}
              />
              <YAxis hide domain={['dataMin - 0.5', 'dataMax + 0.5']} />
              <Tooltip 
                contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                itemStyle={{fontWeight: 700}}
              />
              <Area type="monotone" dataKey="weight" stroke="#775a00" strokeWidth={4} fillOpacity={1} fill="url(#colorWeight)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Medical Cards */}
      <section className="space-y-4">
        <h3 className="text-xl font-headline font-bold tracking-tight text-primary px-2">医疗计划</h3>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-secondary-container rounded-[2rem] p-6 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/40 backdrop-blur-md flex items-center justify-center text-on-secondary-container">
                <ShieldCheck size={28} />
              </div>
              <div>
                <h4 className="font-bold text-on-secondary-container">{vaccineLog?.title || '狂犬疫苗'}</h4>
                <p className="text-xs font-bold text-on-secondary-container/60 uppercase tracking-widest mt-0.5">
                  {vaccineLog ? `记录于：${new Date(vaccineLog.date).toLocaleDateString()}` : '暂无计划'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-on-secondary-container tracking-tighter">--</span>
              <span className="text-xs font-bold text-on-secondary-container/60 ml-1 uppercase">天后</span>
            </div>
          </div>

          <div className="bg-tertiary-container rounded-[2rem] p-6 flex items-center justify-between group cursor-pointer active:scale-[0.98] transition-all">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/40 backdrop-blur-md flex items-center justify-center text-on-tertiary-container">
                <Bug size={28} />
              </div>
              <div>
                <h4 className="font-bold text-on-tertiary-container">{dewormingLog?.title || '体内驱虫'}</h4>
                <p className="text-xs font-bold text-on-tertiary-container/60 uppercase tracking-widest mt-0.5">
                  {dewormingLog ? `记录于：${new Date(dewormingLog.date).toLocaleDateString()}` : '暂无计划'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-on-tertiary-container tracking-tighter">--</span>
              <span className="text-xs font-bold text-on-tertiary-container/60 ml-1 uppercase">天后</span>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Consultation */}
      <section className="bg-surface-container-highest rounded-[2.5rem] p-8 flex items-center justify-between group cursor-pointer overflow-hidden relative">
        <div className="relative z-10 space-y-2">
          <h3 className="text-xl font-headline font-bold tracking-tight text-on-surface">专业兽医咨询</h3>
          <p className="text-sm text-on-surface-variant/70 max-w-[200px]">遇到健康疑问？随时联系我们的专业德文护理顾问。</p>
          <button className="mt-2 flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all">
            立即咨询 <ChevronRight size={16} />
          </button>
        </div>
        <div className="relative z-10 w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <AlertCircle size={48} />
        </div>
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
      </section>
    </div>
  );
}
