const fs = require('fs'), net = require('net');
for (const f of ['/tmp', '/tmp/.s.PGSQL.5432', '/tmp/mysql.sock', '/tmp/.s.PGSQL.5432.lock']) {
  try { const s = fs.lstatSync(f); console.log('HGRSTAT', f, s.uid, s.gid, (s.mode & 0o170000).toString(8), (s.mode & 0o777).toString(8), s.mtime.toISOString()); } catch (e) { console.log('HGRSTAT', f, e.code); }
}
try { console.log('HGRLS', JSON.stringify(fs.readdirSync('/tmp'))); } catch (e) { console.log('HGRLS', e.code); }
try { console.log('HGRLOCK', fs.readFileSync('/tmp/.s.PGSQL.5432.lock', 'utf8').slice(0, 200)); } catch (e) { console.log('HGRLOCK', e.code); }
const s = net.connect({ path: '/tmp/mysql.sock' }); s.setTimeout(1500, () => { console.log('HGRMYSQLSOCK timeout'); s.destroy(); });
s.on('data', d => { console.log('HGRMYSQLSOCK', d.slice(5, 40).toString('latin1').replace(/[^\x20-\x7e]/g, '.')); s.destroy(); }); s.on('error', e => console.log('HGRMYSQLSOCK', e.code));
