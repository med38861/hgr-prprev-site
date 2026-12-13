// hgr research: fix-ownership positive control on own files (modes)
const fs=require('fs');const os=require('os');const path=require('path');
const D=path.join(os.homedir(),'hgr-s7'); const pub=path.resolve('../../../public_html');
const st=p=>{try{const s=fs.lstatSync(p);return p.replace(os.homedir(),'~')+' uid='+s.uid+' mode='+(s.mode&0o7777).toString(8)+(s.isSymbolicLink()?' link':'')}catch(e){return p+' '+e.code}};
const files=[path.join(D,'own.txt'),path.join(D,'own600.txt'),path.join(D,'own777.txt'),path.join(pub,'pub600.txt'),path.join(pub,'pub777.txt'),path.join(D,'l_file'),path.join(D,'l_dir')];
console.log('HGRBEFORE '+JSON.stringify(files.map(st)));
if(process.env.HGR_SET!=='0'){
  for(const [f,m] of [[path.join(D,'own600.txt'),0o600],[path.join(D,'own777.txt'),0o777],[path.join(pub,'pub600.txt'),0o600],[path.join(pub,'pub777.txt'),0o777]]){ if(!fs.existsSync(f)){fs.writeFileSync(f,'x'); fs.chmodSync(f,m);} }
}
console.log('HGRAFTER '+JSON.stringify(files.map(st)));
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');fs.writeFileSync('dist/index.html','<h1>hgr</h1>');
// rev2
