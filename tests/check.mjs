import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const {projects, profile, certificates} = vm.runInNewContext(fs.readFileSync(new URL('../assets/js/projects.js', import.meta.url),'utf8')+'\n;({projects, profile, certificates})');
assert.equal(projects.length,6);
assert.equal(new Set(projects.map(p=>p.id)).size,6);
for(const [filter,n] of [['all',6],['web',5],['mobile',1],['professional',3],['personal',3]]) assert.equal(projects.filter(p=>filter==='all'||p.type===filter||p.origin===filter).length,n);
for(const p of projects){
 for(const key of ['name','description','problem','solution','role','status']) assert.ok(p[key]);
 for(const l of p.links) assert.equal(new URL(l.url).protocol,'https:');
 for(const i of p.images) assert.ok(fs.existsSync(i.src)&&i.alt);
}
assert.equal(certificates.length,2);
if(profile.resume)assert.ok(fs.existsSync(profile.resume));
console.log('Dados: 6 projetos, filtros 6/5/1/3/3, campos e links válidos, 2 certificados.');
