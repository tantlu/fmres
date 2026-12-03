import { type ResourceItem } from './types';

export const DEFAULT_RESOURCES: ResourceItem[] = [
  {
    id: 'art-fm27-first-look-preview',
    title: 'Football Manager 2027 (FM27): Dự phóng lộ trình nâng cấp Unity Engine 6, cải tiến Match Engine và tính năng mới',
    category: 'Bài viết',
    tags: ['FM27', 'Tin tức FM', 'Cập nhật Patch', 'Wonderkids'],
    version: 'FM27',
    author: 'Nguyễn Tấn',
    image: '/images/fm_stadium_floodlights_1796295215240.jpg',
    summary: 'Tổng hợp các thông tin rò rỉ, lộ trình phát triển và kỳ vọng lớn nhất dành cho phiên bản FM27 thế hệ mới trên nền tảng Unity cải tiến.',
    readTime: '5 phút đọc',
    views: 940,
    likes: 86,
    date: '2026-10-15',
    isHot: true,
    description: `
      <h2>1. Kỳ vọng thế hệ mới trên nền tảng Football Manager 2027</h2>
      <p>Sau những bước khởi đầu với Unity Engine trên FM26, <strong>Football Manager 2027 (FM27)</strong> được định vị là phiên bản hoàn thiện toàn diện về mặt hiệu năng xử lý, chi tiết animation cầu thủ và giao diện trực quan.</p>
      
      <h2>2. Những điểm nâng cấp đáng chú ý</h2>
      <ul>
        <li><strong>Trí tuệ nhân tạo (AI Manager) thông minh hơn:</strong> Các HLV đối thủ sẽ biết thích ứng và đổi chiến thuật linh hoạt trong hiệp hai dựa trên diễn biến thực tế của trận đấu.</li>
        <li><strong>Hệ thống chuyển nhượng và luật công bằng tài chính (PSR / FFP) sát thực tế:</strong> Mô phỏng chuẩn xác các điều khoản khấu hao hợp đồng và thưởng thành tích.</li>
        <li><strong>Animation và biểu cảm cầu thủ mượt mà hơn:</strong> Giảm thiểu tối đa độ trễ trong các pha tranh chấp bóng hai và phản xạ của thủ môn.</li>
      </ul>
    `,
    instructions: 'Tổng hợp từ diễn đàn cộng đồng Football Manager và nguồn tin công nghệ game.'
  },
  {
    id: 'art-fm26-unity-analysis',
    title: 'Phân tích Match Engine FM26: Bước chuyển mình sang Unity Engine và tác động đến Meta chiến thuật',
    category: 'Bài viết',
    tags: ['Tin tức FM', 'Phân tích chiến thuật', 'Cập nhật Patch'],
    version: 'FM26',
    author: 'Nguyễn Tấn',
    image: '/images/fm_tactics_pitch_1796295215507.jpg',
    summary: 'Tìm hiểu sâu về những cải tiến vật lý bóng lăn, chuyển động cầu thủ và sự biến chuyển của các sơ đồ chiến thuật kinh điển khi Football Manager chuyển sang nền tảng đồ họa Unity.',
    readTime: '6 phút đọc',
    views: 1820,
    likes: 142,
    date: '2026-09-27',
    isHot: true,
    description: `
      <h2>1. Kỷ nguyên mới của Football Manager với Unity Engine</h2>
      <p>Việc chuyển đổi sang <strong>Unity Engine</strong> đánh dấu bước ngoặt lớn nhất trong lịch sử hơn hai thập kỷ của dòng game Football Manager. Không chỉ đơn thuần là sự nâng cấp về mặt đồ họa và ánh sáng sân vận động, Unity mang đến một hệ thống vật lý hoàn toàn mới cho trái bóng và chuyển động cơ thể của từng cầu thủ trên sân.</p>
      
      <h2>2. Trọng tâm chuyển động và vật lý va chạm thực tế</h2>
      <p>Ở các phiên bản trước (như FM24, FM23), chúng ta thường thấy các tình huống bóng dính chân hoặc quỹ đạo bóng có phần tuyến tính. Với FM26, quán tính của cầu thủ được tính toán chi tiết hơn rất nhiều dựa trên các chỉ số <em>Balance (Thăng bằng)</em>, <em>Agility (Nhanh nhẹn)</em> và <em>Strength (Sức mạnh)</em>.</p>
      <blockquote>
        "Cầu thủ không còn có thể xoay người 180 độ ngay lập tức để chuyền bóng như trước. Mọi động tác hãm bóng và đổi hướng đều phụ thuộc chặt chẽ vào đà di chuyển."
      </blockquote>

      <h2>3. Tác động trực tiếp đến Meta Chiến thuật</h2>
      <ul>
        <li><strong>Gegenpress không còn là 'chìa khóa vạn năng':</strong> Cường độ pressing cực cao sẽ làm cầu thủ tiêu hao thể lực nhanh hơn gấp bội, khiến khoảng trống ở 20 phút cuối trận trở thành tử huyệt nếu bạn không biết điều tiết nhịp độ (Tempo).</li>
        <li><strong>Vai trò của Tiền vệ phòng ngự (Anchor / Half Back):</strong> Trở nên quan trọng hơn bao giờ hết để bọc lót khi hai hậu vệ cánh dâng cao tấn công (Inverted Wing-Backs).</li>
        <li><strong>Không chiến và bóng bổng:</strong> Chiều cao và sức bật (Jumping Reach) phát huy tối đa hiệu quả trong các pha tranh chấp phạt góc và tạt cánh đánh đầu.</li>
      </ul>

      <h2>4. Lời kết và gợi ý cho các HLV ảo</h2>
      <p>Hãy dành thời gian theo dõi toàn bộ 90 phút ở chế độ xem chi tiết trong giai đoạn tiền mùa giải để nhận diện rõ điểm nóng trên sân thay vì chỉ nhìn vào thanh thống kê xG. Chúc các bạn có những mùa giải thăng hoa cùng Football Manager!</p>
    `,
    instructions: 'Nguồn bài viết: Tổng hợp từ SI Games Dev Blog và phân tích thực chiến từ cộng đồng FMVN.'
  },
  {
    id: 'art-premier-league-licensed',
    title: 'Bản quyền giải Ngoại Hạng Anh (Premier League) chính thức cập bến Football Manager',
    category: 'Bài viết',
    tags: ['Tin tức FM', 'Bản quyền', 'Cập nhật Patch'],
    version: 'FM26',
    author: 'Nguyễn Tấn',
    image: '/images/fm_premier_matchday_1796295215493.jpg',
    summary: 'Thỏa thuận hợp tác lịch sử giữa Premier League và Sports Interactive mang đến bản quyền hình ảnh chính thức, logo CLB, áo đấu thực tế và cúp vô địch Ngoại Hạng Anh trọn vẹn trong game.',
    readTime: '4 phút đọc',
    views: 2450,
    likes: 198,
    date: '2026-09-25',
    isHot: true,
    description: `
      <h2>1. Thỏa thuận hợp tác mang tính lịch sử</h2>
      <p>Sau nhiều năm người chơi phải cài đặt các bộ logo và kitpack thủ công để trải nghiệm trọn vẹn Ngoại Hạng Anh, <strong>Sports Interactive (SI)</strong> và <strong>Premier League</strong> đã chính thức công bố bản hợp đồng bản quyền nhiều năm. Đây là cột mốc được mong chờ nhất đối với cộng đồng game thủ trên toàn thế giới.</p>
      
      <h2>2. Những điểm mới có mặt trong game</h2>
      <ul>
        <li><strong>Trọn bộ 20 câu lạc bộ Premier League:</strong> Đầy đủ huy hiệu câu lạc bộ chính thức, áo đấu sân nhà, sân khách và bộ thứ ba cập nhật từng mùa giải.</li>
        <li><strong>Hình ảnh cầu thủ chuẩn:</strong> Hàng trăm gương mặt cầu thủ được chụp ảnh studio sắc nét với góc chuẩn Premier League.</li>
        <li><strong>Giao diện bảng tỷ số và phát sóng truyền hình:</strong> Hiệu ứng đồ họa phát sóng truyền hình y hệt trên sóng Sky Sports / TNT Sports khi trận đấu diễn ra.</li>
        <li><strong>Cúp vô địch và lễ trao cúp:</strong> Đoạn cắt cảnh (cutscene) ăn mừng chiếc cúp bạc danh giá chân thực đến từng chi tiết.</li>
      </ul>

      <h2>3. Tiết kiệm thời gian cài đặt mod cho người chơi mới</h2>
      <p>Với sự bổ sung bản quyền chính thức này, người chơi mới tiếp cận tựa game sẽ không còn cảm giác bỡ ngỡ khi thấy các tên CLB bị ẩn hay logo trống rỗng, nâng tầm trải nghiệm giải đấu hấp dẫn nhất hành tinh lên một đẳng cấp mới.</p>
    `,
    instructions: 'Thông cáo báo chí từ Sports Interactive và Ban tổ chức Premier League.'
  },
  {
    id: 'art-top-wonderkids-2026',
    title: 'Top 10 Wonderkids tiềm năng giá rẻ không thể bỏ qua trong Football Manager',
    category: 'Bài viết',
    tags: ['Wonderkids', 'Đánh giá & Review', 'Chuyển nhượng'],
    version: 'All',
    author: 'Nguyễn Tấn',
    image: '/images/fm_training_wonderkids_1796295216696.jpg',
    summary: 'Danh sách tuyển chọn 10 thần đồng trẻ có chỉ số PA (Potential Ability) cực cao, mức giá phải chăng phù hợp cho mọi đội bóng từ tầm trung đến ông lớn.',
    readTime: '5 phút đọc',
    views: 3100,
    likes: 275,
    date: '2026-09-24',
    isHot: true,
    description: `
      <h2>1. Tiêu chí lựa chọn Wonderkids giá hời</h2>
      <p>Không phải đội bóng nào cũng có ngân sách 80-100 triệu Euro để chiêu mộ những cái tên đã nổi như cồn. Danh sách dưới đây được ban tuyển trạch lọc theo tiêu chí: <strong>Độ tuổi dưới 20, PA từ 155 trở lên, và mức phí giải phóng hợp đồng hoặc chuyển nhượng ban đầu dưới 12 triệu Euro</strong>.</p>
      
      <h2>2. Danh sách 5 gương mặt tiêu biểu nhất</h2>
      <ol>
        <li><strong>Lucas Bergvall (Tiền vệ trung tâm - CM/AM):</strong> Khả năng phân phối bóng tuyệt vời, chỉ số Vision và Passing phát triển cực nhanh sau 1 mùa giải.</li>
        <li><strong>Franco Mastantuono (Tiền vệ tấn công - AMC/RW):</strong> Kèo trái ma thuật đến từ River Plate, kỹ thuật cá nhân và rê bóng đỉnh cao.</li>
        <li><strong>Assan Ouédraogo (Tiền vệ con thoi - BBM):</strong> Thể hình lý tưởng, tốc độ và tranh chấp vượt trội ở khu vực giữa sân.</li>
        <li><strong>Pau Cubarsí (Trung vệ - BPD):</strong> Kỹ năng chuyền bóng phát động tấn công từ phần sân nhà thuộc hàng hiếm có.</li>
        <li><strong>Estêvão Willian (Tiền đạo cánh - AMR):</strong> Khả năng bùng nổ, tốc độ xé gió và dứt điểm chuẩn xác.</li>
      </ol>

      <h2>3. Lời khuyên phát triển tài năng trẻ</h2>
      <p>Hãy đảm bảo cho các cầu thủ này thi đấu ít nhất 15-20 trận mỗi mùa (bao gồm vào sân từ ghế dự bị) và ghép đôi gia sư (Mentoring) với các đàn anh có tính cách <em>Model Citizen</em> hoặc <em>Resolute</em> để tối đa hóa chỉ số ẩn Professionalism.</p>
    `,
    instructions: 'Dữ liệu được trích xuất từ Scout Database và trải nghiệm thực tế qua 5 mùa giải mô phỏng.'
  },
  {
    id: 'guide-fm27-modding-guide',
    title: 'Cẩm nang cài Mod FM27 toàn tập: Face, Logo, Kits 2D/3D, Skin, Real Name Fix & Editor Data (Win/Mac)',
    category: 'Guide',
    tags: ['FM27', 'Guide', 'Mods', 'Face', 'Logo', 'Kits', 'Skin'],
    version: 'FM27',
    author: 'FMVN Technical Team',
    image: '/images/fm_stadium_floodlights_1796295215240.jpg',
    summary: 'Hướng dẫn chuẩn FM27 (nền tảng Unity): phân biệt User Data Folder và Game Installation Folder, đường dẫn Windows/OneDrive/macOS, xử lý lỗi skin.json, Real Name Fix cho Steam/Epic/Xbox và công cụ hỗ trợ.',
    readTime: '7 phút đọc',
    views: 1580,
    likes: 148,
    date: '2026-12-03',
    isHot: true,
    description: `
      <h2>1. Nguyên tắc vàng của FM27 (Nền tảng Unity)</h2>
      <p><strong>Football Manager 27 (FM27)</strong> sử dụng nền tảng Unity từ thế hệ FM26 trở đi và thư mục dữ liệu mang tên <code>Football Manager 27</code>. Không áp dụng máy móc các mẹo cũ của FM24 và tuyệt đối phân biệt rõ hai vị trí:</p>
      <ul>
        <li><strong>User Data Folder (Dữ liệu người dùng):</strong> chứa Facepack, Logo, Kit 2D, Stadium pictures, Skin thường, Editor Data (<code>.fmf</code>) và Tactics (<code>.fmf</code>).</li>
        <li><strong>Game Installation Folder (Thư mục cài đặt game):</strong> chứa <strong>Real Name Fix</strong> (<code>shared/data/database/db/</code>), Skin kèm Plugin/BepInEx và một số mod Unity Asset 3D (<code>fm_Data</code>, <code>StreamingAssets</code>).</li>
      </ul>

      <h2>2. Đường dẫn mặc định trên Windows &amp; macOS</h2>
      <ul>
        <li><strong>Windows:</strong> <code>%USERPROFILE%\\Documents\\Sports Interactive\\Football Manager 27\\</code> (nếu đồng bộ OneDrive, kiểm tra <code>C:\\Users\\&lt;user&gt;\\OneDrive\\Documents\\Sports Interactive\\Football Manager 27\\</code>).</li>
        <li><strong>macOS:</strong> Mở Finder → nhấn <code>Command + Shift + G</code> → dán <code>~/Library/Application Support/Sports Interactive/Football Manager 27/</code>.</li>
      </ul>

      <h2>3. Tóm tắt cài đặt theo từng loại tài nguyên</h2>
      <ul>
        <li><strong>Facepack &amp; Logo Pack:</strong> Thoát hẳn FM27 → Giải nén bằng 7-Zip/WinRAR/Keka → Chép nguyên thư mục vào <code>graphics/</code> → Giữ nguyên <code>config.xml</code> → Mở game kiểm tra.</li>
        <li><strong>Kits 2D vs 3D:</strong> Kit 2D vào <code>graphics/</code>; Kit 3D phải đọc README xem là graphics hay Unity bundle (không dùng chéo bundle Windows &amp; macOS).</li>
        <li><strong>Skin FM27:</strong> Chép vào <code>skins/</code> và kiểm tra <code>skin.json</code> nằm trực tiếp trong <code>skins/&lt;Tên Skin&gt;/skin.json</code> (tránh lồng 2 cấp thư mục). Nếu skin kèm BepInEx/<code>.dll</code> thì cài vào thư mục game như Game-Folder Mod.</li>
        <li><strong>Real Name Fix:</strong> Chỉ cài <strong>một</strong> gói tương thích FM27 mới nhất, sao lưu thư mục <code>shared/data/database/db/</code> trong Steam/Epic/Xbox trước khi chép, không làm theo hướng dẫn xóa file cũ từ FM24.</li>
        <li><strong>Editor Data &amp; Tactics:</strong> File <code>.fmf</code> dữ liệu/chuyển nhượng đặt vào <code>editor data/</code> (phải bật khi tạo New Career); chiến thuật <code>.fmf</code> đặt vào <code>tactics/</code>.</li>
      </ul>

      <h2>4. Lưu ý công cụ hỗ trợ &amp; Sao lưu an toàn</h2>
      <p>Bạn có thể sử dụng <strong>FM Graphics Manager</strong> (hỗ trợ FM26 &amp; FM27 trên Windows/macOS) để quản lý Face/Logo/Kit/Skin gọn gàng. Trước khi cài mod can thiệp thư mục game, luôn sao lưu file gốc hoặc dùng <em>Verify / Repair</em> trên launcher khi cần khôi phục.</p>
    `,
    instructions: 'Sử dụng bộ chọn loại tài nguyên ngay bên dưới ("Trợ lý đường dẫn cài đặt") để lấy chính xác đường dẫn Windows / macOS, từng bước kiểm tra và cách khắc phục lỗi cho từng loại Mod FM27.'
  },
  {
    id: 'guide-gegenpress-masterclass',
    title: 'Cẩm nang hướng dẫn xây dựng chiến thuật Gegenpress & Tiqui-Taca bất bại từ A-Z',
    category: 'Guide',
    tags: ['Chiến thuật', 'Kinh nghiệm chơi', 'Tactics'],
    version: 'All',
    author: 'Nguyễn Tấn',
    image: '/images/fm_tactics_pitch_1796295215507.jpg',
    summary: 'Hướng dẫn chi tiết từng bước thiết lập cự ly đội hình, hướng dẫn cá nhân (Player Instructions) và điều chỉnh linh hoạt trong trận đấu để áp đảo mọi đối thủ.',
    readTime: '8 phút đọc',
    views: 4200,
    likes: 380,
    date: '2026-09-22',
    isHot: true,
    downloadLink: 'https://drive.google.com/file/d/1demo-tactic-gegenpress/view?usp=sharing',
    description: `
      <h2>1. Triết lý cốt lõi của Gegenpress hiện đại</h2>
      <p>Gegenpress không đơn thuần là đuổi theo bóng một cách mù quáng. Đó là việc <strong>kiểm soát không gian</strong> ngay khi vừa mất bóng trong khoảng 5-6 giây đầu tiên, biến pha phản công của đối phương thành cơ hội ghi bàn tức thì cho đội nhà.</p>

      <h2>2. Thiết lập sơ đồ 4-2-3-1 & 4-3-3 chuẩn</h2>
      <ul>
        <li><strong>Hàng công:</strong> Sử dụng 1 <em>Advanced Forward (AF)</em> năng nổ hoặc <em>Complete Forward (CF)</em> để kéo dãn hàng thủ đối phương.</li>
        <li><strong>Hai cánh:</strong> 1 <em>Inside Forward (Support)</em> bó vào trong dứt điểm và 1 <em>Winger (Attack)</em> bám biên kéo giãn hàng thủ.</li>
        <li><strong>Tuyến giữa:</strong> Cặp đôi vàng là <em>Ball Winning Midfielder (Defend)</em> kết hợp với <em>Deep Lying Playmaker (Support)</em> hoặc <em>Box to Box Midfielder</em>.</li>
        <li><strong>Hàng thủ:</strong> Bắt buộc dùng <em>Sweeper Keeper (Support)</em> để dâng cao giải nguy cho bẫy việt vị.</li>
      </ul>

      <h2>3. Hướng dẫn cá nhân quan trọng (Player Instructions)</h2>
      <p>Cần tích chọn <strong>Tackle Harder (Tắc bóng quyết liệt)</strong> cho các vị trí tiền vệ trung tâm và tiền đạo cánh để bóp nghẹt nguồn cấp bóng của đối thủ ngay từ giữa sân.</p>

      <h2>4. Điều chỉnh khi bị đối phương bắt bài</h2>
      <p>Nếu đối thủ đá sơ đồ 5 hậu vệ tử thủ (Low Block), hãy hạ nhịp độ (Tempo) xuống mức Thường (Standard), mở rộng chiều ngang sân và khuyến khích các đường chuyền vào khoảng trống (Pass Into Space).</p>
    `,
    instructions: `Cách cài đặt file Tactic tải về:
1. Tải file tactic .fmf đính kèm về máy.
2. Chép vào thư mục "tactics" theo đường dẫn: Sports Interactive/Football Manager...
3. Trong game, vào mục Tactic → Bấm biểu tượng dấu cộng (+) → Chọn Load Tactic → Chọn file vừa tải.`
  },
  {
    id: 'res-df11-facepack',
    title: 'DF11 Megapack 2026 - Bộ Facepack ảnh chân dung cầu thủ chất lượng cao',
    category: 'Face',
    tags: ['Face', 'Đồ họa', 'FM26'],
    version: 'FM26',
    author: 'DF11 Community',
    image: '/images/fm_graphics_kits_1796295216649.jpg',
    summary: 'Bộ khuôn mặt cầu thủ kích thước lớn 260x310px sắc nét với hơn 200.000 cầu thủ và ban huấn luyện trên toàn cầu.',
    views: 5600,
    likes: 412,
    date: '2026-09-20',
    downloadLink: 'https://drive.google.com/drive/folders/df11-megapack-demo',
    isHot: true,
    description: `
      <p>Bộ ảnh chân dung <strong>DF11 Megapack</strong> là tiêu chuẩn đồ họa chân dung cầu thủ được cộng đồng Football Manager ưa chuộng nhất trong suốt 10 năm qua.</p>
      <ul>
        <li>Độ phân giải siêu nét 260x310 pixel, chuẩn phong cách chân dung thẻ cầu thủ bóng đá chuyên nghiệp.</li>
        <li>Cập nhật đầy đủ áo đấu mùa giải mới nhất của các giải VĐQG hàng đầu: Ngoại Hạng Anh, La Liga, Serie A, Bundesliga, V-League...</li>
        <li>Tương thích hoàn hảo với giao diện mặc định cũng như tất cả các bộ custom skin FM26 và FM24.</li>
      </ul>
    `,
    instructions: 'Giải nén toàn bộ thư mục ảnh vào đường dẫn "graphics/faces" trong thư mục Football Manager của bạn. Sau đó vào Tùy chọn game (Preferences), bỏ tích Cache và bấm Tải lại giao diện (Reload Skin).'
  },
  {
    id: 'res-tcm-logos-2026',
    title: 'TCM Logos Megapack 2026 - Hơn 70.000 Logo CLB & Giải đấu toàn cầu',
    category: 'Logo',
    tags: ['Logo', 'Đồ họa', 'All'],
    version: 'All',
    author: 'TCMLogos Team',
    image: '/images/fm_graphics_kits_1796295216649.jpg',
    summary: 'Trọn bộ logo câu lạc bộ, cờ quốc gia, logo giải đấu được làm sắc nét, chuẩn nhận diện thương hiệu quốc tế.',
    views: 4890,
    likes: 367,
    date: '2026-09-18',
    downloadLink: 'https://mega.nz/folder/tcm-logos-2026-demo',
    isHot: false,
    description: `
      <p>Gói <strong>TCM Logos</strong> bao gồm đầy đủ logo câu lạc bộ từ hạng đấu cao nhất cho đến các giải nghiệp dư của hơn 220 quốc gia và vùng lãnh thổ.</p>
      <ul>
        <li>Bao gồm Normal Logo (cỡ lớn) và Small Logo (cỡ nhỏ hiển thị trên bảng xếp hạng).</li>
        <li>Bổ sung logo các giải đấu cúp quốc tế (UEFA Champions League, World Cup, AFC Champions League...).</li>
        <li>Tối ưu dung lượng nhẹ nhàng, không gây giật lag khi tải game.</li>
      </ul>
    `,
    instructions: 'Giải nén vào thư mục "graphics/logos" trong thư mục Football Manager. Sau đó vào Preferences → Reload Skin trong game.'
  },
  {
    id: 'res-viet-hoa-fm-chuan',
    title: 'Bản dịch Việt Hóa Football Manager 2026 & FM24 Chuẩn Thuật Ngữ Bóng Đá',
    category: 'Việt hóa',
    tags: ['Việt hóa', 'FM26', 'FM24'],
    version: 'FM26',
    author: 'Cộng Đồng FMVN',
    image: '/images/fm_manager_dugout_1796295216735.jpg',
    summary: 'Bản dịch tiếng Việt tâm huyết 100% các mục giao diện, hộp thư họp báo, chiến thuật và bản tin của Football Manager.',
    views: 7100,
    likes: 620,
    date: '2026-09-26',
    downloadLink: 'https://drive.google.com/file/d/viet-hoa-fm-chuan-demo/view',
    isHot: true,
    description: `
      <p>Bản dịch tiếng Việt được thực hiện bởi đội ngũ các HLV kỳ cựu của cộng đồng <strong>FMVN</strong>, dịch thuật sát nghĩa chuyên môn bóng đá, không dùng văn dịch máy ngô nghê.</p>
      <ul>
        <li>Chuẩn hóa các thuật ngữ chiến thuật: Gegenpress, Tiqui-Taca, Regista, Mezzala, Inverted Winger...</li>
        <li>Dịch trọn vẹn các cuộc họp báo, nói chuyện với cầu thủ (Team Talk) và tương tác với ban lãnh đạo.</li>
        <li>Hỗ trợ font chữ tiếng Việt có dấu đẹp mắt, không lỗi vỡ chữ trên mọi độ phân giải màn hình.</li>
      </ul>
    `,
    instructions: 'Chép file ngôn ngữ vietnamese.ltc vào thư mục "languages" trong thư mục game. Sau đó vào Tùy chọn (Preferences) → Language → Chọn Tiếng Việt.'
  },
  {
    id: 'res-fm24-viet-hoa-full',
    title: 'Bản cài đặt Việt Hóa FM24 Full 100% Thuật ngữ chuẩn FMVN',
    category: 'Việt hóa',
    tags: ['Việt hóa', 'FM24', 'Bản dịch'],
    version: 'FM24',
    author: 'FMVN Translation Team',
    image: '/images/fm_manager_dugout_1796295216735.jpg',
    summary: 'Bản dịch tiếng Việt hoàn chỉnh cho Football Manager 2024, tương thích tuyệt đối mọi bản cập nhật Patch 24.4.',
    views: 8900,
    likes: 745,
    date: '2026-08-10',
    downloadLink: 'https://drive.google.com/file/d/fm24-viet-hoa-full-demo/view',
    isHot: true,
    description: `
      <h2>Bản dịch Việt Hóa FM24 Chuẩn Mực Nhất</h2>
      <p>Hỗ trợ đầy đủ văn bản trong Football Manager 2024 từ chiến thuật, huấn luyện, đàm phán hợp đồng cho tới mạng lưới tuyển trạch cầu thủ toàn cầu.</p>
      <ul>
        <li>Tương thích cả bản quyền Steam, Epic Games và Xbox Game Pass.</li>
        <li>Tối ưu hiển thị font chữ không bị lỗi dấu hoặc chồng dòng.</li>
      </ul>
    `,
    instructions: 'Dán file vietnamese.ltc vào đường dẫn Steam: steamapps/common/Football Manager 2024/data/game/languages/'
  },
  {
    id: 'res-fm24-gegenpress-tactic',
    title: 'Chiến thuật 4-2-3-1 Gegenpress FM24 - Sơ đồ kiểm soát thế trận và ghi bàn hủy diệt',
    category: 'Tactics',
    tags: ['Tactics', 'FM24', 'Gegenpress'],
    version: 'FM24',
    author: 'Tactics Lab VN',
    image: '/images/fm_tactics_pitch_1796295215507.jpg',
    summary: 'Chiến thuật 4-2-3-1 hiệu quả bậc nhất trên Match Engine FM24 với khả năng pressing tầm cao và chuyển trạng thái chớp nhoáng.',
    views: 6540,
    likes: 512,
    date: '2026-07-15',
    downloadLink: 'https://drive.google.com/file/d/fm24-gegenpress-tactic-demo/view',
    isHot: false,
    description: `
      <p>Sơ đồ 4-2-3-1 được tinh chỉnh để tận dụng tối đa cặp cánh Inverted Winger kết hợp cùng tiền đạo cắm Complete Forward.</p>
      <ul>
        <li>Tỷ lệ kiểm soát bóng trung bình 62% mỗi trận.</li>
        <li>Số bàn thắng kỳ vọng xG luôn nằm trong top đầu giải đấu.</li>
      </ul>
    `,
    instructions: 'Dán file .fmf vào Documents/Sports Interactive/Football Manager 2024/tactics/'
  },
  {
    id: 'res-fm24-transfer-update-data',
    title: 'SortitoutSI Data Update FM24 - Cập nhật chuyển nhượng toàn cầu mới nhất',
    category: 'Database',
    tags: ['Database', 'FM24', 'Chuyển nhượng'],
    version: 'FM24',
    author: 'SortitoutSI Community',
    image: '/images/fm_training_wonderkids_1796295216696.jpg',
    summary: 'Cập nhật danh sách chuyển nhượng, thăng hạng xuống hạng và gia hạn hợp đồng mới nhất cho FM24.',
    views: 5200,
    likes: 430,
    date: '2026-06-20',
    downloadLink: 'https://sortitoutsi.net/football-manager-data-update',
    isHot: false,
    description: `
      <p>Cập nhật toàn diện các thương vụ chuyển nhượng bom tấn, thay đổi HLV trưởng và điều chỉnh ngân sách CLB.</p>
    `,
    instructions: 'Dán file .fmf vào Documents/Sports Interactive/Football Manager 2024/editor data/'
  },
  {
    id: 'res-fm23-viet-hoa-pack',
    title: 'Gói Việt Hóa FM23 hoàn chỉnh & Hướng dẫn cài đặt chi tiết trên Steam & Epic',
    category: 'Việt hóa',
    tags: ['Việt hóa', 'FM23'],
    version: 'FM23',
    author: 'FMVN Retro Group',
    image: '/images/fm_premier_matchday_1796295215493.jpg',
    summary: 'Bản dịch tiếng Việt ổn định, đầy đủ danh mục và không lỗi font cho những HLV vẫn gắn bó với Football Manager 2023.',
    views: 4120,
    likes: 310,
    date: '2026-05-12',
    downloadLink: 'https://drive.google.com/file/d/fm23-viet-hoa-demo/view',
    isHot: false,
    description: `
      <p>Dành riêng cho cộng đồng người chơi FM23 với thuật ngữ bóng đá dễ hiểu, hỗ trợ các máy cấu hình tầm trung mượt mà.</p>
    `,
    instructions: 'Dán file ngôn ngữ vào thư mục data/game/languages của game FM23.'
  },
  {
    id: 'res-retro-fm-classics-pack',
    title: 'Tổng hợp Mod Đồ họa, Facepack & Database cổ điển dành cho FM22, FM21, FM20',
    category: 'Mods',
    tags: ['Mods', 'FM Cũ hơn', 'FM22', 'FM21', 'FM20'],
    version: 'FM Cũ hơn',
    author: 'FMVN Archive',
    image: '/images/fm_stadium_floodlights_1796295215240.jpg',
    summary: 'Bộ tài nguyên tổng hợp mod giao diện, logo retro và database hoài niệm dành cho các phiên bản FM thế hệ trước.',
    views: 3450,
    likes: 288,
    date: '2026-04-05',
    downloadLink: 'https://mega.nz/folder/retro-fm-classics-demo',
    isHot: false,
    description: `
      <p>Lưu trữ các bản mod huyền thoại, skin tối giản và bộ ảnh chân dung cầu thủ tối ưu cho các phiên bản FM22, FM21 và FM20.</p>
    `,
    instructions: 'Xem hướng dẫn chi tiết đính kèm trong từng thư mục nén tương ứng với từng phiên bản FM.'
  }
];
