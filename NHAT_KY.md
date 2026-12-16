# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Bùi Xuân Huy Đức
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Không cài claude CLI (thực hiện với trợ lý AI trong IDE)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 16/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; thử tay `node todo.js done 9` trả `Không tìm thấy việc #9.` (mã thoát 1) | Giữ: đúng toàn bộ HOP_DONG.md và qua 8/8 test |
| 1 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; thử tay `node todo.js rename 2 "In 20 bản tài liệu"` giữ nguyên `[x]` | Giữ: `git diff` chỉ thêm nhánh `rename` và cập nhật dòng hướng dẫn, 12/12 test qua |
| 2 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; thử tay `node todo.js add "Việc sai ngày" --due 2026-02-30` in `Ngày hạn không hợp lệ: 2026-02-30. Dùng định dạng YYYY-MM-DD.` (mã thoát 1) | Giữ: kiểm tra ngày theo UTC và giữ chuỗi `YYYY-MM-DD`, qua cả 3 múi giờ và 19/19 test |
| 3 | Không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; thử tay `node todo.js delete 2` rồi `node todo.js add "Chuẩn bị slide"` tạo `#4` (không dùng lại `#2` hay `#3`), `node todo.js delete abc` trả `Số việc không hợp lệ: abc` (mã thoát 1) | Giữ: `git diff` chỉ thêm nhánh `delete` và cập nhật dòng hướng dẫn, giữ nguyên `nextId` theo hợp đồng, 25/25 test qua |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp mới (todo.js) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 tệp sửa (todo.js) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 tệp sửa (todo.js) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 tệp sửa (todo.js) | 25 / 25 | 25 / 25 | 1 | 0 |
