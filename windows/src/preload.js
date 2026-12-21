'use strict';
// The bridge for Cra's own pages (sidebar, command bar, Little Window bar). Web pages never get it.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('cra', {
  cmd: (name, ...args) => ipcRenderer.invoke('cra:cmd', name, ...args),
  on: (channel, fn) => {
    const ok = ['state', 'commandbar', 'rename', 'toast', 'find', 'panel', 'little'];
    if (!ok.includes(channel)) return;
    ipcRenderer.on('cra:' + channel, (_e, payload) => fn(payload));
  },
  platform: process.platform,
});
