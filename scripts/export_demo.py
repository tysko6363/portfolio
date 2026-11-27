from pathlib import Path
import sys, json, hashlib
source=Path(sys.argv[1]).resolve()
sys.path.insert(0,str(source/'backend'))
from app.construction import run
from app.construction_examples import EXAMPLES
from fastapi.encoders import jsonable_encoder
from datetime import date
out=Path(__file__).resolve().parents[1]/'public/demo'
out.mkdir(parents=True,exist_ok=True)
cases=[]
for key in ['distance-to-plane','two-planes','sphere-section-chord']:
    statement,plan=EXAMPLES[key]
    result=jsonable_encoder(run(plan))
    data=json.dumps({'id':key,'statement':statement,'plan':plan.model_dump(mode='json'),'result':result},ensure_ascii=False,indent=2)
    (out/f'{key}.json').write_bytes(data.encode('utf-8'))
    cases.append({'id':key,'sha256':hashlib.sha256(data.encode()).hexdigest(),'steps':len(result['scene']['steps']),'checks':result['checks']})
(out/'provenance.json').write_text(json.dumps({'engine':'Engineering Graphics AI Tutor','mode':'precomputed-deterministic','generated':date.today().isoformat(),'source':'backend/app/construction.py + construction_examples.py','cases':cases},ensure_ascii=False,indent=2),encoding='utf-8')
print('Exported three real engine results.')
