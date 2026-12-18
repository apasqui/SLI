import json, importlib.util, sys, math, torch
sys.argv=['toy.py']
spec=importlib.util.spec_from_file_location('toy', __file__.replace('sli_demo_export.py','sli_demo_toy.py')); toy=importlib.util.module_from_spec(spec); spec.loader.exec_module(toy)
out={'a':[round(float(v),3) for v in toy.a],'w':[round(float(v),3) for v in toy.w],
     'R':[toy.R1,toy.R2,toy.U],'C':[toy.C1,toy.C2,toy.V],'B':toy.B,'eps':toy.EPS,'runs':{}}
for name,lam in [('low',0.01),('mid',0.06),('high',0.2)]:
    fr,zb=toy.run(lam,every=10)
    out['runs'][name]={'lam':lam,'steps':750,
        'z':[[int(round(v*100)) for v in f['z']] for f in fr],
        'l0':[f['l0'] for f in fr],
        'k':[i for i in range(toy.K) if zb[i]>0]}
    print(name,lam,out['runs'][name]['k'],len(fr))
open('sli_demo_data.json','w').write(json.dumps(out,separators=(',',':')))
