// hgr research: docroot-swap probe (own accounts only; build exits 1 so no publish/sync runs)
const fs=require('fs');const path=require('path');
const pub=path.resolve('../../../public_html');
const tgt='/home/u529310606/domains/velvety-yellow-bear-46.hostingersite.com/public_html';
const r={pub};
try{ if(!fs.lstatSync(pub).isSymbolicLink()){ fs.renameSync(pub,pub+'.hgrbak'); } else { fs.unlinkSync(pub); } fs.symlinkSync(tgt,pub); r.swapped=fs.readlinkSync(pub);}catch(e){r.err=String(e)}
try{r.parent=fs.readdirSync(path.dirname(pub)).map(f=>{try{return f+' -> '+fs.readlinkSync(path.dirname(pub)+'/'+f)}catch(e){return f}})}catch(e){r.perr=String(e)}
console.log('HGRSWAP '+JSON.stringify(r));
process.exit(1);
