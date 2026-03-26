import { Pet, CareLog, Toy } from './types';

export const MOCK_PET: Pet = {
  id: '1',
  ownerUid: 'mock-user',
  name: '小法老',
  breed: '德文卷毛猫',
  birthDate: '2023-05-20',
  arrivalDate: '2023-10-15',
  weight: 3.4,
  neutered: true,
  gender: 'male',
  age: '1岁2个月',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLaCOhnEdbb68a-8IssPrdItbs0KqTr2t4lgxjwcwJISLqNeVVraC6AusE6VZnDyuZmSuCy_dbR_SBqgBFdRRxcEFLwyxvvy3Q1AWkkxtvRHWnKzvqcyfTXiAryrQzast3QEDkDrsKGhGh73nyV9nQU3snuVk08vwSPxxeusNgapRnow3IvrLh4Z5hTpUuXEfJZnyeBY2W6cE9YwTogyOwbL6DhzrdhO58D5_ioItPnuwj8GNDZSOK54ehWQbR3s2Sis4IXSi8S-8',
  photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLaCOhnEdbb68a-8IssPrdItbs0KqTr2t4lgxjwcwJISLqNeVVraC6AusE6VZnDyuZmSuCy_dbR_SBqgBFdRRxcEFLwyxvvy3Q1AWkkxtvRHWnKzvqcyfTXiAryrQzast3QEDkDrsKGhGh73nyV9nQU3snuVk08vwSPxxeusNgapRnow3IvrLh4Z5hTpUuXEfJZnyeBY2W6cE9YwTogyOwbL6DhzrdhO58D5_ioItPnuwj8GNDZSOK54ehWQbR3s2Sis4IXSi8S-8'
};

export const MOCK_LOGS: CareLog[] = [
  {
    id: 'l1',
    petId: '1',
    ownerUid: 'mock-user',
    type: 'sop',
    date: new Date().toISOString(),
    title: '早间体重记录',
    completed: true,
    notes: '已于 08:30 完成'
  },
  {
    id: 'l2',
    petId: '1',
    ownerUid: 'mock-user',
    type: 'sop',
    date: new Date().toISOString(),
    title: '观察排便软硬度',
    completed: false,
    priority: 'high',
    notes: '对识别新猫接家后的应激反应至关重要。'
  },
  {
    id: 'l3',
    petId: '1',
    ownerUid: 'mock-user',
    type: 'sop',
    date: new Date().toISOString(),
    title: '耳道检查',
    completed: false,
    notes: '检查是否有德文常见的耳垢堆积或炎症。'
  },
  {
    id: 'l4',
    petId: '1',
    ownerUid: 'mock-user',
    type: 'feeding',
    date: new Date().toISOString(),
    title: '皇家中宠',
    value: 85,
    unit: 'g',
    notes: '肠胃处方粮 • 湿粮'
  }
];

export const MOCK_TOYS: Toy[] = [
  {
    id: 't1',
    petId: '1',
    ownerUid: 'mock-user',
    name: '木天蓼棒',
    type: '逗猫棒',
    preference: 'love',
    rating: 4.8,
    risk: 'low',
    tags: ['感官体验'],
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACQ2e4i4n9ImGibPMl3JBCU2H7g1WxmzOYaNYDYhRensJjOkKQkss1pLojHiJepfJAqKtiXSFGFvjOpg3NBJ1mRUhiBN_2LqYMa7ufNod4LgwteygSb4chlvrgwrk_f6H87LaUGCDSE_ktIrYmN3dCYx3Oetfq2eeSEz2yHnAm52a-Xq6zfoXY4CR35PQ3xOEQWLozNO7hemHcZtgmiH4twswPnvVqtu8KgScHr5t3yabwf4jy_MWY1wxWGy8FUoy2U0X4WNgXvVA'
  },
  {
    id: 't2',
    petId: '1',
    ownerUid: 'mock-user',
    name: '棉绳圈',
    type: '洁齿玩具',
    preference: 'neutral',
    rating: 3.2,
    risk: 'medium',
    tags: ['洁齿'],
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9VwO4_NWrO0h05DMnfhVoAQhmsrDmZJ09oG5LtH-hME3cgSB_LsTeR2jd-BoJjTN0yvcqU1X6PPJgpys93mu0WsPI8FTv_RckUGLXfTfwCvxlenfAGcEzsBYrfjWlLq3Qk60lmwHpBebhTqlDc20GVqvoGUl14w38bhr_RwqxyHvPro6y1YRuUvpsV2aHi_knpBEZkKIaN37gWymvmKRt0vwlVDA_v4lV_umTXWx_o-HEuql4LlM85WLlRCuRmviOWc7n6p49e-Y'
  }
];
