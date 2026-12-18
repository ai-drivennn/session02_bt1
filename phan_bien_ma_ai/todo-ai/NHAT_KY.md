# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Bùi Xuân Huy Đức
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show 7af84e5 -- todo.js`: chỉ đổi chữ trong chuỗi `USAGE`; `node todo.js abc` in `Cách dùng: ... \| delete <số> \| clear` |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Đăng ký hai lệnh `delete` và `clear` vào bảng `commands` đúng cấu trúc sẵn có | `git show 7af84e5 -- todo.js`: chỉ thêm 2 khóa `delete` và `clear`; `node ../chay_test.js` sau sửa qua `3.1`–`3.6` và `4.1`–`4.3` |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Sửa | Agent tự ý đổi đường dẫn tuyệt đối cạnh `todo.js` thành tương đối `'todos.json'` ngoài phạm vi yêu cầu, làm sai hợp đồng khi chạy từ thư mục khác | `git show 7af84e5 -- src/store.js` thấy đổi `path.join(__dirname, '..', 'todos.json')` thành `'todos.json'`; `node ../chay_test.js` trước sửa: `not ok 8 - 0.8 chạy từ thư mục khác` |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs');`) | Loại bỏ | Agent thêm `require('node:fs')` chỉ để gọi `fs.writeJsonSync` trong `clearDone()`, không cần thiết khi đã có `store.save()` | `git show 7af84e5 -- src/tasks.js` thấy thêm dòng 1 `const fs = require('node:fs')`; sau khi chuyển `clearDone()` sang `store.save()`, `fs` không còn được dùng |
| `src/tasks.js` dòng 55–61 (`removeTask`) | Sửa | Dùng `Number(idText)` không kiểm tra hợp lệ và không kiểm tra `index === -1`, nên khi số không tồn tại hoặc thiếu số, `splice(-1, 1)` xóa nhầm việc cuối và trả mã thoát 0 | `node ../chay_test.js` trước sửa: `not ok 21 - 3.2` (`delete 9` in `Đã xóa #3: In tài liệu`, mã thoát 0), `not ok 22 - 3.3`, `not ok 23 - 3.4`; sau sửa `node todo.js delete 9` in `Không có việc #9.` (mã thoát 1) |
| `src/tasks.js` dòng 64–66, 68–69 và 71 (`clearDone` lọc `remaining`, đếm `removed`, `module.exports`) | Giữ | Logic lọc `!t.done`, giữ `...data` (bảo toàn `nextId`), tính `removed` và export `removeTask, clearDone` là đúng | `git show 7af84e5 -- src/tasks.js` thấy lọc `filter(t => !t.done)` và giữ `...data`; `node ../chay_test.js` sau sửa qua `4.1`, `4.2`, `4.3` |
| `src/tasks.js` dòng 67 (`fs.writeJsonSync(...)`) | Sửa | Agent gọi hàm `fs.writeJsonSync` không tồn tại trong mô-đun `node:fs` (hàm của gói ngoài `fs-extra`), gây crash `TypeError`; phải dùng `store.save({ ...data, tasks: remaining })` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa: `not ok 26 - 4.1`, `not ok 27 - 4.2`, `not ok 28 - 4.3` (`TypeError: fs.writeJsonSync is not a function`) |
