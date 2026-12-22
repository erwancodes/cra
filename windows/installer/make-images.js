'use strict';
// Draws the app's icon (assets/icon.png) and the installer's side picture (assets/installer-side.bmp,
// a 24-bit BMP of 164 x 314 for NSIS). Run: npx electron installer/make-images.js
// Then: convert assets/icon.png -define icon:auto-resize=256,128,64,48,32,16 assets/icon.ico
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');

const ASSETS = path.join(__dirname, '..', 'assets');
// The strand at low tide: the sea draws back from the sand and leaves a line of foam.
const ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E4F5C"/><stop offset="1" stop-color="#2FA6A0"/></linearGradient>
  <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DDB0"/><stop offset="1" stop-color="#E9BF85"/></linearGradient>
  <clipPath id="c"><rect width="64" height="64" rx="14.3"/></clipPath></defs>
  <g clip-path="url(#c)"><rect width="64" height="64" fill="url(#sea)"/>
  <circle cx="44" cy="17" r="7" fill="#FFE9BF"/>
  <path d="M-2 40C8 30 17 30 26 37S46 48 66 33V66H-2Z" fill="#fff"/>
  <path d="M-2 46C8 36 17 36 26 43S46 54 66 39V66H-2Z" fill="url(#sand)"/></g></svg>`;
const SIDE = `<body style="margin:0;width:164px;height:314px;background:linear-gradient(#0E4F5C,#2FA6A0);text-align:center;font:600 24px 'Segoe UI',system-ui,sans-serif;color:#fff">
  <div style="width:88px;margin:0 auto;padding:84px 0 14px">${ICON}</div>Estran</body>`;

async function shot(html, width, height) {
  const w = new BrowserWindow({ width, height, useContentSize: true, show: false, frame: false, transparent: true, webPreferences: { offscreen: true } });
  await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent('<!doctype html>' + html));
  await new Promise((r) => setTimeout(r, 500));
  const image = await w.webContents.capturePage();
  w.destroy();
  return image;
}

function bmp24(image) {
  const { width, height } = image.getSize();
  const from = image.toBitmap(); // BGRA, top row first
  const row = Math.ceil((width * 3) / 4) * 4;
  const out = Buffer.alloc(54 + row * height);
  out.write('BM'); out.writeUInt32LE(out.length, 2); out.writeUInt32LE(54, 10); out.writeUInt32LE(40, 14);
  out.writeInt32LE(width, 18); out.writeInt32LE(height, 22); out.writeUInt16LE(1, 26); out.writeUInt16LE(24, 28); out.writeUInt32LE(row * height, 34);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) from.copy(out, 54 + (height - 1 - y) * row + x * 3, (y * width + x) * 4, (y * width + x) * 4 + 3);
  return out;
}

app.commandLine.appendSwitch('force-device-scale-factor', '1');
app.on('window-all-closed', () => {});
app.whenReady().then(async () => {
  fs.writeFileSync(path.join(ASSETS, 'icon.png'), (await shot(`<body style="margin:0">${ICON.replace('<svg ', '<svg width="512" height="512" style="display:block" ')}</body>`, 512, 512)).toPNG());
  fs.writeFileSync(path.join(ASSETS, 'installer-side.bmp'), bmp24(await shot(SIDE, 164, 314)));
  app.quit();
});
