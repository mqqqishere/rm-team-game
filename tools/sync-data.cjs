const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const dataDir = path.join(root, 'data');
const data = {};
for (const file of fs.readdirSync(dataDir).filter(name => name.endsWith('.json')).sort()) {
  data[path.basename(file, '.json')] = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8').replace(/^\uFEFF/, ''));
}
fs.writeFileSync(path.join(root, 'js', 'data.js'), '// 由 tools/sync-data.cjs 从 data/*.json 生成。\nwindow.RMData = '+JSON.stringify(data,null,2)+';\n');
console.log('已同步 '+Object.keys(data).length+' 份离线数据。');
