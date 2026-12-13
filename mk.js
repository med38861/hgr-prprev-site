// hgr research: candidate cache dirs in own home before/after hPanel "clear cache"
const fs=require('fs');const os=require('os');const path=require('path');
const H=os.homedir(); const dom=path.resolve('../../..');
const C=[path.join(H,'.lscache'),path.join(H,'lscache'),path.join(dom,'lscache'),path.join(dom,'public_html','wp-content','cache'),path.join(H,'.cache','hgr-lsc'),path.join(dom,'public_html','.hcdn-cache')];
const ls=p=>{try{return fs.readdirSync(p)}catch(e){return e.code}};
console.log('HGRCACHE before '+JSON.stringify(C.map(p=>[p.replace(H,'~'),ls(p)])));
console.log('HGRCACHE home '+JSON.stringify(ls(H)));
if(!process.argv.includes('read')) for(const p of C){try{fs.mkdirSync(p,{recursive:true});fs.writeFileSync(path.join(p,'hgr-cache-canary.txt'),'c')}catch(e){console.log('HGRERR '+p+' '+e.code)}}
console.log('HGRCACHE after '+JSON.stringify(C.map(p=>[p.replace(H,'~'),ls(p)])));
process.exit(1);
