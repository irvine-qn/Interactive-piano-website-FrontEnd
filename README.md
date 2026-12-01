Link: https://fiano.date

Backend: https://api.fiano.date

API: https://api.fiano.date/api/docs (Swagger UI)

# Interactive-piano-keyboard-website
A web-based instrument that contain interactive piano keyboard (you can use both keyboard or mouse) and music sheet that users upload.
The website includes FE, BE and database and deployment.

- Class project: Web app
- Team members: Nguyen Thanh Binh, Nguyen Thi Ngoc Quynh
- Repositories: [Frontend](https://github.com/irvine-qn/Interactive-piano-website-FrontEnd), [Backend](https://github.com/irvine-qn/Interactive-piano-website-Backend)


# Technologies
Runtime Environment: NodeJS 24

Language: Javascript

Deployment: Frontend trên Cloudflare Workers (`fiano.date`), Backend trên Railway (`api.fiano.date`), database Neon. Merge vào `main` là tự deploy (xem mục *Deployment* bên dưới)

Database: PostgreSQL 16 + Prisma ORM

Rest API: Express 5, đường dẫn `/api/v1/...`, tài liệu Swagger ở `https://api.fiano.date/api/docs`

Libraries: ReactJS 19, React Router 7, Zustand, Axios, Tone.js, VexFlow, Tailwind CSS 4

Framework: Express.js (Backend), Vite (Frontend)

Method tạo âm nhạc: Tone.js (Web Audio API) phát mẫu âm piano thật (bộ Salamander) qua `Tone.Sampler`; Workspace lên lịch nốt bằng `Tone.Transport` / `Tone.Part`. Bản nhạc (khuông nhạc) vẽ bằng VexFlow, nốt rơi (waterfall) vẽ bằng Canvas. Nhận đàn MIDI qua Web MIDI API.


# Các feature chính
Interactive Piano: đàn 88 phím ở trang chủ, chơi bằng chuột, cảm ứng, bàn phím máy tính hoặc đàn MIDI; có metronome.

Sheet Library: tìm kiếm, lọc theo độ khó / thể loại, sắp xếp, thích bài.

Piano Workspace: phát bài dạng nốt rơi hoặc khuông nhạc; chế độ **Auto Play** (bài tự phát) và **Play** (dừng ở từng hợp âm, chờ người chơi bấm đúng phím); đổi tốc độ 0.5x–1.5x.

Music sheet upload: tải file MIDI lên, Backend chuyển thành bài nhạc; chọn track, đặt bài riêng tư / công khai, sửa, xoá.

Sign in: khách vẫn xem Library và chơi các bài công khai; đăng nhập để thích bài, upload, lưu lịch sử chơi và sửa hồ sơ (avatar, ảnh bìa). Có xác thực email và quên mật khẩu.

# Hướng phát triển: 
- **Trang quản trị (admin):** kiểm duyệt bài upload và tài khoản. Hiện cột `role` có lưu nhưng chưa có quyền admin nào; bài rác chỉ xoá được trực tiếp trong database
- Lưu ảnh hồ sơ (avatar, ảnh bìa) và file MIDI trên Cloudinary thay cho PostgreSQL
- Hạn mức upload cho mỗi tài khoản
- Ứng dụng điện thoại, AI tạo giai điệu, bộ sưu tập / playlist, đăng nhập Google

---
# Frontend

Frontend của project được xây dựng bằng **React + Vite + Tailwind CSS**.

## 🛠️ Technologies

* React 19 + React Router 7
* Vite 8
* Tailwind CSS 4
* Zustand (state)
* Axios (gọi API)
* Tone.js (âm thanh), VexFlow (khuông nhạc)
* Lucide React (icon), React Markdown (trang *How to play*)
* Vitest (unit test), ESLint
* Cloudflare Workers + Wrangler (deploy), GitHub Actions (CI/CD)

---

## 📋 Requirements

Trước khi chạy project, cần cài:

### Node.js

Khuyến nghị **Node.js 24** (bản CI dùng để build và deploy).

Kiểm tra Node.js:

```bash
node -v
```

Kiểm tra npm:

```bash
npm -v
```

Nếu chưa cài Node.js, tải tại:

https://nodejs.org/

---

# 🚀 Getting Started

## 3. Cài đặt dependencies

Chạy:

```bash
npm install
```

Lệnh này sẽ đọc file `package.json` và tự động cài toàn bộ thư viện cần thiết.

---

## 4. Chạy Frontend

> Frontend lấy dữ liệu từ Backend (cấu hình piano ở Home, danh sách bài ở Sheet Library, nốt nhạc ở Workspace).
> Hãy chạy Backend trước theo mục *Useful Commands* trong README của repo `Interactive-piano-website-Backend` (mặc định `http://localhost:5000`).

Chạy lần đầu:

```bash
npm install
cp .env.example .env
npm run dev
```

Những lần sau chỉ cần `npm run dev`. Sau khi pull code mới, chạy `npm install` trước.

Terminal sẽ hiển thị URL tương tự:

```text
Local: http://localhost:5173/
```

Mở trình duyệt và truy cập:

```text
http://localhost:5173
```

---

# 📁 Project Structure

Cấu trúc frontend hiện tại (feature-based: nghiệp vụ nằm trong `features/`, `pages/` chỉ ghép component):

```text
Interactive-piano-website-FrontEnd/
├── .github/workflows/ci.yml   # CI/CD: lint, test, build; push vào main thì deploy lên Cloudflare
├── public/                    # favicon, logo, mascot, robots.txt
├── src/
│   ├── assets/                # how-to-play.md
│   ├── components/            # common/ (Navbar, Footer...), icons/
│   ├── config/                # api.js (API_BASE_URL từ VITE_API_URL), auth.js, profile.js, routes.js (ROUTES)
│   ├── features/
│   │   ├── auth/              # Đăng nhập, đăng ký, quên / đặt lại mật khẩu, xác thực email
│   │   ├── home/              # Virtual piano trang chủ, metronome
│   │   ├── piano/audio/       # toneEngine (Tone.js Sampler) dùng chung Home + Workspace
│   │   ├── workspace/         # Trang luyện tập: store, audio (sheetPlayer, songClock), canvas waterfall + khuông nhạc, bàn phím, hooks
│   │   ├── upload/            # Upload sheet MIDI: api, config, hooks/useUploadForm, components, utils
│   │   ├── profile/           # Trang hồ sơ, sửa hồ sơ, ảnh, bài đã upload / đã thích, lịch sử chơi
│   │   └── library/           # Sheet Library
│   │       ├── api/           # libraryApi: getSheets, getTags, like
│   │       ├── components/    # LibraryBrowser, LibraryToolbar, LibraryFilters, SheetGrid, SheetCard, SheetCover, LikeButton, Pagination
│   │       ├── config/        # difficulty (nhãn + màu badge), cover
│   │       ├── hooks/         # useLibraryQuery (bộ lọc theo URL), useTags
│   │       └── utils/         # pagination, uploader
│   ├── hooks/useOctaveView.jsx
│   ├── lib/axios.js           # apiClient: baseURL `${VITE_API_URL}/api/v1`, gắn token, chuẩn hoá lỗi
│   ├── pages/                 # HomePage, LibraryPage, WorkspacePage, UploadPage, NotFoundPage, auth/, profile/
│   ├── routes/                # AppRoutes.jsx, RouteGuards.jsx (GuestRoute, ProtectedRoute)
│   ├── store/useAuthStore.js  # Người dùng + token (lưu localStorage)
│   ├── utils/format.js        # formatCount (45.2K), formatDuration (03:45)
│   ├── App.jsx
│   ├── index.css              # Design tokens (--color-*, --shadow-hard...)
│   └── main.jsx
├── docs/
│   ├── NOTES.md               # Ghi chú kỹ thuật cho team (thay đổi lớn, lưu ý khi sửa Workspace, lỗi đã biết)
│   └── CHANGELOG.md           # Nhật ký thay đổi quan trọng theo ngày
├── .env.example
├── index.html
├── package.json
├── TASK_DECOMPOSITION.md      # WBS: danh sách task và trạng thái
├── vite.config.js
└── wrangler.jsonc             # Cấu hình deploy Cloudflare Workers (thư mục dist/, SPA fallback)
```

File test (`*.test.js`) nằm cạnh code được test.

> Trước khi sửa code dùng chung hoặc Workspace, đọc [`docs/NOTES.md`](docs/NOTES.md). Thay đổi nào ảnh hưởng tới cả team thì ghi thêm vào [`docs/CHANGELOG.md`](docs/CHANGELOG.md).

### Routes

| URL | Page | Ghi chú |
| --- | --- | --- |
| `/` | `HomePage` | Virtual piano + metronome |
| `/library` | `LibraryPage` | Thư viện bản nhạc. Bộ lọc nằm trên URL: `?q=&difficulty=&tag=&sort=&page=` |
| `/workspace/:sheetId` | `WorkspacePage` | Luyện tập một bài, ví dụ `/workspace/canon-in-d` |
| `/workspace` | → `/library` | Chưa chọn bài (vd. nút *Practice* trên Navbar) thì chuyển sang Library để chọn |
| `/login`, `/register`, `/forgot-password` | `pages/auth/*` | Chỉ dành cho khách (`GuestRoute`), đã đăng nhập thì chuyển đi |
| `/reset-password`, `/verify-email` | `pages/auth/*` | Mở từ link trong email (`?token=...`), ai cũng mở được |
| `/profile` | `UserProfilePage` | Cần đăng nhập (`ProtectedRoute`), chưa đăng nhập thì về `/login`. Tab bài đã upload, bài đã lưu, lịch sử chơi |
| `/profile/edit` | `EditProfilePage` | Cần đăng nhập. Sửa thông tin, đổi avatar và ảnh bìa |
| `/upload` | `UploadPage` | Tải file MIDI lên thành bài nhạc (cần đăng nhập). 1 trang 2 cột theo thiết kế `User_Upload_Sheet_Cartoon` |
| `*` | `NotFoundPage` | Trang 404 |

Đường dẫn được khai báo tập trung trong `src/config/routes.js` (`ROUTES`). Chữ hiển thị trên giao diện dùng **tiếng Anh**.

---

# 🎼 Sheet Library

Trang `/library` hiển thị danh sách bản nhạc từ `GET /api/v1/sheets`.

* **Tìm kiếm** theo tên bài / tác giả: gõ xong 300ms mới tìm (Enter để tìm ngay, ✕ để xoá).
* **Sắp xếp** (*Sort by*): Most popular (mặc định), Most liked, Newest, Title (A–Z).
* **Lọc** theo độ khó (*Easy / Medium / Hard / Expert*) và thể loại (*Genre*, lấy từ `GET /api/v1/sheets/tags`).
* **Phân trang** 8 bài / trang (*Page x of y*).
* Card **"Practice"** mở `/workspace/:id`.

URL là nguồn sự thật của bộ lọc (hook `useLibraryQuery`): F5, nút Back và chia sẻ link đều giữ nguyên kết quả. Giá trị mặc định không ghi lên URL, giá trị sai trên URL (vd. `?sort=abc`) tự quay về mặc định, `?page` vượt quá số trang tự chuyển về trang cuối.

Các trạng thái: khung xương khi tải lần đầu, giữ lưới cũ (làm mờ) khi đổi bộ lọc, "No sheets found" khi rỗng, thông báo "Could not load the library" + nút "Try again" khi không gọi được Backend.

Ảnh bìa (`SheetCover`) vẽ bằng CSS/SVG, không dùng file ảnh: màu nền theo `coverColor` của bài, nốt nhạc và góc nghiêng sinh cố định theo `id` (mỗi bài một bìa, tải lại không đổi).

Nút **Like** trên card (cần đăng nhập) gọi `POST /api/v1/sheets/:id/like`; bài đã thích hiện ở tab *Saved collections* của trang hồ sơ. Bài `PRIVATE` không xuất hiện trong Library (chỉ người upload thấy, ở trang hồ sơ).

---

# 📦 Installed Packages

Project hiện đang sử dụng các package chính:

### React + Vite

React được sử dụng để xây dựng giao diện.

Vite được sử dụng để chạy development server và build project.

### Axios

Dùng để gọi API từ Frontend đến Backend. Luôn dùng `apiClient` trong `src/lib/axios.js` (đã có `baseURL = ${VITE_API_URL}/api/v1`, tự gắn token và chuẩn hoá lỗi), không gọi `axios` trực tiếp với URL cứng.

Ví dụ:

```javascript
import apiClient from "../../../lib/axios";

const { data } = await apiClient.get("/sheets", { params: { page: 1 } });
```

Danh sách API: Swagger UI ở `https://api.fiano.date/api/docs` (local `http://localhost:5000/api/docs`).

### Tone.js, VexFlow, Zustand

* **Tone.js:** phát âm thanh (`features/piano/audio/toneEngine.js`) và đồng hồ bài nhạc của Workspace (`features/workspace/audio/`).
* **VexFlow:** vẽ khuông nhạc ở Workspace (`features/workspace/canvas/sheetMusicScore.jsx`).
* **Zustand:** state dùng chung (`store/useAuthStore.js`, `features/workspace/store/useWorkspaceStore.js`).

### Lucide React

Dùng để sử dụng các icon trong giao diện.

Ví dụ:

```jsx
import { User, Home } from "lucide-react";

<User />
<Home />
```

### Tailwind CSS

Dùng để styling giao diện bằng utility classes.

Ví dụ:

```jsx
<button className="px-4 py-2 rounded-lg bg-blue-500 text-white">
  Button
</button>
```

---

# 🔧 Available Commands

Các lệnh thường dùng:

### Start development server

```bash
npm run dev
```

### Build project

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Kiểm tra code

```bash
npm run lint      # ESLint
npm test          # Vitest (49 test), CI cũng chạy trên mọi PR
```

---

# 🔄 Development Workflow

Clone và chạy lần đầu:

```bash
git clone https://github.com/irvine-qn/Interactive-piano-website-FrontEnd.git
cd Interactive-piano-website-FrontEnd
npm install
npm run dev
```

Nhánh: `develop` là nhánh làm việc, `main` là production (**merge vào `main` là tự deploy lên `fiano.date`**).

Mỗi việc làm trên một nhánh riêng tách từ `develop`:

```bash
git checkout develop
git pull origin develop
git checkout -b ten-viec
```

Sau khi code (chạy `npm run lint`, `npm test`, `npm run build` trước):

```bash
git add .
git commit -m "feat(scope): short description"
git push -u origin ten-viec
```

Sau đó tạo **Pull Request** vào `develop`. GitHub Actions chạy lint, test và build trên PR; chỉ merge khi có dấu ✅. Khi phát hành thì tạo PR `develop` → `main`.

Commit message theo Conventional Commits (`feat`, `fix`, `docs`, `test`, `ci`, `chore`, `refactor`), viết tiếng Anh.

---

# ⚠️ Important Notes

## 1. Không commit `node_modules`

`node_modules` đã được thêm vào `.gitignore`.

Vì vậy **không push `node_modules` lên GitHub**.

Nếu clone project về máy mới, chỉ cần:

```bash
npm install
```

npm sẽ tự tạo lại `node_modules`.

---

## 2. Không commit `dist`

Thư mục `dist` cũng đã được thêm vào `.gitignore`.

Không cần push thư mục này lên GitHub.

Khi cần build lại project:

```bash
npm run build
```

---

## 3. Environment Variables

Frontend chỉ có một biến môi trường:

```env
# URL gốc của Backend, KHÔNG có /api ở cuối (axios tự nối /api/v1)
VITE_API_URL=http://localhost:5000
```

Nếu không đặt `VITE_API_URL`, code dùng `<giao thức>//<tên máy đang mở trang>:5000` (xem `src/config/api.js`): mở `http://localhost:5173` thì gọi `http://localhost:5000`, mở bằng IP mạng LAN trên điện thoại thì gọi Backend ở cùng IP. Chỉ cần tạo `.env` khi Backend chạy ở địa chỉ khác.

Bản production được build với `VITE_API_URL=https://api.fiano.date` (khai báo trong job `deploy` của `.github/workflows/ci.yml`). Giá trị này gắn vào code lúc build, đổi thì phải build lại.

> `.env` đã nằm trong `.gitignore`. Mọi biến `VITE_*` đều bị đưa thẳng vào JS gửi xuống trình duyệt, nên **không bao giờ đặt secret/API key** vào env của Frontend.

Tạo `.env` từ file mẫu:

```bash
cp .env.example .env
```

Trên Windows PowerShell có thể dùng:

```powershell
Copy-Item .env.example .env
```

## 4. Tailwind không có preflight

`src/index.css` chỉ import `tailwindcss/theme.css` và `tailwindcss/utilities.css`, **không có preflight** (bộ reset CSS). Vì vậy:

* `h1`–`h6`, `p`, `ul`, `ol` vẫn giữ margin/padding mặc định của trình duyệt → thêm `m-0`, `p-0`, `list-none` khi cần.
* Khi chỉ muốn viền một cạnh với nét đứt (`border-t-2 border-dashed`), thêm `border-0` trước để 3 cạnh còn lại không hiện viền mặc định.
* `button`, `input`, `select` không tự kế thừa font → thêm `font-[inherit]`.

Dùng màu và bóng qua design tokens trong `index.css` (vd. `bg-[var(--color-brand)]`, `shadow-[var(--shadow-hard)]`) thay vì mã màu hex.

---

# 🐛 Troubleshooting

## `npm install` bị lỗi

Thử kiểm tra version:

```bash
node -v
npm -v
```

Sau đó có thể xóa `node_modules` và cài lại:

```bash
rm -rf node_modules
npm install
```

Trên Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

---

## Port 5173 đang được sử dụng

Nếu Vite báo port `5173` đang được sử dụng, Vite có thể tự động chuyển sang port khác, ví dụ:

```text
http://localhost:5174
```

Hãy truy cập URL được hiển thị trong terminal.

---

# 👥 Team Development

Khi có thay đổi mới từ GitHub:

```bash
git checkout develop
git pull origin develop
```

Sau đó cài thêm dependencies nếu `package.json` đã thay đổi:

```bash
npm install
```

Xem mục **Cần làm sau khi pull** trong [`docs/CHANGELOG.md`](docs/CHANGELOG.md) của cả 2 repo (Backend có thể cần cập nhật database).

---

# 🌐 Deployment

| Phần | Ở đâu |
| --- | --- |
| Frontend | Cloudflare Workers (static assets), Worker `fiano`, domain `https://fiano.date` và `https://www.fiano.date` |
| Backend | Railway, `https://api.fiano.date` (repo Backend, README mục 16) |
| Tên miền, DNS | Cloudflare (`fiano.date`) |

**CI/CD** (`.github/workflows/ci.yml`):

1. Mỗi PR và mỗi lần push vào `develop` / `main`: `npm ci` → `npm run lint` → `npm test` → `npm run build`.
2. Push vào `main` và bước 1 qua: job `deploy` build lại với `VITE_API_URL=https://api.fiano.date` rồi chạy `npx wrangler@4 deploy` theo `wrangler.jsonc`. Job dùng 2 repository secret `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` (chủ repo quản lý).

`wrangler.jsonc` bật `not_found_handling: "single-page-application"` nên mọi đường dẫn (`/library`, `/workspace/...`) đều trả `index.html` cho React Router.

Deploy tay (chỉ khi CI hỏng): `npx wrangler login`, rồi build với `VITE_API_URL=https://api.fiano.date` và `npx wrangler@4 deploy`. Lưu ý khi sửa: [`docs/NOTES.md`](docs/NOTES.md) mục 5b.
