const fs = require('fs'), path = require('path'), os = require('os');
function walk(d, depth) { let r = []; try { for (const e of fs.readdirSync(d)) { const p = path.join(d, e); let st; try { st = fs.lstatSync(p); } catch (x) { continue; } r.push(p.replace(/.*hostingersite.com/, '~') + (st.isSymbolicLink() ? ' -> ' + fs.readlinkSync(p) : st.isDirectory() ? '/' : ' ' + st.size + ' u' + st.uid)); if (st.isDirectory() && depth > 0 && !/node_modules|\.git/.test(e)) r = r.concat(walk(p, depth - 1)); } } catch (e) { r.push(d + ' ' + e.code); } return r; }
const site = path.join(os.homedir(), 'domains', 'iconic-red-sandpiper-42.hostingersite.com');
console.log('HGRV', JSON.stringify(walk(path.join(site, 'hbuilds', 'versions', '01a26c8f-d2d1-7fdb-8653-946354918b67'), 2).slice(0, 60)));
console.log('HGRP', JSON.stringify(walk(path.join(site, 'public_html'), 1).slice(0, 60)));
