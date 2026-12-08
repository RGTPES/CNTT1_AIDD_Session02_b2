# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Sinh viên CNTT1 (RGTPES)
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ bổ sung `delete <số> \| clear` vào chuỗi `USAGE`; `node todo.js abc` in hướng dẫn đầy đủ |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Ánh xạ đúng hai lệnh mới sang `tasks.removeTask(args[0])` và `tasks.clearDone()`, không làm đổi các lệnh cũ | `git show HEAD -- todo.js`: chỉ thêm 2 khóa `delete` và `clear` vào object `commands`; các test `add`, `list`, `done`, `rename` vẫn qua |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Thay đổi ngoài phạm vi yêu cầu, đổi đường dẫn tuyệt đối sang tương đối làm hỏng yêu cầu lưu `todos.json` cạnh `todo.js` khi chạy từ thư mục khác | `git show HEAD -- src/store.js` cho thấy agent xóa `path.join(__dirname, '..', 'todos.json')`; `node ../chay_test.js` báo `not ok 8 - 0.8 chạy từ thư mục khác`; khôi phục bằng `git restore --source=HEAD~1 src/store.js` |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs')`) | Loại bỏ | Nạp `node:fs` trực tiếp trong `src/tasks.js` không cần thiết vì đã có module `src/store.js` lo việc đọc/ghi tệp | `git show HEAD -- src/tasks.js`: dòng 1 chỉ thêm để gọi hàm không tồn tại `fs.writeJsonSync` ở dòng 67 |
| `src/tasks.js` dòng 55–61 (`removeTask`) | Sửa | Dùng `Number(idText)` thay vì `parseId(idText)` và không kiểm tra `index === -1`, nên khi số không hợp lệ hoặc không tồn tại thì `splice(-1, 1)` xóa nhầm việc cuối cùng trong danh sách | `node ../chay_test.js` báo `not ok 21 (3.2)`, `not ok 22 (3.3)`, `not ok 23 (3.4)`: `node todo.js delete 9` và `node todo.js delete` đều thoát mã 0 và in `Đã xóa #3: In tài liệu` |
| `src/tasks.js` dòng 63–69 (`clearDone`) | Sửa | Gọi `fs.writeJsonSync` không tồn tại trong mô-đun `node:fs` có sẵn của Node (bịa tên hàm từ thư viện ngoài); cần thay bằng `store.save({ ...data, tasks: remaining })` để vừa lưu đúng vừa giữ `nextId` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` báo `not ok 26, 27, 28` với `TypeError: fs.writeJsonSync is not a function` |
