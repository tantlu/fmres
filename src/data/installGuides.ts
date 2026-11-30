import { type InstallGuideConfig, toSlug } from '../types';

export const INSTALL_GUIDES_STORAGE_KEY = 'fm_hub_install_guides_v1';

export const DEFAULT_INSTALL_GUIDES: Record<string, InstallGuideConfig> = {
  face: {
    id: 'face',
    label: 'Face',
    aliases: ['face', 'faces', 'facepack', 'khuôn mặt', 'ảnh cầu thủ'],
    subfolder: 'graphics/faces',
    note: 'Đảm bảo trong thư mục faces có chứa file config.xml đi kèm các ảnh .png thì game mới nhận diện ID cầu thủ.',
    steps: [
      'Giải nén toàn bộ thư mục facepack vào đúng đường dẫn: {SUBFOLDER} (tạo thư mục mới nếu chưa có).',
      'Mở Football Manager → vào Preferences (Tùy chọn) → Advanced → Interface (Giao diện).',
      'Bỏ tích "Use caching to decrease page loading times" → Tích "Reload skin when confirming changes" → Bấm Reload Skin.'
    ]
  },
  kits: {
    id: 'kits',
    label: 'Kits',
    aliases: ['kit', 'kits', 'áo đấu', '2d kits', '3d kits'],
    subfolder: 'graphics/kits',
    note: 'Nếu cài cả bộ 2D Kits (hiển thị trong hồ sơ CLB) và 3D Kits (hiển thị trên sân đấu), hãy chia làm 2 thư mục con riêng biệt bên trong graphics/kits/.',
    steps: [
      'Giải nén gói áo đấu (2D hoặc 3D) vào thư mục: {SUBFOLDER}. Kiểm tra có file config.xml bên trong.',
      'Vào game: Preferences (Tùy chọn) → Advanced → Interface (Giao diện).',
      'Bỏ tích "Use caching" (Bộ nhớ đệm) → Bấm "Reload Skin" để cập nhật áo đấu mới.'
    ]
  },
  logo: {
    id: 'logo',
    label: 'Logo',
    aliases: ['logo', 'logos', 'logopack', 'huy hiệu', 'cờ giải đấu'],
    subfolder: 'graphics/logos',
    note: 'Gói logo chuẩn thường gồm Normal, Small và Backgrounds. Giữ nguyên cấu trúc thư mục con và file config.xml khi giải nén.',
    steps: [
      'Giải nén toàn bộ gói logo vào thư mục: {SUBFOLDER} (tạo mới nếu chưa có).',
      'Vào game: Preferences (Tùy chọn) → Advanced → Interface (Giao diện).',
      'Bỏ tích "Use caching" → Bấm "Clear Cache" (nếu cần) rồi chọn "Reload Skin" để hiển thị logo.'
    ]
  },
  skin: {
    id: 'skin',
    label: 'Skin',
    aliases: ['skin', 'skins', 'giao diện', 'theme'],
    subfolder: 'skins',
    note: 'FM26 chuyển sang Unity Engine nên có cơ chế cài đặt riêng (khuyên dùng FM Skins Manager). Với FM24 trở về trước, chép thẳng vào thư mục skins.',
    steps: [
      'Giải nén thư mục skin vào đúng đường dẫn: {SUBFOLDER} (chỉ giữ 1 cấp thư mục chứa file skin_config.xml).',
      'Vào game: Preferences → Advanced → Interface → tại mục Skin, chọn tên skin vừa cài.',
      'Bỏ tích "Use caching", tích chọn "Reload skin when confirming changes" → bấm Confirm / Reload Skin.'
    ]
  },
  tactics: {
    id: 'tactics',
    label: 'Tactics',
    aliases: ['tactic', 'tactics', 'chiến thuật', 'sơ đồ', 'fmf'],
    subfolder: 'tactics',
    note: 'File chiến thuật có đuôi .fmf. Không cần Reload Skin khi cài Tactics.',
    steps: [
      'Tải và chép trực tiếp file .fmf (không giải nén nhầm thư mục rỗng) vào đường dẫn: {SUBFOLDER}.',
      'Trong game, mở mục Tactics (Chiến thuật) của đội bóng.',
      'Nhấn dấu cộng (+) hoặc Menu Tactics → chọn Load Tactic... → chọn đúng file .fmf vừa chép để áp dụng.'
    ]
  },
  'viet-hoa': {
    id: 'viet-hoa',
    label: 'Việt hóa',
    aliases: ['việt hóa', 'viet hoa', 'viet-hoa', 'ngôn ngữ', 'language', 'ltc'],
    subfolder: 'languages',
    note: 'Với một số bản Việt hóa có file font/panel đi kèm, hãy đọc kỹ ghi chú xem có cần chép thêm vào thư mục data/game hay không.',
    steps: [
      'Chép file ngôn ngữ (.ltc) vào thư mục: {SUBFOLDER} (tạo thư mục mới nếu chưa có).',
      'Mở game → vào Preferences (Tùy chọn) → General (Chung) → mục Language (Ngôn ngữ).',
      'Chọn "Tiếng Việt" (hoặc ngôn ngữ tương ứng bản dịch) → bấm Confirm để chuyển đổi giao diện.'
    ]
  },
  database: {
    id: 'database',
    label: 'Database',
    aliases: ['database', 'editor data', 'dữ liệu', 'chuyển nhượng', 'data update'],
    subfolder: 'editor data',
    note: 'Database (.fmf) chỉ có tác dụng khi bạn tạo Career Save mới (New Game), không áp dụng cho file save đang chơi dở.',
    steps: [
      'Chép các file dữ liệu (.fmf / .xml) vào đúng thư mục: {SUBFOLDER}.',
      'Ở màn hình chính, bấm Start a New Game → chọn Career.',
      'Tại bước chọn Database góc trên bên phải, bấm vào tên phiên bản Database và tích chọn các file mod vừa chép trước khi chọn giải đấu.'
    ]
  },
  views: {
    id: 'views',
    label: 'Views / Shortlist',
    aliases: ['view', 'views', 'shortlist', 'tuyển trạch'],
    subfolder: 'views',
    note: 'Nếu là file Shortlist (.fmf) thì chép vào thư mục shortlists (cùng cấp với views), rồi Import trong mục Scouting.',
    steps: [
      'Chép file .fmf vào thư mục: {SUBFOLDER} (hoặc thư mục shortlists nếu là danh sách cầu thủ).',
      'Trong game, vào màn hình Squad / Scouting → bấm vào menu chọn View hiện tại.',
      'Chọn Custom → Import View... → trỏ tới file vừa chép để sử dụng ngay.'
    ]
  },
  mods: {
    id: 'mods',
    label: 'Mods',
    aliases: ['mod', 'mods', 'đồ họa', 'graphics', 'tổng hợp', 'patch', 'fix tên'],
    subfolder: 'graphics',
    note: 'Tùy loại mod (trophies, stadiums, adboards, real name fix...), hãy kiểm tra bên trong file nén xem có yêu cầu chép vào thư mục cài đặt game gốc hay Documents.',
    steps: [
      'Giải nén gói mod vào thư mục đích: {SUBFOLDER} (hoặc theo thư mục tương ứng được ghi trong file README).',
      'Nếu là mod đồ họa: vào Preferences → Advanced → Interface → bỏ tích "Use caching".',
      'Bấm "Reload Skin" (hoặc khởi động lại game đối với mod chỉnh sửa hệ thống/Real Name Fix).'
    ]
  },
  'fm-version': {
    id: 'fm-version',
    label: 'FM Version',
    aliases: ['fm version', 'fm-version', 'bộ cài', 'update', 'crack', 'patch'],
    subfolder: 'editor data',
    winPathOverride: 'C:\\Games\\{YEAR}\\ (hoặc thư mục cài game Steam / Epic)',
    macPathOverride: '~/Library/Application Support/Steam/steamapps/common/{YEAR}/',
    note: 'Các bản cập nhật/patch bộ cài game cần giải nén vào đúng thư mục cài đặt gốc của game, không phải thư mục Documents.',
    steps: [
      'Tắt hoàn toàn game Football Manager và tắt trình diệt virus tạm thời nếu nhận nhầm file.',
      'Giải nén toàn bộ file cài đặt / update vào thư mục gốc của game.',
      'Chạy game bằng quyền Administrator (Run as Administrator) để tránh lỗi lưu file save.'
    ]
  }
};

export const getFmFolderYear = (ver?: string): string => {
  const v = (ver || '').toUpperCase().trim();
  if (v === 'FM27') return 'Football Manager 2027';
  if (v === 'FM26') return 'Football Manager 2026';
  if (v === 'FM24' || v === 'FM25') return 'Football Manager 2024';
  if (v === 'FM23') return 'Football Manager 2023';
  if (v === 'FM CŨ HƠN' || v === 'FM22' || v === 'FM21') return 'Football Manager 2022';
  return 'Football Manager 2026';
};

export const loadInstallGuides = (): Record<string, InstallGuideConfig> => {
  const merged: Record<string, InstallGuideConfig> = {};
  for (const [k, v] of Object.entries(DEFAULT_INSTALL_GUIDES)) {
    merged[k] = { ...v, steps: [...v.steps], aliases: v.aliases ? [...v.aliases] : undefined };
  }

  try {
    const raw = localStorage.getItem(INSTALL_GUIDES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, InstallGuideConfig>;
      if (parsed && typeof parsed === 'object') {
        for (const [k, v] of Object.entries(parsed)) {
          if (v && typeof v === 'object' && v.id && v.label) {
            merged[k] = {
              ...merged[k],
              ...v,
              steps: Array.isArray(v.steps) ? v.steps : (merged[k]?.steps || [])
            };
          }
        }
      }
    }
  } catch (e) {
    console.warn('Không thể đọc cấu hình trợ lý cài đặt từ localStorage:', e);
  }
  return merged;
};

const persistInstallGuides = (guides: Record<string, InstallGuideConfig>) => {
  try {
    localStorage.setItem(INSTALL_GUIDES_STORAGE_KEY, JSON.stringify(guides));
  } catch (e) {
    console.warn('Không thể lưu cấu hình trợ lý cài đặt:', e);
  }
};

export const saveInstallGuide = (config: InstallGuideConfig): Record<string, InstallGuideConfig> => {
  const current = loadInstallGuides();
  const normalizedId = toSlug(config.id || config.label) || 'mods';
  const nextConfig: InstallGuideConfig = {
    ...config,
    id: normalizedId,
    isCustomTag: !DEFAULT_INSTALL_GUIDES[normalizedId]
  };
  const updated = {
    ...current,
    [normalizedId]: nextConfig
  };
  persistInstallGuides(updated);
  return updated;
};

export const resetInstallGuide = (id: string): Record<string, InstallGuideConfig> => {
  const current = loadInstallGuides();
  if (DEFAULT_INSTALL_GUIDES[id]) {
    current[id] = {
      ...DEFAULT_INSTALL_GUIDES[id],
      steps: [...DEFAULT_INSTALL_GUIDES[id].steps],
      aliases: DEFAULT_INSTALL_GUIDES[id].aliases ? [...DEFAULT_INSTALL_GUIDES[id].aliases] : undefined
    };
  } else {
    delete current[id];
  }
  persistInstallGuides(current);
  return current;
};

export const deleteCustomInstallGuide = (id: string): Record<string, InstallGuideConfig> => {
  const current = loadInstallGuides();
  if (!DEFAULT_INSTALL_GUIDES[id]) {
    delete current[id];
    persistInstallGuides(current);
  }
  return current;
};

const matchSingleToken = (token: string, guides: Record<string, InstallGuideConfig>): string | null => {
  const raw = token.trim().toLowerCase();
  if (!raw) return null;
  const slug = toSlug(raw);

  // 1. Exact key or exact label match
  if (guides[slug]) return slug;
  if (guides[raw]) return raw;

  for (const guide of Object.values(guides)) {
    if (guide.label.toLowerCase() === raw || toSlug(guide.label) === slug) {
      return guide.id;
    }
  }

  // 2. Aliases match (prefer specific mod types before generic 'mods')
  const orderedGuides = Object.values(guides).sort((a, b) => {
    if (a.id === 'mods') return 1;
    if (b.id === 'mods') return -1;
    return 0;
  });

  for (const guide of orderedGuides) {
    if (guide.aliases?.some(alias => raw === alias || raw.includes(alias) || alias.includes(raw))) {
      return guide.id;
    }
  }

  return null;
};

export const resolveMatchedGuideKeys = (
  category?: string,
  tags?: string[],
  guides: Record<string, InstallGuideConfig> = DEFAULT_INSTALL_GUIDES
): string[] => {
  const matched: string[] = [];
  const pushUnique = (key: string | null) => {
    if (key && guides[key] && !matched.includes(key)) {
      matched.push(key);
    }
  };

  // Prioritize specific tags first (excluding version tags like FM26/FM27)
  if (Array.isArray(tags)) {
    for (const tag of tags) {
      const m = matchSingleToken(tag, guides);
      if (m && m !== 'mods') pushUnique(m);
    }
  }

  // Then match category (if specific)
  if (category) {
    const catMatch = matchSingleToken(category, guides);
    if (catMatch && catMatch !== 'mods') pushUnique(catMatch);
  }

  // Then generic tags/category like 'mods'
  if (Array.isArray(tags)) {
    for (const tag of tags) {
      pushUnique(matchSingleToken(tag, guides));
    }
  }
  if (category) {
    pushUnique(matchSingleToken(category, guides));
  }

  if (matched.length === 0) {
    matched.push('mods');
  }

  return matched;
};

export const formatGuideText = (
  template: string,
  vars: { year: string; subfolder: string; osLabel?: string }
): string => {
  return template
    .replace(/\{YEAR\}/g, vars.year)
    .replace(/\{SUBFOLDER\}/g, vars.subfolder)
    .replace(/\{OS\}/g, vars.osLabel || 'Windows');
};

export const computeInstallPath = (
  os: 'win' | 'mac',
  folderYear: string,
  subfolder: string,
  winOverride?: string,
  macOverride?: string
): string => {
  const cleanSub = (subfolder || 'graphics').trim().replace(/^[/\\]+|[/\\]+$/g, '');
  if (os === 'win') {
    if (winOverride && winOverride.trim()) {
      return formatGuideText(winOverride.trim(), {
        year: folderYear,
        subfolder: cleanSub.replace(/\//g, '\\'),
        osLabel: 'Windows'
      });
    }
    return `%USERPROFILE%\\Documents\\Sports Interactive\\${folderYear}\\${cleanSub.replace(/\//g, '\\')}`;
  } else {
    if (macOverride && macOverride.trim()) {
      return formatGuideText(macOverride.trim(), {
        year: folderYear,
        subfolder: cleanSub.replace(/\\/g, '/'),
        osLabel: 'macOS'
      });
    }
    return `~/Library/Application Support/Sports Interactive/${folderYear}/${cleanSub.replace(/\\/g, '/')}`;
  }
};
