# Hyperapp Template

Template khởi tạo ứng dụng web hiện đại sử dụng **Hyperapp v2**, **Vite**, **TypeScript** (strict mode), **Tailwind CSS v4** và **Zod**, tổ chức theo kiến trúc **Thin Routes/Pages + Feature-Based Hybrid**.

## Công nghệ & Phiên bản thực tế

- **Hyperapp**: `2.0.22` (kiến trúc thuần hàm `app({ init, view, subscriptions, node })`)
- **Vite**: `8.4.6`
- **TypeScript**: `6.0.3` (`strict`, `noUncheckedIndexedAccess`, path alias `@/*`)
- **Tailwind CSS**: `4.3.5` (`@tailwindcss/vite`, CSS-first `@import "tailwindcss";`)
- **Zod**: `4.6.7` (kiểm tra biến môi trường & form schema)
- **Lucide**: `1.96.0` (chuyển đổi `IconNode` sang VNode `h()` an toàn, không dùng `innerHTML`)
- **CLSX & Tailwind Merge**: `clsx 2.1.1`, `tailwind-merge 3.7.3`
- **Quality Gates**: `ESLint 10.17.0` (Flat Config), `Prettier 3.10.3` (+ `prettier-plugin-tailwindcss`), `Husky 9.1.7`, `lint-staged 17.7.1`, `Commitlint 21.3.0`

## Cấu trúc thư mục

```text
src/
├── components/ui/      # Các UI primitive tái sử dụng (Button, Card, Icon, Input)
├── config/             # Cấu hình & validate biến môi trường (env.ts)
├── features/example/   # Feature mẫu (api/, components/, schemas/, services/, types/)
├── lib/                # Typed HTTP client dùng chung
├── pages/              # Các trang mỏng (HomePage, NotFoundPage)
├── types/              # Định nghĩa kiểu API dùng chung
├── utils/              # Hàm tiện ích (cn.ts)
├── app.ts              # Khởi tạo state, routing subscription và root view
├── index.css           # Tailwind CSS v4 entrypoint
└── main.ts             # Mount Hyperapp v2 vào #app
```

## Cài đặt & Chạy dự án

1. Sao chép cấu hình môi trường (nếu chưa có):
   ```bash
   cp .env.example .env
   ```
2. Cài đặt dependencies:
   ```bash
   npm install
   ```
3. Chạy môi trường phát triển (mặc định `PORT=5000` từ `.env`):
   ```bash
   npm run dev
   ```

## Scripts kiểm tra chất lượng

- `npm run type-check`: Kiểm tra kiểu TypeScript (`tsc --noEmit`)
- `npm run lint`: Kiểm tra quy tắc ESLint
- `npx prettier --check .`: Kiểm tra định dạng Prettier
- `npm run format`: Tự động định dạng toàn bộ mã nguồn
- `npm run build`: Đóng gói production vào `dist/`
- `npm run preview`: Xem trước bản build production
