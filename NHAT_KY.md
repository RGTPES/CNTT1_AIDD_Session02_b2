# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Sinh viên CNTT1 (RGTPES)
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): 2.1.274 (Claude Code)
- Chế độ đã dùng: Hỏi trước (Manual / default)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng; app thực hiện đúng `add`, `list`, `done`, từ chối tên rỗng/chỉ khoảng trắng và lưu `todos.json` cạnh `todo.js` | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; `node todo.js add "Đặt phòng họp"` in `Đã thêm #1: Đặt phòng họp` | Giữ: đúng hợp đồng `HOP_DONG.md`, `git status --short` chỉ có `todo.js`, không sửa `HOP_DONG.md` và không cài gói ngoài |
| 1 | Không thấy chỗ hỏng; lệnh `rename` đổi tên đúng việc theo số, giữ trạng thái `[x]` và từ chối tên rỗng/số không tồn tại | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; `git diff --stat` chỉ đổi `todo.js` (+15/-1) | Giữ: toàn bộ 8 test lần 0 và 4 test lần 1 đều qua, không làm hỏng phần cũ |
| 2 | Không thấy chỗ hỏng; `--due` kiểm tra ngày có thật dạng `YYYY-MM-DD`, lưu dạng chuỗi nên đúng ở mọi múi giờ (Việt Nam, UTC, New York) và giữ hạn khi `done`/`rename` | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; thử `node todo.js add "In tài liệu" --due 2026-02-30` thoát mã 1 | Giữ: đạt đủ 19/19 test kể cả kiểm múi giờ và ngày không có thật |
| 3 | Không thấy chỗ hỏng; lệnh `delete` xóa đúng việc theo số, không dùng lại số đã xóa nhờ giữ `nextId` tăng đơn điệu và từ chối số không hợp lệ | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; `git diff --stat` chỉ đổi `todo.js` | Giữ: đạt đủ 25/25 test toàn bộ 4 lần, `HOP_DONG.md` giữ nguyên và không có tệp dữ liệu trong commit |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 (`todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 (`todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 (`todo.js`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 2 (`todo.js`, `NHAT_KY.md`) | 25 / 25 | 25 / 25 | 1 | 0 |
