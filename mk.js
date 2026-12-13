const fs=require('fs');fs.rmSync('dist',{recursive:true,force:true});fs.rmSync('realout',{recursive:true,force:true});fs.mkdirSync('dist');fs.writeFileSync('dist/index.html','<h1>hgr</h1>');
