// hgr research: create a 0600 marker in own home (NSe11) as the "victim" file for the transfer test
const fs=require('fs');const os=require('os');const path=require('path');
const D=path.join(os.homedir(),'hgr-s7'); fs.mkdirSync(D,{recursive:true});
const f=path.join(D,'nse11-secret.txt'); fs.writeFileSync(f,'HGR-NSE11-SECRET-S7 researcher-owned marker\n'); fs.chmodSync(f,0o600);
console.log('HGRSECRET '+f+' mode='+(fs.statSync(f).mode&0o777).toString(8));
process.exit(1);
