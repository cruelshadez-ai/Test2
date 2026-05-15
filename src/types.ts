export interface Loadout {
  id: string;
  title: string;
  weapon: string;
  author: string;
  tags: string[];
  keyAttachments: string[];
  attachments: string[];
  code: string;
  isPinned?: boolean;
  image: string;
}

export interface Member {
  uid: string;
  name: string;
  avatar: string;
  rank?: string;
  rankId?: string;
  kda: number;
  honorPoints?: number;
  tags?: string[];
  gender?: string;
  location?: string;
  status: 'pending' | 'approved';
  isComplete?: boolean;
}

export interface MatchmakingPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    rank?: string;
    rankId?: string;
    kda: number;
    uid: string;
    honorPoints?: number;
    tags?: string[];
    gender?: string;
    location?: string;
  };
  reqs: {
    minRank: string;
    minKDA: number;
  };
  missionIds: string[]; // Link to MISSION_TEMPLATES
  timestamp: number;
  members: Member[];
}

export interface Layout {
  id: string;
  title: string;
  author: string;
  fingers: 2 | 3 | 4 | 5;
  image: string;
  code: string;
  copyCount: number;
  rating: number;
}

export interface CreatorVideo {
  id: string;
  creator: string;
  title: string;
  thumbnail: string;
  previewUrl: string; // Used for "10s preview" simulation or thumbnail video
  watchUrl: string;
  source: 'TikTok' | 'YouTube';
  map?: string;
  topic?: string;
}

export const RANKS_DATA = [
  { id: 'private', name: 'Binh Nhì' },
  { id: 'corporal', name: 'Hạ Sĩ' },
  { id: 'sergeant', name: 'Trung Sĩ' },
  { id: 'lieutenant', name: 'Trung Úy' },
  { id: 'captain', name: 'Đại Úy' },
  { id: 'major', name: 'Thiếu Tá' },
  { id: 'colonel', name: 'Thượng Tá' },
  { id: 'general', name: 'Đại Tướng' }
];

export const RANKS = RANKS_DATA.map(r => r.name);

export const MISSION_TEMPLATES = [
  { id: 'season', title: 'Season Mission', description: 'Nhiệm vụ mùa giải mới nhất.', type: 'Combat' },
  { id: 'dept', title: 'Department Mission', description: 'Nhiệm vụ quân đoàn.', type: 'Tactical' },
  { id: 'rank', title: 'Leo Rank', description: 'Leo hạng cùng đồng đội.', type: 'Competitive' },
  { id: 'money', title: 'Kiếm Tiền', description: 'Cày tiền trong chế độ Sinh Tồn.', type: 'Economy' },
  { id: 'blacksite', title: 'Nâng Cấp BlackSite', description: 'Thu thập tài nguyên nâng cấp căn cứ.', type: 'Exploration' },
];
