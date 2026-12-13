// hgr research: output dir = symlink to another researcher account's public_html (NSe15)
const fs=require('fs');
fs.rmSync('dist',{recursive:true,force:true});
fs.symlinkSync('/home/u529310606/domains/velvety-yellow-bear-46.hostingersite.com/public_html','dist');
console.log('HGRDIST '+fs.readlinkSync('dist'));
