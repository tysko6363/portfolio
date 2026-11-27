import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const root=new URL('../public/demo/',import.meta.url);
const load=async name=>JSON.parse(await readFile(new URL(name+'.json',root),'utf8'));
test('exported engine outputs match provenance and contain finite projections',async()=>{
  const manifest=await load('provenance');
  for(const entry of manifest.cases){
    const raw=await readFile(new URL(entry.id+'.json',root));
    assert.equal(createHash('sha256').update(raw).digest('hex'),entry.sha256);
    const {result}=JSON.parse(raw);
    assert.equal(result.scene.steps.length,entry.steps);
    for(const step of result.scene.steps){
      assert.deepEqual(step.views.map(v=>v.id).sort(),['front','right','top']);
      for(const v of step.views)for(const p of [...v.marks.map(m=>m.at),...v.strokes.flatMap(s=>s.points)]){
        assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));
      }
    }
  }
});
test('reference cases agree with independent elementary geometry',async()=>{
  const a=(await load('distance-to-plane')).result.outputs;
  assert.deepEqual(a.H.exact,['3','2','1']);
  assert.equal(a.L.exact,String(Math.abs((2+8)/2-1)));
  const b=(await load('two-planes')).result.outputs;
  assert.deepEqual(b.H.exact,['2','3','7']);
  const s=(await load('sphere-section-chord')).result.outputs;
  const radius=Math.sqrt(5**2-3**2);
  assert.equal(s.CR.exact,String(radius));
  assert.equal(s.D.exact,String(2*radius));
});
