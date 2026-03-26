import React, { useState } from 'react';
import { X, Camera, Save, CheckCircle, AlertCircle, Info, ChevronDown, Calendar, Clock, Heart, Smile, Meh, Frown } from 'lucide-react';
import { cn } from '../lib/utils';
import { Pet, CareLog, Toy } from '../types';
import { addCareLog, addToy } from '../services/dataService';
import { User as FirebaseUser } from 'firebase/auth';

interface AddRecordProps {
  type: 'feeding' | 'vaccine' | 'deworming' | 'toy' | null;
  onClose: () => void;
  pet: Pet | null;
  user: FirebaseUser | null;
}

export default function AddRecord({ type, onClose, pet, user }: AddRecordProps) {
  const [formData, setFormData] = useState<any>({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
    foodType: '干粮',
    value: '',
    unit: 'g',
    notes: '',
    title: '',
    rating: 5,
    risk: 'low',
    tags: [],
    preference: 'love'
  });

  const [saving, setSaving] = useState(false);

  if (!type || !pet || !user) return null;

  const handleSave = async () => {
    setSaving(true);
    try {
      const timestamp = `${formData.date}T${formData.time}:00Z`;
      
      if (type === 'toy') {
        const newToy: Omit<Toy, 'id'> = {
          petId: pet.id,
          ownerUid: user.uid,
          name: formData.title || '新玩具',
          type: formData.toyType || '其他',
          preference: formData.preference as any,
          rating: formData.rating,
          risk: formData.risk as any,
          tags: formData.tags,
          photoUrl: 'https://picsum.photos/seed/toy/400/400'
        };
        await addToy(newToy);
      } else {
        const newLog: Omit<CareLog, 'id'> = {
          petId: pet.id,
          ownerUid: user.uid,
          type: type === 'feeding' ? 'feeding' : 'medical',
          date: timestamp,
          title: formData.title || (type === 'feeding' ? '喂食记录' : type === 'vaccine' ? '疫苗接种' : '驱虫记录'),
          value: formData.value,
          unit: formData.unit,
          notes: formData.notes,
          completed: true
        };
        await addCareLog(newLog);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save record:', error);
    } finally {
      setSaving(false);
    }
  };

  const renderFeeding = () => (
    <div className="space-y-10">
      <section className="space-y-4">
        <label className="text-sm font-semibold tracking-widest text-primary uppercase flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
          食物类别
        </label>
        <div className="flex flex-wrap gap-3">
          {['干粮', '主食罐', '零食', '冻干', '生骨肉'].map(t => (
            <button 
              key={t}
              type="button"
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all active:scale-95",
                formData.foodType === t ? "bg-primary text-white shadow-lg shadow-primary/10" : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest"
              )}
              onClick={() => setFormData({...formData, foodType: t})}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2 bg-surface-container-low p-6 rounded-lg space-y-3">
          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">品牌与口味</label>
          <input 
            className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-0 focus:outline-none placeholder:text-outline/50 text-on-surface" 
            placeholder="例如：巅峰 鲭鱼羊肉" 
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />
        </div>
        <div className="bg-surface-container-low p-6 rounded-lg space-y-3">
          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">进食量</label>
          <div className="flex items-end gap-2">
            <input 
              className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-0 focus:outline-none text-2xl font-headline font-bold" 
              placeholder="50" 
              type="number" 
              value={formData.value}
              onChange={(e) => setFormData({...formData, value: e.target.value})}
            />
            <span className="pb-3 text-primary font-bold">g / ml</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 rounded-lg space-y-3">
          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">喂食时间</label>
          <div className="relative">
            <input 
              className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-0 focus:outline-none font-medium" 
              type="time" 
              value={formData.time}
              onChange={(e) => setFormData({...formData, time: e.target.value})}
            />
            <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none" size={20} />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <label className="text-sm font-semibold tracking-widest text-secondary uppercase flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
          身体反应
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { label: '正常', icon: CheckCircle, color: 'text-secondary' },
            { label: '呕吐', icon: AlertCircle, color: 'text-error' },
            { label: '软便', icon: null, color: '' },
            { label: '拉稀', icon: null, color: '' },
            { label: '过敏', icon: null, color: '' },
          ].map(r => (
            <button 
              key={r.label}
              type="button"
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-variant/30 hover:bg-secondary-container hover:border-secondary-container transition-all"
            >
              {r.icon && <r.icon size={16} className={r.color} />}
              <span className="text-on-surface-variant font-medium">{r.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-1">
          <div className="aspect-square bg-surface-container-highest rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-outline-variant overflow-hidden relative group cursor-pointer">
            <div className="z-10 text-center p-4">
              <Camera className="mx-auto text-outline mb-2" size={32} />
              <p className="text-xs font-bold text-outline uppercase tracking-tighter">拍照记录</p>
            </div>
            <img 
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" 
              src="https://picsum.photos/seed/catfood/400/400" 
              alt="Preview" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="md:col-span-2 space-y-4">
          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">备注信息</label>
          <textarea 
            className="w-full bg-surface-container-low border-none rounded-lg px-4 py-4 focus:ring-0 focus:outline-none placeholder:text-outline/40 text-on-surface-variant text-sm leading-relaxed" 
            placeholder="记录一些细节，例如猫咪的食欲情况..." 
            rows={5}
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          ></textarea>
        </div>
      </section>
    </div>
  );

  const renderVaccine = () => (
    <div className="space-y-10">
      <section className="space-y-8">
        <div className="space-y-3">
          <label className="text-on-surface-variant font-bold text-sm tracking-wide ml-1">疫苗类型</label>
          <div className="grid grid-cols-2 gap-3">
            {['三联疫苗', '狂犬疫苗'].map(v => (
              <button 
                key={v}
                onClick={() => setFormData({...formData, title: v})}
                className={cn(
                  "flex items-center justify-center gap-2 p-4 rounded-lg transition-all",
                  formData.title === v ? "bg-primary-container text-on-primary-container border-2 border-primary shadow-sm" : "bg-surface-container-high text-on-surface hover:bg-primary-container/50"
                )}
              >
                <span className="font-bold">{v}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-on-surface-variant font-bold text-sm tracking-wide ml-1">接种日期</label>
          <div className="relative">
            <input 
              className="w-full bg-surface-container-highest border-none rounded-lg p-5 font-body text-on-surface focus:ring-2 focus:ring-primary/20 transition-all appearance-none" 
              type="date" 
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
            />
            <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 text-primary" size={20} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-on-surface-variant font-bold text-sm tracking-wide ml-1">生产品牌</label>
            <input 
              className="w-full bg-surface-container-low border border-outline-variant/15 rounded-lg p-5 font-body text-on-surface focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all" 
              placeholder="例如：妙三多" 
              type="text" 
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            />
          </div>
        </div>
      </section>
    </div>
  );

  const renderToy = () => (
    <div className="space-y-10">
      <section className="space-y-8">
        <div className="space-y-3">
          <label className="font-headline font-bold text-lg tracking-tight px-1">玩具名称</label>
          <input 
            className="w-full bg-surface-container-highest border-none rounded-md px-5 py-4 focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-on-surface-variant/40 transition-all outline-none" 
            placeholder="例如：激光小红点" 
            type="text" 
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />
        </div>

        <div className="space-y-4">
          <label className="font-headline font-bold text-lg tracking-tight px-1">玩具类型</label>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-6 px-6">
            {['逗猫棒', '互动智力', '猫爬架', '磨牙玩具', '其他'].map(t => (
              <button 
                key={t} 
                onClick={() => setFormData({...formData, toyType: t})}
                className={cn(
                  "shrink-0 px-6 py-2.5 rounded-full font-medium transition-all active:scale-95",
                  formData.toyType === t ? "bg-primary text-white" : "bg-surface-container-highest text-on-surface-variant"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <label className="font-headline font-bold text-lg tracking-tight px-1">猫咪反应</label>
          <div className="grid grid-cols-1 gap-3">
            {[
              { id: 'love', label: '超级喜欢', sub: '爱不释手，玩个不停', icon: Heart, color: 'bg-tertiary-container text-tertiary' },
              { id: 'neutral', label: '一般般', sub: '偶尔玩一下', icon: Smile, color: 'bg-surface-container-highest text-on-surface-variant' },
              { id: 'dislike', label: '没兴趣', sub: '看都不看一眼', icon: Frown, color: 'bg-surface-container-highest text-on-surface-variant' },
            ].map(o => (
              <label 
                key={o.id} 
                className={cn(
                  "flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors group",
                  formData.preference === o.id ? "bg-surface-container-high border-2 border-primary" : "bg-surface-container-low hover:bg-surface-container"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", o.color)}>
                    <o.icon size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-on-surface">{o.label}</p>
                    <p className="text-sm text-on-surface-variant/70">{o.sub}</p>
                  </div>
                </div>
                <input 
                  className="hidden" 
                  name="preference" 
                  type="radio" 
                  checked={formData.preference === o.id}
                  onChange={() => setFormData({...formData, preference: o.id})}
                />
              </label>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  const renderDeworming = () => (
    <div className="space-y-10">
      <section className="space-y-8">
        <div className="space-y-3">
          <label className="text-on-surface-variant font-bold text-sm tracking-wide ml-1">驱虫类型</label>
          <div className="grid grid-cols-2 gap-3">
            {['体内驱虫', '体外驱虫'].map(d => (
              <button 
                key={d}
                onClick={() => setFormData({...formData, title: d})}
                className={cn(
                  "flex items-center justify-center gap-2 p-4 rounded-lg transition-all",
                  formData.title === d ? "bg-tertiary-container text-on-tertiary-container border-2 border-tertiary shadow-sm" : "bg-surface-container-high text-on-surface hover:bg-tertiary-container/50"
                )}
              >
                <span className="font-bold">{d}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-on-surface-variant font-bold text-sm tracking-wide ml-1">驱虫日期</label>
            <div className="relative">
              <input 
                className="w-full bg-surface-container-highest border-none rounded-lg p-5 font-body text-on-surface focus:ring-2 focus:ring-tertiary/20 transition-all appearance-none" 
                type="date" 
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
              <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 text-tertiary" size={20} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-on-surface-variant font-bold text-sm tracking-wide ml-1">当前体重</label>
            <div className="flex items-end gap-2">
              <input 
                className="w-full bg-surface-container-low border border-outline-variant/15 rounded-lg p-5 font-body text-on-surface focus:bg-white focus:ring-2 focus:ring-tertiary/20 transition-all" 
                placeholder="3.5" 
                type="number" 
                value={formData.value}
                onChange={(e) => setFormData({...formData, value: e.target.value})}
              />
              <span className="pb-5 text-tertiary font-bold">kg</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] bg-background overflow-y-auto">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-primary hover:bg-surface-container-low p-2 rounded-full transition-colors">
            <X size={24} />
          </button>
          <h1 className="font-headline font-bold text-2xl tracking-tight text-primary">
            {type === 'feeding' ? '新增喂食记录' : type === 'vaccine' ? '添加接种记录' : type === 'deworming' ? '添加驱虫记录' : type === 'toy' ? '新增玩具' : '添加记录'}
          </h1>
        </div>
        <button 
          onClick={handleSave} 
          disabled={saving}
          className="text-primary font-bold text-lg hover:opacity-80 transition-opacity disabled:opacity-50"
        >
          {saving ? '保存中...' : '保存'}
        </button>
      </header>

      <main className="max-w-2xl mx-auto px-6 pt-6 pb-32">
        {type === 'feeding' && renderFeeding()}
        {type === 'vaccine' && renderVaccine()}
        {type === 'deworming' && renderDeworming()}
        {type === 'toy' && renderToy()}

        <div className="pt-10">
          <button 
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-primary text-on-primary font-headline font-bold py-5 rounded-full text-xl shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <Save size={24} />
            {saving ? '保存中...' : '保存记录'}
          </button>
        </div>
      </main>
    </div>
  );
}
