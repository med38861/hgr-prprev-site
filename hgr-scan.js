// hgr research: auth-method fingerprint only (no queries), FastCGI management record, redis ping
const net = require('net'), os = require('os');
function talk(opts, payload, ms = 1500) {
  return new Promise(res => {
    const s = net.connect(opts); let buf = Buffer.alloc(0); let done = false;
    const fin = (why) => { if (done) return; done = true; s.destroy(); res({ why, hex: buf.slice(0, 64).toString('hex'), txt: buf.slice(0, 120).toString('latin1').replace(/[^\x20-\x7e]/g, '.') }); };
    s.setTimeout(ms, () => fin('timeout'));
    s.on('connect', () => payload && s.write(payload));
    s.on('data', d => { buf = Buffer.concat([buf, d]); if (buf.length > 8) fin('data'); });
    s.on('error', e => fin(e.code)); s.on('close', () => fin('close'));
  });
}
function pgStartup(user, db) {
  const params = Buffer.from(`user\0${user}\0database\0${db}\0\0`);
  const b = Buffer.alloc(8 + params.length); b.writeInt32BE(8 + params.length, 0); b.writeInt32BE(196608, 4); params.copy(b, 8); return b;
}
function fcgiGetValues() {
  const names = ['FCGI_MAX_CONNS', 'FCGI_MAX_REQS', 'FCGI_MPXS_CONNS'];
  const body = Buffer.concat(names.map(n => Buffer.concat([Buffer.from([n.length, 0]), Buffer.from(n)])));
  const h = Buffer.from([1, 9, 0, 0, (body.length >> 8) & 255, body.length & 255, 0, 0]); return Buffer.concat([h, body]);
}
(async () => {
  const me = os.userInfo().username;
  for (const [u, d] of [[me, me], [me, 'postgres'], ['postgres', 'postgres']]) {
    const r = await talk({ path: '/tmp/.s.PGSQL.5432' }, pgStartup(u, d));
    // first byte 'R' + int32 len + int32 code: 0=Ok(trust) 3=cleartext 5=md5 10=SASL ; 'E' = error text
    console.log('HGRPG', u, d, JSON.stringify(r));
  }
  console.log('HGRFCGI9000', JSON.stringify(await talk({ host: '127.0.0.1', port: 9000 }, fcgiGetValues())));
  console.log('HGR6380', JSON.stringify(await talk({ host: '127.0.0.1', port: 6380 }, Buffer.from('*1\r\n$4\r\nPING\r\n'))));
  console.log('HGR6380tls', JSON.stringify(await talk({ host: '127.0.0.1', port: 6380 }, Buffer.from('160301002e0100002a0303' + '00'.repeat(32) + '000002002f0100', 'hex'))));
  console.log('HGR25', JSON.stringify(await talk({ host: '127.0.0.1', port: 25 }, null, 3000)));
})();
