export type Fm27Launcher = 'steam' | 'epic' | 'xbox';

export interface Fm27VariantOption {
  id: string;
  label: string;
  shortDesc: string;
}

export interface Fm27GuideSpec {
  id: string;
  categoryKey: string;
  title: string;
  installationTypeLabel: string;
  subfolderLabel: string;
  winPath: string;
  macPath: string;
  winOneDriveHint?: string;
  launcherPathsWin?: Record<Fm27Launcher, string>;
  launcherPathsMac?: Record<'steam' | 'epic', string>;
  requiresNewSave: string;
  requiresGameRestart: string;
  requiresBackup: boolean;
  folderExample?: string;
  folderBadExample?: string;
  steps: { id: number; text: string }[];
  warnings: string[];
  troubleshooting: {
    title: string;
    bullets: string[];
  };
  uninstallSteps: string[];
  toolsHint?: string;
}

export const FM27_USER_DATA_WIN = '%USERPROFILE%\\Documents\\Sports Interactive\\Football Manager 27';
export const FM27_USER_DATA_WIN_ONEDRIVE = 'C:\\Users\\<username>\\OneDrive\\Documents\\Sports Interactive\\Football Manager 27';
export const FM27_USER_DATA_MAC = '~/Library/Application Support/Sports Interactive/Football Manager 27';

export const FM27_EXTRACT_TOOLS = {
  win: ['7-Zip (7-zip.org)', 'WinRAR'],
  mac: ['Archive Utility', 'The Unarchiver', 'Keka (keka.io)']
};

export const FM27_VARIANT_OPTIONS: Record<string, Fm27VariantOption[]> = {
  kits: [
    { id: 'kits-2d', label: 'Kit 2D (Hồ sơ CLB)', shortDesc: 'Cài trong Documents\\...\\graphics' },
    { id: 'kits-3d', label: 'Kit 3D (Trong trận đấu)', shortDesc: 'Kiểm tra README: graphics hoặc Game Folder' }
  ],
  skin: [
    { id: 'skin-normal', label: 'Skin thông thường (skin.json)', shortDesc: 'Cài vào Documents\\...\\skins' },
    { id: 'skin-plugin', label: 'Skin Plugin / BepInEx', shortDesc: 'Mod thư mục game (.dll / StreamingAssets)' }
  ],
  mods: [
    { id: 'mods-realname', label: 'Real Name Fix (Bản quyền)', shortDesc: 'Cài vào Game Folder (db) + editor data' },
    { id: 'mods-assets', label: 'Unity Asset / Ball / Stadium', shortDesc: 'Phân biệt ảnh 2D (graphics) & Asset 3D' }
  ]
};

export const FM27_GUIDES: Record<string, Fm27GuideSpec> = {
  face: {
    id: 'face',
    categoryKey: 'Face',
    title: 'Facepack FM27 — Ảnh chân dung cầu thủ & HLV',
    installationTypeLabel: 'User Data · Graphics',
    subfolderLabel: 'graphics (hoặc graphics/faces)',
    winPath: `${FM27_USER_DATA_WIN}\\graphics\\`,
    macPath: `${FM27_USER_DATA_MAC}/graphics/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\graphics\\`,
    requiresNewSave: 'Không cần save mới',
    requiresGameRestart: 'Thoát hẳn & mở lại FM27',
    requiresBackup: false,
    folderExample: `graphics/\n└── Cut Out Faces/\n    ├── config.xml\n    ├── 123456.png\n    └── 123457.png`,
    steps: [
      { id: 1, text: 'Thoát hoàn toàn FM27 (không chỉ thu nhỏ cửa sổ). Tải đúng Facepack tương thích FM27.' },
      { id: 2, text: 'Giải nén file .zip / .rar / .7z ra thư mục tạm bằng 7-Zip, WinRAR (Win) hoặc Keka, The Unarchiver (Mac). Không chép trực tiếp file nén.' },
      { id: 3, text: 'Chép nguyên thư mục Facepack đã giải nén vào thư mục graphics của FM27 (có thể đặt trong graphics/faces/ nếu tác giả cho phép).' },
      { id: 4, text: 'Giữ nguyên file config.xml, các thư mục con và tên file ảnh theo ID cầu thủ.' },
      { id: 5, text: 'Mở lại FM27 và vào hồ sơ một cầu thủ có trong pack để kiểm tra ảnh hiển thị.' }
    ],
    warnings: [
      'Megapack (như Cut-Out Faces, DF11) có dung lượng rất lớn, hãy kiểm tra trống ổ đĩa trước khi giải nén.',
      'Khi cài Change Pack (bản cập nhật), giải nén và ghi đè lên bản gốc đúng theo thứ tự tác giả yêu cầu.',
      'Không đổi tên ảnh hàng loạt hoặc xóa config.xml; hai pack có cùng ID sẽ gây sai hoặc mất ảnh.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi Facepack không hiện / ảnh trắng',
      bullets: [
        'Kiểm tra xem đã giải nén chưa và không chép nhầm vào thư mục cài game trên Steam/Epic.',
        'Kiểm tra Windows OneDrive: nếu Documents đồng bộ OneDrive, đường dẫn thật là C:\\Users\\<user>\\OneDrive\\Documents\\Sports Interactive\\Football Manager 27\\.',
        'Đảm bảo không có 2 pack khác nhau cùng ánh xạ trùng ID trong config.xml — tạm di chuyển pack mới ra ngoài graphics để khoanh vùng xung đột.'
      ]
    },
    uninstallSteps: [
      'Thoát hoàn toàn FM27.',
      'Di chuyển riêng thư mục Facepack muốn gỡ ra khỏi thư mục graphics/ (không xóa cả thư mục graphics nếu đang dùng Logo/Kits).'
    ],
    toolsHint: 'Có thể dùng FM Graphics Manager (hỗ trợ FM26/FM27 trên Win & Mac) hoặc 7-Zip / Keka.'
  },

  logo: {
    id: 'logo',
    categoryKey: 'Logo',
    title: 'Logo Pack FM27 — Huy hiệu CLB, Giải đấu & Quốc gia',
    installationTypeLabel: 'User Data · Graphics',
    subfolderLabel: 'graphics (hoặc graphics/logos)',
    winPath: `${FM27_USER_DATA_WIN}\\graphics\\`,
    macPath: `${FM27_USER_DATA_MAC}/graphics/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\graphics\\`,
    requiresNewSave: 'Không cần save mới',
    requiresGameRestart: 'Thoát hẳn & mở lại FM27',
    requiresBackup: false,
    folderExample: `graphics/\n├── TCM Logos/\n│   ├── config.xml\n│   └── ...\n└── Metallic Logos/\n    └── config.xml`,
    steps: [
      { id: 1, text: 'Thoát hoàn toàn FM27 và kiểm tra logo pack ghi rõ hỗ trợ FM27.' },
      { id: 2, text: 'Giải nén toàn bộ file nén (.zip / .rar / .7z) ra thư mục tạm.' },
      { id: 3, text: 'Chép nguyên thư mục logo pack (ví dụ TCM Logos, Metallic Logos) vào thư mục graphics/.' },
      { id: 4, text: 'Tuyệt đối không tách rời thư mục ảnh (Normal/Small) khỏi file config.xml đi kèm.' },
      { id: 5, text: 'Khởi động lại FM27 và kiểm tra logo CLB / giải đấu / lá cờ quốc gia.' }
    ],
    warnings: [
      'Tránh cài đồng thời hai bộ logo khác nhau cho cùng phạm vi CLB/giải đấu vì config.xml trùng ID sẽ đè lẫn nhau.',
      'Nên giữ 1 bộ logo chính và sao lưu thư mục graphics trước khi thay pack mới.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi thiếu hoặc sai Logo',
      bullets: [
        'Xác nhận file config.xml nằm cùng thư mục với các file logo PNG.',
        'Kiểm tra không lồng dư cấp thư mục (ví dụ graphics/logos/TCM/TCM/config.xml vẫn cần giữ nguyên cấu trúc của chính tác giả).',
        'Nếu dùng Windows OneDrive, kiểm tra thư mục Football Manager 27 trong OneDrive\\Documents.'
      ]
    },
    uninstallSteps: [
      'Thoát game hoàn toàn.',
      'Xóa hoặc di chuyển thư mục logo pack tương ứng ra khỏi graphics/ rồi mở lại game.'
    ],
    toolsHint: 'Hỗ trợ quản lý nhanh bằng FM Graphics Manager trên Windows & macOS.'
  },

  'kits-2d': {
    id: 'kits-2d',
    categoryKey: 'Kits',
    title: 'Kit 2D FM27 — Áo đấu hiển thị trong hồ sơ CLB',
    installationTypeLabel: 'User Data · Graphics (2D Kits)',
    subfolderLabel: 'graphics (hoặc graphics/kits/2d)',
    winPath: `${FM27_USER_DATA_WIN}\\graphics\\`,
    macPath: `${FM27_USER_DATA_MAC}/graphics/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\graphics\\`,
    requiresNewSave: 'Không cần save mới',
    requiresGameRestart: 'Thoát hẳn & mở lại FM27',
    requiresBackup: false,
    folderExample: `graphics/\n└── kits/\n    └── 2d/\n        └── Premier League Kits/\n            ├── config.xml\n            └── ...png`,
    steps: [
      { id: 1, text: 'Thoát hoàn toàn FM27. Xác nhận pack là Kit 2D dành cho FM27.' },
      { id: 2, text: 'Giải nén pack và đọc kỹ file README / hướng dẫn đi kèm.' },
      { id: 3, text: 'Chép nguyên thư mục kit vào graphics/ (hoặc graphics/kits/2d/ nếu hướng dẫn pack cho phép).' },
      { id: 4, text: 'Giữ nguyên file config.xml đi kèm bộ áo đấu.' },
      { id: 5, text: 'Mở FM27, vào trang thông tin CLB / Đội hình để kiểm tra áo đấu sân nhà, sân khách.' }
    ],
    warnings: [
      'Không chép nhầm gói Kit 3D dạng Unity bundle theo đường dẫn của Kit 2D.',
      'Nếu áo đấu vẫn hiện mặc định, kiểm tra không có pack kit cũ trùng ID giải đấu nằm trong graphics.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi Kit 2D không hiển thị',
      bullets: [
        'Kiểm tra đã giải nén đầy đủ và còn file config.xml trong thư mục kit.',
        'Kiểm tra đường dẫn User Data Folder thực tế (đặc biệt khi dùng OneDrive trên Windows hoặc Library ẩn trên Mac).'
      ]
    },
    uninstallSteps: [
      'Thoát FM27.',
      'Di chuyển thư mục kit pack ra khỏi graphics/ và khởi động lại game.'
    ]
  },

  'kits-3d': {
    id: 'kits-3d',
    categoryKey: 'Kits',
    title: 'Kit 3D FM27 — Áo đấu cầu thủ trên sân 3D trong trận',
    installationTypeLabel: 'User Data hoặc Unity Asset (Đọc README)',
    subfolderLabel: 'graphics/kits/3d kits (hoặc Game Folder)',
    winPath: `${FM27_USER_DATA_WIN}\\graphics\\kits\\3d kits\\`,
    macPath: `${FM27_USER_DATA_MAC}/graphics/kits/3d kits/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\graphics\\kits\\3d kits\\`,
    requiresNewSave: 'Không cần save mới',
    requiresGameRestart: 'Thoát hẳn & mở lại FM27',
    requiresBackup: true,
    steps: [
      { id: 1, text: 'Kiểm tra kỹ mô tả pack: xác nhận hỗ trợ FM27 và phân loại là Kit 3D (có texture/model cho match engine).' },
      { id: 2, text: 'Giải nén pack ra thư mục tạm và BẮT BUỘC đọc file README / INSTALLATION.txt của tác giả.' },
      { id: 3, text: 'Nếu pack dùng config.xml & ảnh texture chuẩn: chép vào graphics/kits/3d kits/.' },
      { id: 4, text: 'Nếu pack chứa Unity bundle/asset (fm_Data, StreamingAssets, aa, StandaloneWindows64/OSX): sao lưu file gốc và chép vào thư mục cài game đúng hệ điều hành.' },
      { id: 5, text: 'Mở FM27 và vào xem 3D Match Engine để kiểm tra áo đấu trên sân.' }
    ],
    warnings: [
      'KHÔNG tự ý chép các gói Kit 3D dạng bundle/asset vào đường dẫn Kit 2D thông thường.',
      'Không dùng chéo bundle giữa Windows và macOS.',
      'Nếu cài vào thư mục cài đặt game, launcher có thể khôi phục file gốc sau bản cập nhật FM27 — cần sao lưu và cài lại sau patch.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi Kit 3D hoặc crash trận đấu',
      bullets: [
        'Nếu cầu thủ mặc áo trắng/đen hoặc lỗi hình 3D, kiểm tra đúng phiên bản FM27 và OS (Win vs Mac).',
        'Nếu đã ghi đè file trong Game Folder bị lỗi, khôi phục backup hoặc dùng Verify/Repair trên Steam/Epic/Xbox.'
      ]
    },
    uninstallSteps: [
      'Với Kit 3D trong graphics: thoát game và xóa thư mục trong graphics/kits/3d kits/.',
      'Với Kit 3D thay file game: khôi phục bản sao lưu hoặc chạy Verify/Repair Integrity trên launcher.'
    ]
  },

  'skin-normal': {
    id: 'skin-normal',
    categoryKey: 'Skin',
    title: 'Skin FM27 thông thường — Giao diện & Font (User Data)',
    installationTypeLabel: 'User Data · Skins (FM27 Unity)',
    subfolderLabel: 'skins',
    winPath: `${FM27_USER_DATA_WIN}\\skins\\`,
    macPath: `${FM27_USER_DATA_MAC}/skins/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\skins\\`,
    requiresNewSave: 'Không cần save mới',
    requiresGameRestart: 'Áp dụng trong Settings / Restart nếu skin yêu cầu',
    requiresBackup: false,
    folderExample: `ĐÚNG:\nskins/\n└── Example FM27 Skin/\n    ├── skin.json\n    └── ...`,
    folderBadExample: `SAI (lồng 2 cấp):\nskins/\n└── Example FM27 Skin/\n    └── skins/\n        └── Example FM27 Skin/\n            └── skin.json`,
    steps: [
      { id: 1, text: 'Thoát hoàn toàn FM27. Tải skin ghi rõ tương thích FM27 (không dùng máy móc skin FM24 cũ).' },
      { id: 2, text: 'Giải nén file skin và chép thư mục skin vào Football Manager 27/skins/.' },
      { id: 3, text: 'KIỂM TRA BẮT BUỘC: file skin.json phải nằm trực tiếp bên trong skins/<Tên Skin>/skin.json, không bị lồng thêm cấp thư mục.' },
      { id: 4, text: 'Mở FM27 → vào Preferences / Settings → chọn skin theo hướng dẫn tác giả → áp dụng hoặc reload.' },
      { id: 5, text: 'Nếu skin yêu cầu khởi động lại để nạp giao diện/font mới, hãy thoát và mở lại FM27.' }
    ],
    warnings: [
      'Lỗi phổ biến nhất khiến skin không hiện là giải nén bị lồng 2 lớp thư mục (skins/TenSkin/TenSkin/skin.json).',
      'Về Font: chỉ cài theo hướng dẫn của skin/pack. KHÔNG tự ý thay thế font hệ thống Windows/macOS.',
      'Nếu skin có sẵn gói ảnh stadium/trophy riêng, tránh cài thêm pack trùng nội dung nếu tác giả cảnh báo xung đột.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi Skin FM27 không xuất hiện',
      bullets: [
        'Mở thư mục skin trong skins/ và kiểm tra vị trí file skin.json.',
        'Kiểm tra lại skin có ghi rõ hỗ trợ FM27 (nền tảng Unity từ FM26 trở đi) hay không.',
        'Đọc kỹ xem skin này có yêu cầu plugin/BepInEx kèm theo không (nếu có, chuyển sang tab "Skin Plugin / BepInEx").'
      ]
    },
    uninstallSteps: [
      'Chuyển skin trong Settings về giao diện mặc định, sau đó thoát FM27.',
      'Di chuyển thư mục skin khỏi Football Manager 27/skins/.'
    ],
    toolsHint: 'Có thể quản lý Skin & Graphics FM27 qua FM Graphics Manager (GitHub rightmateapp).'
  },

  'skin-plugin': {
    id: 'skin-plugin',
    categoryKey: 'Skin',
    title: 'Skin nâng cao FM27 — Kèm Plugin / BepInEx / Game-Folder Mod',
    installationTypeLabel: 'Game Installation Folder (Cài đặt nâng cao)',
    subfolderLabel: 'Thư mục cài đặt game FM27 (Steam / Epic / Xbox)',
    winPath: 'Mở Launcher → Manage / Properties → Browse / Installed Files',
    macPath: 'Mở Launcher → Manage / Browse (bên trong gói fm.app)',
    requiresNewSave: 'Không cần save mới',
    requiresGameRestart: 'Khởi động lại FM27',
    requiresBackup: true,
    steps: [
      { id: 1, text: 'Chỉ tải từ trang chính thức của tác giả. Xác nhận khớp đúng phiên bản build FM27, hệ điều hành (Win/Mac) và launcher.' },
      { id: 2, text: 'Thoát game và launcher nếu hướng dẫn yêu cầu. Sao lưu toàn bộ file/thư mục gốc sắp thay đổi.' },
      { id: 3, text: 'Xác định thư mục cài đặt game qua Launcher (Steam/Epic/Xbox → Manage/Properties → Browse Installed Files).' },
      { id: 4, text: 'Làm theo đúng hướng dẫn riêng của tác giả (chép BepInEx, plugin .dll, winhttp.dll, doorstop_config.ini, hoặc fm_Data/StreamingAssets).' },
      { id: 5, text: 'Mở FM27 kiểm tra. Sau mỗi bản cập nhật game, kiểm tra tương thích lại vì plugin có thể cần cập nhật hoặc cài lại.' }
    ],
    warnings: [
      'ĐÂY LÀ GAME-FOLDER MOD, không phải skin thông thường — không chép vào Documents/skins.',
      'KHÔNG giả định plugin Windows (.dll / winhttp.dll) có thể chạy được trên macOS.',
      'Với file script (.bat, .command, .sh), phải kiểm tra rõ nguồn gốc và chữ ký; không tắt toàn bộ bảo mật hệ điều hành.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi Crash / Không chạy sau khi cài Skin Plugin',
      bullets: [
        'Thoát game, gỡ file plugin / khôi phục backup hoặc chạy Verify / Repair Files trên Steam/Epic/Xbox.',
        'Kiểm tra xem FM27 vừa có bản cập nhật mới làm lệch phiên bản BepInEx/.dll hay không.'
      ]
    },
    uninstallSteps: [
      'Thực hiện đúng hướng dẫn gỡ bỏ (uninstall) của tác giả skin/plugin.',
      'Hoặc xóa các file mod đã thêm và chạy Verify / Repair trên launcher để đưa game về nguyên bản.'
    ]
  },

  'mods-realname': {
    id: 'mods-realname',
    categoryKey: 'Mods',
    title: 'Real Name Fix / Licensing Fix FM27 — Sửa tên thật CLB, Giải đấu & Cúp',
    installationTypeLabel: 'Game Installation Folder (db) + Editor Data (tùy gói)',
    subfolderLabel: 'shared/data/database/db/ (+ editor data nếu có)',
    winPath: '...\\Football Manager 27\\shared\\data\\database\\db\\',
    macPath: '~/Library/Application Support/Steam/steamapps/common/Football Manager 27/fm.app/Contents/PlugIns/game_plugin.bundle/Contents/Resources/shared/data/database/db/',
    launcherPathsWin: {
      steam: '...\\Steam\\steamapps\\common\\Football Manager 27\\shared\\data\\database\\db\\',
      epic: '...\\Epic Games\\FootballManager27\\shared\\data\\database\\db\\',
      xbox: 'C:\\XboxGames\\Football Manager 27\\shared\\data\\database\\db\\'
    },
    launcherPathsMac: {
      steam: '~/Library/Application Support/Steam/steamapps/common/Football Manager 27/fm.app/Contents/PlugIns/game_plugin.bundle/Contents/Resources/shared/data/database/db/',
      epic: 'Mở Epic Games Launcher → Manage / Browse để mở thư mục game FM27 thực tế (không đoán đường dẫn).'
    },
    requiresNewSave: 'Một số sửa đổi cần Save mới (xem ghi chú từng gói)',
    requiresGameRestart: 'Thoát hẳn & mở lại FM27',
    requiresBackup: true,
    steps: [
      { id: 1, text: 'Thoát hoàn toàn FM27. Chỉ chọn DUY NHẤT một bộ Real Name Fix FM27 mới nhất (không cài chồng nhiều bản).' },
      { id: 2, text: 'Sao lưu thư mục database (shared/data/database/db/...) trước khi xóa hoặc thay thế bất kỳ file nào.' },
      { id: 3, text: 'Giải nén gói Real Name Fix và đọc kỹ hướng dẫn mới nhất đi kèm cho bản cập nhật FM27 hiện tại.' },
      { id: 4, text: 'Chép/thay file vào đúng thư mục phiên bản database trong Game Installation Folder theo chỉ định của tác giả (KHÔNG phải thư mục graphics).' },
      { id: 5, text: 'Nếu gói có thêm phần editor data (.fmf), chép riêng phần đó vào User Data Folder → editor data/.' },
      { id: 6, text: 'Khởi động FM27 và kiểm tra tên CLB, giải đấu, đội tuyển quốc gia (tạo New Career nếu tác giả yêu cầu).' }
    ],
    warnings: [
      'CỰC KỲ QUAN TRỌNG: Real Name Fix cài vào thư mục cài đặt game (db/), KHÔNG phải thư mục graphics.',
      'KHÔNG làm theo các bài hướng dẫn xóa file database kiểu cũ (FM24 trở về trước) — các bản vá FM27 có thể thay đổi cấu trúc database version.',
      'Sau mỗi bản cập nhật FM27 hoặc Verify Files, launcher sẽ khôi phục file gốc — cần kiểm tra và cài lại bản Real Name Fix tương thích.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi Real Name Fix không hoạt động',
      bullets: [
        'Xác nhận đã cài vào đúng thư mục database của đúng launcher (Steam / Epic / Xbox / Mac fm.app) chứ không nhầm vào Documents/graphics.',
        'Đảm bảo không cài chồng 2 gói Real Name Fix cùng lúc.',
        'Kiểm tra ghi chú của gói xem tên đội tuyển hoặc CLB đó có bắt buộc tạo Save mới mới đổi được tên không.'
      ]
    },
    uninstallSteps: [
      'Khôi phục thư mục shared/data/database/db/ từ bản sao lưu đã tạo, hoặc chạy Verify/Repair Files trên launcher.',
      'Xóa thêm các file .fmf đi kèm trong Documents/.../editor data/ nếu có.'
    ]
  },

  'mods-assets': {
    id: 'mods-assets',
    categoryKey: 'Mods',
    title: 'Unity Asset, Ball, Stadium & Visual Mods FM27',
    installationTypeLabel: 'Phân loại: User Data (2D) vs Game Folder (3D/Asset)',
    subfolderLabel: 'graphics (ảnh 2D) hoặc Game Folder (fm_Data / StreamingAssets)',
    winPath: `${FM27_USER_DATA_WIN}\\graphics\\  (hoặc Game Folder nếu có fm_Data/StreamingAssets)`,
    macPath: `${FM27_USER_DATA_MAC}/graphics/  (hoặc bên trong fm.app nếu là Unity bundle)`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\graphics\\`,
    requiresNewSave: 'Tùy mod (đa số không cần)',
    requiresGameRestart: 'Thoát hẳn game & launcher khi cài',
    requiresBackup: true,
    steps: [
      { id: 1, text: 'Phân biệt đúng loại mod trước khi chép: ảnh 2D (Stadium pictures, Trophy, Background, UI Ball) cài vào graphics/; mod 3D/Asset (fm_Data, StreamingAssets, aa, StandaloneWindows64/OSX, BepInEx) cài vào Game Folder.' },
      { id: 2, text: 'Xác nhận hướng dẫn ghi rõ hỗ trợ FM27 và ĐÚNG hệ điều hành (Windows vs macOS — tuyệt đối không dùng chéo bundle).' },
      { id: 3, text: 'Nếu là mod Game Folder: mở Launcher → Manage/Properties → Browse để tìm đúng thư mục game và sao lưu file gốc trước.' },
      { id: 4, text: 'Giải nén và chép file theo đúng cấu trúc hướng dẫn của tác giả (giữ nguyên config.xml nếu là graphics).' },
      { id: 5, text: 'Mở FM27 kiểm tra. Sau mỗi game update / Verify files, nhớ kiểm tra lại mod Game Folder vì launcher có thể ghi đè file gốc.' }
    ],
    warnings: [
      'Stadium Pack: phân biệt ảnh sân 2D (vào graphics) với 3D stadium model (asset can thiệp game folder).',
      'Ball Pack: không có 1 đường dẫn chung — kiểm tra pack thuộc graphics hay thuộc StandaloneWindows64 / StandaloneOSX.',
      'Không cài mod bundle của Windows sang macOS hoặc ngược lại.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi sau khi cài Mod / Unity Asset',
      bullets: [
        'Nếu game bị lỗi hoặc crash sau khi cài mod: thoát game, gỡ mod vừa cài hoặc khôi phục bản backup.',
        'Dùng chức năng Verify / Repair trên Steam, Epic hoặc Xbox app để khôi phục file hệ thống sạch rồi thử cài lại từng mod một.'
      ]
    },
    uninstallSteps: [
      'Mod graphics 2D (ảnh sân, cúp, nền): thoát game và di chuyển thư mục pack ra khỏi graphics/.',
      'Mod Game Folder (bundle/asset): khôi phục file đã sao lưu hoặc chạy Verify/Repair trên launcher.'
    ]
  },

  database: {
    id: 'database',
    categoryKey: 'Database',
    title: 'Editor Data FM27 — Database, Transfer Update & League Expansion',
    installationTypeLabel: 'User Data · Editor Data (.fmf)',
    subfolderLabel: 'editor data',
    winPath: `${FM27_USER_DATA_WIN}\\editor data\\`,
    macPath: `${FM27_USER_DATA_MAC}/editor data/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\editor data\\`,
    requiresNewSave: 'Bắt buộc tạo New Career (Save mới)',
    requiresGameRestart: 'Nạp lúc tạo Career mới',
    requiresBackup: true,
    steps: [
      { id: 1, text: 'Tải file Editor Data (.fmf) dành riêng cho FM27 (Transfer Update, League Expansion, Custom Database).' },
      { id: 2, text: 'Nếu file nằm trong .zip / .rar / .7z, hãy giải nén ra lấy file .fmf.' },
      { id: 3, text: 'Chép trực tiếp các file .fmf vào thư mục Football Manager 27/editor data/.' },
      { id: 4, text: 'Mở FM27 → chọn tạo New Career / New Game → vào phần chọn Database / Editor Data để tích bật các file .fmf muốn dùng.' },
      { id: 5, text: 'Kiểm tra kỹ ghi chú của tác giả về database version FM27 tương thích trước khi nhấn bắt đầu mùa giải.' }
    ],
    warnings: [
      'Editor Data thường CHỈ có hiệu lực khi tạo Save mới — không thể áp dụng đầy đủ vào save đang chơi dở.',
      'KHÔNG bật nhiều file .fmf cùng chỉnh sửa một giải đấu hoặc một CLB nếu tác giả không xác nhận tương thích, tránh xung đột dữ liệu.',
      'Không dùng Pre-Game Editor của FM26 để ghi dữ liệu cho FM27 nếu nhà phát triển chưa công bố hỗ trợ.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi Editor Data (.fmf) không xuất hiện',
      bullets: [
        'Kiểm tra lại phần mở rộng phải là .fmf (đã giải nén khỏi .zip/.rar) và nằm đúng trong editor data/.',
        'Kiểm tra xem Windows có đang trỏ Documents vào OneDrive hay không.',
        'Đảm bảo bạn đang tìm ở màn hình thiết lập Database khi tạo New Career (không phải trong save đã chơi sẵn).'
      ]
    },
    uninstallSteps: [
      'Xóa hoặc di chuyển file .fmf ra khỏi thư mục editor data/ để không nạp cho các save mới sau này.',
      'Lưu ý: dữ liệu đã được tích hợp lúc tạo save cũ sẽ tiếp tục tồn tại trong file save đó.'
    ]
  },

  tactics: {
    id: 'tactics',
    categoryKey: 'Tactics',
    title: 'Tactics FM27 — Chiến thuật (.fmf), Training & Set Pieces',
    installationTypeLabel: 'User Data · Tactics',
    subfolderLabel: 'tactics',
    winPath: `${FM27_USER_DATA_WIN}\\tactics\\`,
    macPath: `${FM27_USER_DATA_MAC}/tactics/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\tactics\\`,
    requiresNewSave: 'Không cần save mới (dùng ngay trong save hiện tại)',
    requiresGameRestart: 'Không cần (Load trực tiếp trong game)',
    requiresBackup: false,
    steps: [
      { id: 1, text: 'Tải file chiến thuật FM27 đúng định dạng (thường là .fmf). Giải nén nếu đang nằm trong file .zip/.rar.' },
      { id: 2, text: 'Chép file .fmf vào thư mục Football Manager 27/tactics/ (nếu chưa có thư mục tactics thì tự tạo mới).' },
      { id: 3, text: 'Trong game FM27, vào khu vực Tactics → chọn mục Load / Import Tactic.' },
      { id: 4, text: 'Chọn tên chiến thuật vừa chép để áp dụng ngay cho đội bóng của bạn.' }
    ],
    warnings: [
      'Chiến thuật từ các phiên bản FM cũ (FM24 trở về trước) có thể không tương thích do thay đổi vai trò, vị trí và Match Engine trên nền Unity của FM27.',
      'Với file Training schedules hoặc Set Pieces, không mặc định tất cả đều chép vào tactics/ — hãy đọc hướng dẫn của pack để chép đúng thư mục và chọn Import đúng màn hình trong game.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi không thấy file Tactic khi Load',
      bullets: [
        'Xác nhận file đã giải nén có đuôi .fmf nằm đúng trong Documents/.../Football Manager 27/tactics/.',
        'Kiểm tra xem bạn có đang nhầm giữa file chiến thuật (.fmf trong tactics) với file database (.fmf trong editor data) hay không.'
      ]
    },
    uninstallSteps: [
      'Xóa file .fmf tương ứng trong thư mục Football Manager 27/tactics/ nếu không còn sử dụng.'
    ]
  },

  'việt hóa': {
    id: 'viet-hoa',
    categoryKey: 'Việt hóa',
    title: 'Việt Hóa & Ngôn ngữ FM27 — Gói dịch thuật tiếng Việt',
    installationTypeLabel: 'Theo gói Việt hóa FM27 (Kiểm tra README)',
    subfolderLabel: 'languages (hoặc theo chỉ dẫn bộ cài Việt hóa FM27)',
    winPath: `${FM27_USER_DATA_WIN}\\languages\\`,
    macPath: `${FM27_USER_DATA_MAC}/languages/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\languages\\`,
    requiresNewSave: 'Không cần save mới',
    requiresGameRestart: 'Khởi động lại FM27 sau khi chọn ngôn ngữ',
    requiresBackup: true,
    steps: [
      { id: 1, text: 'Thoát hoàn toàn FM27 và kiểm tra bản Việt hóa ghi rõ hỗ trợ đúng phiên bản/patch FM27 đang chơi.' },
      { id: 2, text: 'Giải nén và ĐỌC KỸ hướng dẫn của đội ngũ Việt hóa: FM27 dùng nền tảng Unity nên vị trí file ngôn ngữ (User Data hay Game Folder) có thể tùy thuộc từng bản phát hành.' },
      { id: 3, text: 'Nếu có thay thế file gốc trong thư mục game, sao lưu file ngôn ngữ gốc trước khi chép đè.' },
      { id: 4, text: 'Mở FM27 → Preferences / Settings → Language → chọn Tiếng Việt (hoặc ngôn ngữ thay thế theo hướng dẫn) và khởi động lại game.' }
    ],
    warnings: [
      'Không cài bản Việt hóa của FM24/FM26 lên FM27 nếu nhóm dịch chưa xác nhận tương thích — dễ gây thiếu chuỗi văn bản hoặc lỗi hiển thị menu.',
      'Sau khi FM27 cập nhật patch mới từ Steam/Epic/Xbox, file ngôn ngữ trong thư mục game có thể bị reset về mặc định.'
    ],
    troubleshooting: {
      title: 'Khắc phục lỗi chưa đổi sang Tiếng Việt / lỗi font',
      bullets: [
        'Kiểm tra đúng mục đích (User Data languages vs thư mục cài đặt game theo README của bản dịch FM27).',
        'Đảm bảo không tự thay font hệ thống Windows/macOS; nếu skin đi kèm font riêng, kiểm tra khả năng hỗ trợ dấu tiếng Việt của skin đó.'
      ]
    },
    uninstallSteps: [
      'Chuyển ngôn ngữ trong Settings về English, xóa file đã chép trong languages/ (hoặc Verify/Repair nếu cài vào thư mục game).'
    ]
  },

  tools: {
    id: 'tools',
    categoryKey: 'Tools',
    title: 'Công cụ hỗ trợ FM27 — Graphics Manager, Editors & Giải nén',
    installationTypeLabel: 'External Application / Official Add-on',
    subfolderLabel: 'Ứng dụng độc lập (Windows & macOS)',
    winPath: `${FM27_USER_DATA_WIN}\\`,
    macPath: `${FM27_USER_DATA_MAC}/`,
    winOneDriveHint: `${FM27_USER_DATA_WIN_ONEDRIVE}\\`,
    requiresNewSave: 'Tùy công cụ (Pre-Game Editor cần save mới)',
    requiresGameRestart: 'Nên sao lưu Save trước khi chỉnh sửa',
    requiresBackup: true,
    steps: [
      { id: 1, text: 'FM Graphics Manager (github.com/rightmateapp/FM-Graphics-Manager): hỗ trợ quản lý Face, Logo, Kit, Skin cho FM26 & FM27 trên Windows (.zip) và macOS (.dmg).' },
      { id: 2, text: 'Pre-Game Editor & In-Game Editor: tải từ đúng launcher chính thức (Tools/Library hoặc Store). Không dùng Pre-Game Editor FM26 ghi dữ liệu FM27 nếu chưa hỗ trợ.' },
      { id: 3, text: 'FMRTE (fmrte.com) & FM Genie Scout (fmscout.com): chỉ tải từ trang chính thức, kiểm tra hỗ trợ đúng bản FM27, OS & launcher và LUÔN sao lưu file save trước khi sửa.' },
      { id: 4, text: 'Giải nén chuẩn: Windows dùng 7-Zip / WinRAR; macOS dùng Archive Utility / Keka / The Unarchiver.' }
    ],
    warnings: [
      'FM Graphics Manager, FMRTE, FM Genie Scout là công cụ bên thứ ba, không phải phần mềm chính thức của Sports Interactive.',
      'Không tải bộ cài .exe/.dmg hoặc script lạ từ website không rõ nguồn gốc.',
      'Nếu macOS Privacy & Security hoặc Windows cảnh báo, hãy xác minh chữ ký/nguồn tải chính thức trước khi cho phép chạy — không tắt toàn bộ bảo mật hệ điều hành.'
    ],
    troubleshooting: {
      title: 'Lưu ý tương thích & an toàn công cụ FM27',
      bullets: [
        'Một số scouting tool chỉ hỗ trợ Windows hoặc một số cửa hàng nhất định (Steam/Epic), không mặc định chạy trên macOS hay Game Pass.',
        'Luôn tạo bản sao dự phòng cho file Save trước khi dùng công cụ chỉnh sửa dữ liệu.'
      ]
    },
    uninstallSteps: [
      'Gỡ ứng dụng bên thứ ba khỏi Applications (Mac) hoặc thư mục cài đặt riêng (Windows) khi không còn nhu cầu.'
    ]
  }
};

export function resolveFm27GuideKey(category?: string, variantId?: string): string {
  const c = (category || '').toLowerCase();
  if (variantId && FM27_GUIDES[variantId]) return variantId;
  if (c.includes('face')) return 'face';
  if (c.includes('logo')) return 'logo';
  if (c.includes('kit')) return 'kits-2d';
  if (c.includes('skin') || c.includes('giao diện')) return 'skin-normal';
  if (c.includes('tactic') || c.includes('chiến thuật')) return 'tactics';
  if (c.includes('database') || c.includes('editor') || c.includes('dữ liệu')) return 'database';
  if (c.includes('việt hóa') || c.includes('ngôn ngữ')) return 'việt hóa';
  if (c.includes('mod') || c.includes('real name') || c.includes('stadium') || c.includes('ball')) return 'mods-realname';
  if (c.includes('tool') || c.includes('guide') || c.includes('công cụ')) return 'tools';
  return 'face';
}

export function getFm27VariantGroup(category?: string): 'kits' | 'skin' | 'mods' | null {
  const c = (category || '').toLowerCase();
  if (c.includes('kit')) return 'kits';
  if (c.includes('skin') || c.includes('giao diện')) return 'skin';
  if (c.includes('mod') || c.includes('real name') || c.includes('stadium') || c.includes('ball')) return 'mods';
  return null;
}
