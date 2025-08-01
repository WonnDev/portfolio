#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

const updateCommand = spawn('node', ['scripts/updatePortfolio.js', 'update'], {
  cwd: process.cwd(),
  stdio: ['pipe', 'inherit', 'inherit']
});

// Send responses automatically
setTimeout(() => {
  updateCommand.stdin.write('./Fullstack_Nguyễn Văn Toàn_09.01_AL.pdf\n');
}, 1000);

setTimeout(() => {
  updateCommand.stdin.write('y\n');
}, 3000);

updateCommand.on('close', (code) => {
  console.log(`\n✅ Update process completed with code: ${code}`);
  process.exit(code);
});

updateCommand.on('error', (error) => {
  console.error('❌ Error:', error);
  process.exit(1);
});
