import torch, json, math, sys
torch.manual_seed(0)
K=24
# activations of this input (bar heights) and tail-model sensitivities
a=[0.18,0.10,0.95,0.22,0.55,0.12,0.75,0.08,0.38,0.90,0.15,0.25,0.42,0.06,0.20,0.85,0.11,0.60,0.30,0.50,0.80,0.14,0.34,0.09]
w=[0.12,-0.10,0.02,0.08,1.40,0.15,0.00,-0.12,0.00,-0.05,0.10,-0.15,-1.30,0.05,0.18,0.03,-0.08,1.00,0.10,0.00,0.00,0.12,0.00,0.08]
R1,R2,U=6,19,1.0          # redundant pair: either one carries the signal
C1,C2,V=8,22,9.0          # complementary pair: only useful together
B=-1.6
EPS=0.06                   # SAE reconstruction error (all gates open != original exactly)
a=torch.tensor(a); w=torch.tensor(w)
def logit(z):
    x=a*z
    return B+(w*x).sum(-1)+U*torch.tanh(3*(x[...,R1]+x[...,R2]))+V*x[...,C1]*x[...,C2]
y=float(logit(torch.ones(K)))+EPS
beta,gamma,zeta=2/3,-0.1,1.1
def det(la): return torch.clamp(torch.sigmoid(la)*(zeta-gamma)+gamma,0,1)
def run(lam,steps=750,lr=0.05,every=5,S=8):
    torch.manual_seed(1)
    la=torch.full((K,),3.0,requires_grad=True)
    opt=torch.optim.Adam([la],lr=lr); frames=[]
    for t in range(steps+1):
        if t%every==0:
            with torch.no_grad():
                zh=det(la); frames.append(dict(t=t,z=[round(float(v),3) for v in zh],
                    yh=round(float(logit(zh)),4), l0=round(float(torch.sigmoid(la-beta*math.log(-gamma/zeta)).sum()),2)))
        if t==steps: break
        u=torch.rand(S,K).clamp(1e-6,1-1e-6)
        s=torch.sigmoid((torch.log(u)-torch.log(1-u)+la)/beta)
        z=torch.clamp(s*(zeta-gamma)+gamma,0,1)
        loss=((logit(z)-y)**2).mean()+lam*torch.sigmoid(la-beta*math.log(-gamma/zeta)).sum()
        opt.zero_grad(); loss.backward(); opt.step()
    zb=(det(la)>0.5).float()
    return frames, zb
sig=lambda v:1/(1+math.exp(-v))
print('y logit',round(y,3),'p',round(sig(y),3),' no-feature p',round(sig(B),3))
for lam in [float(v) for v in sys.argv[1:]]:
    fr,zb=run(lam); ks=[i for i in range(K) if zb[i]>0]
    yk=float(logit(zb)); top=sorted(range(K),key=lambda i:-a[i])[:len(ks)]
    zt=torch.zeros(K); zt[top]=1
    print(f'lam {lam}: K*={ks} |K*|={len(ks)} p*={sig(yk):.3f} |dlogit|={abs(yk-y):.3f}  top-act {top} p={sig(float(logit(zt))):.3f} |d|={abs(float(logit(zt))-y):.3f}  l0 end {fr[-1]["l0"]}')
