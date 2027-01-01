const { app, BrowserWindow } = require('electron');
const path = require('node:path');
function createWindow(){const win=new BrowserWindow({width:1440,height:960,minWidth:900,minHeight:650,backgroundColor:'#f4f8f5',webPreferences:{contextIsolation:true,nodeIntegration:false}});win.loadFile(path.join(__dirname,'..','index.html'));}
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});