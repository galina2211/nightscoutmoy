// Локальна проба: npm run demo → http://localhost:3000 (коди SMS друкуються тут, у консолі)
process.env.BASE_URL ??= 'http://localhost:3000';
process.env.DATA_DIR ??= './data/demo';
process.env.OWNER_LOGIN ??= 'owner';
process.env.OWNER_PASSWORD ??= 'demo-password';
console.log('Персонал: http://localhost:3000/staff  логін owner, пароль demo-password');
await import('../server.js');
