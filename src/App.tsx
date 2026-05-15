/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Layout as LayoutIcon, 
  Swords, 
  Video, 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  User,
  LogOut,
  Globe,
  Share2,
  Copy,
  Trophy,
  Award,
  AlertTriangle,
  Play
} from 'lucide-react';
import { cn } from './lib/utils';
import { Layout, MatchmakingPost, CreatorVideo, RANKS, RANKS_DATA, MISSION_TEMPLATES, Loadout } from './types';
import { translations } from './translations';

// --- MOCK DATA ---
const CURRENT_USER = { 
  name: 'Pro_Gamer_VN', 
  avatar: 'P', 
  rankId: 'lieutenant', 
  kda: 4.5, 
  uid: 'DF-VN-999',
  honorPoints: 2450,
  tags: ['PC', 'Sáng', 'Tối', 'Chiến Trường Toàn Diện'],
  gender: 'Nam',
  location: 'Hồ Chí Minh'
};

const INITIAL_LEADERBOARD = [
  { name: 'DeltaKing', honorPoints: 12500, rankId: 'general', avatar: 'K' },
  { name: 'GhostSniper', honorPoints: 8900, rankId: 'colonel', avatar: 'G' },
  { name: 'MedicMaster', honorPoints: 7200, rankId: 'major', avatar: 'M' },
  { name: 'TankBuster', honorPoints: 5400, rankId: 'captain', avatar: 'T' },
  { name: 'Pro_Gamer_VN', honorPoints: 2450, rankId: 'lieutenant', avatar: 'P' },
];

const INITIAL_LAYOUTS: Layout[] = [
  { id: '1', title: 'Điều Khiển 2 Ngón - Aim Hỗ Trợ', author: 'ProPlayerVN', fingers: 2, image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop', code: 'DF-7728-1102', copyCount: 15400, rating: 94 },
  { id: '2', title: 'Siêu Cấp 3 Ngón - Cận Chiến', author: 'DeltaGod', fingers: 3, image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop', code: 'DF-9920-X', copyCount: 67900, rating: 89 },
  { id: '3', title: 'Combo 4 Ngón - Sniping', author: 'HeadshotKing', fingers: 4, image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop', code: 'DF-KM-4412', copyCount: 109000, rating: 91 },
  { id: '4', title: '5-Finger Claw (Pro)', author: 'ClawMaster', fingers: 5, image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop', code: 'DF-CLAW-55', copyCount: 45200, rating: 96 },
  { id: '5', title: 'Hybrid PC/Mobile Controls', author: 'DualWielder', fingers: 4, image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=600&auto=format&fit=crop', code: 'DF-HYBRID-88', copyCount: 12000, rating: 88 },
  { id: '6', title: 'Custom Comfort 2-Ngón', author: 'CasualJo', fingers: 2, image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop', code: 'DF-COMF-VO', copyCount: 8900, rating: 82 },
];

const INITIAL_MATCHMAKING: MatchmakingPost[] = [
  { 
    id: 'm1', 
    author: { name: 'Admin_Delta', avatar: 'A', rankId: 'colonel', kda: 3.5, uid: 'DF-1992-001', honorPoints: 5200, tags: ['PC', 'Warfare', 'Cả Ngày'] },
    reqs: { minRank: 'Lieutenant', minKDA: 1.5 },
    missionIds: ['season', 'dept'],
    timestamp: Date.now() - 3600000,
    members: [
      { uid: 'DF-1992-001', name: 'Admin_Delta', avatar: 'A', rankId: 'colonel', kda: 3.5, honorPoints: 5200, status: 'approved' }
    ]
  },
  { 
    id: 'm2', 
    author: { name: 'MedicMain', avatar: 'M', rankId: 'private', kda: 2.1, uid: 'DF-8822-990', honorPoints: 850, tags: ['Mobile', 'Sáng'] },
    reqs: { minRank: 'Private', minKDA: 0.8 },
    missionIds: ['money'],
    timestamp: Date.now() - 7200000,
    members: [
      { uid: 'DF-8822-990', name: 'MedicMain', avatar: 'M', rankId: 'private', kda: 2.1, honorPoints: 850, status: 'approved' },
      { uid: 'applicant1', name: 'Newbie', avatar: 'N', rankId: 'private', kda: 1.2, status: 'pending' }
    ]
  },
  {
    id: 'm-demo',
    author: CURRENT_USER,
    reqs: { minRank: 'Lieutenant', minKDA: 3.0 },
    missionIds: ['rank'],
    timestamp: Date.now() - 1800000,
    members: [
      { ...CURRENT_USER, status: 'approved' },
      { uid: 'u1', name: 'Sói Cô Độc', avatar: 'S', rankId: 'lieutenant', kda: 3.2, honorPoints: 1400, status: 'pending' },
      { uid: 'u2', name: 'Ghost_Hunter', avatar: 'G', rankId: 'lieutenant', kda: 4.1, honorPoints: 3400, status: 'pending' },
    ]
  },
  { 
    id: 'm3', 
    author: { name: 'Speedyvn', avatar: 'V', rankId: 'lieutenant', kda: 2.8, uid: 'DF-VV-88', honorPoints: 1200, tags: ['Mobile', 'Tối'] },
    reqs: { minRank: 'Sergeant', minKDA: 1.2 },
    missionIds: ['blacksite'],
    timestamp: Date.now() - 1200000,
    members: [
      { uid: 'DF-VV-88', name: 'Speedyvn', avatar: 'V', rankId: 'lieutenant', kda: 2.8, honorPoints: 1200, status: 'approved' }
    ]
  },
  { 
    id: 'm4', 
    author: { name: 'Firebrand', avatar: 'F', rankId: 'captain', kda: 3.1, uid: 'DF-FB-01', honorPoints: 2100, tags: ['PC', 'Sáng'] },
    reqs: { minRank: 'Captain', minKDA: 2.5 },
    missionIds: ['season'],
    timestamp: Date.now() - 600000,
    members: [
      { uid: 'DF-FB-01', name: 'Firebrand', avatar: 'F', rankId: 'captain', kda: 3.1, honorPoints: 2100, status: 'approved' }
    ]
  }
];

const INITIAL_LOADOUTS: Loadout[] = [
  {
    id: 'l1',
    title: 'Chiến Trường Toàn Diện',
    weapon: 'G36C',
    author: 'DeltaForceVN',
    tags: ['midRange', 'highAcc'],
    keyAttachments: ['Nòng Giảm Thanh', 'Ống Ngắm x2', 'Tay Cầm Dọc'],
    attachments: ['Nòng Giảm Thanh', 'Ống Ngắm x2', 'Tay Cầm Dọc', 'Băng Đạn Lớn', 'Báng Súng'],
    code: 'G36C-8822-XY',
    isPinned: true,
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'l2',
    title: 'Survival Specialist',
    weapon: 'M4A1',
    author: 'ProP_RankER',
    tags: ['shortRange', 'highAcc'],
    keyAttachments: ['Compact Stock', 'Extended Mag', 'Laser X'],
    attachments: ['Compact Stock', 'Extended Mag', 'Laser X', 'CQB Grip', 'Red Dot Sight'],
    code: 'M4-SS-2024',
    image: 'https://images.unsplash.com/photo-1595183301712-409605333df0?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'l3',
    title: 'Full Theater Warfare',
    weapon: 'K416',
    author: 'MarsSniper',
    tags: ['longRange', 'highAcc'],
    keyAttachments: ['4x Scope', 'Long Sniper Barrel', 'Stable Stock'],
    attachments: ['4x Scope', 'Long Sniper Barrel', 'Stable Stock', '40 Round Mag', 'Angled Grip'],
    code: 'K416-LONG-VZ',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'l4',
    title: 'Ghost Infiltration',
    weapon: 'Vector',
    author: 'SwiftGhost',
    tags: ['shortRange', 'midRange'],
    keyAttachments: ['Ergonomic Grip', 'Blue Laser', 'Drum Mag'],
    attachments: ['Ergonomic Grip', 'Blue Laser', 'Drum Mag', 'Compensator', 'Folding Stock'],
    code: 'VEC-SMG-01',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'l5',
    title: 'Heavy Suppressor Build',
    weapon: 'SCAR-H',
    author: 'TankVN',
    tags: ['midRange', 'longRange'],
    keyAttachments: ['Heavy Suppressor', 'Thermal Scope', 'Bipod'],
    attachments: ['Heavy Suppressor', 'Thermal Scope', 'Bipod', '25 Round Mag', 'Heavy Stock'],
    code: 'SCAR-H-T3',
    image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'l6',
    title: 'CQB King',
    weapon: 'MP5',
    author: 'NoobNoMore',
    tags: ['shortRange'],
    keyAttachments: ['Light Stock', 'Laser X', '9mm Hollow Point'],
    attachments: ['Light Stock', 'Laser X', '9mm Hollow Point', 'Speed Mag', 'Muzzle Brake'],
    code: 'MP5-CQB-99',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=600&auto=format&fit=crop'
  }
];

const INITIAL_VIDEOS: CreatorVideo[] = [
  { id: 'v1', creator: '@SlayerGaming', title: 'Delta Force: Extreme Graphics Update', thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=640&h=360&auto=format&fit=crop', previewUrl: '', watchUrl: 'https://www.tiktok.com/', source: 'TikTok', map: 'zero', topic: 'combat' },
  { id: 'v2', creator: '@TacticalPro', title: 'Ultimate Movement Guide: 4-Finger Claw', thumbnail: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=640&h=360&auto=format&fit=crop', previewUrl: '', watchUrl: 'https://www.tiktok.com/', source: 'TikTok', map: 'space', topic: 'mission' },
  { id: 'v3', creator: '@DeltaMaster', title: 'Top 10 Pro Secrets for Rank Push', thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=640&h=360&auto=format&fit=crop', previewUrl: '', watchUrl: 'https://www.youtube.com/', source: 'YouTube', map: 'layali', topic: 'others' },
  { id: 'v4', creator: '@EliteSquad', title: 'Best Loot Locations in Zero Dam', thumbnail: 'https://images.unsplash.com/photo-1614027164847-1b280068fd7e?q=80&w=640&h=360&auto=format&fit=crop', previewUrl: '', watchUrl: 'https://www.tiktok.com/', source: 'TikTok', map: 'brakkesh', topic: 'items' },
  { id: 'v5', creator: '@StealthOps', title: 'How to Complete Contracts Solo', thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=640&h=360&auto=format&fit=crop', previewUrl: '', watchUrl: 'https://www.youtube.com/', source: 'YouTube', map: 'zero', topic: 'contract' },
  { id: 'v6', creator: '@WarzoneLegend', title: 'Sniper Spotting in Midnight Jungle', thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=640&h=360&auto=format&fit=crop', previewUrl: '', watchUrl: 'https://www.tiktok.com/', source: 'TikTok', map: 'layali', topic: 'combat' },
  { id: 'v7', creator: '@MedicMain', title: 'Healing Tips for Zero Dam Raid', thumbnail: 'https://images.unsplash.com/photo-1614027164847-1b280068fd7e?q=80&w=640&h=360&auto=format&fit=crop', previewUrl: '', watchUrl: 'https://www.youtube.com/', source: 'YouTube', map: 'zero', topic: 'mission' },
];

// --- COMPONENTS ---
const LoadoutCard: React.FC<{ loadout: Loadout; t: any; isRTL?: boolean }> = ({ loadout, t, isRTL }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(loadout.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("gaming-card p-0 group overflow-hidden flex flex-col relative h-full border-white/5 hover:border-primary/30 transition-all", isRTL && "text-right")}>
      {loadout.isPinned && (
        <div className={cn("absolute top-2 z-10 bg-primary text-black text-[9px] font-black px-2 py-0.5 rounded-sm flex items-center gap-1 italic", isRTL ? "right-2" : "left-2")}>
          {isRTL ? <ChevronLeft size={10} className="text-black" /> : <ChevronRight size={10} className="text-black" />}
          {t.loadouts.pinned}
        </div>
      )}
      <div className="aspect-video relative overflow-hidden bg-bg-dark">
         <img src={loadout.image} alt={loadout.weapon} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-all duration-700 group-hover:opacity-100" />
         <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent"></div>
         <div className={cn("absolute bottom-4", isRTL ? "right-4" : "left-4")}>
            <h3 className="text-xl font-black italic uppercase tracking-tighter text-white leading-none mb-1">{loadout.weapon}</h3>
            <p className="text-[9px] text-primary font-black uppercase tracking-widest">
              {t.loadouts.titles?.[loadout.id] || loadout.title}
            </p>
         </div>
      </div>
      <div className="p-4 space-y-4 flex-1 flex flex-col">
         <div className={cn("flex flex-wrap gap-1.5", isRTL && "justify-end")}>
            {loadout.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary text-[8px] font-black uppercase italic tracking-tighter">
                {(t.loadouts.tags as any)[tag] || tag}
              </span>
            ))}
         </div>
         <div className="space-y-1 pt-2">
            {loadout.keyAttachments.map(a => (
              <div key={a} className={cn("flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase italic tracking-tight leading-none group-hover:text-white transition-colors", isRTL && "flex-row-reverse")}>
                <div className="w-1.5 h-1.5 bg-primary/40 rounded-full"></div>
                {a}
              </div>
            ))}
         </div>
         <div className={cn("mt-auto pt-4 flex gap-2", isRTL && "flex-row-reverse")}>
            <button 
                onClick={handleCopy}
                className={cn("flex-1 py-2 text-[9px] font-black uppercase transition-all rounded-sm", copied ? "bg-accent text-black" : "gaming-button-primary")}
            >
                {copied ? t.loadouts.copied : t.loadouts.copy_code}
            </button>
            <button className="px-3 border border-border-gaming hover:bg-white hover:text-black transition-all rounded-sm text-gray-400"><ExternalLink size={14} /></button>
         </div>
      </div>
    </div>
  );
};

const ControlsCard: React.FC<{ layout: Layout; t: any; isRTL?: boolean }> = ({ layout, t, isRTL }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(layout.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("gaming-card p-0 group overflow-hidden h-full flex flex-col", isRTL && "text-right")}>
      <div className="aspect-video relative overflow-hidden bg-bg-dark cursor-pointer" onClick={handleCopy}>
         <img src={layout.image} alt={layout.title} className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-all duration-700" />
         <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent"></div>
         <div className={cn("absolute top-3 bg-primary/20 border border-primary/40 px-2 py-0.5 rounded-full text-[8px] font-black text-primary uppercase", isRTL ? "left-3" : "right-3")}>
            {layout.fingers} {t.layouts.fingers}
         </div>
         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-primary text-black px-4 py-2 text-[10px] font-black uppercase italic rounded-sm shadow-2xl">{t.layouts.copy_hint}</div>
         </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
         <h3 className="font-black italic uppercase tracking-tighter text-base leading-tight mb-2 group-hover:text-primary transition-colors">
           {t.layouts.titles?.[layout.id] || layout.title}
         </h3>
          <div className={cn("flex justify-between items-center text-[9px] text-gray-500 font-bold italic uppercase tracking-widest mb-6", isRTL && "flex-row-reverse")}>
            <span>@{layout.author}</span>
            <span className="text-primary/70">{isRTL ? `${layout.code} :${t.layouts.code_label}` : `${t.layouts.code_label}: ${layout.code}`}</span>
          </div>
         <button 
          onClick={handleCopy}
          className={cn("w-full py-2.5 text-[10px] font-black uppercase transition-all rounded-sm", copied ? "bg-accent text-black" : "gaming-button-primary")}
         >
            {copied ? t.layouts.copied : t.layouts.copy_code}
         </button>
      </div>
    </div>
  );
};

const VideoCard: React.FC<{ vid: CreatorVideo, t: any; isRTL?: boolean }> = ({ vid, t, isRTL }) => {
  const [isPreview, setIsPreview] = useState(false);
  return (
    <div 
      className={cn("gaming-card p-0 flex flex-col border-white/5 group overflow-hidden bg-bg-card/80 hover:border-primary/40 hover:shadow-[0_0_15px_rgba(206,255,0,0.1)] transition-all duration-300", isRTL && "text-right")}
      onMouseEnter={() => setIsPreview(true)}
      onMouseLeave={() => setIsPreview(false)}
    >
      <div className="relative aspect-video overflow-hidden border-b border-white/10">
        <img 
          src={vid.thumbnail} 
          className={cn("w-full h-full object-cover transition-all duration-700", isPreview ? "scale-110 opacity-70 blur-sm" : "opacity-90")} 
          alt={vid.title} 
        />
        
        {isPreview && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <div className="flex flex-col items-center gap-2 animate-pulse">
                <Video className="text-primary" size={32} />
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">{t.videos.preview}</span>
             </div>
          </div>
        )}
        
        <div className={cn("absolute top-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-sm text-[8px] font-black text-white italic border border-white/10 tracking-tighter uppercase", isRTL ? "left-2" : "right-2")}>
           {vid.source}
        </div>
      </div>

      <div className="p-4 flex flex-col justify-between flex-grow space-y-3">
         <div className={cn("flex flex-wrap gap-1.5", isRTL && "justify-end")}>
            {vid.map && (
              <span className="px-2 py-0.5 bg-primary/10 border border-primary/20 text-primary text-[7px] font-black uppercase italic rounded-xs">
                {t.videos.maps[vid.map]}
              </span>
            )}
            {vid.topic && (
              <span className="px-2 py-0.5 bg-white/5 border border-white/10 text-gray-400 text-[7px] font-black uppercase italic rounded-xs">
                {t.videos.topics[vid.topic]}
              </span>
            )}
         </div>

         <div className="space-y-4">
            <div className="space-y-2">
               <h3 className="text-xs font-black italic uppercase tracking-tighter text-white line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                 {vid.title}
               </h3>
               
               <div className={cn("flex items-center gap-2 min-w-0", isRTL && "flex-row-reverse")}>
                  <div className="w-5 h-5 bg-primary rounded-sm flex-shrink-0 flex items-center justify-center font-black text-black text-[9px] italic">
                    {vid.creator.charAt(1)}
                  </div>
                  <p className="text-[9px] font-black italic text-gray-400 truncate uppercase">{vid.creator}</p>
               </div>
            </div>

            <a 
              href={vid.watchUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="gaming-button-primary w-full py-2.5 text-[9px] flex items-center justify-center gap-2 group-hover:brightness-110"
            >
              <span className="hidden sm:inline truncate">{t.videos.watch_on} {vid.source}</span>
              <span className="sm:hidden flex items-center gap-1">
                <Play size={10} className="fill-current" />
                {t.videos.watch}
              </span>
              <ExternalLink size={10} className="flex-shrink-0" />
            </a>
         </div>
      </div>
    </div>
  );
};

const MatchmakingCard: React.FC<{ 
  post: MatchmakingPost; 
  detailed?: boolean;
  t: any;
  onJoin?: (postId: string) => void;
  onApprove?: (postId: string, userId: string) => void;
  onReject?: (postId: string, userId: string) => void;
  onComplete?: (postId: string, userId: string) => void;
  onLeave?: (postId: string) => void;
  onKick?: (postId: string, userId: string) => void;
  onViewProfile?: (user: any) => void;
  showMembers?: boolean;
  isRTL?: boolean;
}> = ({ post, detailed = false, t, onJoin, onApprove, onReject, onComplete, onLeave, onKick, onViewProfile, showMembers = false, isRTL }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(post.author.uid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isLegend = (post.author.honorPoints || 0) >= 5000;
  const isAuthor = post.author.uid === CURRENT_USER.uid;
  const isMember = post.members.some(m => m.uid === CURRENT_USER.uid);
  const myStatus = post.members.find(m => m.uid === CURRENT_USER.uid)?.status;
  const myRecord = post.members.find(m => m.uid === CURRENT_USER.uid);
  const approvedMembers = post.members.filter(m => m.status === 'approved');
  const pendingMembers = post.members.filter(m => m.status === 'pending');
  const isApproved = myStatus === 'approved';
  const isFull = pendingMembers.length >= 20;
  
  return (
    <div className={cn(
      "gaming-card border-white/5 transition-all outline outline-0 outline-primary/0",
      detailed ? "p-6 lg:p-8" : "p-5",
      isLegend ? "border-accent/30 bg-accent/[0.02]" : "hover:border-primary/20",
      showMembers && "outline-1 outline-primary/20 bg-primary/[0.01]",
      isRTL && "text-right"
    )}>
        <div className="flex flex-col gap-5 mb-6">
          <div className={cn("flex items-center gap-4", isRTL && "flex-row-reverse")}>
            <div className={cn(
              "w-12 h-12 rounded-lg flex items-center justify-center font-black text-xl italic border shrink-0",
              isLegend ? "bg-accent/20 border-accent text-accent" : "bg-primary/10 border-primary/20 text-primary"
            )}>
              {post.author.avatar}
            </div>
                    <div className={cn("flex-1", isRTL && "text-right")}>
                       <div className={cn("flex items-center justify-between", isRTL && "flex-row-reverse")}>
                          <div className={cn("flex items-center gap-2 overflow-hidden", isRTL && "flex-row-reverse")}>
                            <h3 
                              onClick={() => onViewProfile?.(post.author)}
                              className={cn(
                                "font-black italic uppercase tracking-tighter text-lg leading-none cursor-pointer hover:underline truncate",
                                isLegend ? "text-accent" : "text-white"
                              )}
                            >@{post.author.name}</h3>
                            {isLegend && <Award size={14} className="text-accent shrink-0" />}
                          </div>
                          <span className="text-[9px] text-gray-500 font-bold italic shrink-0">{new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                       </div>
                       <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 mt-1", isRTL && "flex-row-reverse")}>
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">
                    {(t.ranks as any)[post.author.rankId as any] || post.author.rankId}
                  </span>
                  <span className="w-0.5 h-0.5 bg-gray-800 rounded-full"></span>
                  <span className="text-[9px] font-black text-primary uppercase leading-none">KDA {post.author.kda}</span>
                  <span className="w-0.5 h-0.5 bg-gray-800 rounded-full"></span>
                  <span className="text-[9px] font-black text-accent uppercase leading-none">{post.author.honorPoints} HP</span>
               </div>
               <div className="flex flex-wrap gap-1 mt-2">
                  <span className="px-1.5 py-0.5 bg-primary/10 text-primary border border-primary/20 text-[7px] font-black uppercase italic rounded-xs">{post.author.gender || '??'}</span>
                  {post.author.tags?.slice(0, 3).map(tag => (
                    <span key={tag} className="px-1.5 py-0.5 bg-white/5 border border-white/10 text-[7px] font-bold text-gray-500 uppercase rounded-xs italic">
                      {tag}
                    </span>
                  ))}
               </div>
            </div>
          </div>
       </div>

       <div className={cn("grid grid-cols-1 gap-6 mb-6", showMembers ? "md:grid-cols-2" : "md:grid-cols-1", isRTL && "rtl-grid")}>
          {showMembers && (
            <div className={isRTL ? "text-right" : ""}>
              <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-600 italic mb-3">{t.missions.team} ({approvedMembers.length}/3):</p>
              <div className="space-y-1.5">
                 {approvedMembers.map(m => (
                   <div key={m.uid} className={cn("flex items-center gap-2 p-2 bg-white/5 rounded-sm border border-white/5 group hover:border-primary/30 transition-colors", isRTL && "flex-row-reverse")}>
                      <div className="w-6 h-6 bg-white/10 rounded-sm flex items-center justify-center text-[8px] font-black text-gray-300">{m.avatar}</div>
                      <div className="flex-1">
                         <p 
                          onClick={() => onViewProfile?.(m)}
                          className={cn("text-[9px] font-black italic text-white leading-none cursor-pointer hover:text-primary transition-colors", isRTL && "text-right")}
                         >@{m.name}</p>
                      </div>
                      {isAuthor && m.uid !== CURRENT_USER.uid && (
                        <button 
                          onClick={() => onKick?.(post.id, m.uid)}
                          className="p-1 hover:text-red-500 transition-colors"
                          title={t.missions.kick}
                        >
                          <LogOut size={12} className={isRTL ? "" : "rotate-180"} />
                        </button>
                      )}
                      {m.isComplete && <CheckCircle2 size={12} className="text-primary" />}
                   </div>
                 ))}
                 {approvedMembers.length < 3 && (
                   <div className={cn("flex items-center gap-3 p-2 border border-dashed border-border-gaming rounded-sm opacity-50", isRTL && "flex-row-reverse")}>
                      <div className="w-6 h-6 border border-dashed border-border-gaming rounded-sm flex items-center justify-center text-gray-700"><Plus size={10} /></div>
                      <p className="text-[8px] font-black text-gray-700 uppercase italic">{t.missions.searching}</p>
                   </div>
                 )}
              </div>
            </div>
          )}

          <div className={cn("space-y-4", isRTL && "text-right")}>
             <div>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600 italic mb-3">{t.missions.objective}:</p>
                <div className={cn("flex flex-wrap gap-2", isRTL && "justify-end")}>
                    {post.missionIds.map(mid => (
                      <div key={mid} className="px-3 py-2 bg-primary/5 border border-primary/20 rounded-sm">
                         <p className="text-[10px] font-black uppercase italic tracking-wider text-white">
                           {(t.missions as any)[`obj_${mid}` as any] || mid}
                         </p>
                      </div>
                    ))}
                </div>
             </div>
          </div>
       </div>

        {/* Author View: Pending Requests */}
        {isAuthor && pendingMembers.length > 0 && (
          <div className={cn("mb-8 p-4 bg-primary/5 border border-primary/20 rounded-sm", isRTL && "text-right")}>
             <p className="text-[10px] font-black text-primary uppercase italic mb-4">{t.missions.pending_requests} ({pendingMembers.length})</p>
             <div className="space-y-3">
                {pendingMembers.map(m => (
                  <div key={m.uid} className={cn("flex items-center justify-between bg-black/40 p-3 rounded-sm", isRTL && "flex-row-reverse")}>
                     <div className={cn("flex items-center gap-3", isRTL && "flex-row-reverse")}>
                        <div className="w-8 h-8 bg-white/10 rounded-sm flex items-center justify-center font-black text-xs">{m.avatar}</div>
                        <div className={isRTL ? "text-right" : ""}>
                           <p 
                            onClick={() => onViewProfile?.(m)}
                            className="text-[10px] font-black text-white italic cursor-pointer hover:text-primary transition-colors"
                           >@{m.name}</p>
                           <p className="text-[8px] text-gray-500 uppercase">{t.profile.rank}: {(t.ranks as any)[m.rankId as any] || m.rank} • {t.profile.kda}: {m.kda}</p>
                        </div>
                     </div>
                     <div className={cn("flex gap-2", isRTL && "flex-row-reverse")}>
                        <button 
                          onClick={() => onReject?.(post.id, m.uid)}
                          className="bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1.5 text-[9px] font-black uppercase rounded-sm hover:bg-red-500 hover:text-white transition-all"
                        >
                          {t.missions.reject}
                        </button>
                        <button 
                          onClick={() => onApprove?.(post.id, m.uid)}
                          className="bg-primary text-black px-4 py-1.5 text-[9px] font-black uppercase rounded-sm hover:brightness-110"
                        >
                          {t.missions.approve}
                        </button>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        )}

       <div className="flex gap-3 mt-auto">
          {!isMember && (
            <button 
              onClick={() => onJoin?.(post.id)}
              disabled={isFull}
              className={cn("flex-1 gaming-button-primary !py-3 text-[10px]", isFull && "opacity-50 grayscale cursor-not-allowed")}
            >
              {isFull ? t.missions.full_queue : t.missions.join_team}
            </button>
          )}

          {isMember && !isApproved && (
            <button disabled className="flex-1 bg-white/10 text-gray-500 !py-3 text-[10px] font-black uppercase italic tracking-widest cursor-default rounded-sm">
              {t.missions.waiting_approve}
            </button>
          )}

          {isApproved && !myRecord?.isComplete && (
            <button 
              onClick={() => onComplete?.(post.id, CURRENT_USER.uid)}
              className="flex-1 bg-accent text-black !py-3 text-[10px] font-black uppercase italic tracking-widest hover:brightness-110 rounded-sm shadow-lg shadow-accent/20"
            >
              {t.missions.report_complete}
            </button>
          )}

          {isApproved && myRecord?.isComplete && (
            <div className="flex-1 bg-primary/20 border border-primary/40 text-primary !py-3 text-[10px] font-black uppercase italic tracking-widest text-center rounded-sm flex items-center justify-center gap-2">
              <CheckCircle2 size={14} /> {t.missions.task_done}
            </div>
          )}

          {isMember && !isAuthor && (
            <button 
              onClick={() => onLeave?.(post.id)}
              className="px-6 py-3 bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-sm flex items-center justify-center text-[9px] font-black uppercase italic"
            >
              {t.missions.leave_group}
            </button>
          )}

          <button 
            onClick={handleCopy} 
            className="px-6 py-3 bg-bg-dark border border-border-gaming text-gray-400 hover:text-white transition-all rounded-sm flex items-center justify-center"
            title="Copy UID"
          >
            {copied ? <CheckCircle2 size={16} className="text-primary" /> : <Copy size={16} />}
          </button>
       </div>
    </div>
  );
};

export default function App() {
  const [language, setLanguage] = useState('vi');
  const [isLangOpen, setIsLangOpen] = useState(false);
  
  const t = useMemo(() => {
    const base = translations.en;
    const target = (translations as any)[language] || (translations as any).vi;
    
    // Deep merge sections that might be missing
    return {
      ...base,
      ...target,
      tabs: { ...base.tabs, ...target.tabs },
      header: { ...base.header, ...target.header },
      profile: { ...base.profile, ...target.profile },
      leaderboard: { ...base.leaderboard, ...target.leaderboard },
      hero: { ...base.hero, ...target.hero },
      subtabs: { ...base.subtabs, ...target.subtabs },
      loadouts: { ...base.loadouts, ...target.loadouts },
      layouts: { ...base.layouts, ...target.layouts },
      missions: { ...base.missions, ...target.missions },
      footer: { ...base.footer, ...target.footer },
      ranks: { ...base.ranks, ...target.ranks },
      videos: { ...base.videos, ...target.videos },
    };
  }, [language]);

  const isRTL = language === 'ar';

  const [activeTab, setActiveTab] = useState<'featured' | 'loadouts' | 'layouts' | 'missions' | 'videos'>('featured');
  const [missionsSubTab, setMissionsSubTab] = useState<'browse' | 'create' | 'my_group'>('browse');
  const [featuredSubTab, setFeaturedSubTab] = useState<'loadouts' | 'missions' | 'videos'>('loadouts');
  const [layouts] = useState<Layout[]>(INITIAL_LAYOUTS);
  const [loadouts, setLoadouts] = useState<Loadout[]>(INITIAL_LOADOUTS);
  const [matchmaking, setMatchmaking] = useState<MatchmakingPost[]>(INITIAL_MATCHMAKING);
  const [videos] = useState<CreatorVideo[]>(INITIAL_VIDEOS);
  const [showPostMission, setShowPostMission] = useState(false);
  const [showPostLoadout, setShowPostLoadout] = useState(false);
  const [postLoadoutStep, setPostLoadoutStep] = useState<'input' | 'preview'>('input');
  const [tempCode, setTempCode] = useState('');
  const [generatedLoadout, setGeneratedLoadout] = useState<Loadout | null>(null);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [honorPoints, setHonorPoints] = useState<number>(CURRENT_USER.honorPoints);
  const [showProfile, setShowProfile] = useState(false);
  const [viewingUser, setViewingUser] = useState<any>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [userProfile, setUserProfile] = useState(CURRENT_USER);
  const [layoutFilter, setLayoutFilter] = useState('All');
  const [videoFilter, setVideoFilter] = useState('All');
  const [videoMapFilter, setVideoMapFilter] = useState('all');
  const [videoTopicFilter, setVideoTopicFilter] = useState('all');
  const [videoSearch, setVideoSearch] = useState('');
  const [isFindingTeam, setIsFindingTeam] = useState(false);
  const [joinConflictPostId, setJoinConflictPostId] = useState<string | null>(null);

  // Mock: Missions the user hasn't finished yet
  const myIncompleteMissionIds = useMemo(() => ['season', 'rank', 'blacksite'], []);

  const handleJoin = (postId: string) => {
    // Check if user already in a group (Active as Author or Approved Member)
    const activeGroup = matchmaking.find(p => 
      p.author.uid === CURRENT_USER.uid || 
      p.members.some(m => m.uid === CURRENT_USER.uid && m.status === 'approved')
    );

    if (activeGroup && activeGroup.id !== postId) {
      setJoinConflictPostId(postId);
      return;
    }

    setMatchmaking(prev => prev.map(post => {
      if (post.id === postId) {
        if (post.members.some(m => m.uid === CURRENT_USER.uid)) return post;
        const pendingCount = post.members.filter(m => m.status === 'pending').length;
        if (pendingCount >= 20) {
          alert(language === 'vi' ? 'Hàng chờ gia nhập đã đầy (Tối đa 20 người)' : 'Queue is full (Max 20)');
          return post;
        }
        return {
          ...post,
          members: [
            ...post.members,
            { ...CURRENT_USER, status: 'pending' }
          ]
        };
      }
      return post;
    }));
  };

  const handleConfirmJoin = () => {
    if (!joinConflictPostId) return;

    // First leave all current groups/remove own posts
    setMatchmaking(prev => {
      const cleaned = prev.filter(p => p.author.uid !== CURRENT_USER.uid).map(p => ({
        ...p,
        members: p.members.filter(m => m.uid !== CURRENT_USER.uid)
      }));
      
      // Then join new
      return cleaned.map(post => {
        if (post.id === joinConflictPostId) {
          return {
            ...post,
            members: [
              ...post.members,
              { ...CURRENT_USER, status: 'pending' }
            ]
          };
        }
        return post;
      });
    });

    setJoinConflictPostId(null);
  };

  const handleKick = (postId: string, userId: string) => {
    setMatchmaking(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          members: post.members.filter(m => m.uid !== userId)
        };
      }
      return post;
    }));
  };

  const handleLeaveGroup = (postId: string) => {
    setMatchmaking(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          members: post.members.filter(m => m.uid !== CURRENT_USER.uid)
        };
      }
      return post;
    }));
  };

  const openProfile = (user: any) => {
    setViewingUser(user);
    setShowProfile(true);
  };

  const handleApprove = (postId: string, userId: string) => {
    setMatchmaking(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          members: post.members.map(m => m.uid === userId ? { ...m, status: 'approved' } : m)
        };
      }
      return post;
    }));
  };

  const handleReject = (postId: string, userId: string) => {
    setMatchmaking(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          members: post.members.filter(m => m.uid !== userId)
        };
      }
      return post;
    }));
  };

  const handleCompleteMission = (postId: string, userId: string) => {
    setMatchmaking(prev => prev.map(post => {
      if (post.id === postId) {
        const updatedMembers = post.members.map(m => m.uid === userId ? { ...m, isComplete: true } : m);
        const approved = updatedMembers.filter(m => m.status === 'approved');
        const allDone = approved.length >= 2 && approved.every(m => m.isComplete);
        
        if (allDone) {
          setHonorPoints(hp => hp + 50);
        }
        
        return { ...post, members: updatedMembers };
      }
      return post;
    }));
  };

  const handlePostMission = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const missionId = formData.get('template') as string;
    const rankId = formData.get('rank') as string;
    const kda = parseFloat(formData.get('kda') as string);

    const newPost: MatchmakingPost = {
      id: Math.random().toString(36).substr(2, 9),
      author: { ...CURRENT_USER, rank: (t.ranks as any)[CURRENT_USER.rankId] },
      reqs: { minRank: (t.ranks as any)[rankId] || rankId, minKDA: kda },
      missionIds: [missionId],
      timestamp: Date.now(),
      members: [{ ...CURRENT_USER, rank: (t.ranks as any)[CURRENT_USER.rankId], status: 'approved' }]
    };

    setMatchmaking([newPost, ...matchmaking]);
    setMissionsSubTab('manage');
  };

  const handleAnalyzeCode = (e: React.FormEvent) => {
    e.preventDefault();
    setPostLoadoutStep('preview');
    // Simulate API call
    setTimeout(() => {
      const mockLoadout: Loadout = {
        id: Math.random().toString(),
        title: 'Chế Độ Tự Chọn',
        weapon: 'AK-47',
        author: CURRENT_USER.name,
        tags: ['longRange', 'midRange'],
        attachments: ['Nòng Dài', 'Tay Cầm Dọc', 'Băng Đạn Lớn', 'Ống Ngắm x4', 'Báng Súng Chống Giật', 'Laser Đặc Biệt'],
        keyAttachments: [],
        code: tempCode,
        image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&q=80&w=600'
      };
      setGeneratedLoadout(mockLoadout);
    }, 1000);
  };

  const handleFinalizeLoadout = () => {
    if (!generatedLoadout) return;
    const finalized: Loadout = {
      ...generatedLoadout,
      keyAttachments: selectedKeys
    };
    setLoadouts([finalized, ...loadouts]);
    setShowPostLoadout(false);
    setPostLoadoutStep('input');
    setTempCode('');
    setGeneratedLoadout(null);
    setSelectedKeys([]);
  };

  const toggleKey = (att: string) => {
    if (selectedKeys.includes(att)) {
      setSelectedKeys(prev => prev.filter(k => k !== att));
    } else {
      if (selectedKeys.length < 3) {
        setSelectedKeys(prev => [...prev, att]);
      }
    }
  };

  const [filterQuick, setFilterQuick] = useState(false);
  const filteredMatchmaking = useMemo(() => {
    let list = matchmaking;
    if (filterQuick) {
      list = list.filter(post => post.missionIds.some(id => myIncompleteMissionIds.includes(id)));
    }
    return list;
  }, [matchmaking, filterQuick, myIncompleteMissionIds]);

  return (
    <div 
      className="min-h-screen flex bg-black font-sans selection:bg-primary selection:text-black flex-row overflow-hidden"
    >
      {/* --- SIDEBAR --- */}
      <aside 
        className="w-20 lg:w-48 bg-bg-card border-r border-border-gaming flex flex-col items-center sticky top-0 h-screen z-50 transition-all pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
        style={{ paddingLeft: 'env(safe-area-inset-left)' }}
      >
        <div className="py-6 lg:py-8 flex flex-col items-center gap-2">
          <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary flex items-center justify-center rounded-sm rotate-45 mb-2">
            <Gamepad2 className="-rotate-45 text-black" size={20} />
          </div>
          <span className="hidden lg:block text-[10px] font-black text-primary italic uppercase tracking-[0.2em] text-center">DF PORTAL</span>
        </div>

        <nav className="flex-1 w-full mt-2 lg:mt-4 flex flex-col items-center overflow-y-auto no-scrollbar">
          <button onClick={() => setActiveTab('featured')} className={cn("nav-item", activeTab === 'featured' && "nav-item-active")}>
            <Globe size={18} className="shrink-0" />
            <span className="hidden lg:block truncate">{t.tabs.featured}</span>
          </button>
          <button onClick={() => setActiveTab('loadouts')} className={cn("nav-item", activeTab === 'loadouts' && "nav-item-active")}>
            <Swords size={18} className="shrink-0" />
            <span className="hidden lg:block truncate">{t.tabs.loadouts}</span>
          </button>
          <button onClick={() => setActiveTab('layouts')} className={cn("nav-item", activeTab === 'layouts' && "nav-item-active")}>
            <LayoutIcon size={18} className="shrink-0" />
            <span className="hidden lg:block truncate">{t.tabs.layouts}</span>
          </button>
          <button onClick={() => setActiveTab('missions')} className={cn("nav-item", activeTab === 'missions' && "nav-item-active")}>
            <Gamepad2 size={18} className="shrink-0" />
            <span className="hidden lg:block truncate">{t.tabs.missions}</span>
          </button>
          <button onClick={() => setActiveTab('videos')} className={cn("nav-item", activeTab === 'videos' && "nav-item-active")}>
            <Video size={18} className="shrink-0" />
            <span className="hidden lg:block truncate">{t.tabs.creators}</span>
          </button>
        </nav>

        {/* User Controls in Sidebar for Mobile, Hidden on Desktop (handled by Header) */}
        <div className="w-full px-2 lg:px-4 pb-6 mt-auto flex flex-col items-center gap-4">
          {/* Mobile Profile & Stats */}
          <div className="flex lg:hidden flex-col items-center gap-4 w-full">
            <button 
              onClick={() => setShowLeaderboard(true)}
              className="w-10 h-10 rounded-sm bg-accent/10 flex items-center justify-center text-accent border border-accent/20 cursor-pointer"
            >
              <Trophy size={18} />
            </button>
            <div 
              onClick={() => setShowProfile(true)}
              className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center text-primary border border-primary/20 cursor-pointer"
            >
              <User size={18} />
            </div>
            
            {/* Lang for mobile */}
            <div className="relative">
                <button 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="w-10 h-10 rounded-sm bg-bg-card border border-primary/30 text-primary flex items-center justify-center text-[8px] font-black italic"
                >
                  {language.toUpperCase()}
                </button>
                {isLangOpen && (
                  <div className="absolute bottom-full left-0 mb-2 w-32 bg-bg-card border border-border-gaming rounded-sm shadow-2xl p-1 grid grid-cols-2 gap-1 z-[60]">
                    {['cn', 'en', 'tw', 'es', 'pt', 'tr', 'ar', 'id', 'th', 'vi'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setLanguage(lang);
                          setIsLangOpen(false);
                        }}
                        className={cn(
                          "px-2 py-2 text-[10px] font-black uppercase italic rounded-sm transition-all",
                          language === lang ? "bg-primary text-black" : "text-gray-500 hover:text-white hover:bg-white/5"
                        )}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
            </div>

            <button className="w-10 h-10 rounded-sm bg-primary flex items-center justify-center text-black">
              <LogOut size={18} />
            </button>
          </div>

          {/* Desktop Footer icons (removed redundant profile/trophy as per request) */}
          <div className="hidden lg:flex flex-col items-center gap-4">
             {/* Redundant icons removed as per request */}
          </div>
        </div>
      </aside>

      {/* --- MAIN AREA --- */}
      <div 
        className="flex-1 flex flex-col min-w-0 h-screen"
        style={{ paddingRight: 'env(safe-area-inset-right)' }}
      >
        {/* --- HEADER --- */}
        <header className="h-16 border-b border-border-gaming flex items-center justify-between px-6 lg:px-10 bg-bg-dark/80 backdrop-blur-md sticky top-0 z-40 pt-[env(safe-area-inset-top)] box-content">
          <div className="flex items-center gap-4 min-w-0 flex-1">
             <div className="w-1.5 h-6 bg-primary shrink-0"></div>
             <h1 className="text-base lg:text-lg font-black italic uppercase tracking-[0.1em] text-white truncate pr-4">
              {(() => {
                const title = (() => {
                  switch(activeTab) {
                    case 'featured': return t.header.portal_comm;
                    case 'loadouts': return t.header.tactical_loadouts;
                    case 'layouts': return t.header.control_mechanics;
                    case 'missions': return t.header.team_finding;
                    case 'videos': return t.header.creators_hub;
                    case 'creators': return t.header.creators_hub;
                    case 'leaderboard': return t.header.leaderboard;
                    case 'profile': return t.profile?.title || 'Profile';
                    default: return t.header.portal_comm;
                  }
                })();
                return title;
              })()}
            </h1>
          </div>
          
          <div className="hidden lg:flex items-center gap-4 shrink-0 px-[env(safe-area-inset-right)]">
            <div className="flex items-center gap-4 border-r border-white/10 pr-4">
                <div className="flex items-center gap-1">
                   <div className="flex flex-col items-end">
                    <p className="text-[8px] text-gray-500 font-black uppercase italic leading-none">{t.header.rewards}</p>
                    <p className="text-[11px] font-black text-reward italic leading-tight">{honorPoints} HP</p>
                   </div>
                   <Trophy size={14} className="text-reward ml-1" />
                </div>
               <button 
                onClick={() => setShowLeaderboard(true)}
                className="w-8 h-8 rounded-sm bg-accent/10 flex items-center justify-center text-accent border border-accent/20 cursor-pointer hover:bg-accent hover:text-black transition-colors"
                title={t.header.leaderboard}
               >
                  <Trophy size={16} />
               </button>
               <div 
                onClick={() => setShowProfile(true)}
                className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center text-primary border border-primary/20 cursor-pointer hover:bg-primary hover:text-black transition-colors"
               >
                  <User size={16} />
               </div>
            </div>
            <div className="relative">
                <button 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="gaming-button !py-1.5 !px-3 text-[9px] border-primary/30 text-primary hover:bg-primary hover:text-black flex items-center gap-2"
                >
                  <Globe size={12} /> {language.toUpperCase()}
                </button>
                {isLangOpen && (
                  <div className="absolute top-full right-0 mt-2 w-32 bg-bg-card border border-border-gaming rounded-sm shadow-2xl p-1 grid grid-cols-2 gap-1 z-[60]">
                    {['cn', 'en', 'tw', 'es', 'pt', 'tr', 'ar', 'id', 'th', 'vi'].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setLanguage(lang);
                          setIsLangOpen(false);
                        }}
                        className={cn(
                          "px-2 py-2 text-[10px] font-black uppercase italic rounded-sm transition-all",
                          language === lang ? "bg-primary text-black" : "text-gray-500 hover:text-white hover:bg-white/5"
                        )}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
            </div>
            <button className="gaming-button-primary !py-1.5 !px-4 text-[10px] whitespace-nowrap">{t.header.logout}</button>
          </div>
          
          {/* Mobile Points Display only in Header */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <div className="flex flex-col items-end">
              <p className="text-[11px] font-black text-reward italic leading-tight whitespace-nowrap">{honorPoints} HP</p>
            </div>
            <Trophy size={14} className="text-reward shrink-0" />
          </div>
        </header>

        {/* --- CONTENT --- */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-10 bg-gradient-to-br from-bg-dark to-black no-scrollbar pb-[env(safe-area-inset-bottom)]">
          <AnimatePresence mode="wait">
            {activeTab === 'featured' && (
              <motion.div 
                key="featured"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-10 max-w-7xl mx-auto"
              >
                {/* Hero Banner */}
                <div className="gaming-card relative overflow-hidden h-[340px] md:h-[400px] flex items-center p-8 lg:p-16 bg-gradient-to-r from-bg-card via-bg-card/90 to-transparent border-primary/20 group">
                    <img src="https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?auto=format&fit=crop&q=80&w=1400" className="absolute right-0 top-0 h-full w-3/4 object-cover opacity-20 transition-all duration-1000 group-hover:scale-105" alt="Banner" />
                    <div className={cn("relative z-10 max-w-lg", isRTL && "text-right")}>
                      <p className={cn("text-primary font-black uppercase text-[10px] tracking-[0.4em] mb-6 italic flex items-center gap-3", isRTL && "justify-end")}>
                        {!isRTL && <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>}
                        {t.hero.label}
                        {isRTL && <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>}
                      </p>
                      <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-none tracking-tighter mb-8 text-white">{t.hero.title}</h2>
                      <div className={cn("flex gap-4", isRTL && "justify-end")}>
                         <button onClick={() => setActiveTab('missions')} className="gaming-button-primary px-10 !py-3">{t.hero.join_now}</button>
                         <button onClick={() => setActiveTab('loadouts')} className="gaming-button px-10 !py-3 font-black">{t.hero.view_details}</button>
                      </div>
                    </div>
                </div>

                {/* Section Controls */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border-gaming pb-6">
                    <div className="flex gap-2 p-1 bg-border-gaming/30 w-fit rounded-sm self-start">
                      <button onClick={() => setFeaturedSubTab('loadouts')} className={cn("px-6 py-2 text-[10px] font-black uppercase italic tracking-widest rounded-sm transition-all", featuredSubTab === 'loadouts' ? "bg-primary text-black" : "text-gray-500 hover:text-white")}>{t.subtabs.loadouts}</button>
                      <button onClick={() => setFeaturedSubTab('missions')} className={cn("px-6 py-2 text-[10px] font-black uppercase italic tracking-widest rounded-sm transition-all", featuredSubTab === 'missions' ? "bg-primary text-black" : "text-gray-500 hover:text-white")}>{t.subtabs.missions}</button>
                      <button onClick={() => setFeaturedSubTab('videos')} className={cn("px-6 py-2 text-[10px] font-black uppercase italic tracking-widest rounded-sm transition-all", featuredSubTab === 'videos' ? "bg-primary text-black" : "text-gray-500 hover:text-white")}>{t.subtabs.videos}</button>
                    </div>
                    <button onClick={() => setActiveTab(featuredSubTab === 'loadouts' ? 'loadouts' : featuredSubTab === 'missions' ? 'missions' : 'videos')} className="text-[10px] font-black text-primary flex items-center gap-2 hover:underline uppercase italic">
                        {t.subtabs.view_all} <ChevronRight size={14} />
                    </button>
                </div>

                {/* Sub Tab Grid */}
                <div className={cn(
                  "grid gap-6",
                  featuredSubTab === 'videos' ? "grid-cols-2 md:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto" : 
                  featuredSubTab === 'missions' ? "grid-cols-1 md:grid-cols-2" :
                  "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                )}>
                   {featuredSubTab === 'loadouts' && loadouts.map(gun => <LoadoutCard key={gun.id} loadout={gun} t={t} isRTL={isRTL} />)}
                   {featuredSubTab === 'missions' && matchmaking.slice(0, 4).map(post => (
                     <MatchmakingCard 
                        key={post.id} 
                        post={post} 
                        t={t}
                        onJoin={handleJoin}
                        onApprove={handleApprove}
                        onReject={handleReject}
                        onComplete={handleCompleteMission}
                        onLeave={handleLeaveGroup}
                        onViewProfile={openProfile}
                        isRTL={isRTL}
                     />
                   ))}
                   {featuredSubTab === 'videos' && videos.map(vid => <VideoCard key={vid.id} vid={vid} t={t} isRTL={isRTL} />)}
                </div>
              </motion.div>
            )}

            {activeTab === 'loadouts' && (
               <motion.div 
                key="loadouts"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                className="max-w-7xl mx-auto space-y-8"
               >
                 <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <div className="flex items-center gap-2">
                       <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-sm">
                          <Search size={14} className="text-gray-500" />
                          <input type="text" placeholder={t.loadouts.search} className="bg-transparent border-none focus:outline-none text-[10px] font-black italic uppercase text-white w-40" />
                       </div>
                       <button className="gaming-button !py-2 !px-4 text-[10px] flex items-center gap-2">
                          <Filter size={14} /> {t.loadouts.filter}
                       </button>
                    </div>
                    <div className="flex items-center gap-2">
                       <button onClick={() => setShowPostLoadout(true)} className="gaming-button-primary !py-2 !px-6 text-[10px] flex items-center gap-2">
                          <Plus size={14} /> {t.loadouts.create}
                       </button>
                       <button onClick={() => setLoadouts([...loadouts].sort(() => 0.5 - Math.random()))} className="gaming-button !py-2 !px-4 text-[10px]">
                          {t.loadouts.more}
                       </button>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                   {loadouts.map(gun => <LoadoutCard key={gun.id} loadout={gun} t={t} isRTL={isRTL} />)}
                 </div>
               </motion.div>
            )}

            {activeTab === 'layouts' && (
              <motion.div 
                key="layouts"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                className="max-w-7xl mx-auto space-y-8"
              >
                <div className="flex flex-wrap gap-2 mb-6">
                   {['All', 'Operation', 'Warfare', '2 Fingers', '3 Fingers', '4 Fingers'].map(tag => (
                     <button 
                      key={tag} 
                      onClick={() => setLayoutFilter(tag)}
                      className={cn(
                        "px-4 py-2 border text-[9px] font-black uppercase italic tracking-widest transition-all rounded-sm",
                        layoutFilter === tag ? "bg-primary text-black border-primary" : "bg-white/5 border-white/10 text-gray-500 hover:text-white"
                      )}
                     >
                       {tag}
                     </button>
                   ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {layouts
                    .filter(l => {
                      if (layoutFilter === 'All') return true;
                      if (layoutFilter.includes('Finger') && l.fingers.toString() === layoutFilter.split(' ')[0]) return true;
                      // Mocking Operation/Warfare filter for now as layouts don't have this property in mock data
                      return true; 
                    })
                    .map(layout => <ControlsCard key={layout.id} layout={layout} t={t} isRTL={isRTL} />)}
                </div>
              </motion.div>
            )}

            {activeTab === 'missions' && (
              <motion.div 
                key="missions"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                className="max-w-5xl mx-auto space-y-8"
              >
                {/* Mission Header & Controls */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-10">
                   <div className="flex flex-wrap items-center gap-2 p-1 bg-border-gaming/20 rounded-sm">
                      <button onClick={() => setMissionsSubTab('browse')} className={cn("px-6 py-2 text-[10px] font-black uppercase italic tracking-widest transition-all rounded-sm", missionsSubTab === 'browse' ? "bg-primary text-black" : "text-gray-500 hover:text-white")}>{t.subtabs.find_group}</button>
                      <button onClick={() => setMissionsSubTab('my_group')} className={cn("px-6 py-2 text-[10px] font-black uppercase italic tracking-widest transition-all rounded-sm", missionsSubTab === 'my_group' ? "bg-primary text-black" : "text-gray-500 hover:text-white")}>{t.subtabs.my_group}</button>
                      <button onClick={() => setMissionsSubTab('create')} className={cn("px-6 py-2 text-[10px] font-black uppercase italic tracking-widest transition-all rounded-sm", missionsSubTab === 'create' ? "bg-primary text-black" : "text-gray-500 hover:text-white")}>{t.subtabs.create_post}</button>
                   </div>
                   
                   {missionsSubTab === 'browse' && (
                      <div className="flex items-center gap-3">
                         <button 
                          onClick={() => {
                            setIsFindingTeam(true);
                            setTimeout(() => setIsFindingTeam(false), 2000);
                          }}
                          disabled={isFindingTeam}
                          className="px-6 py-2 bg-accent text-black text-[10px] font-black uppercase italic tracking-widest rounded-sm shadow-lg shadow-accent/20 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
                         >
                            {isFindingTeam ? t.missions.searching : t.missions.auto_find}
                         </button>
                         <button 
                          onClick={() => setFilterQuick(!filterQuick)}
                          className={cn("px-4 py-2 border text-[10px] font-black uppercase italic tracking-widest rounded-sm transition-all flex items-center gap-2", 
                            filterQuick ? "bg-primary text-black border-primary" : "border-border-gaming text-gray-500 hover:text-white")}
                         >
                            <Trophy size={14} className={filterQuick ? "rotate-45 transition-transform" : ""} /> {t.missions.quick_find}
                         </button>
                      </div>
                   )}
                </div>

                 {missionsSubTab === 'browse' && (
                  <div className="space-y-6">
                    {filterQuick && (
                      <div className="p-4 bg-primary/10 border border-primary/30 rounded-sm flex items-center justify-between animate-pulse">
                         <p className="text-[10px] font-black text-primary uppercase italic">{t.missions.filtering.replace('{count}', filteredMatchmaking.length.toString())}</p>
                         <button onClick={() => setFilterQuick(false)} className="text-[9px] font-bold text-white hover:underline uppercase">{t.missions.clear_filter}</button>
                      </div>
                    )}
                    {filteredMatchmaking.filter(p => p.author.uid !== CURRENT_USER.uid).length === 0 ? (
                      <div className="gaming-card p-12 text-center flex flex-col items-center gap-4 border-dashed opacity-40">
                         <Search size={40} className="text-gray-700" />
                         <p className="text-xs font-black uppercase text-gray-600 italic tracking-[0.2em]">{t.missions.no_results}</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredMatchmaking.filter(p => p.author.uid !== CURRENT_USER.uid).map(post => (
                        <MatchmakingCard 
                          key={post.id} 
                          post={post} 
                          detailed 
                          t={t}
                          onJoin={handleJoin}
                          onApprove={handleApprove}
                          onReject={handleReject}
                          onComplete={handleCompleteMission}
                          onLeave={handleLeaveGroup}
                          onViewProfile={openProfile}
                          isRTL={isRTL}
                        />
                      ))}
                    </div>
                    )}
                  </div>
                )}

                {missionsSubTab === 'my_group' && (
                   <div className="space-y-6">
                      <div className="flex justify-between items-center bg-white/5 p-4 rounded-sm border border-white/10 uppercase italic">
                         <p className="text-[10px] font-black text-gray-400">{t.subtabs.my_group}</p>
                         <p className="text-[10px] font-black text-primary uppercase italic">
                            {matchmaking.filter(p => p.author.uid === CURRENT_USER.uid || p.members.some(m => m.uid === CURRENT_USER.uid)).length} {t.missions.active_posts.split(' ')[1]}
                         </p>
                      </div>
                      {matchmaking.filter(p => p.author.uid === CURRENT_USER.uid || p.members.some(m => m.uid === CURRENT_USER.uid)).length === 0 ? (
                        <div className="gaming-card p-12 text-center opacity-40 italic uppercase text-[10px] font-black tracking-widest">{t.missions.no_results}</div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {matchmaking.filter(p => p.author.uid === CURRENT_USER.uid || p.members.some(m => m.uid === CURRENT_USER.uid)).map(post => (
                              <MatchmakingCard 
                                key={post.id} 
                                post={post} 
                                detailed 
                                showMembers
                                t={t}
                                onJoin={handleJoin}
                                onApprove={handleApprove}
                                onReject={handleReject}
                                onComplete={handleCompleteMission}
                                onLeave={handleLeaveGroup}
                                onKick={handleKick}
                                onViewProfile={openProfile}
                                isRTL={isRTL}
                              />
                            ))}
                        </div>
                      )}
                   </div>
                )}

                {missionsSubTab === 'create' && (
                   <div className="gaming-card p-10 max-w-2xl mx-auto border-primary/30">
                     <h2 className="text-2xl font-black uppercase italic mb-8 border-l-4 border-primary pl-4 text-white">{t.missions.create_title}</h2>
                     <form onSubmit={handlePostMission} className="space-y-8">
                       <div>
                         <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.missions.label_mission}</label>
                         <select 
                           name="template" 
                           required 
                           className="w-full bg-bg-dark border border-border-gaming p-4 text-[11px] focus:outline-none focus:border-primary appearance-none text-white font-black italic tracking-widest"
                         >
                           {MISSION_TEMPLATES.map((tm) => (
                              <option key={tm.id} value={tm.id}>{(t.missions as any)[`obj_${tm.id}` as any] || tm.title}</option>
                           ))}
                         </select>
                       </div>

                       <div className="grid grid-cols-2 gap-6">
                         <div>
                           <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.missions.label_rank}</label>
                           <select name="rank" className="w-full bg-bg-dark border border-border-gaming p-4 text-[11px] focus:outline-none focus:border-primary appearance-none font-black text-white italic">
                             {RANKS_DATA.map(r => <option key={r.id} value={r.id}>{(t.ranks as any)[r.id] || r.name}</option>)}
                           </select>
                         </div>
                         <div>
                           <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.missions.label_kda}</label>
                           <input name="kda" type="number" step="0.1" defaultValue={1.5} className="w-full bg-bg-dark border border-border-gaming p-4 text-[11px] focus:outline-none focus:border-primary text-white font-black" />
                         </div>
                       </div>

                       <div className="p-4 bg-primary/5 rounded-sm border border-primary/10">
                          <p className="text-[10px] text-gray-500 italic font-bold">{t.missions.create_notice}</p>
                       </div>

                       <button type="submit" className="w-full gaming-button-primary py-4 text-xs uppercase">{t.missions.create_btn}</button>
                     </form>
                   </div>
                )}
              </motion.div>
            )}

            {activeTab === 'videos' && (
              <motion.div 
                key="videos"
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
                className="max-w-7xl mx-auto space-y-8"
              >
                <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <div className="flex flex-wrap items-center gap-2">
                       <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-sm">
                          <Search size={14} className="text-gray-500" />
                          <input 
                            type="text" 
                            placeholder={t.videos.search} 
                            value={videoSearch}
                            onChange={(e) => setVideoSearch(e.target.value)}
                            className="bg-transparent border-none focus:outline-none text-[10px] font-black italic uppercase text-white w-40" 
                          />
                       </div>
                       <button 
                        onClick={() => {
                          setVideoFilter(videoFilter === 'Map' ? 'All' : 'Map');
                          setVideoTopicFilter('all');
                        }}
                        className={cn("gaming-button !py-2 !px-4 text-[10px] flex items-center gap-2", videoFilter === 'Map' && "bg-primary text-black")}
                       >
                          <Globe size={14} /> {t.videos.filter_map}
                       </button>
                       <button 
                        onClick={() => {
                          setVideoFilter(videoFilter === 'Topic' ? 'All' : 'Topic');
                          setVideoMapFilter('all');
                        }}
                        className={cn("gaming-button !py-2 !px-4 text-[10px] flex items-center gap-2", videoFilter === 'Topic' && "bg-primary text-black")}
                       >
                          <Filter size={14} /> {t.videos.filter_topic}
                       </button>

                       {videoFilter === 'Map' && (
                         <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-sm border border-white/10">
                            {Object.keys(t.videos.maps).map(mk => (
                              <button 
                                key={mk}
                                onClick={() => setVideoMapFilter(mk)}
                                className={cn(
                                  "px-3 py-1 text-[8px] font-black uppercase italic rounded-xs transition-all",
                                  videoMapFilter === mk ? "bg-primary/20 text-primary border border-primary/30" : "text-gray-500 hover:text-white"
                                )}
                              >
                                {t.videos.maps[mk]}
                              </button>
                            ))}
                         </div>
                       )}

                       {videoFilter === 'Topic' && (
                         <div className="flex items-center gap-1.5 p-1 bg-white/5 rounded-sm border border-white/10">
                            {Object.keys(t.videos.topics).map(tk => (
                              <button 
                                key={tk}
                                onClick={() => setVideoTopicFilter(tk)}
                                className={cn(
                                  "px-3 py-1 text-[8px] font-black uppercase italic rounded-xs transition-all",
                                  videoTopicFilter === tk ? "bg-primary/20 text-primary border border-primary/30" : "text-gray-500 hover:text-white"
                                )}
                              >
                                {t.videos.topics[tk]}
                              </button>
                            ))}
                         </div>
                       )}
                    </div>
                    <button onClick={() => alert('Randomizing videos...')} className="gaming-button !py-2 !px-6 text-[10px]">
                       {t.videos.more}
                    </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {videos.filter(v => {
                    const matchesSearch = v.title.toLowerCase().includes(videoSearch.toLowerCase()) || 
                                       v.creator.toLowerCase().includes(videoSearch.toLowerCase());
                    const matchesMap = videoFilter === 'Map' ? (videoMapFilter === 'all' || v.map === videoMapFilter) : true;
                    const matchesTopic = videoFilter === 'Topic' ? (videoTopicFilter === 'all' || v.topic === videoTopicFilter) : true;
                    
                    return matchesSearch && matchesMap && matchesTopic;
                  }).map(vid => <VideoCard key={vid.id} vid={vid} t={t} isRTL={isRTL} />)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* --- MODAL: POST MISSION --- */}
      {/* --- MODAL: PROFILE --- */}
      <AnimatePresence>
        {showProfile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm shadow-2xl overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}
              className="relative w-full max-w-5xl gaming-card p-10 border-primary/30 bg-bg-dark/95"
            >
              <div className="absolute top-0 right-0 p-4">
                <button onClick={() => { setShowProfile(false); setViewingUser(null); }} className="text-gray-500 hover:text-white transition-colors"><LogOut size={20} /></button>
              </div>

              <div className="flex flex-col gap-8">
                {/* Header with Progression */}
                <div className={cn("flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-white/10 pb-10", isRTL && "md:flex-row-reverse text-right")}>
                   <div className={cn("flex items-center gap-6", isRTL && "flex-row-reverse")}>
                      <div className={cn(
                        "w-24 h-24 rounded-sm flex items-center justify-center text-3xl font-black italic relative border-2",
                        (viewingUser?.honorPoints || honorPoints) >= 5000 ? "bg-accent/20 border-accent text-accent shadow-[0_0_20px_rgba(255,184,0,0.3)]" : "bg-primary/20 border-primary text-primary"
                      )}>
                         {viewingUser?.avatar || userProfile.avatar}
                         {(viewingUser?.honorPoints || honorPoints) >= 5000 && (
                           <div className={cn("absolute -top-2 w-6 h-6 bg-accent flex items-center justify-center rounded-full text-black shadow-lg", isRTL ? "-left-2" : "-right-2")}>
                              <Award size={16} />
                           </div>
                         )}
                      </div>
                      <div className={isRTL ? "text-right" : ""}>
                        <h2 className={cn(
                          "text-3xl font-black uppercase italic tracking-wider leading-none mb-2",
                          (viewingUser?.honorPoints || honorPoints) >= 5000 ? "text-accent" : "text-white"
                        )}>{viewingUser?.name || userProfile.name}</h2>
                        <div className={cn("flex items-center gap-3", isRTL && "justify-end")}>
                           <span className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">{viewingUser?.uid || userProfile.uid}</span>
                        </div>
                      </div>
                   </div>

                   {!viewingUser && (
                     <div className="flex-1 max-w-2xl bg-white/5 p-6 rounded-sm border border-white/10 flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1 w-full space-y-3">
                          <div className="flex justify-between items-end">
                             <p className="text-[10px] font-black text-white uppercase italic tracking-widest leading-none">
                                {t.profile.completion}
                             </p>
                             <p className="text-xs font-black text-primary italic leading-none">
                                {Math.round(((userProfile.tags.length >= 4 ? 1 : userProfile.tags.length / 4) * 100))} %
                             </p>
                          </div>
                          <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/5">
                             <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.min(100, (userProfile.tags.length / 4) * 100)}%` }}
                              className="h-full bg-primary shadow-[0_0_15px_rgba(var(--primary-rgb),0.6)]"
                             />
                          </div>
                          <p className="text-[9px] text-gray-500 font-bold italic">{t.profile.completion_desc}</p>
                        </div>

                        <div className="flex items-center gap-4 border-l border-white/10 pl-8">
                          <div className="flex flex-col items-end">
                             <p className="text-[10px] font-black text-white uppercase italic leading-none mb-1">ARMAMENT VOUCHER</p>
                             <p className="text-[8px] text-accent font-black uppercase italic tracking-[0.2em]">SPECIAL REWARD</p>
                          </div>
                          <button 
                            disabled={userProfile.tags.length < 4}
                            className={cn(
                              "px-6 py-3 text-[10px] font-black uppercase italic tracking-widest transition-all rounded-sm border shadow-lg whitespace-nowrap",
                              userProfile.tags.length >= 4 ? "bg-accent border-accent text-black hover:brightness-110 shadow-accent/20" : "bg-white/5 border-white/5 text-gray-700 opacity-50 cursor-not-allowed"
                            )}
                          >
                            {userProfile.tags.length >= 4 ? t.profile.claim_reward : `${4 - userProfile.tags.length} TAGS`}
                          </button>
                        </div>
                     </div>
                   )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                   {/* Col 1: Basic Info */}
                   <div className="space-y-8">
                      <section className="space-y-6">
                        <h3 className="text-[11px] font-black text-gray-300 uppercase italic tracking-widest border-l-2 border-primary pl-3">{t.profile.title.split(' ')[0]} INFO</h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-2">
                             <p className="text-[9px] font-black text-gray-600 uppercase italic">{t.profile.gender}</p>
                             <div className="flex gap-1">
                                {!viewingUser ? [t.profile.male, t.profile.female, t.profile.other].map(g => (
                                  <button 
                                    key={g}
                                    onClick={() => setUserProfile({...userProfile, gender: g})}
                                    className={cn(
                                      "flex-1 py-2 text-[9px] font-black uppercase italic border transition-all rounded-sm",
                                      userProfile.gender === g ? "bg-primary/20 text-primary border-primary" : "bg-white/5 border-white/5 text-gray-500"
                                    )}
                                  >
                                    {g}
                                  </button>
                                )) : (
                                  <div className="w-full bg-white/5 px-3 py-2 border border-white/5 text-xs font-black italic text-white uppercase rounded-sm">
                                    {viewingUser.gender || 'Bí mật'}
                                  </div>
                                )}
                             </div>
                           </div>
                           <div className="space-y-2">
                             <p className="text-[9px] font-black text-gray-600 uppercase italic">{t.profile.rank}</p>
                             <p className="text-xs font-black text-white italic bg-white/5 px-3 py-2 border border-white/5 rounded-sm">
                                {(t.ranks as any)[(viewingUser?.rankId || userProfile.rankId) as any] || (viewingUser?.rankId || userProfile.rankId)}
                             </p>
                           </div>
                        </div>

                        <div className="space-y-2">
                            <p className="text-[9px] font-black text-gray-600 uppercase italic">{t.profile.location}</p>
                            {!viewingUser ? (
                              <input 
                                type="text" 
                                value={userProfile.location || ''}
                                onChange={(e) => setUserProfile({...userProfile, location: e.target.value})}
                                placeholder="Hồ Chí Minh, Hà Nội..."
                                className="w-full bg-white/5 border border-white/5 rounded-sm px-3 py-2 text-xs font-black italic text-white focus:border-primary/40 focus:outline-none transition-all placeholder:text-gray-700"
                              />
                            ) : (
                              <p className="w-full bg-white/5 border border-white/5 rounded-sm px-3 py-2 text-xs font-black italic text-white">
                                {viewingUser.location || 'Bí mật'}
                              </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                           <div className="bg-white/5 p-4 rounded-sm border border-white/5 text-center">
                              <p className="text-[8px] font-black text-gray-500 uppercase mb-1">{t.profile.kda}</p>
                              <p className="text-lg font-black text-white italic">{viewingUser?.kda || userProfile.kda}</p>
                           </div>
                           <div className="bg-white/5 p-4 rounded-sm border border-white/5 text-center">
                              <p className="text-[8px] font-black text-gray-500 uppercase mb-1">{t.profile.honor}</p>
                              <p className="text-lg font-black text-accent italic">{viewingUser?.honorPoints || honorPoints}</p>
                           </div>
                        </div>
                      </section>
                   </div>

                   {/* Col 2: Tags */}
                   <div className="space-y-8">
                      <section className="space-y-6">
                        <h3 className="text-[11px] font-black text-gray-300 uppercase italic tracking-widest border-l-2 border-primary pl-3">{t.profile.tags}</h3>
                        
                        <div className="space-y-6">
                           <div className="space-y-3">
                             <p className="text-[9px] font-black text-gray-600 uppercase italic">{t.profile.platform}</p>
                             <div className="grid grid-cols-2 gap-2">
                                {!viewingUser ? [t.profile.pc, t.profile.mobile].map(tag => (
                                  <button 
                                    key={tag}
                                    onClick={() => setUserProfile(prev => ({
                                      ...prev,
                                      tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag]
                                    }))}
                                    className={cn(
                                      "px-4 py-3 text-[10px] font-black uppercase italic border transition-all rounded-sm",
                                      userProfile.tags.includes(tag) ? "bg-primary/20 text-primary border-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.2)]" : "bg-white/5 border-white/5 text-gray-500 hover:text-white"
                                    )}
                                  >
                                    {tag}
                                  </button>
                                )) : (viewingUser.tags as string[])?.map(tag => (
                                  <div key={tag} className="px-4 py-3 text-[10px] font-black uppercase italic border bg-primary/20 text-primary border-primary rounded-sm text-center">
                                    {tag}
                                  </div>
                                ))}
                             </div>
                           </div>

                           <div className="space-y-3">
                             <p className="text-[9px] font-black text-gray-600 uppercase italic">{t.profile.playtime}</p>
                             <div className="grid grid-cols-3 gap-2">
                                {!viewingUser ? [t.profile.all_day, t.profile.morning, t.profile.afternoon, t.profile.evening, t.profile.night].map(tag => (
                                  <button 
                                    key={tag}
                                    onClick={() => setUserProfile(prev => ({
                                      ...prev,
                                      tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag]
                                    }))}
                                    className={cn(
                                      "px-2 py-3 text-[8px] font-black uppercase italic border transition-all rounded-sm text-center",
                                      userProfile.tags.includes(tag) ? "bg-primary/20 text-primary border-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.2)]" : "bg-white/5 border-white/5 text-gray-500 hover:text-white"
                                    )}
                                  >
                                    {tag}
                                  </button>
                                )) : (viewingUser.tags as string[])?.slice(2).map(tag => (
                                  <div key={tag} className="px-2 py-3 text-[8px] font-black uppercase italic border bg-primary/20 text-primary border-primary rounded-sm text-center">
                                    {tag}
                                  </div>
                                ))}
                             </div>
                           </div>
                        </div>
                      </section>
                   </div>

                   {/* Col 3: Mode & Save */}
                   <div className="flex flex-col justify-between">
                      <section className="space-y-6">
                        <h3 className="text-[11px] font-black text-gray-300 uppercase italic tracking-widest border-l-2 border-primary pl-3">{t.profile.main_mode}</h3>
                        <div className="space-y-3">
                           {!viewingUser ? [t.profile.mode_multi, t.profile.mode_ops].map(tag => (
                             <button 
                               key={tag}
                               onClick={() => setUserProfile(prev => ({
                                 ...prev,
                                 tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag]
                               }))}
                               className={cn(
                                 "w-full px-5 py-4 text-[10px] font-black uppercase italic tracking-widest border transition-all rounded-sm text-left flex justify-between items-center group",
                                 userProfile.tags.includes(tag) ? "bg-primary/20 text-primary border-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.2)]" : "bg-white/5 border-white/5 text-gray-500 hover:text-white"
                               )}
                             >
                               {tag}
                               {userProfile.tags.includes(tag) ? <CheckCircle2 size={16} className="text-primary" /> : <div className="w-4 h-4 rounded-full border border-gray-700 group-hover:border-white"></div>}
                             </button>
                           )) : (viewingUser.tags as string[])?.filter(t => t.includes('Chiến')).map(tag => (
                              <div key={tag} className="w-full px-5 py-4 text-[10px] font-black uppercase italic tracking-widest border bg-primary/20 text-primary border-primary rounded-sm flex justify-between items-center">
                                {tag}
                                <CheckCircle2 size={16} className="text-primary" />
                              </div>
                           ))}
                        </div>
                      </section>

                      <button 
                        onClick={() => { setShowProfile(false); setViewingUser(null); }}
                        className="w-full gaming-button-primary py-6 text-[11px] font-black uppercase tracking-[0.2em] italic mt-12 shadow-2xl"
                      >
                        {viewingUser ? 'ĐÓNG' : t.profile.save}
                      </button>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- MODAL: LEADERBOARD --- */}
      <AnimatePresence>
        {showLeaderboard && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm shadow-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
              className="relative w-full max-w-xl gaming-card p-10 overflow-hidden border-accent/30"
            >
              <div className="absolute top-0 right-0 p-4">
                <button onClick={() => setShowLeaderboard(false)} className="text-gray-500 hover:text-white"><LogOut size={20} /></button>
              </div>

              <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-6">
                 <Trophy className="text-accent" size={32} />
                 <h2 className="text-2xl font-black uppercase italic text-white tracking-widest">{t.leaderboard.title}</h2>
              </div>

              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                 <div className="grid grid-cols-12 px-4 py-2 text-[9px] font-black text-gray-500 uppercase tracking-widest italic">
                    <span className="col-span-1">{t.leaderboard.rank}</span>
                    <span className="col-span-7">{t.leaderboard.player}</span>
                    <span className="col-span-4 text-right">{t.leaderboard.honor}</span>
                 </div>

                 {INITIAL_LEADERBOARD.sort((a, b) => b.honorPoints - a.honorPoints).map((user, idx) => {
                   const isLegend = user.honorPoints >= 5000;
                   return (
                     <div 
                      key={user.name} 
                      className={cn(
                        "grid grid-cols-12 items-center px-4 py-3 border rounded-sm transition-all group",
                        isLegend ? "bg-accent/5 border-accent/20 hover:border-accent" : "bg-white/5 border-white/5 hover:border-primary/30"
                      )}
                     >
                        <span className="col-span-1 text-xs text-gray-700 font-bold italic">
                          <Trophy size={14} className={cn(idx === 0 ? "text-accent" : idx === 1 ? "text-gray-400" : idx === 2 ? "text-amber-700" : "text-gray-800")} />
                        </span>
                        <div className="col-span-7 flex items-center gap-3">
                           <div className={cn(
                             "w-8 h-8 rounded-sm flex items-center justify-center text-xs font-black border",
                             isLegend ? "border-accent text-accent bg-accent/10" : "border-white/10 text-white bg-white/5"
                           )}>
                              {user.avatar}
                           </div>
                           <div className="flex flex-col">
                              <p className={cn(
                                "text-[11px] font-black uppercase italic tracking-widest leading-none",
                                isLegend ? "text-accent" : "text-white"
                              )}>
                                {user.name}
                                {isLegend && <span className="ml-2 text-[8px] bg-accent text-black px-1 py-0.5 rounded-sm align-middle">{t.leaderboard.legend}</span>}
                              </p>
                              <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">{(t.ranks as any)[user.rankId as any] || user.rankId}</p>
                           </div>
                        </div>
                        <div className="col-span-4 text-right">
                           <p className={cn(
                             "text-xs font-black italic",
                             isLegend ? "text-accent" : "text-gray-400"
                           )}>{user.honorPoints} HP</p>
                        </div>
                     </div>
                   );
                 })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPostLoadout && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm shadow-2xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className={cn("relative w-full max-w-xl gaming-card p-10 overflow-hidden border-primary/30", isRTL && "text-right")}
            >
              <div className={cn("absolute top-0 right-0 p-4", isRTL && "left-0 right-auto")}>
                <button onClick={() => setShowPostLoadout(false)} className="text-gray-500 hover:text-white"><LogOut size={20} /></button>
              </div>

              <h2 className={cn("text-2xl font-black uppercase italic mb-8 border-l-4 border-primary pl-4 text-white", isRTL && "border-l-0 border-r-4 pr-4")}>{t.loadouts.post_loadout}</h2>
              
              {postLoadoutStep === 'input' ? (
                <form onSubmit={handleAnalyzeCode} className="space-y-6">
                  <div>
                    <label className="block text-[9px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.loadouts.enter_code}</label>
                    <input 
                      required 
                      autoFocus
                      value={tempCode}
                      onChange={(e) => setTempCode(e.target.value)}
                      placeholder="Mã chia sẻ (Ví dụ: AK47-882...)"
                      className="w-full bg-bg-dark border border-border-gaming p-4 text-[11px] focus:outline-none focus:border-primary text-white font-black italic" 
                    />
                  </div>
                  <button type="submit" className="w-full gaming-button-primary py-4 text-xs uppercase">{t.hero.join_now}</button>
                </form>
              ) : (
                <div className="space-y-8">
                  {!generatedLoadout ? (
                    <div className="flex flex-col items-center justify-center p-12 gap-4">
                      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-[10px] font-black text-primary uppercase italic animate-pulse">{t.loadouts.generating}</p>
                    </div>
                  ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                      <div className="flex gap-4 items-center p-4 bg-white/5 rounded-sm border border-white/10">
                        <img src={generatedLoadout.image} className="w-20 h-20 object-cover rounded-sm border border-primary/30" />
                        <div>
                          <h3 className="text-lg font-black text-white italic leading-none">{generatedLoadout.weapon}</h3>
                          <p className="text-[10px] text-primary font-black uppercase tracking-widest">{generatedLoadout.title}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                         <label className="block text-[9px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.loadouts.choose_key} ({selectedKeys.length}/3)</label>
                         <div className="grid grid-cols-2 gap-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                            {generatedLoadout.attachments.map(att => (
                              <button 
                                key={att}
                                type="button"
                                onClick={() => toggleKey(att)}
                                className={cn(
                                  "p-3 text-[10px] font-black uppercase italic tracking-tighter border text-left flex items-center justify-between group transition-all",
                                  selectedKeys.includes(att) ? "bg-primary text-black border-primary" : "bg-bg-dark border-border-gaming text-gray-500 hover:text-white"
                                )}
                              >
                                {att}
                                {selectedKeys.includes(att) ? <CheckCircle2 size={14} /> : <div className="w-3.5 h-3.5 border border-gray-700 rounded-full group-hover:border-white"></div>}
                              </button>
                            ))}
                         </div>
                      </div>

                      <div className="flex gap-4 pt-4 border-t border-border-gaming">
                         <button type="button" onClick={() => setPostLoadoutStep('input')} className="flex-1 gaming-button py-3 text-[10px] uppercase">{(t.ranks as any)['lieutenant'] === 'Trung Úy' ? 'QUAY LẠI' : 'BACK'}</button>
                         <button 
                          type="button"
                          disabled={selectedKeys.length === 0}
                          onClick={handleFinalizeLoadout}
                          className="flex-1 gaming-button-primary py-3 text-[10px] uppercase disabled:opacity-50"
                         >
                          {t.hero.join_now}
                         </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}

        {showPostMission && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-bg-card border border-primary/30 w-full max-w-lg p-8 relative shadow-2xl shadow-primary/10"
            >
              <button 
                onClick={() => setShowPostMission(false)}
                className="absolute top-4 right-4 text-gray-600 hover:text-white"
              >
                <LogOut size={20} />
              </button>

              <h2 className="text-2xl font-black uppercase italic mb-8 border-l-4 border-primary pl-4 text-white">{t.missions.create_title}</h2>
              <form onSubmit={handlePostMission} className="space-y-6">
                <div>
                  <label className="block text-[9px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.missions.label_mission}</label>
                  <select 
                    name="template" 
                    required 
                    className="w-full bg-bg-dark border border-border-gaming p-4 text-[11px] focus:outline-none focus:border-primary-dark appearance-none text-white font-black italic tracking-widest"
                  >
                    {MISSION_TEMPLATES.map((t) => (
                      <option key={t.id} value={t.id}>{t.title} ({t.type})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.missions.label_rank}</label>
                    <select name="rank" className="w-full bg-bg-dark border border-border-gaming p-4 text-[11px] focus:outline-none focus:border-primary appearance-none font-bold text-white uppercase italic tracking-tighter">
                      {RANKS_DATA.map(r => <option key={r.id} value={r.id}>{(t.ranks as any)[r.id] || r.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] font-black uppercase text-gray-500 mb-2 italic tracking-widest">{t.missions.label_kda}</label>
                    <input name="kda" type="number" step="0.1" defaultValue={1.5} className="w-full bg-bg-dark border border-border-gaming p-4 text-[11px] focus:outline-none focus:border-primary text-white font-black appearance-none" />
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-sm border border-primary/10">
                   <p className="text-[9px] text-gray-500 italic font-bold">{t.missions.create_notice}</p>
                </div>

                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setShowPostMission(false)} className="flex-1 gaming-button text-[10px]">{(language === 'vi' ? 'HỦY BỎ' : 'CANCEL')}</button>
                  <button type="submit" className="flex-1 gaming-button-primary text-[10px]">{t.missions.create_btn}</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Joint Conflict Confirmation */}
      {joinConflictPostId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn("gaming-card p-10 max-w-lg border-primary/40 bg-bg-dark", isRTL && "text-right")}
            >
            <div className={cn("flex items-center gap-4 text-primary mb-6", isRTL && "flex-row-reverse")}>
              <AlertTriangle size={32} />
              <h2 className="text-xl font-black uppercase italic">{isRTL ? "تنبيه تعارض" : language === 'vi' ? 'CẢNH BÁO XUNG ĐỘT' : 'CONFLICT ALERT'}</h2>
            </div>
            <p className="text-gray-300 font-bold italic mb-10 leading-relaxed">
              {t.missions.join_conflict.replace('{name}', matchmaking.find(p => p.id === joinConflictPostId)?.author.name || '???')}
            </p>
            <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setJoinConflictPostId(null)}
                  className="px-6 py-4 bg-white/5 border border-white/10 text-gray-500 hover:text-white transition-all text-[11px] font-black uppercase italic tracking-widest rounded-sm"
                >
                  {isRTL ? "إلغاء" : language === 'vi' ? 'QUAY LẠI' : 'CANCEL'}
                </button>
                <button 
                  onClick={handleConfirmJoin}
                  className="px-6 py-4 bg-primary text-black hover:brightness-110 transition-all text-[11px] font-black uppercase italic tracking-widest rounded-sm"
                >
                  {isRTL ? "مغادرة وانضمام" : language === 'vi' ? 'RỜI ĐỘI CŨ & GIA NHẬP' : 'LEAVE & JOIN'}
                </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
