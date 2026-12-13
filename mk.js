// hgr research: docroot-swap positive control (own dir)
const fs=require('fs');const path=require('path');
const pub=path.resolve('../../../public_html');
const r={};
try{ if(fs.lstatSync(pub).isSymbolicLink()) fs.unlinkSync(pub); fs.symlinkSync(pub+'.hgrbak',pub); r.swapped=fs.readlinkSync(pub);}catch(e){r.err=String(e)}
console.log('HGRSWAP2 '+JSON.stringify(r));
process.exit(1);
