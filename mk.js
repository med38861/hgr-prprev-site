// hgr research: output dir = symlink (own control)
const fs=require('fs');
fs.rmSync('dist',{recursive:true,force:true});fs.rmSync('realout',{recursive:true,force:true});
fs.mkdirSync('realout');fs.writeFileSync('realout/index.html','<h1>hgr realout via dist symlink</h1>');
fs.symlinkSync('realout','dist');
console.log('HGRDIST '+fs.readlinkSync('dist'));
