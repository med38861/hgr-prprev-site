// hgr research: symlink publish probe 2 (own accounts only)
const fs=require('fs');const path=require('path');
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');fs.mkdirSync('dist/sub');
fs.writeFileSync('dist/index.html','<h1>hgr symlink probe 2</h1>');
fs.writeFileSync('dist/hgr-own.txt','HGR-OWN-MARKER-S7B');
const L={'l_rel.txt':'hgr-own.txt','sub/l_relup.txt':'../hgr-own.txt','l_abs_own_dist.txt':path.resolve('dist/hgr-own.txt'),'l_rel_escape.txt':'../package.json','l_x_rel.txt':'../../../../../../../../home/u529310606/domains/velvety-yellow-bear-46.hostingersite.com/public_html/index.php'};
for(const [k,v] of Object.entries(L)){try{fs.symlinkSync(v,'dist/'+k)}catch(e){console.log('HGRERR',k,e.code)}}
const pub=path.resolve('../../../public_html');
let info={};try{info.pub=fs.lstatSync(pub).isSymbolicLink()?('link->'+fs.readlinkSync(pub)):'dir';info.ls=fs.readdirSync(pub).map(f=>{try{return f+' -> '+fs.readlinkSync(pub+'/'+f)}catch(e){return f}})}catch(e){info.err=String(e)}
console.log('HGRPUB '+JSON.stringify(info));
console.log('HGRDONE '+JSON.stringify(fs.readdirSync('dist')));
