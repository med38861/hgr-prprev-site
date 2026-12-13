// hgr research: call rest-hosting with OWN ~/.api_token from the hosting server (like the WP plugin), own vs other researcher domain
const fs=require('fs');const os=require('os');const path=require('path');
const tok=fs.readFileSync(path.join(os.homedir(),'.api_token'),'utf8').trim();
const D11='iconic-red-sandpiper-42.hostingersite.com', D15='velvety-yellow-bear-46.hostingersite.com';
const call=async(lab,method,p,dom,body,t=tok)=>{try{const r=await fetch('https://rest-hosting.hostinger.com'+p,{method,headers:{'X-Hpanel-Order-Token':t,'X-Hpanel-Domain':dom,'Accept':'application/json','Content-Type':'application/json','User-Agent':'WordPress/6.8; https://'+dom},body:body?JSON.stringify(body):undefined});const tx=await r.text();console.log('HGRTOKR '+lab+' '+r.status+' '+tx.slice(0,400).replace(/\n/g,' '))}catch(e){console.log('HGRTOKR '+lab+' ERR '+e)}};
(async()=>{
 await call('inst-own','GET','/api/v1/installations?domain='+D11,D11);
 await call('inst-cross','GET','/api/v1/installations?domain='+D15,D15);
 await call('inst-bad','GET','/api/v1/installations?domain='+D11,D11,null,'0'.repeat(40));
 await call('ev-own','POST','/api/v1/events/trigger',D11,{event:{name:'hgr.test',params:{}}});
 await call('ev-cross','POST','/api/v1/events/trigger',D15,{event:{name:'hgr.test',params:{}}});
 await call('ev-bad','POST','/api/v1/events/trigger',D11,{event:{name:'hgr.test',params:{}}},'0'.repeat(40));
 process.exit(1);
})();
