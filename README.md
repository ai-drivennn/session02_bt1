# AIDD Session 02 Lab — App Todo dòng lệnh & Phản biện mã AI

- **Họ tên:** Bùi Xuân Huy Đức
- **Lớp:** CNTT1

## Cấu trúc repository

- **Thư mục gốc (`todo.js`, `HOP_DONG.md`, `NHAT_KY.md`, `.gitignore`)**: Bài làm **Chặng 1–5 (`todo-vibe`)** kèm đầy đủ lịch sử commit theo đúng thứ tự:
  1. `Chuẩn bị: hợp đồng và nhật ký` (chưa có tệp `.js`)
  2. `Lần 0: app Todo theo hợp đồng` (`add`, `list`, `done`)
  3. `Lần 1: lệnh rename`
  4. `Lần 2: hạn của việc` (`--due YYYY-MM-DD`, kiểm tra ngày bằng `Date.UTC`)
  5. `Lần 3: lệnh delete` (giữ nguyên `nextId`, không tái sử dụng số)
- **`phan_bien_ma_ai/todo-ai/`**: Bài làm **Chặng 6 — Phản biện mã AI** (bản đã sửa lỗi và `NHAT_KY.md` giữ - sửa - loại bỏ). Lịch sử 4 commit gốc của `todo-ai` cũng được đẩy riêng tại nhánh `phan-bien-todo-ai`.
- **`todo-plan/`**: Bài làm **Chặng 7 (Nâng cao)** — làm lại ở chế độ lập kế hoạch cùng `NHAT_KY.md` và `SO_SANH.md`. Lịch sử commit đầy đủ cũng được đẩy riêng tại nhánh `todo-plan`.

## Kết quả tự kiểm (`kiem_tra.mjs`)

- `todo-vibe` (nhánh `main`): **21/21 mục đạt** (`25/25` test qua).
- `phan_bien_ma_ai/todo-ai` (nhánh `phan-bien-todo-ai`): **13/13 mục đạt** (`28/28` test qua).
- `todo-plan` (nhánh `todo-plan`): **21/21 mục đạt** (`25/25` test qua).
