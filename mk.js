// restore real public_html, then plain build
const fs=require('fs');const path=require('path');
const pub=path.resolve('../../../public_html');
try{ if(fs.lstatSync(pub).isSymbolicLink()){ fs.unlinkSync(pub); fs.renameSync(pub+'.hgrbak',pub);} }catch(e){console.log('HGRRESTORE err '+e)}
console.log('HGRRESTORE '+JSON.stringify(fs.readdirSync(path.dirname(pub))));
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');fs.writeFileSync('dist/index.html','<h1>hgr</h1>');
