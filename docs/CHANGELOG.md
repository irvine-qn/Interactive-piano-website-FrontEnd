# Nhật ký thay đổi – Frontend

Ghi các thay đổi quan trọng theo ngày (mới nhất ở trên). Chỉ ghi những gì người khác trong team cần biết. Chi tiết từng việc xem commit hoặc [TASK_DECOMPOSITION.md](../TASK_DECOMPOSITION.md).
Mục **Cần làm sau khi pull** là các lệnh phải chạy trên máy của bạn.

---

## 2026-12-01 – Tự deploy khi merge vào `main`

- Secret Cloudflare đã thêm vào repo: **merge vào `main` là GitHub Actions tự build và deploy lên `https://fiano.date`** (job *Deploy to Cloudflare Workers*, chạy sau lint / test / build). Backend cũng tự deploy trên Railway.
- API có tài liệu Swagger ở `https://api.fiano.date/api/docs`.

**Cần làm sau khi pull:** không có. Làm việc theo luồng nhánh tính năng → PR vào `develop` → PR `develop` → `main` (README › Development Workflow).

## 2026-12-01 – Test Play mode, accessibility, cập nhật thư viện

- **Test Play mode** (`features/workspace/audio/sheetPlayer.test.js`, 7 test, Tone.js được giả lập): dừng đúng ở hợp âm, chỉ đi tiếp khi bấm đủ nốt bắt buộc, bấm sớm ≤ 400 ms vẫn được tính, Auto Play không dừng, bấm nốt đầu thì bắt đầu bài.
- **Accessibility:** dải Shortcuts dùng `title` thay cho `aria-label` trên `<span>` (Lighthouse báo `aria-prohibited-attr`). Giao diện không đổi.
- `npm audit fix`: `react-router-dom` 7.18.7, `cross-spawn` 7.1.2. `npm audit` còn 0 lỗi.

**Cần làm sau khi pull:** `npm install`.

## 2026-12-01 – CI và tự deploy bằng GitHub Actions

- Thêm `.github/workflows/ci.yml`: mỗi PR và mỗi lần push vào `develop` / `main` chạy `npm ci`, `npm run lint`, `npm test`, `npm run build` (Node 24).
- Push vào `main` và CI qua: job `deploy` build với `VITE_API_URL=https://api.fiano.date` rồi `npx wrangler deploy`. Cần secret `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` trên repo; chưa có thì job bỏ qua.

**Cần làm sau khi pull:** không có.

## 2026-11-26 – Chuẩn bị deploy lên Cloudflare Workers

- Thêm `wrangler.jsonc`: deploy thư mục `dist/` lên Cloudflare Workers (Static Assets), mọi đường dẫn của React Router trả `index.html`.
- `.gitignore` bỏ qua thư mục `.wrangler/`.
- Backend thêm biến `CORS_ORIGIN`, `TRUST_PROXY`, `RESEND_API_KEY` (xem CHANGELOG của Backend).

**Cần làm sau khi pull:** không có. `npm run dev` và `npm run build` không đổi.

## 2026-11-20 – Giao diện mobile, xác thực email, đặt lại mật khẩu, dọn code

- **Giao diện mobile** (theo thiết kế `UI/mobile`): sửa Home, Workspace, Library, Profile, Login, Register, Forgot Password, Upload, Edit Profile. Desktop giữ nguyên. Chi tiết ở `TASK_DECOMPOSITION.md` › *Giao diện mobile (MB-xx)*.
- **Thiết bị cảm ứng** (`pointer: coarse`): ẩn dải Shortcuts, nút Show/Hide shortcuts, Zone 1/2, nút How to play và ký tự phím tắt trên phím. *Key labels* mặc định *Note names*. Desktop vẫn hiện đủ shortcuts.
- **Bấm phím bằng cảm ứng:** phím đàn dùng Pointer Events, giữ ngón tay thì nốt ngân, bấm được nhiều ngón cùng lúc, không bật menu chạm giữ.
- **Workspace:**
  - Desktop: khối Waterfall (dải Shortcuts, canvas, bàn phím) cao bằng màn hình, không phải cuộn khi chơi.
  - Mobile: khi đang phát, khung nhìn tự dời theo nốt sắp rơi (`hooks/useFollowNotes.js`).
  - Chế độ Play: phím cần bấm có **màu xanh lá** riêng, chỉ sáng đúng nốt của hợp âm đang chờ.
  - Sửa lỗi: bấm phím khi bài đang dừng ở Auto Play làm bài tự chạy ngầm và phím tự sáng.
  - Waterfall bỏ chữ tên nốt trên thanh rơi. Ô BPM không còn tràn khi đổi tốc độ. Nút *How to play* cuộn theo trang, không che Zone 2.
- **Trang mới:** `/reset-password` và `/verify-email` (mở từ link trong email). Thêm câu thông báo cho các mã lỗi mới của Backend.
- **API mặc định:** không đặt `VITE_API_URL` thì gọi Backend ở cùng tên máy đang mở trang, cổng 5000. Mở bằng IP mạng LAN trên điện thoại vẫn tới đúng Backend.
- **Lint:** sửa cấu hình ESLint, hết 266 lỗi `no-unused-vars` báo sai do JSX. `npm run lint` giờ sạch.
- **Dọn code:** xoá `playNote` (`toneEngine.js`), `getBaseBpm` (`songClock.js`), `console.log` khi tải tiếng piano; xoá ảnh không dùng `default-avatar.jpeg`, `fiano-logo.png`, `fox-mascot.png`.
- **Bundle:** VexFlow chỉ nạp font Bravura (`vexflow/bravura`), chunk bản nhạc 984 kB còn 562 kB. Bản nhạc hiển thị không đổi.

**Cần làm sau khi pull:** cập nhật Backend theo CHANGELOG của Backend (`npm install`, `npm run db:deploy`, thêm biến mới vào `.env`). Phía FE không cần chạy lệnh gì thêm. Thử trên điện thoại thì chạy `npm run dev -- --host`.

## 2026-11-07 – Profile: bài đã upload, ảnh hồ sơ, lịch sử chơi

- **Tab *Uploaded sheets*:** dữ liệu thật, có tìm kiếm, lọc độ khó, *Load more*; xem, sửa, đổi Public/Private, xoá bài. Thẻ *Sheets uploaded* hiện số thật. Bỏ nút Download và phần Draft vì chưa có tính năng.
- **Ảnh hồ sơ:** đổi / xoá avatar và ảnh bìa ở `/profile/edit`. Chọn ảnh xong kéo để chỉnh vị trí, bấm *Save* mới tải lên. Avatar hiện ở trang profile và Navbar.
- **Tab *Practice history*:** dùng chung `ProfileSheetList` với *Saved collections*.
- Gỡ `multer` khỏi FE (thư viện phía server), xoá route `/upload` bị trùng sau merge.

**Cần làm sau khi pull:** `npm install`; cập nhật Backend theo CHANGELOG của Backend (`npm install`, `npm run db:deploy`, `npm run db:seed`).

## 2026-11-06 – Upload MIDI (Bình)

- **Trang `/upload`** (link *Upload* trên Navbar, cần đăng nhập): chọn file MIDI, chọn track, nhập thông tin bài, xem trước, chọn *Public* / *Private* rồi *Publish*; bài được lưu và mở ngay ở Workspace.
- **Library / Workspace:** bài người dùng upload có dòng *Uploaded by …*; bài *Private* có nhãn khoá và chỉ người upload thấy.
- **Workspace:** mở bài không tồn tại (hoặc bài *Private* của người khác) hiện *Sheet not found* kèm nút về Library (E-02).
- **`lib/axios.js`** (dùng chung): lỗi có thêm `details` nếu Backend gửi. Chỉ thêm trường, hành vi cũ giữ nguyên.
- Sửa / xoá bài đã upload nằm ở tab *Uploaded sheets* của `/profile` (U-FE-09).

**Cần làm sau khi pull:** cập nhật Backend theo CHANGELOG của Backend (`npm install`, `npm run db:deploy`, `npm run db:seed`). Phía FE không cần chạy lệnh gì thêm.

## 2026-11-05 – Hoá biểu, dấu nối và test

- Bản nhạc có hoá biểu và dấu nối (dữ liệu từ Backend).
- Home không còn hiện lỗi đỏ khi trình duyệt không cấp quyền Web MIDI.
- Chế độ Play: Zone về đúng vị trí ngay khi vào chế độ và khi hết bài, khoá dời Zone bằng tay.
- Thêm `npm test` (Vitest), file test đặt cạnh code.

**Cần làm sau khi pull:** `npm install`.

## 2026-11-05 – Đồng bộ Home và Practice

- Home và Practice dùng chung bàn phím 88 phím (`PianoKeybed`), cách đọc phím (`useKeyboardInput`, `useKeyMapping`), `KeyLabelSelect`, `OctaveShiftControl` và nút How to play.
- Practice có dải Shortcuts nằm ngang: mỗi cột là một lần nhấn, phím nhấn cùng lúc xếp ở dòng dưới. Nút Hide/Show shortcuts để ẩn hoặc hiện dải.
- Zone 1 di chuyển bằng mũi tên trái phải, Zone 2 bằng mũi tên lên xuống. Giữ `A F K` hoặc `1 4 8` rồi nhấn một nốt để chơi hợp âm.

**Cần làm sau khi pull:** `npm install`, cập nhật Backend theo `docs/CHANGELOG.md` của repo Backend.

## 2026-11-05 – Phím Practice hai tay

- Bỏ Shift: mỗi nốt thăng có phím riêng, Zone 1 dùng hàng `Z`/`S`, Zone 2 dùng hàng `Q`/`2`.
- Chế độ Play tự đổi quãng theo bài. Mỗi hợp âm cần nhấn tối đa 4 nốt, các nốt còn lại tự kêu.
- Practice nhận đàn MIDI nếu trình duyệt được cấp quyền.

**Cần làm sau khi pull:** cập nhật Backend theo `docs/CHANGELOG.md` của repo Backend.

## 2026-11-05 – Đổi logic Practice

- Auto Play: người dùng chơi được phím trong lúc bài đang chạy.
- Khi chưa bắt đầu, nhấn đúng nốt đầu tiên của bài thì bài chạy từ nốt đó.
- Wait Mode đổi tên thành **Play** và đã có logic chờ: nốt chạm vạch thì dừng, nhấn đủ các nốt mới chạy tiếp. Danh sách nốt phải nhấn lấy từ `chords` của Backend.

## 2026-11-05 – Bản nhạc trong Workspace

- Workspace có nút chuyển giữa Waterfall và bản nhạc (`canvas/sheetMusicScore.jsx`, dùng VexFlow). Dữ liệu bản nhạc lấy từ `GET /sheets/:id/score` của Backend.

**Cần làm sau khi pull:** `npm install`.

## 2026-11-05 – Lượt xem và lượt thích thật

- Lượt xem chỉ tăng khi bấm *Practice* ở Library. F5 hoặc mở thẳng link không tính.
- Thêm `LikeButton` ở card Library và Workspace. Chưa đăng nhập thì chuyển sang trang đăng nhập.

**Cần làm sau khi pull:** cập nhật Backend theo `docs/CHANGELOG.md` của repo Backend.

## 2026-11-05

- Thêm thư mục `docs/` (`NOTES.md`, `CHANGELOG.md`) để ghi chú kỹ thuật và nhật ký thay đổi.
- **Wait Mode (T-09) và review Workspace (T-10) chuyển sang pending**, làm sau Feature Upload MIDI.
- Workspace – tốc độ phát (T-08D, T-08E):
  - Nốt được lên lịch theo nhịp của bài (`songClock.js`).
  - Control Bar có ô `− 96 BPM +` để chọn 0.5x / 0.75x / 1x / 1.25x / 1.5x. Đổi bài thì tốc độ về 1x.
- Workspace – sửa lỗi đồng bộ:
  - Nốt từng chạm vạch sớm hơn lúc phím sáng khoảng 100ms.
  - Sau khi dừng/tua đôi khi còn kêu nốt của vị trí cũ.
  - Tua đúng điểm bắt đầu một nốt đôi khi mất nốt đó.
- Header Waterfall có thêm **Octave Shift** (T-08F) và **Key labels** (T-08G) giống Home.
- Sửa nhãn dải phím tắt (hiện `E2-C6` thay vì `C1-C6`). Kéo timeline/âm lượng xong thì phím tắt vẫn chơi được ngay.

## 2026-11-04 – Merge Auth, giao diện Workspace mới (C-06B, C-08, T-05 → T-08C)

- Merge `develop` (Feature Auth, Navbar mới, NotFoundPage của Quỳnh) vào `sheet-library` (Bình). Giữ toàn bộ route của Quỳnh, thêm `/library`.
- Sheet Library chuyển sang tiếng Anh (C-08).
- Workspace:
  - Bỏ FREE_PLAY, mặc định Auto Play; bàn phím 88 phím A0–C8. `/workspace` không có id thì chuyển sang `/library`.
  - Tối ưu render; tách phím do người dùng nhấn (`pressedKeys`) và phím do bài bật sáng (`playbackKeys`); ở Auto Play không nhận phím của người dùng.
  - Phím tắt dùng bảng của Home, chống kẹt phím, logic Octave Shift.
  - Bố cục 3 tầng; card thông tin bài; mỗi lần mở bài tăng 1 lượt xem.
  - Bàn phím và waterfall giống Home, màu theo tay (phải cam, trái xanh).
  - Control Bar kiểu cartoon, nút Restart, âm lượng thật (chỉ trong Workspace).
- Backend đổi Auth từ `pg` thuần sang Prisma: FE không phải sửa gì.

**Cần làm sau khi pull:** `npm install`. Cập nhật Backend theo `docs/CHANGELOG.md` của repo Backend (thường là `npm run db:deploy` một lần).

## 2026-10-29 – Sheet Library (C-03, L-FE-01 → L-FE-10)

- Trang `/library`: tìm kiếm, sắp xếp, lọc độ khó/thể loại, phân trang; bộ lọc lưu trên URL.
- `pages/` chuyển sang cấu trúc phẳng (`pages/WorkspacePage.jsx`).

**Cần làm sau khi pull:** `npm install`. Backend cần `npm run db:migrate` và `npm run db:seed`.

## 2026-10-28 – API `/api/v1` (C-02)

- `lib/axios.js` dùng `baseURL = ${VITE_API_URL}/api/v1` (đi cùng thay đổi C-01 của Backend). `VITE_API_URL` không có `/api` ở cuối.

**Cần làm sau khi pull:** nếu có file `.env`, kiểm tra `VITE_API_URL=http://localhost:5000` (không kèm `/api`).
