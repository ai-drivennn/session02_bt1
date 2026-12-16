# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: (sinh viên tự điền)
- Lớp: (sinh viên tự điền)
- Bản Claude Code (`claude --version`): Chưa cài claude CLI (thực hiện với trợ lý AI trong IDE)
- Chế độ đã dùng: Lập kế hoạch (Plan mode)
- Ngày làm: 16/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Kế hoạch đã bắt trước: dùng `path.join(__dirname, 'todos.json')`, từ chối tên chỉ có khoảng trắng, lưu `nextId` không tái sử dụng số; sau khi chạy không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: đúng hợp đồng và qua 8/8 test |
| 1 | Kế hoạch đã bắt trước: kiểm tra tên mới không rỗng/khoảng trắng, giữ nguyên trạng thái `[ ]`/`[x]` và số việc; không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: chỉ thêm nhánh `rename`, 12/12 test qua |
| 2 | Kế hoạch đã bắt trước: kiểm tra ngày thật bằng `Date.UTC` (tránh lệch múi giờ và ngày ảo như `2026-02-30`), giữ nguyên hạn khi `done`/`rename`; không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: đúng dạng `(hạn YYYY-MM-DD)`, qua 19/19 test ở cả 3 múi giờ |
| 3 | Kế hoạch đã bắt trước: kiểm tra số hợp lệ với `parseId`, kiểm tra `idx === -1` trước khi `splice`, giữ nguyên `nextId`; không thấy chỗ hỏng | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Giữ: chỉ thêm nhánh `delete`, 25/25 test qua |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp mới (todo.js) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 tệp sửa (todo.js) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 tệp sửa (todo.js) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 tệp sửa (todo.js) | 25 / 25 | 25 / 25 | 1 | 0 |
