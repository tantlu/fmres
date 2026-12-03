# FOOTBALL MANAGER 27 — MODDING & CUSTOMIZATION INSTALLATION GUIDE
**Tài liệu kỹ thuật cho người dùng Windows/macOS và đội ngũ phát triển website**  
**Phiên bản tài liệu:** 1.0 — cập nhật ngày 03/12/2026  
**Phạm vi:** Football Manager 27 (FM27) trên PC/Mac; ưu tiên Steam, Epic Games và Xbox app/PC Game Pass.

> **Quan trọng:** Đây là hướng dẫn tổng hợp theo loại tài nguyên. Mỗi pack có thể có cấu trúc và yêu cầu riêng; luôn đọc `README`, `INSTALLATION.txt` hoặc hướng dẫn của tác giả trước khi chép file. Không phải mọi mod của FM24/FM25/FM26 đều tương thích FM27. FM27 dùng nền tảng Unity từ thế hệ FM26 trở đi, vì vậy không áp dụng máy móc các hướng dẫn cũ dành cho giao diện/engine trước đó.

---

## 1. Tổng quan: phân biệt các thư mục

FM27 có hai vị trí quan trọng, không được nhầm lẫn:

1. **User Data Folder (thư mục dữ liệu người dùng):** chứa graphics, skins, editor data, tactics, saves và các file cá nhân.
2. **Game Installation Folder (thư mục cài đặt game):** chứa file chương trình và một số mod can thiệp trực tiếp vào dữ liệu/game engine.

### 1.1 Đường dẫn mặc định

| Mục đích | Windows | macOS |
|---|---|---|
| User Data Folder | `%USERPROFILE%\Documents\Sports Interactive\Football Manager 27\` | `~/Library/Application Support/Sports Interactive/Football Manager 27/` |
| Graphics | `...\Football Manager 27\graphics\` | `.../Football Manager 27/graphics/` |
| Skins | `...\Football Manager 27\skins\` | `.../Football Manager 27/skins/` |
| Editor Data | `...\Football Manager 27\editor data\` | `.../Football Manager 27/editor data/` |
| Tactics | `...\Football Manager 27\tactics\` | `.../Football Manager 27/tactics/` |
| Game installation | Tùy launcher/ổ đĩa | Tùy launcher/ổ đĩa; ứng dụng thường nằm trong `fm.app` |

**Windows:** nếu Documents được đồng bộ/redirect qua OneDrive, thư mục thực tế có thể là `C:\Users\<user>\OneDrive\Documents\...`. Hãy dùng đúng thư mục Documents mà FM27 đang sử dụng, không tự tạo một thư mục trùng ở vị trí khác.

**macOS:** thư mục `Library` trong Home thường bị ẩn. Mở Finder → nhấn `Command + Shift + G` → dán đường dẫn `~/Library/Application Support/Sports Interactive/Football Manager 27/`.

**Nếu chưa thấy thư mục Football Manager 27:** mở game một lần, thoát hoàn toàn, sau đó kiểm tra lại. Nếu người dùng đã đổi vị trí User Data Folder trong cài đặt/launcher, phải sử dụng vị trí tùy chỉnh đó.

### 1.2 Cấu trúc thư mục khuyến nghị

```text
Football Manager 27/
├── graphics/
│   ├── faces/
│   ├── logos/
│   ├── kits/
│   │   ├── 2d/
│   │   └── 3d/
│   ├── stadiums/
│   ├── trophies/
│   ├── backgrounds/
│   ├── balls/
│   └── other/
├── skins/
├── editor data/
├── tactics/
└── games/
```

Tên thư mục con như `faces`, `logos`, `kits` chỉ nhằm tổ chức file. Một số pack yêu cầu chép nguyên thư mục sản phẩm trực tiếp vào `graphics`; không bắt buộc phải đặt theo đúng các thư mục con minh họa ở trên.

---

## 2. Quy trình cài đặt chung

Áp dụng cho hầu hết facepack, logo pack, kit pack, stadium pictures và các gói graphics thông thường.

1. Thoát hoàn toàn FM27. Không chỉ thu nhỏ cửa sổ game.
2. Tải pack từ trang của tác giả/nhà phát hành.
3. Kiểm tra phiên bản tương thích FM27 và ngày cập nhật.
4. Giải nén file `.zip`, `.rar`, `.7z` ra một thư mục tạm.
5. Đọc file hướng dẫn đi kèm.
6. Sao chép **thư mục pack đã giải nén** vào đúng thư mục đích. Không chép file ZIP/RAR/7Z chưa giải nén.
7. Giữ nguyên cấu trúc thư mục, tên file, `config.xml`, file JSON và các file cấu hình đi kèm.
8. Mở FM27 và kiểm tra tài nguyên.
9. Nếu pack không xuất hiện, xem mục Troubleshooting.

### Phần mềm giải nén

- **Windows:** 7-Zip, WinRAR hoặc công cụ giải nén tích hợp.
- **macOS:** Archive Utility, The Unarchiver hoặc Keka.

Không tải file thực thi/installer không rõ nguồn gốc chỉ để cài graphics. Với mod có script hoặc file `.bat`, `.command`, `.sh`, cần kiểm tra nguồn tải và hướng dẫn trước khi chạy.

---

## 3. Graphics: Facepack, Logo, Kit, Stadium, Ball và các hình ảnh khác

### 3.1 Facepack — ảnh cầu thủ/nhân sự

**Tác dụng:** thay ảnh silhouette/ảnh mặc định bằng ảnh cầu thủ, HLV, nhân viên và các nhân vật được pack hỗ trợ.

**Thư mục đích:**
- Windows: `%USERPROFILE%\Documents\Sports Interactive\Football Manager 27\graphics\`
- macOS: `~/Library/Application Support/Sports Interactive/Football Manager 27/graphics/`

**Cách cài:**
1. Tải facepack tương thích FM27.
2. Giải nén toàn bộ pack.
3. Chép nguyên thư mục facepack vào `graphics`.
4. Giữ nguyên `config.xml` và các thư mục con.
5. Khởi động FM27 và kiểm tra hồ sơ một cầu thủ có trong pack.

Ví dụ:
```text
graphics/
└── Cut Out Faces/
    ├── config.xml
    ├── 123456.png
    ├── 123457.png
    └── ...
```

**Nguồn tham khảo/tải pack:**
- sortitoutsi Cut-Out Faces: https://sortitoutsi.net/graphics/style/1/cut-out-player-faces
- DF11 Faces: https://df11faces.com/
- FM Scout: https://www.fmscout.com/

Lưu ý:
- Một megapack có thể rất lớn, cần dung lượng trống đáng kể.
- Khi cập nhật bằng Change Pack, làm theo đúng thứ tự mà tác giả yêu cầu; thường cần giải nén và ghi đè phiên bản cũ.
- Không đổi tên hàng loạt ảnh hoặc xóa `config.xml`.
- Nếu có hai ảnh cùng ID hoặc nhiều config cùng ánh xạ một nhân vật, có thể xảy ra ảnh sai/không hiển thị.

### 3.2 Logo pack — logo CLB, giải đấu, liên đoàn

**Thư mục đích:** `Football Manager 27/graphics/` (Windows và macOS như mục 1).

**Cách cài:**
1. Tải logo pack.
2. Giải nén.
3. Chép nguyên thư mục pack vào `graphics`.
4. Không tách ảnh khỏi file `config.xml`.
5. Khởi động game và kiểm tra logo CLB/giải đấu.

Ví dụ:
```text
graphics/
├── TCM Logos/
│   ├── config.xml
│   └── ...
└── Metallic Logos/
    ├── config.xml
    └── ...
```

**Nguồn tham khảo:**
- TCM Logos: https://www.tcmlogos.com/
- sortitoutsi Graphics: https://sortitoutsi.net/
- FM Scout: https://www.fmscout.com/

Có thể dùng nhiều pack khác loại, nhưng tránh cài đồng thời nhiều pack logo có cùng phạm vi/ID nếu chúng ghi đè lên nhau. Nên giữ một pack chính và sao lưu trước khi thay đổi.

### 3.3 Kit 2D — áo đấu trong hồ sơ CLB/đội hình

**Thư mục đích:** `Football Manager 27/graphics/`.

**Cách cài:**
1. Tải pack kit 2D dành cho FM27.
2. Giải nén và đọc hướng dẫn.
3. Chép nguyên thư mục kit vào `graphics` hoặc thư mục con theo yêu cầu của tác giả.
4. Giữ `config.xml`.
5. Mở game, kiểm tra trang CLB/đội hình.

### 3.4 Kit 3D — áo đấu trong trận đấu

Kit 3D thường chứa texture/model hoặc cấu trúc riêng cho match engine. Một số pack vẫn dùng cách cài graphics thông thường; một số gói đi kèm file cấu hình hoặc yêu cầu cài vào vị trí khác.

**Quy trình an toàn:**
1. Xác nhận pack ghi rõ hỗ trợ FM27 và đúng loại 3D kits.
2. Giải nén.
3. Đọc file cài đặt của pack.
4. Nếu hướng dẫn yêu cầu `graphics`, chép vào `graphics` (có thể đặt trong `graphics/kits/3d kits/` để dễ quản lý).
5. Nếu pack cung cấp bundle/asset hoặc chỉ dẫn đến thư mục game, không tự ý chép theo đường dẫn của kit 2D.
6. Khởi động game và kiểm tra trong trận.

Nguồn tham khảo: https://www.fmscout.com/ và https://sortitoutsi.net/

### 3.5 Stadium pictures — ảnh sân vận động

Cần phân biệt hai loại:

- **Stadium pictures/ảnh sân:** thường là ảnh 2D hiển thị ở trang CLB, sân vận động hoặc giao diện. Thường được cài như graphics trong User Data Folder.
- **3D stadium model/đồ họa sân trong trận:** có thể là asset/mod can thiệp sâu vào game; không mặc định dùng đường dẫn graphics thông thường.

**Cài stadium pictures:**
1. Tải pack có hỗ trợ FM27.
2. Giải nén.
3. Chép thư mục pack vào `graphics` theo hướng dẫn.
4. Giữ `config.xml` và cấu trúc file.
5. Mở game, kiểm tra trang sân vận động/CLB.

**Cảnh báo:** Không phải mọi gói mang tên “Stadium Pack” đều là ảnh sân. Hãy đọc mô tả để xác định đó là stadium pictures hay 3D stadium mod.

### 3.6 Ball pack — bóng thi đấu

Ball pack có thể là:
- Ảnh/texture hiển thị trong giao diện hoặc danh sách.
- Texture/bundle thay đổi quả bóng trong trận.

Không có một đường dẫn cài đặt duy nhất áp dụng cho mọi ball pack FM27. Hãy phân loại pack trước khi cài:

1. Nếu tác giả ghi rõ cài trong `graphics`, làm theo hướng dẫn graphics.
2. Nếu pack có thư mục `fm_Data`, `StreamingAssets`, `aa`, `StandaloneWindows64`, `StandaloneOSX` hoặc bundle, đây có thể là asset dành cho thư mục cài game. Chỉ cài đúng hướng dẫn và đúng hệ điều hành.
3. Không chép bundle của Windows sang macOS hoặc ngược lại.
4. Sao lưu file gốc trước khi thay thế.
5. Kiểm tra lại sau mỗi bản cập nhật game vì file trong thư mục cài đặt có thể bị launcher khôi phục.

**Lưu ý:** chưa có cơ sở để khẳng định tất cả ball packs đều hoạt động trên mọi bản FM27 hoặc mọi launcher. Website nên ghi trạng thái tương thích theo từng pack.

### 3.7 Trophy, Background, Competition/Club Background

Các gói này thường là graphics:
- Trophy images: ảnh cúp.
- Backgrounds: ảnh nền trang CLB/cầu thủ.
- Competition/Club backgrounds: ảnh giải đấu hoặc CLB.

Cài vào `graphics` nếu trang tải pack yêu cầu. Giữ nguyên cấu trúc thư mục và file cấu hình. Nếu một skin có sẵn bộ ảnh trophy/stadium riêng, tránh cài thêm pack trùng nội dung nếu tác giả cảnh báo xung đột.

---

## 4. Skin, giao diện và font

### 4.1 Cài skin thông thường

**Thư mục đích:**
- Windows: `%USERPROFILE%\Documents\Sports Interactive\Football Manager 27\skins\`
- macOS: `~/Library/Application Support/Sports Interactive/Football Manager 27/skins/`

**Các bước:**
1. Thoát FM27.
2. Tải skin ghi rõ tương thích FM27.
3. Giải nén.
4. Chép thư mục skin vào `skins`.
5. Kiểm tra file `skin.json` nằm trong thư mục skin thực tế, không bị lồng quá nhiều cấp.
6. Mở FM27 → Preferences/Settings → chọn skin theo hướng dẫn của skin → áp dụng/reload nếu giao diện có tùy chọn.
7. Nếu skin yêu cầu restart, thoát và mở lại game.

Ví dụ đúng:
```text
skins/
└── Example FM27 Skin/
    ├── skin.json
    └── ...
```

Ví dụ sai thường gặp:
```text
skins/
└── Example FM27 Skin/
    └── skins/
        └── Example FM27 Skin/
            └── skin.json
```

Nguồn skin:
- FM Scout: https://www.fmscout.com/
- FM Slovakia: https://fmslovakia.com/
- Skinning Hideout (Sports Interactive Community): https://community.sports-interactive.com/forums/forum/26-skinning-hideout/

### 4.2 Skin có plugin/BepInEx hoặc mod can thiệp game

Một số skin nâng cao không chỉ là thư mục skin. Chúng có thể kèm:
- BepInEx
- plugin `.dll`
- `winhttp.dll`
- `doorstop_config.ini`
- thư mục `fm_Data` hoặc `StreamingAssets`
- installer `.bat` / `.command`

Đây là **game-folder mod**, không phải skin thông thường.

Quy tắc:
1. Chỉ tải từ trang tác giả đáng tin cậy.
2. Xác nhận đúng bản FM27, OS và launcher.
3. Đọc hướng dẫn cài riêng của tác giả.
4. Sao lưu thư mục game hoặc dùng chức năng Verify/Repair để khôi phục.
5. Không giả định plugin Windows chạy được trên macOS.
6. Sau game update, kiểm tra tương thích; plugin có thể cần cập nhật hoặc cài lại.

### 4.3 Font

Font có thể được đóng gói bên trong skin hoặc được cài như tài nguyên riêng. Chỉ làm theo hướng dẫn của skin/pack. Không tự thay thế font hệ thống macOS/Windows nếu mục tiêu chỉ là đổi font trong FM27.

---

## 5. Mods và dữ liệu chỉnh sửa

### 5.1 Real Name Fix / Licensing Fix

**Tác dụng:** sửa tên CLB, giải đấu, cúp, đội tuyển hoặc một số dữ liệu bị giới hạn bản quyền. Đây là mod khác với logo pack và facepack.

**Cực kỳ quan trọng:** Real Name Fix thường can thiệp vào **Game Installation Folder**, không phải thư mục `graphics`. Một số gói còn có phần `editor data` cần chép riêng vào User Data Folder.

Đường dẫn database thay đổi theo launcher và hệ điều hành. Ví dụ thường gặp:

**Windows — Steam:**
```text
...\Steam\steamapps\common\Football Manager 27\
  shared\data\database\db\
```

**Windows — Epic:**
```text
...\Epic Games\FootballManager27\
  shared\data\database\db\
```

**Windows — Xbox app/Game Pass:**
```text
C:\XboxGames\Football Manager 27\
  shared\data\database\db\
```

**macOS — Steam:**
```text
~/Library/Application Support/Steam/steamapps/common/
Football Manager 27/fm.app/Contents/PlugIns/game_plugin.bundle/
Contents/Resources/shared/data/database/db/
```

**macOS — Epic:** đường dẫn có thể khác theo vị trí cài đặt Epic. Dùng launcher → Manage/Browse để xác định thư mục game thực tế; không đoán đường dẫn nếu không tồn tại.

**Quy trình:**
1. Thoát FM27.
2. Chọn **một** Real Name Fix có hướng dẫn FM27 mới nhất. Không cài chồng nhiều bản.
3. Sao lưu thư mục database cần sửa.
4. Giải nén và đọc hướng dẫn đi kèm.
5. Chép file đúng vào đúng thư mục database/phiên bản mà tác giả chỉ định.
6. Nếu pack có `editor data`, chép phần đó vào User Data Folder → `editor data`.
7. Khởi động game và kiểm tra theo hướng dẫn của pack.
8. Một số thay đổi dữ liệu chỉ có hiệu lực khi tạo save mới; không mặc định rằng mọi fix đều áp dụng đầy đủ cho save đang chơi.

**Cảnh báo:** Không hướng dẫn người dùng xóa hoặc ghi đè file database theo một bài hướng dẫn cũ. Các bản cập nhật FM27 có thể thay đổi database version và danh sách file. Luôn theo hướng dẫn mới nhất của chính pack.

Nguồn:
- sortitoutsi FM27 Real Name Fix: https://sortitoutsi.net/football-manager-real-name-fix
- FM Scout FM27 Real Names Licence Fix: https://www.fmscout.com/
- Hướng dẫn tham khảo: https://fmtweak.com/fm27-real-name-fix/

### 5.2 Editor Data — database, transfer update, league expansion

**Thư mục đích:**
- Windows: `%USERPROFILE%\Documents\Sports Interactive\Football Manager 27\editor data\`
- macOS: `~/Library/Application Support/Sports Interactive/Football Manager 27/editor data/`

Các loại file thường gặp:
- `.fmf` — file editor data.
- Database update: cập nhật chuyển nhượng, chỉ số, CLB, cầu thủ.
- League expansion: mở rộng giải đấu.
- Custom database: thay đổi cấu trúc dữ liệu.
- Competition/club/league update.

**Cách cài:**
1. Tải file Editor Data dành cho FM27.
2. Giải nén nếu file nằm trong ZIP/RAR/7Z.
3. Chép file `.fmf` vào `editor data`.
4. Mở FM27.
5. Khi tạo New Career/New Game, vào phần chọn database/editor data và bật file cần dùng (tên màn hình có thể thay đổi theo UI).
6. Kiểm tra mô tả mod về database version và yêu cầu bắt đầu save mới.

**Lưu ý:**
- Editor Data thường phải được bật khi tạo save.
- Nhiều database update không thể áp dụng đầy đủ vào save đã tạo.
- Không bật nhiều file cùng chỉnh một giải đấu/CLB nếu có nguy cơ xung đột.
- Kiểm tra ngày cập nhật, database version và danh sách mod tương thích.

### 5.3 Tactics — chiến thuật

**Thư mục đích:**
- Windows: `%USERPROFILE%\Documents\Sports Interactive\Football Manager 27\tactics\`
- macOS: `~/Library/Application Support/Sports Interactive/Football Manager 27/tactics/`

**Cách cài:**
1. Tải tactic có định dạng FM hỗ trợ, thường là `.fmf`.
2. Chép vào `tactics`.
3. Trong game, vào khu vực Tactics và chọn Load/Import tactic.
4. Chọn file vừa tải.

Tactic từ phiên bản cũ có thể không tương thích do thay đổi vai trò, vị trí hoặc match engine. Kiểm tra phiên bản game và feedback của người tạo tactic.

### 5.4 Training schedules, set pieces và các file chia sẻ khác

Các file chia sẻ có thể có định dạng và thư mục đích riêng. Không mặc định tất cả đều vào `tactics`. Đọc hướng dẫn pack và kiểm tra phần Import/Load trong game. Website nên lưu `file_type`, `extension`, `target_folder`, `game_version` cho từng download.

---

## 6. Tools — công cụ hỗ trợ FM27

### 6.1 FM Graphics Manager

Công cụ quản lý graphics như facepack, logo, kit và skin; có phiên bản cho macOS và Windows. Dự án công bố hỗ trợ FM26 và FM27.

- GitHub: https://github.com/rightmateapp/FM-Graphics-Manager
- Tải bản mới nhất tại mục Releases của repository.
- macOS: mở `.dmg`, kéo ứng dụng vào Applications theo hướng dẫn dự án.
- Windows: giải nén bản ZIP và chạy file ứng dụng theo hướng dẫn dự án.

Đây là công cụ bên thứ ba, không phải sản phẩm chính thức của Sports Interactive. Kiểm tra release, checksum/chữ ký nếu có và quyền truy cập thư mục trước khi sử dụng.

### 6.2 Pre-Game Editor

Dùng để chỉnh sửa database trước khi tạo save: cầu thủ, CLB, giải đấu, sân vận động, cấu trúc giải và dữ liệu liên quan.

- Tùy nền tảng/store và gói phát hành mà Editor có thể được cung cấp dưới dạng công cụ riêng.
- Kiểm tra mục Tools/Library hoặc trang sản phẩm của đúng launcher.
- Dùng đúng Editor dành cho FM27; không dùng editor FM26 để ghi dữ liệu FM27 nếu nhà phát triển không công bố tương thích.

### 6.3 In-Game Editor

Công cụ chính thức dạng nội dung bổ sung trả phí (tùy nền tảng/cửa hàng và khu vực). Cho phép chỉnh sửa một số dữ liệu ngay trong career, tùy giới hạn mà Sports Interactive quy định.

- Kiểm tra trang cửa hàng FM27/launcher đang sử dụng.
- Không tải file cài đặt từ website không rõ nguồn.
- Tính năng có thể khác giữa PC/Mac, Console và Mobile.

### 6.4 FMRTE

FMRTE là công cụ biên tập bên thứ ba, thường được dùng để xem/chỉnh sửa dữ liệu trong save. Tính năng, phí bản quyền và hỗ trợ nền tảng thay đổi theo phiên bản.

- Website: https://www.fmrte.com/
- Chỉ tải từ website chính thức.
- Kiểm tra rõ hỗ trợ FM27, Windows/macOS và launcher.
- Sao lưu save trước khi chỉnh sửa.
- Không coi FMRTE là công cụ chính thức của Sports Interactive.

### 6.5 FM Genie Scout và các scouting tools

Các công cụ scouting bên thứ ba có thể cung cấp tìm kiếm cầu thủ, phân tích chỉ số và dữ liệu save. Tương thích phụ thuộc từng bản FM và từng hệ điều hành.

- FM Scout: https://www.fmscout.com/
- Kiểm tra trang download cụ thể, không suy luận rằng tool FM26 sẽ chạy với FM27.
- Một số công cụ chỉ hỗ trợ Windows hoặc chỉ hỗ trợ một số store.

### 6.6 Công cụ hỗ trợ khác

- 7-Zip: https://www.7-zip.org/
- WinRAR: https://www.win-rar.com/
- Keka (macOS): https://www.keka.io/
- The Unarchiver (macOS): https://theunarchiver.com/

---

## 7. Mod can thiệp game folder / Unity assets

Một số mod không cài vào Documents mà phải thay thế/thêm file trong thư mục cài đặt game. Ví dụ có thể gồm:
- Asset bundle.
- `StreamingAssets`.
- `fm_Data`.
- Plugin/BepInEx.
- Match presentation/visual mods.
- Một số kit/ball/skin nâng cao.

**Quy trình bắt buộc:**
1. Xác nhận hướng dẫn ghi rõ FM27 và đúng hệ điều hành.
2. Xác định game folder bằng launcher → Manage/Properties → Browse/Installed Files.
3. Thoát game và launcher nếu hướng dẫn yêu cầu.
4. Sao lưu đúng file/thư mục sẽ thay đổi.
5. Cài đúng gói Windows hoặc macOS; không dùng chéo asset.
6. Mở game để kiểm tra.
7. Sau update/Verify files, kiểm tra lại vì launcher có thể khôi phục file gốc.
8. Nếu game lỗi, dùng backup hoặc Verify/Repair để phục hồi.

**Không khuyến nghị** cung cấp một đường dẫn cứng cho mọi asset mod. Vị trí có thể khác giữa Steam, Epic, Xbox app, ổ đĩa tùy chỉnh và cấu trúc đóng gói của macOS.

---

## 8. Khác biệt quan trọng giữa Windows và macOS

| Nội dung | Windows | macOS |
|---|---|---|
| Mở User Data Folder | Dán đường dẫn vào File Explorer | Finder → `Command + Shift + G` |
| Thư mục Library | Không có thư mục Library kiểu macOS | `~/Library` thường bị ẩn |
| Giải nén | 7-Zip/WinRAR | Archive Utility/Keka/The Unarchiver |
| Script | `.bat` / `.ps1` tùy mod | `.command` / `.sh` tùy mod |
| Game bundle | Thư mục cài game thông thường | Có thể nằm bên trong `fm.app` |
| Asset platform | Windows-specific bundle | macOS-specific bundle |
| Quyền truy cập | Có thể cần quyền Administrator | Có thể cần cấp quyền Privacy & Security |
| Đường dẫn Documents | Có thể được OneDrive redirect | Có thể được iCloud/đồng bộ hóa tùy cấu hình |

Không hướng dẫn người dùng tắt toàn bộ bảo mật hệ điều hành để chạy mod. Nếu macOS chặn ứng dụng hoặc Windows cảnh báo, cần xác minh nguồn và chữ ký trước khi cân nhắc cho phép.

---

## 9. Troubleshooting — lỗi thường gặp

### 9.1 Cài rồi nhưng không thấy face/logo/kit

- Kiểm tra đã giải nén chưa.
- Kiểm tra đúng User Data Folder của FM27 chưa.
- Kiểm tra không chép nhầm vào thư mục Steam/Epic cài game.
- Kiểm tra thư mục không bị lồng thêm một cấp.
- Giữ nguyên `config.xml`.
- Kiểm tra pack có hỗ trợ FM27 không.
- Thoát hẳn và mở lại game.

### 9.2 Sai đường dẫn trên Windows

Nếu Documents được OneDrive đồng bộ, đường dẫn có thể là:
```text
C:\Users\<username>\OneDrive\Documents\Sports Interactive\Football Manager 27\
```
Hãy xác định thư mục dữ liệu mà FM27 thực tế đang dùng. Không tạo hai bộ `graphics` ở cả Documents thường và OneDrive rồi chép lẫn lộn.

### 9.3 Không mở được thư mục Library trên Mac

Trong Finder:
1. Nhấn `Command + Shift + G`.
2. Dán:
```text
~/Library/Application Support/Sports Interactive/Football Manager 27/
```
3. Nhấn Enter.

Nếu không tồn tại, mở game một lần rồi thoát. Nếu vẫn không có, kiểm tra vị trí User Data Folder tùy chỉnh.

### 9.4 Skin không xuất hiện

- Kiểm tra `skin.json` nằm ngay trong thư mục skin.
- Kiểm tra có bị lồng folder không.
- Kiểm tra skin ghi rõ tương thích FM27.
- Đọc yêu cầu plugin/BepInEx nếu có.
- Không cài skin nâng cao như skin thông thường nếu tác giả có installer riêng.

### 9.5 Ảnh trắng/ảnh sai/thiếu ảnh

- Kiểm tra config và ID.
- Kiểm tra file ảnh có đúng tên/định dạng mà pack yêu cầu.
- Tìm pack khác có config trùng ID.
- Tạm di chuyển pack vừa cài ra ngoài `graphics` để kiểm tra xung đột.
- Không xóa các file cấu hình ngẫu nhiên khi chưa biết chức năng.

### 9.6 Real Name Fix không hoạt động

- Xác nhận đã dùng đúng bản FM27 mới nhất.
- Xác nhận đã cài vào game installation database, không phải `graphics`.
- Kiểm tra đúng launcher và database folder.
- Không cài chồng hai Real Name Fix.
- Đọc hướng dẫn về save mới/save cũ.
- Sau cập nhật game, kiểm tra xem file có bị khôi phục hay không.

### 9.7 Editor Data không hiện

- Kiểm tra file `.fmf` nằm trong `editor data`.
- Kiểm tra đúng User Data Folder.
- Kiểm tra file có đúng FM27/database version.
- Tìm trong màn hình chọn database khi tạo career mới.
- Đọc yêu cầu tương thích và các mod xung đột.

### 9.8 Game lỗi sau khi cài mod

1. Thoát game.
2. Gỡ mod vừa cài hoặc khôi phục backup.
3. Nếu mod thay file game, dùng Verify/Repair trên launcher.
4. Khởi động game khi chưa cài mod để xác định lỗi.
5. Cài lại từng mod một để tìm nguyên nhân.
6. Không xóa save gốc; tạo bản sao trước khi thử nghiệm.

---

## 10. Quy trình backup và gỡ mod

Trước khi cài:
- Sao lưu `graphics`, `skins`, `editor data`, `tactics` nếu có dữ liệu quan trọng.
- Sao lưu save career.
- Với mod thay file game, sao lưu chính xác file/thư mục bị thay thế.
- Ghi lại phiên bản game và tên mod.

Khi gỡ:
- Graphics/skin thông thường: thoát game, di chuyển thư mục pack ra ngoài User Data Folder.
- Editor Data: bỏ file `.fmf` khỏi `editor data`; lưu ý dữ liệu đã được dùng khi tạo save có thể không tự biến mất khỏi save.
- Tactics: xóa file tactic tương ứng nếu không cần nữa.
- Game-folder mod: làm theo hướng dẫn uninstall/restore của tác giả hoặc Verify/Repair.
- Không xóa toàn bộ thư mục `graphics`/`skins` nếu chỉ muốn gỡ một pack.

---

## 11. Gợi ý danh mục tài nguyên cho website

Đề xuất cấu trúc category:

| Category | Slug gợi ý | Nội dung |
|---|---|---|
| Skins | `skins` | Skin, UI, font |
| Faces | `faces` | Player/staff facepacks |
| Logos | `logos` | Club, competition, nation logos |
| Kits | `kits` | 2D kits, 3D kits |
| Stadiums | `stadiums` | Stadium pictures, stadium assets |
| Balls | `balls` | Match balls, ball textures |
| Trophies | `trophies` | Trophy images |
| Backgrounds | `backgrounds` | Club/player/competition backgrounds |
| Real Name Fix | `real-name-fix` | Licensing/name fixes |
| Database | `database` | Database updates |
| Transfers | `transfer-updates` | Transfer updates |
| Leagues | `league-expansions` | League/competition expansions |
| Tactics | `tactics` | Tactics |
| Training | `training` | Training schedules |
| Tools | `tools` | Editors, graphics managers, scouting tools |
| Other Mods | `other-mods` | Plugin, match engine, visual mods |

### 11.1 Metadata nên lưu cho mỗi tài nguyên

```json
{
  "title": "Example FM27 Facepack",
  "slug": "example-fm27-facepack",
  "category": "faces",
  "game_versions": ["FM27"],
  "version": "1.0",
  "release_date": "2026-12-03",
  "last_updated": "2026-12-03",
  "platforms": ["Windows", "macOS"],
  "launchers": ["Steam", "Epic Games"],
  "file_type": ["zip", "7z"],
  "file_size": "2.5 GB",
  "installation_type": "user_data_graphics",
  "target_folder": "graphics",
  "requires_new_save": false,
  "requires_game_restart": true,
  "requires_backup": false,
  "compatibility_status": "verified",
  "installation_notes": "Extract and copy the complete pack folder into the FM27 graphics directory.",
  "download_url": "https://example.com/download",
  "source_url": "https://example.com",
  "author": "Author name"
}
```

Các giá trị `download_url`, tác giả, dung lượng, ngày cập nhật và compatibility phải lấy từ trang tài nguyên thực tế; không dùng dữ liệu ví dụ để hiển thị như nội dung thật.

### 11.2 Trường dữ liệu quan trọng

- `game_versions`: FM27, FM26...
- `platforms`: Windows, macOS, Linux/Steam Deck.
- `launchers`: Steam, Epic, Xbox app.
- `installation_type`:
  - `user_data_graphics`
  - `user_data_skin`
  - `user_data_editor_data`
  - `user_data_tactics`
  - `game_installation`
  - `external_application`
- `target_folder`: đường dẫn tương đối hoặc hướng dẫn chọn thư mục.
- `requires_new_save`: có cần career mới không.
- `requires_game_restart`: có cần restart không.
- `requires_backup`: có cần backup trước không.
- `compatibility_status`: verified, reported-working, unverified, incompatible.
- `last_tested_game_build`: build FM27 đã kiểm tra.
- `installation_steps_windows` và `installation_steps_macos`: hướng dẫn riêng theo OS.
- `warnings`: cảnh báo quyền admin, script, plugin, ghi đè file, dung lượng.

### 11.3 UX đề xuất cho trang chi tiết download

Mỗi trang download nên có:
1. Tên tài nguyên và ảnh preview.
2. Category và loại tài nguyên.
3. Phiên bản FM hỗ trợ.
4. Windows/macOS/Steam/Epic/Xbox compatibility.
5. Ngày cập nhật và trạng thái xác minh.
6. Dung lượng file và định dạng.
7. Hướng dẫn cài đặt có tab Windows / macOS.
8. Nút download dẫn đến nguồn chính thức/tác giả.
9. Cảnh báo backup/new save/game-folder modification.
10. Bình luận và báo lỗi tương thích.

Không nên hiển thị một hướng dẫn cài đặt chung cho tất cả loại mod. Hãy chọn nội dung hướng dẫn theo `installation_type` và nền tảng người dùng.

---

## 12. Checklist kiểm thử trước khi đăng tài nguyên

- [ ] Đúng tên game và phiên bản FM27.
- [ ] Link tải còn hoạt động và đúng nguồn.
- [ ] Tác giả/nhà phát triển được ghi nhận.
- [ ] Đã kiểm tra license/quyền phân phối; không re-upload file nếu không được phép.
- [ ] Đã xác định rõ Windows/macOS compatibility.
- [ ] Đã phân loại đúng User Data hay Game Installation.
- [ ] Đã kiểm tra cấu trúc ZIP và file hướng dẫn.
- [ ] Đã ghi rõ cần save mới hay không.
- [ ] Đã ghi rõ có thể bị ghi đè sau game update hay không.
- [ ] Đã ghi cảnh báo backup nếu mod thay file game.
- [ ] Không đưa file thực thi/script không rõ nguồn lên hệ thống.
- [ ] Hướng dẫn đã được test trên đúng build game nếu gắn nhãn “Verified”.

---

## 13. Nguồn tham khảo

### Nguồn chính thức
- Football Manager 27: https://www.footballmanager.com/fm27
- FM27 launch announcement: https://www.footballmanager.com/news/football-manager-27-launches-10-november
- Sports Interactive Community: https://community.sports-interactive.com/

### Graphics, skins và modding
- sortitoutsi: https://sortitoutsi.net/
- FM Scout: https://www.fmscout.com/
- DF11 Faces: https://df11faces.com/
- TCM Logos: https://www.tcmlogos.com/
- FM Graphics Manager (GitHub): https://github.com/rightmateapp/FM-Graphics-Manager

### Hướng dẫn FM27 được tham khảo
- FM27 Facepack and Skins Guide: https://en.gamerpapers.com/fm-27-facepack-and-skins-install-guide/
- FM27 Mods overview: https://fmtweak.com/fm27-mods/
- FM27 Real Name Fix: https://sortitoutsi.net/football-manager-real-name-fix
- FM27 Kit Packs: https://fmtweak.com/fm27-kit-packs/
- FM27 Skin Help: https://skin.jonukas.de/help/

---

## 14. Disclaimer

Football Manager, Sports Interactive và SEGA là các thương hiệu thuộc chủ sở hữu tương ứng. Các graphics, skins, database, mods và tools do cộng đồng tạo ra thường không phải sản phẩm chính thức của Sports Interactive.

Website nên:
- Ghi rõ tác giả và nguồn gốc tài nguyên.
- Ưu tiên liên kết tới trang tải của tác giả thay vì tự lưu trữ lại.
- Tôn trọng điều khoản phân phối và bản quyền hình ảnh/logo/ảnh cầu thủ.
- Không cam kết mod hoạt động nếu chưa kiểm thử.
- Cập nhật hướng dẫn khi FM27 có patch hoặc database mới.
