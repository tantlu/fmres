export type Category = 
  | 'All' 
  | 'Bài viết' 
  | 'Guide' 
  | 'Database cầu thủ'
  | 'Tactics' 
  | 'Việt hóa' 
  | 'Face' 
  | 'Logo' 
  | 'Kits' 
  | 'Database' 
  | 'Mods' 
  | 'FM Version';

export type GameVersion = 'All' | 'FM27' | 'FM26' | 'FM24' | 'FM23' | 'FM Cũ hơn';

export const GAME_VERSIONS: GameVersion[] = ['All', 'FM27', 'FM26', 'FM24', 'FM23', 'FM Cũ hơn'];

export interface InstallGuideConfig {
  id: string;              // Slug key, e.g. 'face', 'kits', 'logo', 'tactics', 'skin', 'viet-hoa', 'database', 'mods'
  label: string;           // Display name, e.g. 'Face', 'Kits', 'Logo'
  aliases?: string[];      // Matching keywords/tags
  subfolder: string;       // Default subfolder under Sports Interactive/Football Manager YYYY/
  winPathOverride?: string;// Optional full or template Windows path (supports {YEAR}, {SUBFOLDER})
  macPathOverride?: string;// Optional full or template macOS path (supports {YEAR}, {SUBFOLDER})
  note: string;            // Special note for this mod type
  steps: string[];         // Step-by-step installation checklist (supports {YEAR}, {SUBFOLDER}, {OS})
  isCustomTag?: boolean;   // User-created tag template
}

export interface CustomItemInstallGuide {
  enabled: boolean;
  tagKey?: string;
  subfolder?: string;
  winPathOverride?: string;
  macPathOverride?: string;
  note?: string;
  steps?: string[];
}

export interface ResourceItem {
  id?: string;
  title: string;
  category: string; // Category CHÍNH (để định danh URL)
  tags?: string[];  // Các Category / Tags PHỤ
  version?: GameVersion;
  author: string;
  image: string;
  downloadLink?: string; // Không bắt buộc đối với bài viết
  description: string;
  instructions?: string;
  customInstallGuide?: CustomItemInstallGuide;
  views: number;
  likes: number;
  date: string;
  isHot?: boolean;
  isStarterPack?: boolean;
  starterOrder?: number | null;
  createdAt?: { seconds: number; nanoseconds?: number } | null | Record<string, unknown>;
  donateLink?: string;
  bankName?: string;
  bankAccount?: string;
  bankOwner?: string;
  // Trường mở rộng cho chuyên mục Bài viết & Tin tức
  summary?: string;     // Tóm tắt ngắn gọn
  readTime?: string;    // Thời gian đọc ước tính, vd: "5 phút đọc"
  sourceUrl?: string;   // Nguồn tham khảo nếu có
}

export const CATEGORIES: Category[] = [
  'All', 
  'Bài viết', 
  'Guide', 
  'Database cầu thủ',
  'Tactics', 
  'Việt hóa', 
  'Face', 
  'Logo', 
  'Kits', 
  'Database', 
  'Mods', 
  'FM Version'
];

export const ADMIN_EMAIL = 'nguyentan7799@gmail.com';

export const toSlug = (text: string): string => {
  return text.toString().toLowerCase()
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};