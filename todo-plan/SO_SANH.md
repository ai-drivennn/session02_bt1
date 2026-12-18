# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 0 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (`2 + 2 + 2 + 2`) | 8 (`2 + 2 + 2 + 2`) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 4 (`1 + 1 + 1 + 1`) | 4 (`1 + 1 + 1 + 1`) |

## Kết luận

- Trong lần thực hành này, cả `todo-vibe` và `todo-plan` đều đạt 0 chỗ hỏng, 0 lần quay lui và cùng tổng cộng 4 lượt gửi cho agent.
- Cả hai repo đều qua đầy đủ các mốc test ngay lần chạy đầu (8/8 ở Lần 0, 12/12 ở Lần 1, 19/19 ở Lần 2 và 25/25 ở Lần 3) với tổng cộng 8 tệp đổi qua 4 lần giao việc (`todo.js` và `NHAT_KY.md` ở mỗi commit).
- Dù kết quả hai bên đều đạt 25/25 test, quy trình ở `todo-plan` giúp rà trước các biên dễ sót như kiểm tra ngày bằng `Date.UTC` và giữ `nextId` ngay trong bước lập kế hoạch trước khi viết mã.
- Kết quả của agent không cố định giữa các lần chạy (cùng 4 câu yêu cầu nhưng lần chạy khác có thể phát sinh 1 hoặc nhiều chỗ hỏng hơn), nên một lần so sánh với 0 chỗ hỏng này chưa đủ để kết luận chung cho mọi trường hợp.
