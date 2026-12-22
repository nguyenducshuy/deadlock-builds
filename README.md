# Deadlock Builds

Website chia sẻ build đồ và thứ tự nâng skill cho các tướng **Deadlock**. Chỉ admin mới được tạo, sửa và xoá build; người xem không cần đăng nhập.

- **Frontend + API:** Next.js 15 (App Router), deploy lên **Vercel**
- **Database + đăng nhập:** **Supabase** (Postgres, có Row Level Security)
- **Dữ liệu game** (tướng, skill, item, ảnh): lấy tự động từ API công khai [deadlock-api](https://deadlock-api.com) (`api.deadlock-api.com/v1/assets`), cache 1 giờ
- **Backend riêng (Render):** không cần. Server Actions của Next.js và RLS của Supabase đã lo phần ghi dữ liệu và phân quyền.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Màn **Chọn Tướng** như trong game: lưới tướng, ảnh lớn, kỹ năng, bảng chỉ số; cuộn xuống có mục **Build** (mỗi build một tab: bảng nâng kỹ năng + các khung trang bị), kỹ năng, trang bị kèm tỉ lệ mua/thắng. Admin đã đăng nhập sửa build ngay tại đây |
| `/heroes/[id]` | Cùng màn trên, chọn sẵn tướng đó (tạo sẵn khi build) |
| `/items`, `/items/[slug]` | Shop trang bị như trong game, tooltip đầy đủ; trang riêng của từng món |
| `/meta`, `/tool` | Tier tướng, cặp đi đường, đội hình; so cặp đấu cặp và đội hình đấu đội hình |
| `/patches` | Ghi chú cập nhật đã dịch |
| `/login`, `/admin` | Đăng nhập và danh sách mọi build (bản nháp / công khai) |
| `/api/heroes/[id]/data/[mode]`, `/api/items`… | Dữ liệu JSON cho màn chọn tướng và các tab (file tĩnh) |
| `/api/tables/[name]/[mode]` | Bảng số liệu trận chung của cả web (file tĩnh, làm mới mỗi 3 giờ) |

- `supabase/schema.sql`: tạo bảng `builds`, `admins` và các policy bảo mật
- `src/lib/deadlock.ts`: đọc dữ liệu từ deadlock-api · `tooltip.ts`: dựng tooltip · `heroDetail.ts`: bảng chỉ số tướng
- `src/lib/tables.ts`, `tableData.ts`: bảng số liệu trận · `staticBuild.ts`: giữ bản tốt gần nhất khi nguồn lỗi
- `src/lib/img.ts`: ảnh qua bộ tối ưu của Vercel (thu nhỏ + AVIF/WebP, cache 31 ngày)
- `src/components/build/`: mục Build trên màn tướng — `HeroBuilds` (tab + công cụ admin), `SkillPath` (bảng nâng kỹ năng), `ItemBoard` (khung trang bị kéo thả + bảng chọn trang bị)
- `src/app/admin/actions.ts`: lưu và xoá build (server action)
- `scripts/build-vi.mjs`: trích bản Việt hoá → `src/data/vi.json`

### Vì sao trang mở là có ngay

deadlock-api trả một bảng số liệu mất 10–45 giây, nên không trang nào được bắt người xem chờ nó:

1. Mỗi bảng số liệu là một file tĩnh ở `/api/tables`. Trang chỉ đọc các file này.
2. Trang có số liệu nằm ở `src/app/m/[mode]`, dựng tĩnh sẵn cho cả 3 chế độ trận. Người xem vẫn mở `/meta`, `/heroes/haze`…; `next.config.ts` chọn bản theo cookie `stats_mode`.
3. File tĩnh quá hạn thì người xem vẫn nhận ngay bản cũ, web làm mới ở nền. Nguồn lỗi thì giữ bản cũ (`requireData`). GitHub Actions (`refresh-stats.yml`) mở đều đặn để số liệu không bị cũ.
4. Riêng trang Tool hỏi theo các tướng người xem chọn, không tính sẵn hết được. Phần chỉ cần biết một bên thì đọc bảng `lanes-by-lane`, còn hai bên gặp nhau mới hỏi thẳng deadlock-api (đi hàng riêng trong `analytics.ts`, câu mới nhất trước).

Muốn giữ được như vậy thì khi sửa code:

- Không đọc `cookies()` / `headers()` trong `src/app/layout.tsx` và `src/app/m`: chỉ một chỗ đọc là mọi trang thành trang động. Chạy `npm run build`, các trang trong `/m/[mode]` phải mang dấu ● (không phải ƒ).
- Admin lưu xong chỉ gọi `revalidateTag` với thẻ của đúng phần vừa đổi, không gọi `revalidatePath` (lý do ghi ở `src/app/admin/actions.ts`).
- Thứ admin hay đổi mà trang tướng nào cũng hiện (dấu V đã duyệt) thì để file riêng rồi tải sau (`/api/reviewed`), đừng đưa vào trang: bấm một nút là mọi trang tướng phải dựng lại.
- Thêm cột cho bảng số liệu thì tăng `TABLE_VERSION`; lần build đó phải lấy lại từ nguồn nên lâu hơn khoảng 5 phút.
- Gói miễn phí của Vercel có hạn mức mỗi tháng (ghi ISR 200.000 đơn vị 8 KB, 4 giờ CPU, 10 GB truyền từ máy chủ), vượt là web bị tạm khoá. Vì vậy trang chỉ làm mới mỗi 3 giờ, link trong bảng dài dùng `HoverLink` (rê chuột mới tải trước) thay cho `<Link>`.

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

- Tên và mô tả kỹ năng, nhãn thông số, thẻ phân loại trang bị, vai trò, thẻ, lối chơi và tiểu sử tướng lấy từ gói **Deadlock VN** (thư mục `deadlockvn-*`, không đưa lên git), ghép theo `class_name` của deadlock-api. Tên tướng và **tên trang bị giữ tiếng Anh** để dễ gõ tìm trong shop của game; tên tiếng Việt của trang bị hiện khi rê chuột và vẫn tìm được trong trang admin.
- Khi có bản Việt hoá mới, giải nén vào thư mục dự án rồi chạy lệnh sau, sau đó commit file `src/data/vi.json`:
  ```powershell
  npm run i18n:vi
  ```
- Phông chữ (xem `src/fonts/VALVE-FONTS.txt`):
  - **Radiance** (chép từ thư mục cài game) cho chữ thân và tiêu đề. Khi chạy tiếng Việt, gói Deadlock VN cho game dùng Radiance thay "Retail Demo" vì Retail không có dấu tiếng Việt, nên web hiển thị giống game.
  - **Deadlock VN Pulp** (VALVE Pulp có dấu tiếng Việt) chỉ dùng cho logo.
  - Cả hai là nội dung game của Valve, chỉ dùng cho trang fan phi thương mại này.

## Ghi chú

- Trang công khai là file tĩnh, quá 3 giờ thì tự làm mới (trang Cập nhật: 5 phút). Khi admin lưu build, các trang có build đó được làm mới ngay.
- Thứ tự skill lưu dưới dạng mảng số ô skill (0–3). Mỗi ô tối đa 4 lần, theo thứ tự Mở → T1 → T2 → T3.
- Khung trang bị lưu trong cột `item_groups`: `{id, name, note, items, x, y, w, h}`, vị trí theo lưới 12 cột, mỗi hàng cao 40px. Build cũ chưa có vị trí sẽ tự xếp 3 khung một hàng.
- Nếu deadlock-api đổi tên miền, đặt biến `DEADLOCK_ASSETS_URL`.
- Trang fan, không liên kết với Valve.
