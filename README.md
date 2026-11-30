# Deadlock Builds

Website chia sẻ build đồ và thứ tự nâng skill cho các tướng **Deadlock**. Chỉ admin mới được tạo, sửa và xoá build; người xem không cần đăng nhập.

- **Frontend + API:** Next.js 15 (App Router), deploy lên **Vercel**
- **Database + đăng nhập:** **Supabase** (Postgres, có Row Level Security)
- **Dữ liệu game** (tướng, skill, item, ảnh): lấy tự động từ API công khai [deadlock-api](https://deadlock-api.com) (`api.deadlock-api.com/v1/assets`), cache 1 giờ
- **Backend riêng (Render):** không cần. Server Actions của Next.js và RLS của Supabase đã lo phần ghi dữ liệu và phân quyền.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Danh sách tướng và các build mới cập nhật |
| `/heroes/[id]` | Skill của tướng và các build đã công khai |
| `/builds/[id]` | Chi tiết build: các nhóm item, bảng thứ tự skill, hướng dẫn |
| `/login` | Trang đăng nhập admin |
| `/admin` | Quản lý build (bản nháp hoặc công khai, sửa, xoá) |
| `/admin/builds/new` | Trình soạn build: chọn tướng, nhóm item, thứ tự skill |

- `supabase/schema.sql`: tạo bảng `builds`, `admins` và các policy bảo mật
- `src/lib/deadlock.ts`: đọc dữ liệu từ deadlock-api
- `src/app/admin/actions.ts`: lưu và xoá build (server action)

## 1. Cài đặt Supabase

1. Tạo project mới tại [supabase.com](https://supabase.com).
2. Vào **SQL Editor**, dán toàn bộ nội dung `supabase/schema.sql` rồi bấm **Run**.
3. Vào **Authentication → Users → Add user → Create new user**, nhập email và mật khẩu admin của bạn (tick *Auto Confirm User*).
4. Quay lại **SQL Editor** và chạy lệnh sau (thay email):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'email-cua-ban@example.com';
   ```
5. Vào **Authentication → Sign In / Providers**, tắt **Allow new users to sign up** để người lạ không tự đăng ký được. Dù có đăng ký thì họ cũng không có quyền admin.
6. Vào **Project Settings → API** (hoặc **API Keys**), lấy **Project URL** và **Publishable key** (`anon` key ở project cũ).

## 2. Chạy trên máy

```powershell
Copy-Item .env.example .env.local   # rồi điền URL và key
npm install
npm run dev                          # http://localhost:3000
```

## 3. Đẩy lên GitHub

```powershell
gh auth login
gh repo create nguyenducshuy/deadlock-builds --public --source . --push
```

## 4. Deploy lên Vercel

1. Vào [vercel.com/new](https://vercel.com/new) và import repo `nguyenducshuy/deadlock-builds`.
2. Mở **Environment Variables** và thêm:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Bấm **Deploy**. Từ đó, mỗi lần push lên nhánh `main`, Vercel sẽ tự deploy lại.
4. (Tuỳ chọn) Trong Supabase, vào **Authentication → URL Configuration** và đặt **Site URL** thành domain Vercel của bạn.

## Việt hoá và phông chữ

- Tên kỹ năng, mô tả ngắn kỹ năng và vai trò tướng lấy từ gói **Deadlock VN** (thư mục `deadlockvn-*`, không đưa lên git), ghép theo `class_name` của deadlock-api. Tên tướng và **tên trang bị giữ tiếng Anh** để dễ gõ tìm trong shop của game; tên tiếng Việt của trang bị hiện khi rê chuột và vẫn tìm được trong trang admin.
- Khi có bản Việt hoá mới, giải nén vào thư mục dự án rồi chạy lệnh sau, sau đó commit file `src/data/vi.json`:
  ```powershell
  npm run i18n:vi
  ```
- Phông chữ lấy từ gói Deadlock VN, đều đã có dấu tiếng Việt:
  - **VALVE Pulp** cho tiêu đề, **VALVE Oracle** cho nội dung. Đây là nội dung game của Valve; điều khoản nằm trong `src/fonts/VALVE-FONTS.txt`, theo đó hai phông này chỉ được dùng trong game, phi thương mại.
  - **Deadlock VN Catalog** (Jost, SIL OFL 1.1, xem `src/fonts/OFL.txt`) làm phông dự phòng.

## Ghi chú

- Trang công khai được cache 5 phút. Khi admin lưu build, các trang liên quan được làm mới ngay.
- Thứ tự skill lưu dưới dạng mảng số ô skill (0–3). Mỗi ô tối đa 4 lần, theo thứ tự Mở → T1 → T2 → T3.
- Nếu deadlock-api đổi tên miền, đặt biến `DEADLOCK_ASSETS_URL`.
- Trang fan, không liên kết với Valve.
