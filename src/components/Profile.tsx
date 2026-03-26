import React from 'react';
import { Settings, Info, Heart, Award, ChevronRight, Share2 } from 'lucide-react';
import { Pet } from '../types';

interface ProfileProps {
  pet: Pet | null;
}

export default function Profile({ pet }: ProfileProps) {
  if (!pet) return null;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      {/* Hero Section */}
      <section className="relative px-2">
        <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative group">
          <img 
            src={pet.photoUrl || pet.avatar} 
            alt={pet.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-10 left-10 right-10 space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-primary text-[10px] font-bold text-on-primary uppercase tracking-widest">
                {pet.breed}
              </span>
            </div>
            <h2 className="text-5xl font-headline font-bold text-white tracking-tight">{pet.name}</h2>
            <p className="text-white/70 text-sm font-medium">"精灵般的德文，家中的快乐源泉。"</p>
          </div>
          
          <div className="absolute top-8 right-8 flex gap-3">
            <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white active:scale-90 transition-transform">
              <Share2 size={20} />
            </button>
            <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white active:scale-90 transition-transform">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Archive Information */}
      <section className="space-y-6">
        <div className="px-2 space-y-1">
          <h3 className="text-2xl font-headline font-bold tracking-tight text-primary">档案信息</h3>
          <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">基础数据存证</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: '品种', value: pet.breed, icon: Award },
            { label: '性别', value: pet.gender === 'male' ? '公' : '母', icon: Heart },
            { label: '年龄', value: pet.age || '未知', icon: Info },
            { label: '体重', value: pet.weight + ' kg', icon: Award },
          ].map((item, idx) => (
            <div key={idx} className="bg-surface-container-low rounded-[2rem] p-6 space-y-3 border border-outline-variant/10 shadow-sm">
              <div className="w-10 h-10 rounded-2xl bg-primary/5 flex items-center justify-center text-primary/40">
                <item.icon size={20} />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">{item.label}</p>
                <p className="text-lg font-bold text-on-surface">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Breed Trivia */}
      <section className="space-y-6">
        <div className="px-2 space-y-1">
          <h3 className="text-2xl font-headline font-bold tracking-tight text-secondary">品种百科</h3>
          <p className="text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">德文卷毛猫趣味知识</p>
        </div>
        
        <div className="space-y-4">
          {[
            { title: '外号 "外星人"', content: '因为巨大的耳朵、大眼睛和短脸，德文常被称为猫界的外星人。' },
            { title: '波浪状被毛', content: '它们的毛发非常纤细且呈波浪状，手感像天鹅绒一样柔软。' },
            { title: '高智商与好奇心', content: '德文非常聪明，喜欢学习技巧，并且总是想参与到主人的每一项活动中。' },
          ].map((item, idx) => (
            <div key={idx} className="bg-surface-container-highest rounded-[2.5rem] p-8 flex justify-between items-center group cursor-pointer active:scale-[0.98] transition-all">
              <div className="space-y-2 max-w-[80%]">
                <h4 className="font-bold text-lg text-on-surface">{item.title}</h4>
                <p className="text-sm text-on-surface-variant/70 leading-relaxed">{item.content}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center text-on-surface-variant group-hover:translate-x-1 transition-transform">
                <ChevronRight size={20} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Info */}
      <footer className="pt-10 pb-20 text-center space-y-2">
        <p className="text-[10px] font-bold text-on-surface-variant/30 uppercase tracking-[0.2em]">Devon Care Archive v1.0</p>
        <p className="text-[10px] font-bold text-on-surface-variant/20 uppercase tracking-[0.1em]">© 2024 精灵档案局</p>
      </footer>
    </div>
  );
}
