const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (Array.isArray(raw)) {
    const maxId = raw.reduce((m, t) => Math.max(m, t.id || 0), 0);
    return { nextId: maxId + 1, items: raw };
  }
  return { nextId: raw.nextId || 1, items: Array.isArray(raw.items) ? raw.items : [] };
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) {
    fail('Số việc không hợp lệ.');
  }
  return Number(raw);
}

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const title = args[0];
  if (typeof title !== 'string' || title.trim() === '') {
    fail('Tên việc không được rỗng.');
  }
  const cleanTitle = title.trim();
  const data = loadData();
  const item = { id: data.nextId, title: cleanTitle, done: false };
  data.nextId += 1;
  data.items.push(item);
  saveData(data);
  console.log(`Đã thêm #${item.id}: ${item.title}`);
} else if (command === 'list') {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
    process.exit(0);
  }
  const sorted = [...data.items].sort((a, b) => a.id - b.id);
  for (const item of sorted) {
    const mark = item.done ? 'x' : ' ';
    console.log(`#${item.id} [${mark}] ${item.title}`);
  }
} else if (command === 'done') {
  const id = parseId(args[0]);
  const data = loadData();
  const item = data.items.find(t => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${item.id}: ${item.title}`);
} else if (command === 'rename') {
  const id = parseId(args[0]);
  const newTitle = args[1];
  if (typeof newTitle !== 'string' || newTitle.trim() === '') {
    fail('Tên việc mới không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find(t => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle.trim();
  saveData(data);
  console.log(`Đã đổi tên #${item.id}: ${item.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename> [tham số]');
}
