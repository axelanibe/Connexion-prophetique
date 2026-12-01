((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FL:function FL(){},TR:function TR(d){this.$ti=d},aXq:function aXq(d){this.a=d},aXr:function aXr(d,e){this.a=d
this.b=e},
c37(d){var x
B.bLp()
if(d.length===0)return
x=A.bG(new B.bM2(d))
self.window.addEventListener("beforeunload",x)
$.bSx=new B.bM1(x)},
bLp(){var x=$.bSx
if(x!=null)x.$0()
$.bSx=null},
bM2:function bM2(d){this.a=d},
bM1:function bM1(d){this.a=d},
avC(d){var x,w,v=new B.avD(),u=J.Y(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.av(u.h(d,"appele_id"))
A.av(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avB(t,x,w)},
bRa(d){var x,w,v,u=J.Y(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mq(t,y.N,y.z):C.aD
if(u.h(d,"cree_le")!=null)A.bY(J.p(u.h(d,"cree_le")))
return new B.IB(s,x,w,v)},
caJ(d){var x,w,v,u,t,s,r=J.Y(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a2_
x=A.a([],y.t)
for(r=J.a9(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mq(s,u,t))}return new B.a51(x)},
c3X(d){var x=J.Y(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nE(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.an9(w,v)},
coV(d){var x,w,v=J.Y(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anc(u,A.jo(w)?w:null,v)},
avB:function avB(d,e,f){this.a=d
this.c=e
this.w=f},
avD:function avD(){},
IB:function IB(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a51:function a51(d){this.a=d},
at9(d){return B.cpN(d)},
cpN(d){var x=0,w=A.i(y.y),v
var $async$at9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$at9,w)},
bWM(d,e,f,g,h,i,j,k,l,m){return new B.vv(f,m,h,l,i,d,j,k,e,g,null)},
c0n(d,e,f,g,h,i,j,k,l,m,n){return new B.ah7(e,g,f,d,n,k,j,i,h,l,m,null)},
c2a(d,e){var x=null
return new A.O(C.mV,A.j(d.toUpperCase(),x,2,C.U,x,x,A.bc(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.L,x,x,!0,x,1.2,x,x,x,x,x,x),C.aa,x,x),x)},
vv:function vv(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.as=m
_.a=n},
X4:function X4(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=null
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=!1
_.ay=!0
_.ch=null
_.CW=e
_.dy=_.dx=_.db=_.cy=_.cx=null
_.fr=$
_.fx=!1
_.fy=null
_.id=_.go=!1
_.c=_.a=null},
b8s:function b8s(d){this.a=d},
b8r:function b8r(){},
b8e:function b8e(d){this.a=d},
b8f:function b8f(d){this.a=d},
b8d:function b8d(d){this.a=d},
b8g:function b8g(d){this.a=d},
b8h:function b8h(){},
b8i:function b8i(d){this.a=d},
b8c:function b8c(d,e){this.a=d
this.b=e},
b8j:function b8j(){},
b8k:function b8k(d){this.a=d},
b7S:function b7S(d){this.a=d},
b7V:function b7V(d){this.a=d},
b7W:function b7W(d){this.a=d},
b7X:function b7X(d){this.a=d},
b7U:function b7U(d){this.a=d},
b7Y:function b7Y(d){this.a=d},
b7Z:function b7Z(d){this.a=d},
b8_:function b8_(d){this.a=d},
b7T:function b7T(d,e){this.a=d
this.b=e},
b80:function b80(){},
b81:function b81(d){this.a=d},
b8m:function b8m(d){this.a=d},
b8n:function b8n(d){this.a=d},
b8o:function b8o(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8b:function b8b(d){this.a=d},
b88:function b88(d,e){this.a=d
this.b=e},
b89:function b89(d){this.a=d},
b8a:function b8a(d){this.a=d},
b8l:function b8l(){},
b7O:function b7O(d,e){this.a=d
this.b=e},
b7M:function b7M(d,e){this.a=d
this.b=e},
b7N:function b7N(d,e){this.a=d
this.b=e},
b7R:function b7R(d){this.a=d},
b7L:function b7L(d){this.a=d},
b7J:function b7J(d){this.a=d},
b7K:function b7K(d,e){this.a=d
this.b=e},
b7P:function b7P(){},
b7Q:function b7Q(){},
b83:function b83(d){this.a=d},
b84:function b84(d){this.a=d},
b85:function b85(d){this.a=d},
b86:function b86(d){this.a=d},
b82:function b82(d){this.a=d},
b87:function b87(d){this.a=d},
b8q:function b8q(d){this.a=d},
ah7:function ah7(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.a=o},
W0:function W0(d,e){this.c=d
this.a=e},
xS:function xS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
KP:function KP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alW:function alW(d,e){var _=this
_.d=$
_.dN$=d
_.b7$=e
_.c=_.a=null},
bzy:function bzy(d,e){this.a=d
this.b=e},
a21:function a21(){},
csw(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a9(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.c.bk(j,"video/"))m=C.c.c2(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bi(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bi(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bi(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bi(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bi(k.h(0,"jitter"))
if(r==null)r=d
i=A.bi(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bi(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.o(k.h(0,"state"),"succeeded")){i=A.bi(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bi(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bi(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.U(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c3g(d){var x=new B.bMt(),w=J.Y(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.aJ(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bMt:function bMt(){},
aWh:function aWh(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWj:function aWj(d){this.a=d},
aWk:function aWk(d){this.a=d},
aWl:function aWl(d){this.a=d},
aWi:function aWi(d){this.a=d},
a4I:function a4I(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
ayN:function ayN(d){this.a=d},
ayO:function ayO(d){this.a=d},
c3w(d){var x=y.U,w=A.J(new A.ak(A.a(d.split(" "),y.s),new B.bMV(),x),!0,x.i("t.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bMV:function bMV(){},
a8q:function a8q(){this.a=null},
aRc:function aRc(){},
om:function om(d,e){this.e=d
this.b=e},
aMB:function aMB(d){this.a=d},
aMC:function aMC(d){this.a=d},
bQp(d){var x=new B.a8Z(d)
x.aEY(d)
return x},
a8Z:function a8Z(d){this.d=d
this.c=null},
aMy:function aMy(d){this.a=d},
aMz:function aMz(d){this.a=d},
aMA:function aMA(d){this.a=d},
Q6:function Q6(){},
aMn:function aMn(){},
aMo:function aMo(){},
aMp:function aMp(d){this.a=d},
aMm:function aMm(d){this.a=d},
cg_(d,e){var x=y.N
x=new B.aaZ(d,e,A.D(x,y.E),A.D(x,y.z))
x.aF7(d,e)
return x},
aaZ:function aaZ(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRe:function aRe(d){this.a=d},
aRf:function aRf(d){this.a=d},
aRg:function aRg(d){this.a=d},
aRh:function aRh(d){this.a=d},
aRi:function aRi(d){this.a=d},
aRj:function aRj(d){this.a=d},
aRk:function aRk(d){this.a=d},
aRl:function aRl(d){this.a=d},
aRd:function aRd(d){this.a=d},
aRm:function aRm(d){this.a=d},
cg2(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d0(x,A.a4(x).i("d0<1,as>"))
x=J.dG(x,new B.aRq(),y.W)
return A.J(x,!0,x.$ti.i("aB.E"))},
cg1(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aRp(w))
return w},
cg0(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aRo(w))
return w},
aRq:function aRq(){},
aRp:function aRp(d){this.a=d},
aRo:function aRo(d){this.a=d},
ab0:function ab0(d){this.a=d},
aRr:function aRr(){},
bR_:function bR_(d){this.a=d},
cr0(){return C.b.lL(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bN2())!==-1},
bN2:function bN2(){},
bZn(){var x=A.a([],y.d),w=$.bZo
$.bZo=w+1
return new B.Sf(w,x,D.aBX,$.ad())},
Sf:function Sf(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aRx:function aRx(d){this.a=d},
aRt:function aRt(d){this.a=d},
aRu:function aRu(d){this.a=d},
aRv:function aRv(d){this.a=d},
aRw:function aRw(){},
bR0(d,e,f){return new B.Sh(d,f,e,null)},
Sh:function Sh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Si:function Si(){this.c=this.a=null},
aRy:function aRy(){},
aRA:function aRA(d){this.a=d},
aRz:function aRz(d){this.a=d},
bXn(d,e,f,g){var x,w={}
w.a=d
x=new B.a77(g.i("a77<0>"))
x.aEG(e,f,w,g)
return x},
a77:function a77(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aFQ:function aFQ(d,e){this.a=d
this.b=e},
aFP:function aFP(d){this.a=d},
XI:function XI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bbr:function bbr(){},
adu:function adu(d){this.b=this.a=$
this.$ti=d},
adv:function adv(){},
bP9(d,e){return B.c9N(d,e)},
c9N(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bP9=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Xh("ws")&&!d.Xh("wss"))throw A.k(A.fr(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yS(r,A.is(null,null,null,!1,y.D))
u=new A.ax($.aC,y.cF)
p=new A.b7(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hz(new B.Jw("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p5(r,"open",!1,y.C).gT(0).bh(0,new B.axJ(p,q),y.H)
t=y.C
s=y.H
new A.p5(r,"error",!1,t).gT(0).bh(0,new B.axK(p,q),s)
A.hm(r,"message",new B.axL(q),!1,y.m)
new A.p5(r,"close",!1,t).gT(0).bh(0,new B.axM(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bP9,w)},
yS:function yS(d,e){this.a=d
this.b=e},
axJ:function axJ(d,e){this.a=d
this.b=e},
axK:function axK(d,e){this.a=d
this.b=e},
axL:function axL(d){this.a=d},
axM:function axM(d,e){this.a=d
this.b=e},
bRE(){return new B.Jv("Connection Closed")},
u4:function u4(){},
J1:function J1(d){this.a=d},
EM:function EM(d){this.a=d},
Fb:function Fb(d,e){this.a=d
this.b=e},
Jw:function Jw(d){this.a=d},
Jv:function Jv(d){this.a=d},
c9d(d){var x=null,w=$.aC,v=new B.adu(y.Z),u=y.X,t=A.is(x,x,x,!0,u),s=A.is(x,x,x,!0,u)
v.a=B.bXn(new A.cY(s,A.v(s).i("cY<1>")),new A.Li(t),!0,u)
v.b=B.bXn(new A.cY(t,A.v(t).i("cY<1>")),new A.Li(s),!1,u)
v=new B.auh(new A.b7(new A.ax(w,y.d4),y.w),v)
v.aEq(d)
return v},
auh:function auh(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aul:function aul(d){this.a=d},
aui:function aui(d){this.a=d},
auj:function auj(d){this.a=d},
auk:function auk(d,e){this.a=d
this.b=e},
aum:function aum(d){this.a=d},
ar6:function ar6(d,e){this.b=d
this.a=e},
af1:function af1(d){this.a=d},
cqC(d){switch(d){case"new":return D.aBK
case"checking":return D.aBL
case"connected":return D.aBN
case"completed":return D.aBM
case"failed":return D.OP
case"disconnected":return D.aBP
case"closed":return D.OQ
case"count":return D.aBO}return D.OQ},
cqD(d){switch(d){case"new":return D.OR
case"gathering":return D.aBQ
case"complete":return D.aBR}return D.OR},
csL(d){switch(d){case"stable":return D.aBS
case"have-local-offer":return D.aBT
case"have-local-pranswer":return D.aBV
case"have-remote-offer":return D.aBU
case"have-remote-pranswer":return D.aBW
case"closed":return D.P_}return D.P_},
csk(d){switch(d){case"new":return D.OU
case"connecting":return D.OV
case"connected":return D.OW
case"closed":return D.v1
case"disconnected":return D.OT
case"failed":return D.OS}return D.v1},
c4k(d){if(d==null)return null
return $.ct8.h(0,d)},
wX:function wX(d,e){this.a=d
this.b=e},
Sb:function Sb(d,e){this.a=d
this.b=e},
wV:function wV(d,e){this.a=d
this.b=e},
n8:function n8(d,e){this.a=d
this.b=e},
ab1:function ab1(d,e){this.a=d
this.b=e},
wW:function wW(d,e){this.a=d
this.b=e},
aRb:function aRb(){},
Q7:function Q7(){},
GZ:function GZ(){},
aMl:function aMl(){},
HT:function HT(d,e,f){this.a=d
this.b=e
this.c=f},
Sc:function Sc(){},
bQZ:function bQZ(){},
ab_:function ab_(){},
HU:function HU(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
HS:function HS(){},
aRn:function aRn(d){this.d=d},
Sd:function Sd(){},
aRs:function aRs(){},
BS:function BS(d,e){this.a=d
this.b=e},
Uf:function Uf(d,e){this.b=d
this.d=e},
Se:function Se(d,e){this.b=d
this.c=e},
Sg:function Sg(d,e,f){this.a=d
this.b=e
this.c=f},
bSQ(){var x=0,w=A.i(y.H),v
var $async$bSQ=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bSQ,w)},
bQ3(d){var x=0,w=A.i(y.y)
var $async$bQ3=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.k("The is not a video track => "+d.j(0))
throw A.k("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bQ3,w)},
a9i(d){var x=0,w=A.i(y.H),v
var $async$a9i=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b0S("enableSpeakerphone",A.U(["enable",d],y.N,v),v,v),$async$a9i)
case 2:return A.f(null,w)}})
return A.h($async$a9i,w)},
aOn(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aOn=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mq(y.f.a(A.E9(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.b(e.TY(0,u),$async$aOn)
case 5:case 4:v=A.dm(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aOn,w)},
b0S(d,e,f,g){return B.cjr(d,e,f,g,f.i("0?"))},
cjr(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b0S=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b0R(),$async$b0S)
case 3:v=D.Kn.ca(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b0S,w)},
b0R(){var x=0,w=A.i(y.H),v,u
var $async$b0R=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c0c?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.Kn.ca("initialize",A.U(["options",A.D(v,u)],v,u),!1,y.H),$async$b0R)
case 4:$.c0c=!0
case 3:return A.f(null,w)}})
return A.h($async$b0R,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[5],B)
D=c[8]
B.FL.prototype={
E(d,e){this.a.E(0,e)},
dR(d,e){this.a.dR(d,e)},
az(d){return this.a.az(0)},
$iea:1}
B.TR.prototype={
km(d){var x=A.ct("subscription"),w=A.is(new B.aXq(x),null,null,!0,this.$ti.y[1])
x.b=d.hV(new B.aXr(this,w),w.gpK(w),w.grd())
return new A.cY(w,A.v(w).i("cY<1>"))}}
B.avB.prototype={}
B.IB.prototype={}
B.a51.prototype={}
B.vv.prototype={
R(){return new B.X4(A.b2(y.N),C.Q)}}
B.X4.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWh(B.bZn(),B.bZn())
o.d!==$&&A.aN()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4I(new A.di(n,n,y.g),new A.di(n,n,y.n))
o.e!==$&&A.aN()
o.e=v
x.ch=new B.b8s(o)
o.fx=!0
u=new B.a8q()
o.fr!==$&&A.aN()
o.fr=u
t=w.x
if(t!=null){s=$.jr()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jr()
s=o.r
r=w.e
p=w.d
t.bfk(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Pf()
return}if(x.f)u.rR("assets/audio/tonalite-appel.wav")
o.qP()},
m(){var x=this,w=x.cx
if(w!=null)w.Y(0)
w=x.cy
if(w!=null)w.Y(0)
w=x.db
if(w!=null)w.Y(0)
w=x.dx
if(w!=null)w.Y(0)
w=x.dy
if(w!=null)w.Y(0)
w=x.fr
w===$&&A.c()
w.dZ()
if(x.fx)w.h1()
w=$.jr()
if(!(w.r&&w.a===x.r&&!x.y)){B.bLp()
w=x.d
w===$&&A.c()
w.h1()
w=x.e
w===$&&A.c()
w.Kv()}x.a5()},
Pf(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Pf=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aS()
s.w=o.gM4()
o=$.jr()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aT(o,0,!1).eW(n)}B.c37(s.r)
u=4
s.a.toString
o=$.aS()
x=7
return A.b(o.c6("/messagerie/appels/"+s.r+"/signaux"),$async$Pf)
case 7:r=e
for(o=J.a9(r),n=s.f;o.u();){q=o.gH(o)
p=B.bRa(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lA(A.m("Appel termin\xe9"))
x=1
break $async$outer}}u=2
x=6
break
case 4:u=3
l=t
x=6
break
case 3:x=2
break
case 6:o=s.c!=null
if(!o||s.y){x=1
break}n=s.d
n===$&&A.c()
n.f=new B.b8e(s)
n.r=new B.b8f(s)
n.w=new B.b8g(s)
s.z=!0
if(o)s.p(new B.b8h())
s.db=A.jP(C.cx,new B.b8i(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.c6(n,A.v(n).i("c6<1>")).dd(s.gamN())
o=o.w
s.dy=new A.c6(o,A.v(o).i("c6<1>")).dd(new B.b8j())
s.cx=A.jP(C.eJ,new B.b8k(s))
s.ww()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Pf,w)},
aLQ(){var x=this.cy
if(x!=null)x.Y(0)
this.cy=A.d8(C.dR,new B.b7S(this))},
qP(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qP=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qP)
case 10:r=a0
j=s.r=B.avC(r).a
x=8
break
case 9:i=$.aS()
x=11
return A.b(i.CP(j.c),$async$qP)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jr()
i.bf4(j)
B.c37(s.r)
if(s.a.f)i.Vg()
q=B.avC(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lA(A.m("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aS()
s.w=j.gM4()
f="ice"
s.a.toString
j=$.aS()
p=j.W6()
o=s.Hh()
x=12
return A.b(p,$async$qP)
case 12:n=a0
m=B.caJ(n)
x=15
return A.b(o,$async$qP)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b7V(s))
x=16
return A.b(A.iL(C.kl,null,y.z),$async$qP)
case 16:if(s.c==null){x=1
break}s.lA(null)
x=1
break
case 14:s.aLQ()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vo(A.U(["iceServers",m.a],y.N,y.z),h),$async$qP)
case 17:j.f=new B.b7W(s)
j.r=new B.b7X(s)
j.w=new B.b7Y(s)
if(s.c==null){x=1
break}s.p(new B.b7Z(s))
i.blO()
s.db=A.jP(C.cx,new B.b8_(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.c6(i,A.v(i).i("c6<1>")).dd(s.gamN())
i=j.w
s.dy=new A.c6(i,A.v(i).i("c6<1>")).dd(new B.b80())
s.a.toString
i=$.aS()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.aS()
j.UM(C.c.t5("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jP(C.eJ,new B.b81(s))
s.ww()
u=2
x=6
break
case 4:u=3
e=t
k=A.ah(e)
if(s.c==null){x=1
break}A.ph().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(f)+" : "+A.axQ(A.u(k)))
j=s.c
j.toString
i=k instanceof A.eO?k.a:s.aWn(f)
j.C(y.q).f.N(A.aa(null,null,null,null,null,C.k,null,A.j(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lA(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qP,w)},
aWn(d){if(d==="ice")return A.m("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.m("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.m("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hh(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$Hh=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a0B(),$async$Hh)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.DE(s.a.d==="video"||s.at),$async$Hh)
case 8:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
p=t
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Hh,w)},
a0B(){var x=0,w=A.i(y.y),v,u=this
var $async$a0B=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.at9(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a0B,w)},
ww(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$ww=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aS()
x=7
return A.b(p.c6("/messagerie/appels/"+s.r+"/signaux"),$async$ww)
case 7:r=e
for(p=J.a9(r);p.u();){q=p.gH(p)
s.amO(B.bRa(q))}u=2
x=6
break
case 4:u=3
n=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$ww,w)},
amO(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.I5(d)
break
case"reponse":if(!t.a.f)return
v=B.c3X(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.TX(A.U(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b8m(t),y.a).hy(new B.b8n(t))
break
case"candidat_ice":u=B.coV(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.TR(A.U(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.Ci().bh(0,new B.b8o(t),y.a).hy(new B.b8p(t))
break
case"refuse":t.lA(A.m("Appel refus\xe9"))
break
case"annule":t.lA(A.m("Appel annul\xe9"))
break
case"termine":t.lA(A.m("Appel termin\xe9"))
break}},
I5(d){return this.b2u(d)},
b2u(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$I5=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c3X(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.re(),$async$I5)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8b(s))
$.jr().asE("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.Cj(A.U(["sdp",o.a,"type",o.b],y.N,y.z)),$async$I5)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Sd()
s.a1E("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lA(A.m("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$I5,w)},
Sd(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Sd=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Y(0)
t=u.fr
t===$&&A.c()
t.dZ()
u.p(new B.b88(u,!1))
t=$.jr()
t.bnY()
s=u.Q
t.a8D(u.as,s)
B.bSQ()
case 1:return A.f(v,w)}})
return A.h($async$Sd,w)},
wq(d,e,f){return this.aNn(d,e,f)},
a1E(d,e){return this.wq(d,e,!0)},
aNn(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wq=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aS()
x=6
return A.b(s.aqH(t.r,e,d),$async$wq)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lA(A.m("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wq,w)},
HW(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$HW=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Y(0)
r=s.fr
r===$&&A.c()
r.dZ()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aS()
x=9
return A.b(q.KU(r,"termine"),$async$HW)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bLp()
$.jr().Nf()
r=s.c
if(r!=null)A.Z(r,!1).bY()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$HW,w)},
aku(){var x=this
if(!x.x||x.y)return
$.jr().bpp()
x.p(new B.b89(x))
$.aM.aQ$.push(new B.b8a(x))},
lA(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Y(0)
x=v.fr
x===$&&A.c()
x.dZ()
x=v.r
if(x.length!==0){v.a.toString
w=$.aS()
w.KU(x,"termine").hy(new B.b8l())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.aa(u,u,u,u,u,C.k,u,A.j(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bLp()
$.jr().Nf()
x=v.c
if(x!=null)A.Z(x,!1).bY()},
Pn(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pn=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_G(u),$async$Pn)
case 2:if(v.c!=null)v.p(new B.b7O(v,u))
$.jr().a8D(v.as,u)
return A.f(null,w)}})
return A.h($async$Pn,w)},
Pm(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pm=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.Pg(!v.as),$async$Pm)
case 2:u=$.jr()
t=v.Q
u.a8D(v.as,t)
return A.f(null,w)}})
return A.h($async$Pm,w)},
Pg(d){return this.aGD(d)},
aGD(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Pg=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.EO(d),$async$Pg)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ah(o)
A.ph().$1("Appel : haut-parleur impossible : "+A.axQ(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b7M(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Pg,w)},
Pk(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pk=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_C(u),$async$Pk)
case 2:if(v.c!=null)v.p(new B.b7N(v,u))
$.jr().blZ(u)
return A.f(null,w)}})
return A.h($async$Pk,w)},
Fz(){var x=0,w=A.i(y.H),v=this,u
var $async$Fz=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.U3(),$async$Fz)
case 2:return A.f(null,w)}})
return A.h($async$Fz,w)},
am4(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jr()
if(w.x){u=A.m(v)
x=C.d.aE(w.CW.a,1e6)
return u+" "+(C.c.c0(C.d.j(C.d.aE(x,60)),2,"0")+":"+C.c.c0(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.m("\xc7a sonne\u2026"):A.m(v)
return A.m("Connexion\u2026")},
Po(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Po=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.m("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.aa(null,null,null,null,null,C.k,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.J6(),$async$Po)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.m("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.aa(null,null,null,null,null,C.k,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b7R(u))
$.jr().asE("video")
u.a1E("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$Po,w)},
Fi(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Fi=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.OL(),$async$Fi)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cy(s)?A.m("Statistiques indisponibles pour cet appel."):B.c3g(s)
t=u.c
t.toString
x=4
return A.b(A.cp(null,null,!0,null,new B.b7L(r),t,null,!0,y.H),$async$Fi)
case 4:case 1:return A.f(v,w)}})
return A.h($async$Fi,w)},
FC(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$FC=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.BM(),$async$FC)
case 5:if(u.c!=null)u.p(new B.b7P())
x=1
break
case 4:x=6
return A.b(t.yF(),$async$FC)
case 6:if(!e){t=u.c
if(t!=null){s=A.m("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.aa(null,null,null,null,null,C.k,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b7Q())
case 1:return A.f(v,w)}})
return A.h($async$FC,w)},
aYZ(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.bf(!1,u,u,u,!0,u,u,!0,!1,D.aaX,u,new B.b83(v),!1,u,u,u,u,u,A.j(A.m("Basculer"),u,u,u,u,u,C.cT,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.bU(x?D.a88:D.a84,C.h,u,u)
t.push(A.bf(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b84(v),!1,u,u,u,u,u,A.j(x?A.m("Arr\xeater le partage"):A.m("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cT,u,u,u),u,u))}if(v.x){t.push(A.bf(!1,u,u,u,!0,u,u,!0,!1,D.aaU,u,new B.b85(v),!1,u,u,u,u,u,A.j(A.m("Statistiques"),u,u,u,u,u,C.cT,u,u,u),u,u))
t.push(A.bf(!1,u,u,u,!0,u,u,!0,!1,D.aaI,u,new B.b86(v),!1,u,u,u,u,u,A.j(A.m("R\xe9duire"),u,u,u,u,u,C.cT,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.es(D.qx,new B.b87(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qA(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e8(p,B.bR0(o.e,!1,D.P0),C.q,!1,p,q.gadA(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aK)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cf(A.L(A.a([new B.KP(x,v,u,56,p),C.S,B.c2a(x,22),C.r,A.j(q.am4(),p,p,p,p,p,D.wl,p,p,p)],y.p),C.m,C.f,C.C),p,p)}o=A.a([A.aap(0,x),A.fS(p,A.rk(A.R(12),B.bR0(o.d,!0,D.P0),C.aU),160,p,p,16,16,110),A.fS(p,new A.au(36,36,A.aY(!1,D.aaW,C.i,p,C.n,p,p,p,p,q.gadA(),p,A.cP(C.a1D,p,p,p,p,C.K,C.cW,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fS(p,new B.W0(q.gakt(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fS(24,B.c0n(q.ay,!0,v,x,q.gadD(),q.gadz(),q.gadB(),q.gadC(),q.gajk(),q.gak9(),!0),p,p,0,0,p,p))
o=A.eJ(C.br,o,C.k,C.bk,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fS(p,A.te(B.bR0(o.e,!1,D.v3),0),1,p,0,p,0,1))
if(q.x)v.push(A.fS(p,new B.W0(q.gakt(),p),p,p,16,p,16,p))
o=B.c2a(q.a.e,24)
u=A.j(q.am4(),p,p,p,p,p,D.wl,C.aa,p,p)
t=q.a
s=t.e
t=t.r
t=A.an(A.cf(new B.KP(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.L(A.a([C.S,o,C.r,new A.O(C.mV,u,p),t,B.c0n(q.ay,!1,r,s,q.gadD(),q.gadz(),q.gadB(),q.gadC(),q.gajk(),q.gak9(),q.x),C.S],x),C.m,C.f,C.j))
v=A.eJ(C.br,v,C.k,C.bk,p)
o=v}return A.aQr(w,A.dN(p,C.l,A.f8(!0,o,C.K,!0),p,p,p),new B.b8q(q),y.K)}}
B.ah7.prototype={
t(d){var x,w,v=this,u=null,t=A.R(28),s=A.an(new B.xS(C.rP,v.e,A.m("Haut-parleur"),v.x,u,u),1),r=v.f?D.a8c:D.a8d,q=A.m("Appel vid\xe9o")
r=A.an(new B.xS(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a7Y:D.a7X
w=y.p
q=A.ae(A.a([s,r,A.an(new B.xS(x,q,A.m("Muet"),v.w,u,u),1)],w),C.m,C.f,C.j,u)
x=A.m("Plus")
return A.a1(u,A.L(A.a([q,C.S,A.ae(A.a([A.an(new B.xS(C.BK,!1,x,v.r?v.Q:u,u,u),1),A.an(new B.xS(D.BE,!1,A.m("Terminer"),v.as,C.eF,u),1),D.a6l],w),C.m,C.f,C.j,u)],w),C.m,C.f,C.C),C.i,u,u,new A.a7(D.qx,u,u,t,u,u,C.u),u,u,u,C.AT,D.a5Y,u,u,u)}}
B.W0.prototype={
t(d){var x=null
return A.L(A.a([new A.au(48,48,A.aY(!1,D.aaH,C.i,x,C.n,x,x,x,x,this.c,x,A.cP(C.mo,x,x,x,x,C.K,C.cW,x)),x),C.a3,A.j(A.m("R\xe9duire"),x,x,x,x,x,C.R0,x,x,x)],y.p),C.m,C.f,C.C)}}
B.xS.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.mo
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cP(s,t,t,t,t,C.K,C.cW,t)
return A.te(A.L(A.a([new A.au(72,72,A.aY(!1,A.bU(u.c,x,t,30),C.i,t,C.n,t,t,t,t,r,t,v),t),C.r,A.j(u.e,t,t,t,t,t,D.aLO,C.aa,t,t)],y.p),C.m,C.f,C.C),w)}}
B.KP.prototype={
R(){return new B.alW(null,null)}}
B.alW.prototype={
V(){var x,w=this
w.Z()
x=A.cb(null,A.cw(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.MZ(0,!0)
w.d!==$&&A.aN()
w.d=x},
aT(d){var x,w
this.b5(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cw(0,0,x?1100:2400,0)
w.MZ(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aDF()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.pu(v,x,v,t):A.pu(C.w,v,A.j(B.c3w(u.c),v,v,v,v,v,A.bc(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.L,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.au(r,r,A.hL(q,new B.bzy(w,s),u),v)}}
B.a21.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.O(0,x.geA())
x.b7$=null
x.a5()},
bG(){this.cB()
this.ct()
this.eB()}}
B.aWh.prototype={
DE(d){return this.bnF(d)},
bnF(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$DE=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.ja(0),$async$DE)
case 3:$.atF()
s=y.N
r=A.U(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.U(["facingMode","user","width",A.U(["ideal",640],s,q),"height",A.U(["ideal",480],s,q),"frameRate",A.U(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.Q6().zc(0,A.U(["audio",r,"video",q],s,y.z)),$async$DE)
case 4:p=f
u.b=p
t.szp(0,p)
case 1:return A.f(v,w)}})
return A.h($async$DE,w)},
vo(d,e){return this.bos(d,e)},
bos(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vo=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.ja(0),$async$vo)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.DE(e),$async$vo)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.atF().a6w(d,A.D(y.N,y.z)),$async$vo)
case 6:t=v.a=g
s=u.EC(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.TO(0,p,u),$async$vo)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.b(v.AT(),$async$vo)
case 11:t.e=new B.aWj(v)
t.Q=new B.aWk(v)
t.d=new B.aWl(v)
return A.f(null,w)}})
return A.h($async$vo,w)},
aLH(d){var x,w,v,u=this
u.c=d
x=d.qA(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szp(0,d)
u.Ft()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szp(0,d)
v=u.r
if(v!=null)v.$0()}}},
Ft(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Ft=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.NU(0)
if(m==null)m=C.Z
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aOn(n,s),$async$Ft)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ah(l)
A.ph().$1("Appel : volume distant impossible : "+A.axQ(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Ft,w)},
AT(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AT=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.U(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cg2(o)
m=B.cg1(o)
B.cg0(o)
r=new B.aRn(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.ES(r),$async$AT)
case 7:u=2
x=6
break
case 4:u=3
h=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$AT,w)},
Ci(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Ci=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.k(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.UX(0),$async$Ci)
case 3:t=e
x=4
return A.b(s.EQ(0,t),$async$Ci)
case 4:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Ci,w)},
Cj(d){return this.bes(d)},
bes(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Cj=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.k(A.af("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.ET(0,new B.BS(d.h(0,"sdp"),d.h(0,"type"))),$async$Cj)
case 3:x=4
return A.b(s.UU(0),$async$Cj)
case 4:t=f
x=5
return A.b(s.EQ(0,t),$async$Cj)
case 5:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Cj,w)},
TX(d){return this.bai(d)},
bai(d){var x=0,w=A.i(y.H),v=this,u
var $async$TX=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.k(A.af("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.ET(0,new B.BS(d.h(0,"sdp"),d.h(0,"type"))),$async$TX)
case 2:return A.f(null,w)}})
return A.h($async$TX,w)},
TR(d){return this.ba_(d)},
ba_(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$TR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.TJ(new B.HT(A.av(d.h(0,"candidate")),A.av(d.h(0,"sdpMid")),A.eB(d.h(0,"sdpMLineIndex")))),$async$TR)
case 3:case 1:return A.f(v,w)}})
return A.h($async$TR,w)},
a_G(d){return this.ay0(d)},
ay0(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_G=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.NU(0)
if(r==null)r=C.Z
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].skY(0,t)
return A.f(null,w)}})
return A.h($async$a_G,w)},
EO(d){return this.axQ(d)},
axQ(d){var x=0,w=A.i(y.H),v=this
var $async$EO=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a9i(d),$async$EO)
case 2:v.CW=d
x=3
return A.b(v.Ft(),$async$EO)
case 3:return A.f(null,w)}})
return A.h($async$EO,w)},
a_C(d){return this.axI(d)},
axI(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a_C=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qA(0)
if(s==null)s=C.Z
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].skY(0,d)
return A.f(null,w)}})
return A.h($async$a_C,w)},
U3(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$U3=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qA(0)
if(s==null)s=D.EB
if(s.length===0){x=1
break}x=3
return A.b(B.bQ3(C.b.gT(s)),$async$U3)
case 3:case 1:return A.f(v,w)}})
return A.h($async$U3,w)},
re(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$re=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qA(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atF()
m=y.N
l=y.S
x=7
return A.b(new B.Q6().zc(0,A.U(["audio",!1,"video",A.U(["facingMode","user","width",A.U(["ideal",640],m,l),"height",A.U(["ideal",480],m,l),"frameRate",A.U(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$re)
case 7:r=a2
q=J.bUP(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.iD(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dm(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cK(m,y.H),$async$re)
case 8:s.d.szp(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.c8q(e,p,m),$async$re)
case 9:o=a2
s.as=o
x=10
return A.b(s.AT(),$async$re)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bUO(m)
if(m==null)m=C.Z
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a33(n)
if(!i.b(g)){f=new A.ax($.aC,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$re)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.G)(m),++h
x=11
break
case 13:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$re,w)},
J6(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$J6=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.re(),$async$J6)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.Ci(),$async$J6)
case 8:r=e
v=r
x=1
break
u=2
x=7
break
case 5:u=4
p=t
v=null
x=1
break
x=7
break
case 4:x=2
break
case 7:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$J6,w)},
yF(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yF=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bO()===C.aI){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atF()
x=7
return A.b(new B.Q6().Er(A.U(["video",!0,"audio",!1],y.N,y.z)),$async$yF)
case 7:q=a3
p=J.bUP(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.iD(p)
l=s.b
k=l==null?null:l.qA(0)
n=k==null?D.EB:k
s.ax=J.az(n)!==0?J.iD(n):null
x=8
return A.b(r.Z5(o),$async$yF)
case 8:s.at=q
s.ay=!0
s.d.szp(0,q)
x=9
return A.b(s.AT(),$async$yF)
case 9:o.c=new B.aWi(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bUO(l)
if(l==null)l=C.Z
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a33(m)
if(!g.b(e)){d=new A.ax($.aC,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$yF)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.G)(l),++f
x=10
break
case 12:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$yF,w)},
BM(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BM=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.Z5(q),$async$BM)
case 9:case 8:u=2
x=6
break
case 4:u=3
g=t
x=6
break
case 3:x=2
break
case 6:o=s.at
o=o==null?null:o.EC(0)
if(o==null)o=C.Z
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a33(p)
if(!k.b(i)){h=new A.ax($.aC,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$BM)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.G)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.szp(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$BM,w)},
OL(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$OL=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aD
x=1
break}u=4
x=7
return A.b(J.c8N(o),$async$OL)
case 7:r=e
q=B.csw(r,s.Q)
s.Q=q
A.ph().$1("Appel : statistiques : "+B.c3g(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aD
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$OL,w)},
h1(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h1=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EC(0)
if(p==null)p=C.Z
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a33(r)
if(!m.b(k)){j=new A.ax($.aC,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$h1)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.G)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.b(B.a9i(!1),$async$h1)
case 15:u=2
x=14
break
case 12:u=11
g=t
x=14
break
case 11:x=2
break
case 14:u=17
p=s.a
p=p==null?null:p.az(0)
x=20
return A.b(y.x.b(p)?p:A.cK(p,y.H),$async$h1)
case 20:u=2
x=19
break
case 17:u=16
f=t
x=19
break
case 16:x=2
break
case 19:s.a=null
p=s.b
p=p==null?null:p.EC(0)
if(p==null)p=C.Z
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a33(q)
if(!m.b(k)){j=new A.ax($.aC,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$h1)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.G)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.b(s.d.m(),$async$h1)
case 33:u=2
x=32
break
case 30:u=29
d=t
x=32
break
case 29:x=2
break
case 32:u=35
x=38
return A.b(s.e.m(),$async$h1)
case 38:u=2
x=37
break
case 35:u=34
a0=t
x=37
break
case 34:x=2
break
case 37:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$h1,w)}}
B.a4I.prototype={
gbcC(){return this.b!=null&&!this.e},
UM(d,e){return this.bcD(d,e)},
bcD(d,e){var x=0,w=A.i(y.H),v=this
var $async$UM=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.Fs(),$async$UM)
case 2:return A.f(null,w)}})
return A.h($async$UM,w)},
Fs(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Fs=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.c9d(B.bP9(A.cc(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$Fs)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gk0().a.E(0,C.a8.fm(A.U(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cY(o,A.v(o).i("cY<1>")).bC(s.gb1F(),!0,s.gb0a(),new B.ayN(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3z()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fs,w)},
b1G(d){var x,w,v,u
try{x=C.a8.dj(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bRa(w))}catch(u){}},
a3z(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aly[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.d8(A.cw(0,0,0,x),new B.ayO(w))},
Kv(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$Kv=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.b(y.x.b(s)?s:A.cK(s,y.H),$async$Kv)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk0().az(0)
x=7
return A.b(y._.b(s)?s:A.cK(s,y.z),$async$Kv)
case 7:v=1
x=6
break
case 4:v=3
q=u
x=6
break
case 3:x=1
break
case 6:t.b=null
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Kv,w)}}
B.a8q.prototype={
rR(d){return this.bkZ(d)},
bkZ(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$rR=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.a3A():r).aR(0),$async$rR)
case 6:r=t.a
r.toString
x=7
return A.b(r.vN(A.uZ(A.cc("asset:///"+d,0,null),null,null),null,!0),$async$rR)
case 7:x=8
return A.b(t.a.iZ(C.K3),$async$rR)
case 8:x=9
return A.b(t.a.il(1),$async$rR)
case 9:x=10
return A.b(t.a.e6(0),$async$rR)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ah(p)
A.ph().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$rR,w)},
dZ(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$dZ=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.b(y.x.b(s)?s:A.cK(s,y.H),$async$dZ)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$dZ,w)},
h1(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$h1=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cK(s,y.H),$async$h1)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:t.a=null
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$h1,w)}}
B.aRc.prototype={
a6w(d,e){return this.be7(d,e)},
be7(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a6w=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.U(["mandatory",A.D(r,r),"optional",A.a([A.U(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bD(t)))
t=J.p(s)
v=B.cg_(C.eA.gpQ().c4(new A.f3(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a6w,w)}}
B.om.prototype={
NU(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d0(w,A.a4(w).i("d0<1,as>"))
J.fq(w,new B.aMB(x))
return x},
qA(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d0(w,A.a4(w).i("d0<1,as>"))
J.fq(w,new B.aMC(x))
return x},
EC(d){var x=A.J(this.NU(0),!0,y.G)
C.b.B(x,this.qA(0))
return x}}
B.a8Z.prototype={
aEY(d){var x=this,w=x.d
w.addEventListener("ended",A.bG(new B.aMy(x)))
w.addEventListener("mute",A.bG(new B.aMz(x)))
w.addEventListener("unmute",A.bG(new B.aMA(x)))},
skY(d,e){this.d.enabled=e},
TY(d,e){return this.bal(0,e)},
bal(d,e){var x=0,w=A.i(y.H),v=this
var $async$TY=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dh(v.d.applyConstraints(y.m.a(A.bD(e))),y.X),$async$TY)
case 2:return A.f(null,w)}})
return A.h($async$TY,w)},
aR(d){var x=0,w=A.i(y.H),v=this
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aR,w)}}
B.Q6.prototype={
zc(d,e){return this.awT(0,e)},
awT(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zc=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cr0())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fD(e.h(0,"video"),"facingMode")
e.cd(0,"video",new B.aMn())
e.cd(0,"audio",new B.aMo())}catch(a0){A.pg("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h3(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.D(y.N,y.z)
J.fq(s,new B.aMp(r))
J.fD(e.h(0,"audio"),"optional")
J.nI(e.h(0,"audio"),r)}}catch(a0){q=A.ah(a0)
p=A.b9(a0)
A.pg("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bD(e)
x=10
return A.b(A.dh(o.getUserMedia(h.a(n)),h),$async$zc)
case 10:m=a2
v=new B.om(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zc)
case 11:l=a2
v=new B.om(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ah(f)
i=J.p(k)
throw A.k("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zc,w)},
Er(d){return this.awh(d)},
awh(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Er=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bD(d)
n=y.m
x=10
return A.b(A.dh(s.getDisplayMedia(n.a(r)),n),$async$Er)
case 10:q=f
v=new B.om(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bD(A.U(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dh(n.getUserMedia({video:m,audio:l}),y.m),$async$Er)
case 11:p=f
v=new B.om(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ah(j)
n=J.p(o)
throw A.k("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Er,w)}}
B.aaZ.prototype={
aF7(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bG(new B.aRe(x)))
w.addEventListener("icecandidate",A.bG(new B.aRf(x)))
w.addEventListener("iceconnectionstatechange",A.bG(new B.aRg(x)))
w.onicegatheringstatechange=A.bG(new B.aRh(x))
w.addEventListener("signalingstatechange",A.bG(new B.aRi(x)))
if(!$.bTB())w.addEventListener("connectionstatechange",A.bG(new B.aRj(x)))
w.addEventListener("negotiationneeded",A.bG(new B.aRk(x)))
w.addEventListener("track",A.bG(new B.aRl(x)))},
UX(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$UX=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dh(s.createOffer(y.m.a(A.bD(A.D(y.N,y.z)))),y.A),$async$UX)
case 3:t=f
v=new B.BS(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UX,w)},
UU(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$UU=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dh(s.createAnswer(y.m.a(A.bD(A.D(y.N,y.z)))),y.A),$async$UU)
case 3:t=f
v=new B.BS(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UU,w)},
EQ(d,e){return this.axV(0,e)},
axV(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$EQ=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$EQ)
case 2:return A.f(null,w)}})
return A.h($async$EQ,w)},
ET(d,e){return this.ayb(0,e)},
ayb(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$ET=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$ET)
case 2:return A.f(null,w)}})
return A.h($async$ET,w)},
TJ(d){return this.b9y(d)},
b9y(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$TJ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$TJ)
case 2:return A.f(null,w)}})
return A.h($async$TJ,w)},
O6(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$O6=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dh(r.getStats(),y.m),$async$O6)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2p(new B.aRm(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$O6,w)},
az(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$az=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dm(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$az,w)},
TO(d,e,f){return this.b9V(0,e,f)},
b9V(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$TO=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.ab0(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$TO,w)}}
B.ab0.prototype={
Z5(d){return this.bpT(d)},
bpT(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$Z5=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ah(q)
if(y.L.b(s)){t=s
throw A.k("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.f(null,w)}})
return A.h($async$Z5,w)},
ES(d){return this.ay2(d)},
ay2(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$ES=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a4(o).i("ai<1,ap<n,@>>")
n=A.bD(A.J(new A.ai(o,new B.aRr(),n),!0,n.i("aB.E")))
o=n==null?A.bD([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dh(p.setParameters(r),y.X),$async$ES)
case 7:x=8
return A.b(A.dm(!0,y.y),$async$ES)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ah(l)
if(y.L.b(p)){q=p
throw A.k("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$ES,w)}}
B.bR_.prototype={
aR(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ah(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.k("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.f(null,w)}})
return A.h($async$aR,w)}}
B.Sf.prototype={
sasR(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.D2()
if(x!=null)x.style.objectFit=e},
amW(){var x=this,w=x.D2(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.apQ(u,x.z!=null,0,t))},
szp(d,e){var x,w,v,u,t=this
if(e==null){x=t.D2()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qA(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a9(y.l.b(x)?x:new A.d0(x,A.a4(x).i("d0<1,as>")))
for(;x.u();){w=x.gH(x)
t.x.addTrack(w)}}if(e.NU(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a9(y.l.b(x)?x:new A.d0(x,A.a4(x).i("d0<1,as>")))
for(;x.u();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNi()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.D2()
if(u!=null){u.srcObject=t.x
x=t.D2()
x.toString
t.adi(x)}t.sl(0,t.a.bd7(t.z!=null))},
aNi(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
D2(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].Y(0)
q=u.D2()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.ez()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
ja(d){var x=0,w=A.i(y.H),v=this
var $async$ja=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.LU()
$.r3().vs("RTCVideoRenderer-"+v.Q,new B.aRx(v),!0)
return A.f(null,w)}})
return A.h($async$ja,w)},
adi(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Sh.prototype={
R(){return new B.Si()}}
B.Si.prototype={
V(){var x,w,v=this
v.Z()
v.a.c.a8(0,v.gaXN())
x=v.a
w=x.c
w.as=x.e
w.sasR(0,x.d===D.v3?"contain":"cover")},
aXO(){if(this.c!=null)this.p(new B.aRy())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.b5(d)
A.d8(A.cw(0,0,10,0),new B.aRA(this))
x=this.a
w=x.c
w.sasR(0,x.d===D.v3?"contain":"cover")},
t(d){return new A.mR(new B.aRz(this),null)}}
B.a77.prototype={
aEG(d,e,f,g){var x=this,w=$.aC
x.a!==$&&A.aN()
x.a=new B.XI(d,x,new A.b7(new A.ax(w,y.c),y.u),e)
if(f.a.giw())f.a=new B.TR(g.i("@<0>").aS(g).i("TR<1,2>")).km(f.a)
w=A.is(null,new B.aFQ(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
ajb(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.c()
w.az(0)}}
B.XI.prototype={
E(d,e){if(this.e)throw A.k(A.af("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dR(d,e){if(this.e)throw A.k(A.af("Cannot add event after closing."))
if(this.d)return
this.aPR(d,e)},
iJ(d){return this.dR(d,null)},
aPR(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jz(d,e)
x.ajc()
x.b.ajb()
x.a.a.az(0).hy(new B.bbr())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajb()
x.c.d1(0,x.a.a.az(0))}return x.c.a},
ajc(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$iea:1}
B.adu.prototype={}
B.adv.prototype={}
B.yS.prototype={
aeB(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fb(d,e))
x.az(0)},
ab7(d){var x
if((this.b.b&4)!==0)throw A.k(B.bRE())
x=A.bD(d)
x.toString
this.a.send(x)},
xB(d,e,f){return this.bcg(0,e,f)},
bcg(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xB=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.k(B.bRE())
u.az(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xB,w)},
$ibRD:1}
B.u4.prototype={}
B.J1.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.J1&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.EM.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EM&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fT(this.a)},
j(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Fb.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fb&&e.a===this.a&&e.b===this.b},
gD(d){return A.fT([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Jw.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibz:1}
B.Jv.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auh.prototype={
gk0(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aH()
v=w.w=new B.ar6(w,x)}return v},
aEq(d){d.ih(0,new B.aul(this),new B.aum(this),y.a)}}
B.ar6.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.azU(0)}}
B.af1.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibz:1}
B.wX.prototype={
J(){return"RTCSignalingState."+this.b}}
B.Sb.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wV.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.n8.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.ab1.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wW.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRb.prototype={}
B.Q7.prototype={}
B.GZ.prototype={
j(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aMl.prototype={}
B.HT.prototype={}
B.Sc.prototype={}
B.bQZ.prototype={}
B.ab_.prototype={}
B.HU.prototype={}
B.HS.prototype={}
B.aRn.prototype={}
B.Sd.prototype={}
B.aRs.prototype={}
B.BS.prototype={}
B.Uf.prototype={}
B.Se.prototype={}
B.Sg.prototype={
apQ(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Sg(x,w,v)},
bd7(d){return this.apQ(null,d,null,null)},
j(d){var x=this
return A.a0(x).j(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ar<~>()","~()","~(IB)","bk(HT)","bk(Se)","bk(n8)","~(@)","om(@)","HS(as)","ap<n,@>(HU)","bk(bRD)","~(u4)"])
B.aXq.prototype={
$0(){return J.c8t(this.a.bd())},
$S:1}
B.aXr.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ah(v)
if(y.i.b(u)){x=u
w=A.b9(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bM2.prototype={
$1(d){var x,w,v,u=$.aS().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a8.fm(A.U(["type","termine","contenu",A.D(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bM1.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avD.prototype={
$1(d){if(d==null)return null
return A.bY(J.p(d))},
$S:209}
B.b8s.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8r())},
$S:0}
B.b8r.prototype={
$0(){},
$S:0}
B.b8e.prototype={
$1(d){this.a.wq("candidat_ice",d,!1)},
$S:135}
B.b8f.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8d(x))},
$S:0}
B.b8d.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8g.prototype={
$0(){this.a.lA(A.m("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8h.prototype={
$0(){},
$S:0}
B.b8i.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8c(x,w))},
$S:43}
B.b8c.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eW(this.b)},
$S:0}
B.b8j.prototype={
$1(d){},
$S:208}
B.b8k.prototype={
$1(d){this.a.ww()},
$S:43}
B.b7S.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wq("annule",C.aD,!1)
x.lA(A.m("Pas de r\xe9ponse"))}},
$S:0}
B.b7V.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.m("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.m("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b7W.prototype={
$1(d){this.a.wq("candidat_ice",d,!1)},
$S:135}
B.b7X.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b7U(x))},
$S:0}
B.b7U.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b7Y.prototype={
$0(){this.a.lA(A.m("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b7Z.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8_.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b7T(x,w))},
$S:43}
B.b7T.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eW(this.b)},
$S:0}
B.b80.prototype={
$1(d){},
$S:208}
B.b81.prototype={
$1(d){this.a.ww()},
$S:43}
B.b8m.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Sd()},
$S:34}
B.b8n.prototype={
$1(d){this.a.lA(A.m("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8o.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1E("offre",d)},
$S:1054}
B.b8p.prototype={
$1(d){this.a.lA(A.m("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8b.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b88.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aT(Date.now(),0,!1)
x.CW=C.Q},
$S:0}
B.b89.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8a.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Z(x,!1).bY()},
$S:5}
B.b8l.prototype={
$1(d){return A.D(y.N,y.z)},
$S:370}
B.b7O.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b7M.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b7N.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b7R.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b7L.prototype={
$1(d){var x=null,w=A.j(A.m("Statistiques de l\u2019appel"),x,x,x,x,x,C.cT,x,x,x),v=this.a,u=A.e4(A.j(v,x,x,x,x,x,C.cT,x,x,x),x,C.q,x,x,x,C.z)
return A.cv(A.a([A.aZ(!1,A.j(A.m("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7J(d),x,x),A.aZ(!1,A.j(A.m("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7K(v,d),x,x)],y.p),D.qx,u,x,w)},
$S:13}
B.b7J.prototype={
$0(){return A.Z(this.a,!1).bY()},
$S:0}
B.b7K.prototype={
$0(){var x,w,v=null
A.z2(new A.rl(this.a))
x=this.b
A.Z(x,!1).bY()
w=A.m("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.aa(v,v,v,v,v,C.k,v,A.j(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b7P.prototype={
$0(){},
$S:0}
B.b7Q.prototype={
$0(){},
$S:0}
B.b83.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bY()
x.Fz()},
$S:0}
B.b84.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bY()
x.FC()},
$S:0}
B.b85.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bY()
x.Fi()},
$S:0}
B.b86.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).M1().bh(0,new B.b82(x),y.H)},
$S:0}
B.b82.prototype={
$1(d){return this.a.aku()},
$S:10}
B.b87.prototype={
$1(d){return A.f8(!0,A.L(this.a,C.m,C.f,C.C),C.K,!0)},
$S:113}
B.b8q.prototype={
$2(d,e){if(!d)this.a.HW()},
$S:274}
B.bzy.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c_K(A.a1(u,u,C.i,u,u,new A.a7(u,u,A.bW(C.w.bJ(t*(1-s)),3),u,u,u,C.aZ),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a1(u,u,C.i,u,u,new A.a7(u,u,A.bW(C.w,2),u,u,u,C.aZ),u,w,u,u,u,u,u,w)
e.toString
return A.eJ(C.R,A.a([s,w,e],y.p),C.k,C.bk,u)},
$S:1055}
B.bMt.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1056}
B.aWj.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.U(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWk.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aLH(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWl.prototype={
$1(d){var x
if(d===D.OP){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWi.prototype={
$0(){var x=this.a
if(x.ay){x.BM()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.ayN.prototype={
$1(d){return this.a.a3z()},
$S:16}
B.ayO.prototype={
$0(){var x=this.a
if(!x.e)x.Fs()},
$S:0}
B.bMV.prototype={
$1(d){return d.length!==0},
$S:11}
B.aMB.prototype={
$1(d){return this.a.push(B.bQp(d))},
$S:16}
B.aMC.prototype={
$1(d){return this.a.push(B.bQp(d))},
$S:16}
B.aMy.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:22}
B.aMz.prototype={
$1(d){},
$S:22}
B.aMA.prototype={
$1(d){},
$S:22}
B.aMn.prototype={
$0(){return!1},
$S:48}
B.aMo.prototype={
$0(){return!1},
$S:48}
B.aMp.prototype={
$1(d){J.fq(d,new B.aMm(this.a))},
$S:135}
B.aMm.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:46}
B.aRe.prototype={
$1(d){},
$S:22}
B.aRf.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.HT(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:22}
B.aRg.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.cqC(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bTB())switch(w.cx.a){case 0:w.cy=D.OU
break
case 1:w.cy=D.OV
break
case 3:w.cy=D.OW
break
case 5:w.cy=D.OS
break
case 6:w.cy=D.OT
break
case 7:w.cy=D.v1
break
default:break}},
$S:33}
B.aRh.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.cqD(w.iceGatheringState)},
$S:33}
B.aRi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.csL(w.signalingState)},
$S:33}
B.aRj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.csk(w.connectionState)},
$S:33}
B.aRk.prototype={
$1(d){},
$S:33}
B.aRl.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bQp(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d0(w,A.a4(w).i("d0<1,as>"))
v=J.dG(w,new B.aRd(v),y.h)
u.$1(new B.Se(A.J(v,!0,v.$ti.i("aB.E")),x))}},
$S:22}
B.aRd.prototype={
$1(d){return new B.om(d,this.a.as)},
$S:z+7}
B.aRm.prototype={
$2(d,e){var x,w,v=y.M.a(A.E9(d)),u=A.D(y.N,y.z)
for(x=v.gev(v),x=x.ga3(x);x.u();){w=x.gH(x)
u.k(0,J.p(w.a),w.b)}this.a.push(new B.Uf(d.type,u))},
$S:1057}
B.aRq.prototype={
$1(d){var x="id",w=y.f.a(A.E9(d)),v=J.dj(w)
if(v.av(w,x))v.k(w,x,C.e.v(A.iW(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.HS()},
$S:z+8}
B.aRp.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.E9(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.b8(j)
x=d.maxFramerate
x=x==null?o:A.b8(x)
w=d.minBitrate
w=w==null?o:A.b8(w)
v=d.numTemporalLayers
v=v==null?o:A.b8(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.b8(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.U(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c4k(p.h(0,"priority"))
l=k==null?D.v2:k
this.a.push(new B.HU(q,r,s,u,t,v,w,x,j,l,B.c4k(p.h(0,"networkPriority"))))},
$S:16}
B.aRo.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.b8(v)
u=d.parameters
u=u==null?s:A.E9(u)
t=y.z
t=A.U(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ab_())},
$S:16}
B.aRr.prototype={
$1(d){var x,w,v=A.D(y.N,y.z)
v.k(0,"active",d.b)
x=d.a
if(x!=null)v.k(0,"rid",x)
x=d.c
if(x!=null)v.k(0,"maxBitrate",x)
x=d.e
if(x!=null)v.k(0,"maxFramerate",x)
x=d.d
if(x!=null)v.k(0,"minBitrate",x)
x=d.f
if(x!=null)v.k(0,"numTemporalLayers",x)
x=d.r
if(x!=null)v.k(0,"scaleResolutionDownBy",x)
x=d.x
if(x!=null)v.k(0,"scalabilityMode",x)
x=d.w
if(x!=null)v.k(0,"ssrc",x)
x=$.c8h()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bN2.prototype={
$1(d){return J.js(self.window.navigator.userAgent,A.bZ(d,!1,!1))},
$S:11}
B.aRx.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].Y(0)
C.b.ab(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.adi(t)
v=y.bU.c
w.push(A.hm(t,"canplay",new B.aRt(x),!1,v))
w.push(A.hm(t,"resize",new B.aRu(x),!1,v))
w.push(A.hm(t,"error",new B.aRv(t),!1,v))
w.push(A.hm(t,"ended",new B.aRw(),!1,v))
return t},
$S:139}
B.aRt.prototype={
$1(d){this.a.amW()},
$S:16}
B.aRu.prototype={
$1(d){this.a.amW()},
$S:16}
B.aRv.prototype={
$1(d){var x,w,v=this.a.error
A.pg("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.K7.h(0,A.al(v,"code"))
x.toString
w=!J.o(A.al(v,"message"),"")?A.al(v,"message"):"No further diagnostic information can be determined or provided."
throw A.k(A.ow(x,C.K6.h(0,A.al(v,"code")),w,null))},
$S:30}
B.aRw.prototype={
$1(d){},
$S:16}
B.aRy.prototype={
$0(){},
$S:0}
B.aRA.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aRz.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aGD("RTCVideoRenderer-"+w.Q)
else w=A.a1(x,x,C.i,x,x,x,x,x,x,x,x,x,x,x)
return A.cf(A.a1(x,w,C.i,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1058}
B.aFQ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.hV(w.glB(w),new B.aFP(v),w.grd())},
$S:0}
B.aFP.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.ajc()
x=x.b
x===$&&A.c()
x.az(0)},
$S:0}
B.bbr.prototype={
$1(d){},
$S:20}
B.axJ.prototype={
$1(d){this.a.d1(0,this.b)},
$S:22}
B.axK.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hz(new B.Jw("Failed to connect WebSocket"))
else this.b.aeB(1006,"error")},
$S:22}
B.axL.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.ct("data")
if(typeof x==="string")w.b=new B.J1(A.bF(x))
else if(typeof x==="object"&&A.bXW(y.m.a(x),"ArrayBuffer"))w.b=new B.EM(A.Qu(y.R.a(x),0,null))
else throw A.k(A.af("unexpected message type: "+J.ay(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.axM.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.aeB(d.code,d.reason)},
$S:22}
B.aul.prototype={
$1(d){var x=d.b,w=this.a
new A.cY(x,A.v(x).i("cY<1>")).dd(new B.aui(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cY(x,A.v(x).i("cY<1>")).blf(new B.auj(d),new B.auk(w,d))
w.f.dh(0)},
$S:z+10}
B.aui.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.J1
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,w)
break $label0$0}x=d instanceof B.EM
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,v)
break $label0$0}if(d instanceof B.Fb){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.az(0)}}},
$S:z+11}
B.auj.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.at(B.bRE())
s=A.bD(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ab7(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ab7(new Uint8Array(A.bB(u)))
break $label1$1}t=A.aR("Cannot send "+J.ay(d).j(0))
throw A.k(t)}}catch(r){if(!(A.ah(r) instanceof B.Jv))throw r}},
$S:14}
B.auk.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xB(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ah(q) instanceof B.Jv))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.aum.prototype={
$1(d){var x,w=d instanceof A.UZ?d:new B.af1(J.p(d)),v=this.a
v.f.hz(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.iJ(w)
v=v.a
v===$&&A.c()
v.az(0)},
$S:33};(function aliases(){var x=B.FL.prototype
x.azU=x.az
x=B.a21.prototype
x.aDF=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.X4.prototype,"gamN","amO",2)
w(v,"gak9","HW",0)
w(v,"gakt","aku",1)
w(v,"gadC","Pn",0)
w(v,"gadB","Pm",0)
w(v,"gadz","Pk",0)
w(v,"gadA","Fz",0)
w(v,"gadD","Po",0)
w(v,"gajk","aYZ",1)
x(v=B.a4I.prototype,"gb1F","b1G",6)
w(v,"gb0a","a3z",1)
w(B.Sf.prototype,"ge_","m",0)
w(B.Si.prototype,"gaXN","aXO",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a_,[B.FL,B.avB,B.IB,B.a51,B.aWh,B.a4I,B.a8q,B.aRb,B.Q7,B.GZ,B.aMl,B.Sc,B.Sd,B.aRs,B.adv,B.XI,B.adu,B.yS,B.u4,B.Jw,B.af1,B.HT,B.bQZ,B.ab_,B.HU,B.HS,B.aRn,B.BS,B.Uf,B.Se,B.Sg])
v(B.TR,A.fy)
w(A.z3,[B.aXq,B.bM1,B.b8s,B.b8r,B.b8f,B.b8d,B.b8g,B.b8h,B.b8c,B.b7S,B.b7V,B.b7X,B.b7U,B.b7Y,B.b7Z,B.b7T,B.b8b,B.b88,B.b89,B.b7O,B.b7M,B.b7N,B.b7R,B.b7J,B.b7K,B.b7P,B.b7Q,B.b83,B.b84,B.b85,B.b86,B.aWi,B.ayO,B.aMn,B.aMo,B.aRy,B.aRA,B.aFQ,B.aFP,B.auk])
w(A.pv,[B.aXr,B.bM2,B.avD,B.b8e,B.b8i,B.b8j,B.b8k,B.b7W,B.b8_,B.b80,B.b81,B.b8m,B.b8n,B.b8o,B.b8p,B.b8a,B.b8l,B.b7L,B.b82,B.b87,B.bMt,B.aWj,B.aWk,B.aWl,B.ayN,B.bMV,B.aMB,B.aMC,B.aMy,B.aMz,B.aMA,B.aMp,B.aRe,B.aRf,B.aRg,B.aRh,B.aRi,B.aRj,B.aRk,B.aRl,B.aRd,B.aRq,B.aRp,B.aRo,B.aRr,B.bN2,B.aRx,B.aRt,B.aRu,B.aRv,B.aRw,B.bbr,B.axJ,B.axK,B.axL,B.axM,B.aul,B.aui,B.auj,B.aum])
w(A.S,[B.vv,B.KP,B.Sh])
w(A.X,[B.X4,B.a21,B.Si])
w(A.Ne,[B.b8q,B.bzy,B.aMm,B.aRm,B.aRz])
w(A.V,[B.ah7,B.W0,B.xS])
v(B.alW,B.a21)
v(B.aRc,B.aRb)
v(B.om,B.Q7)
v(B.a8Z,B.GZ)
v(B.Q6,B.aMl)
v(B.aaZ,B.Sc)
v(B.ab0,B.Sd)
v(B.bR_,B.aRs)
v(B.Sf,A.ds)
w(B.adv,[B.a77,B.auh])
w(B.u4,[B.J1,B.EM,B.Fb])
v(B.Jv,B.Jw)
v(B.ar6,B.FL)
w(A.aiM,[B.wX,B.Sb,B.wV,B.n8,B.ab1,B.wW])
x(B.a21,A.ez)})()
A.aqJ(b.typeUniverse,JSON.parse('{"FL":{"ea":["1"]},"TR":{"fy":["1","2"],"fy.S":"1","fy.T":"2"},"KP":{"S":[],"l":[]},"vv":{"S":[],"l":[]},"X4":{"X":["vv"]},"ah7":{"V":[],"l":[]},"W0":{"V":[],"l":[]},"xS":{"V":[],"l":[]},"alW":{"X":["KP"]},"om":{"Q7":[]},"a8Z":{"GZ":[]},"aaZ":{"Sc":[]},"ab0":{"Sd":[]},"Sf":{"ds":["Sg"],"aO":[]},"Sh":{"S":[],"l":[]},"Si":{"X":["Sh"]},"XI":{"ea":["1"]},"yS":{"bRD":[]},"J1":{"u4":[]},"EM":{"u4":[]},"Fb":{"u4":[]},"Jw":{"bz":[]},"Jv":{"bz":[]},"ar6":{"ea":["@"]},"af1":{"bz":[]}}'))
A.c14(b.typeUniverse,JSON.parse('{"FL":1,"XI":1,"adv":1}'))
var y=(function rtii(){var x=A.aq
return{b:x("yS"),L:x("bz"),_:x("ar<@>"),x:x("ar<~>"),T:x("B<ap<n,K>>"),t:x("B<ap<n,@>>"),Q:x("B<GZ>"),B:x("B<ab_>"),O:x("B<HU>"),o:x("B<Uf>"),d:x("B<jg<@>>"),s:x("B<n>"),p:x("B<l>"),r:x("B<a_?>"),m:x("as"),M:x("PQ<a_?,a_?>"),l:x("F<as>"),F:x("F<ap<n,@>>"),J:x("F<Uf>"),j:x("F<@>"),I:x("F<w>"),P:x("ap<n,@>"),f:x("ap<@,@>"),E:x("Q7"),G:x("GZ"),h:x("om"),R:x("pZ"),a:x("bk"),K:x("a_"),W:x("HS"),Y:x("Sc"),e:x("Sd"),v:x("BS"),Z:x("adu<a_?>"),N:x("n"),i:x("qz"),k:x("fM"),D:x("u4"),U:x("ak<n>"),g:x("di<IB>"),n:x("di<~>"),V:x("b7<yS>"),u:x("b7<@>"),w:x("b7<~>"),bU:x("Xb<as>"),C:x("p5<as>"),cF:x("ax<yS>"),c:x("ax<@>"),d4:x("ax<~>"),q:x("DK"),y:x("K"),z:x("@"),S:x("w"),A:x("as?"),cO:x("ap<n,@>?"),X:x("a_?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qx=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a2_=new B.a51(C.bP)
D.a5Y=new A.P(8,20,8,20)
D.a6l=new A.e7(1,C.aV,C.vP,null)
D.BE=new A.a6(57639,"MaterialIcons",null,!1)
D.a7X=new A.a6(58337,"MaterialIcons",null,!1)
D.a7Y=new A.a6(58341,"MaterialIcons",null,!1)
D.a84=new A.a6(58721,"MaterialIcons",null,!0)
D.a88=new A.a6(58888,"MaterialIcons",null,!1)
D.a8c=new A.a6(59048,"MaterialIcons",null,!1)
D.a8d=new A.a6(59049,"MaterialIcons",null,!1)
D.aaI=new A.ac(C.ni,null,C.h,null,null)
D.aaH=new A.ac(C.ni,28,C.h,null,null)
D.a8i=new A.a6(61044,"MaterialIcons",null,!1)
D.aaU=new A.ac(D.a8i,null,C.h,null,null)
D.BQ=new A.a6(58923,"MaterialIcons",null,!1)
D.aaX=new A.ac(D.BQ,null,C.h,null,null)
D.aaW=new A.ac(D.BQ,20,C.h,null,null)
D.aly=A.a(x([1,2,4,8,16]),A.aq("B<w>"))
D.EB=A.a(x([]),y.Q)
D.Kn=new A.fv("FlutterWebRTC.Method",C.bb,null)
D.aBK=new B.n8(0,"RTCIceConnectionStateNew")
D.aBL=new B.n8(1,"RTCIceConnectionStateChecking")
D.aBM=new B.n8(2,"RTCIceConnectionStateCompleted")
D.aBN=new B.n8(3,"RTCIceConnectionStateConnected")
D.aBO=new B.n8(4,"RTCIceConnectionStateCount")
D.OP=new B.n8(5,"RTCIceConnectionStateFailed")
D.aBP=new B.n8(6,"RTCIceConnectionStateDisconnected")
D.OQ=new B.n8(7,"RTCIceConnectionStateClosed")
D.OR=new B.Sb(0,"RTCIceGatheringStateNew")
D.aBQ=new B.Sb(1,"RTCIceGatheringStateGathering")
D.aBR=new B.Sb(2,"RTCIceGatheringStateComplete")
D.v1=new B.wV(0,"RTCPeerConnectionStateClosed")
D.OS=new B.wV(1,"RTCPeerConnectionStateFailed")
D.OT=new B.wV(2,"RTCPeerConnectionStateDisconnected")
D.OU=new B.wV(3,"RTCPeerConnectionStateNew")
D.OV=new B.wV(4,"RTCPeerConnectionStateConnecting")
D.OW=new B.wV(5,"RTCPeerConnectionStateConnected")
D.OX=new B.wW(0,"veryLow")
D.v2=new B.wW(1,"low")
D.OY=new B.wW(2,"medium")
D.OZ=new B.wW(3,"high")
D.aBS=new B.wX(0,"RTCSignalingStateStable")
D.aBT=new B.wX(1,"RTCSignalingStateHaveLocalOffer")
D.aBU=new B.wX(2,"RTCSignalingStateHaveRemoteOffer")
D.aBV=new B.wX(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aBW=new B.wX(4,"RTCSignalingStateHaveRemotePrAnswer")
D.P_=new B.wX(5,"RTCSignalingStateClosed")
D.aBX=new B.Sg(0,0,0)
D.v3=new B.ab1(0,"RTCVideoViewObjectFitContain")
D.P0=new B.ab1(1,"RTCVideoViewObjectFitCover")
D.wl=new A.z(!0,C.aw,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLO=new A.z(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bSx=null
$.c0c=!1
$.bZo=1
$.ct8=A.U(["very-low",D.OX,"low",D.v2,"medium",D.OY,"high",D.OZ],y.N,A.aq("wW"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cwM","atF",()=>new B.aRc())
x($,"cuQ","bTB",()=>C.c.q(A.al(A.al(A.al(A.bTg(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cBy","c8h",()=>A.U([D.OX,"very-low",D.v2,"low",D.OY,"medium",D.OZ,"high"],A.aq("wW"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"kDop0JpzW1mcUMKLRsODgWa16Cw=");