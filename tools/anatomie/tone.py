"""Körper für helle Hintergründe: graue Flächen dunkler und wärmer, rote Muskeln kräftiger, Schatten weicher."""
import numpy as np
from PIL import Image
def tone(im):
    a=np.asarray(im.convert('RGBA')).astype(float);c=a[...,:3]/255;al=a[...,3:]/255
    mx=c.max(2,keepdims=True);mn=c.min(2,keepdims=True);warm=np.clip((c[...,:1]-c[...,2:])/.22,0,1)
    L=(c*[.3,.59,.11]).sum(2,keepdims=True)
    g=np.clip(L,0,1)**1.12*.83*np.array([1.0,.975,.95])
    col=np.clip(c,0,1)**1.15*np.array([1,.92,.88])
    o=g*(1-warm)+col*warm
    ger=np.clip((c[...,2:]-c[...,:1]-.075)/.05,0,1)      # bläulich = Gerät, wird sandfarben
    o=o*(1-ger)+np.clip(L*1.25+.12,0,.9)*np.array([.93,.80,.66])*ger
    sh=np.clip((.999-al)/.02,0,1)*(mx<.25)          # halb durchsichtig und dunkel = Schatten
    o=o*(1-sh)+np.array([.36,.27,.2])*sh;al=al*(1-sh*.62)
    return Image.fromarray((np.concatenate([o,al],2)*255).round().clip(0,255).astype('u1'),'RGBA')
