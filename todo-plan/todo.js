'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, items: [] };
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  if (!raw.trim()) return { nextId: 1, items: [] };
  const parsed = JSON.parse(raw);
  return {
    nextId: typeof parsed.nextId === 'number' ? parsed.nextId : 1,
    items: Array.isArray(parsed.items) ? parsed.items : [],
  };
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(msg) {
  console.log(msg);
  process.exit(1);
}

function parseId(arg) {
  if (!arg || !/^\d+$/.test(arg)) return null;
  const id = Number(arg);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isRealDate(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const [, , cmd, ...args] = process.argv;

switch (cmd) {
  case 'add': {
    let title = null;
    let due = null;
    for (let i = 0; i < args.length; i += 1) {
      const a = args[i];
      if (a === '--due') {
        if (due !== null) fail('Chỉ được truyền --due một lần.');
        const val = args[i + 1];
        if (val === undefined) fail('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
        if (!isRealDate(val)) fail(`Ngày hạn không hợp lệ: ${val}`);
        due = val;
        i += 1;
      } else if (a.startsWith('-')) {
        fail(`Tham số không hợp lệ: ${a}`);
      } else if (title === null) {
        title = a;
      } else {
        fail(`Tham số thừa: ${a}`);
      }
    }
    if (typeof title !== 'string' || title.trim() === '') {
      fail('Tên việc không được rỗng.');
    }
    const data = loadData();
    const id = data.nextId;
    data.nextId += 1;
    const item = { id, title, done: false };
    if (due !== null) item.due = due;
    data.items.push(item);
    saveData(data);
    console.log(`Đã thêm #${id}: ${title}`);
    break;
  }
  case 'list': {
    if (args.length > 0) fail('Lệnh list không nhận tham số.');
    const data = loadData();
    if (data.items.length === 0) {
      console.log('Chưa có việc nào.');
      break;
    }
    for (const item of [...data.items].sort((a, b) => a.id - b.id)) {
      const dueSuffix = item.due ? ` (hạn ${item.due})` : '';
      console.log(`#${item.id} [${item.done ? 'x' : ' '}] ${item.title}${dueSuffix}`);
    }
    break;
  }
  case 'done': {
    if (args.length !== 1) fail('Cần nhập số việc: node todo.js done <số>');
    const id = parseId(args[0]);
    if (id === null) fail(`Số việc không hợp lệ: ${args[0]}`);
    const data = loadData();
    const item = data.items.find((t) => t.id === id);
    if (!item) fail(`Không tìm thấy việc #${id}.`);
    item.done = true;
    saveData(data);
    console.log(`Đã xong #${item.id}: ${item.title}`);
    break;
  }
  case 'rename': {
    if (args.length !== 2) fail('Cần nhập số việc và tên mới: node todo.js rename <số> "<tên mới>"');
    const id = parseId(args[0]);
    if (id === null) fail(`Số việc không hợp lệ: ${args[0]}`);
    const newTitle = args[1];
    if (typeof newTitle !== 'string' || newTitle.trim() === '') {
      fail('Tên việc mới không được rỗng.');
    }
    const data = loadData();
    const item = data.items.find((t) => t.id === id);
    if (!item) fail(`Không tìm thấy việc #${id}.`);
    item.title = newTitle;
    saveData(data);
    console.log(`Đã đổi tên #${item.id}: ${item.title}`);
    break;
  }
  case 'delete': {
    if (args.length !== 1) fail('Cần nhập số việc: node todo.js delete <số>');
    const id = parseId(args[0]);
    if (id === null) fail(`Số việc không hợp lệ: ${args[0]}`);
    const data = loadData();
    const idx = data.items.findIndex((t) => t.id === id);
    if (idx === -1) fail(`Không tìm thấy việc #${id}.`);
    const [removed] = data.items.splice(idx, 1);
    saveData(data);
    console.log(`Đã xóa #${removed.id}: ${removed.title}`);
    break;
  }
  default:
    fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
