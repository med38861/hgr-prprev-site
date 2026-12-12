// hgr research: local service exposure check from own build (read-only, connect + banner only)
const net = require('net'), os = require('os'), fs = require('fs');
const ports = [21,22,25,53,80,110,143,443,465,587,993,995,2082,2083,2086,2087,2222,3000,3306,5432,5672,6379,6380,7000,7080,7081,8080,8081,8088,8443,8888,9000,9090,9200,9300,11211,11212,15672,27017,2375,2376,10250,4369,5000,8000,8090,8500];
function probe(host, port) {
  return new Promise(res => {
    const s = net.connect({ host, port, timeout: 800 });
    let out = '';
    s.on('connect', () => { if (port === 6379 || port === 6380) s.write('PING\r\n'); else if (port === 11211 || port === 11212) s.write('version\r\n'); });
    s.on('data', d => { out += d.toString('latin1'); s.destroy(); });
    s.on('timeout', () => { s.destroy(); res([port, out ? 'open' : 'open/timeout', out.slice(0, 60).replace(/\s+/g, ' ')]); });
    s.on('error', e => res([port, e.code]));
    s.on('close', () => res([port, 'open', out.slice(0, 60).replace(/\s+/g, ' ')]));
  });
}
(async () => {
  console.log('HGRSCAN id', os.userInfo().username, process.getuid(), os.hostname());
  console.log('HGRSCAN ifaces', JSON.stringify(Object.fromEntries(Object.entries(os.networkInterfaces()).map(([k, v]) => [k, v.map(a => a.address)]))));
  for (const host of ['127.0.0.1']) {
    const r = await Promise.all(ports.map(p => probe(host, p)));
    console.log('HGRSCAN', host, JSON.stringify(r.filter(x => x[1] !== 'ECONNREFUSED')));
  }
  for (const d of ['/tmp', '/var/run', '/run', '/var/lib/mysql', '/var/run/redis', '/var/run/memcached', '/var/lsmcd', '/tmp/lshttpd']) {
    try { const e = fs.readdirSync(d); console.log('HGRSCAN dir', d, e.length, JSON.stringify(e.slice(0, 40))); } catch (e) { console.log('HGRSCAN dir', d, e.code); }
  }
})();
