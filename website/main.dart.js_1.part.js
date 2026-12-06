((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={GE:function GE(){},Vf:function Vf(d){this.$ti=d},b08:function b08(d){this.a=d},b09:function b09(d,e){this.a=d
this.b=e},
cf8(d){var x
B.bVu()
if(d.length===0)return
x=A.bP(new B.bWb(d))
self.window.addEventListener("beforeunload",x)
$.c2v=new B.bWa(x)},
bVu(){var x=$.c2v
if(x!=null)x.$0()
$.c2v=null},
bWb:function bWb(d){this.a=d},
bWa:function bWa(d){this.a=d},
axX(d){var x,w,v=new B.axY(),u=J.J(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.a6(u.h(d,"appele_id"))
A.a6(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.axW(t,x,w)},
c0T(d){var x,w,v,u=J.J(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.ka(t,y.N,y.z):C.aT
if(u.h(d,"cree_le")!=null)A.cl(J.n(u.h(d,"cree_le")))
return new B.JH(s,x,w,v)},
cnp(d){var x,w,v,u,t,s,r=J.J(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a7_
x=A.a([],y.t)
for(r=J.ad(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.ka(s,u,t))}return new B.a6u(x)},
cg0(d){var x=J.J(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pC(v)
if(!x.l(v,"offer")&&!x.l(v,"answer"))return null
return new A.aoU(w,v)},
cD0(d){var x,w,v=J.J(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aoZ(u,A.jD(w)?w:null,v)},
axW:function axW(d,e,f){this.a=d
this.c=e
this.w=f},
axY:function axY(){},
JH:function JH(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a6u:function a6u(d){this.a=d},
avj(d){return B.cDY(d)},
cDY(d){var x=0,w=A.k(y.y),v
var $async$avj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$avj,w)},
c7c(d,e,f,g,h,i,j,k,l,m){return new B.wh(f,m,h,l,i,d,j,k,e,g,null)},
ccc(d,e,f,g,h,i,j,k,l,m,n){return new B.aiR(e,g,f,d,n,k,j,i,h,l,m,null)},
ce3(d,e){var x=null
return new A.O(C.mV,A.d(d.toUpperCase(),x,2,C.Y,x,x,A.L(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.A,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
wh:function wh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
YD:function YD(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=""
_.w=null
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=!1
_.ay=!0
_.ch=!1
_.CW=null
_.cx=e
_.fr=_.dy=_.dx=_.db=_.cy=null
_.fx=$
_.fy=!1
_.go=null
_.k1=_.id=!1
_.c=_.a=null},
bcQ:function bcQ(d){this.a=d},
bcP:function bcP(){},
bcE:function bcE(d){this.a=d},
bcF:function bcF(d){this.a=d},
bcD:function bcD(d){this.a=d},
bcG:function bcG(d){this.a=d},
bcH:function bcH(){},
bcI:function bcI(d){this.a=d},
bcC:function bcC(d,e){this.a=d
this.b=e},
bcJ:function bcJ(){},
bcK:function bcK(d){this.a=d},
bcg:function bcg(d){this.a=d},
bcj:function bcj(d){this.a=d},
bck:function bck(d){this.a=d},
bcl:function bcl(d){this.a=d},
bci:function bci(d){this.a=d},
bcm:function bcm(d){this.a=d},
bcn:function bcn(d){this.a=d},
bco:function bco(d){this.a=d},
bch:function bch(d,e){this.a=d
this.b=e},
bcp:function bcp(){},
bcq:function bcq(d){this.a=d},
bcM:function bcM(d){this.a=d},
bcN:function bcN(d){this.a=d},
bcf:function bcf(d){this.a=d},
bcA:function bcA(d){this.a=d},
bcB:function bcB(d){this.a=d},
bcx:function bcx(d,e){this.a=d
this.b=e},
bcy:function bcy(d){this.a=d},
bcz:function bcz(d){this.a=d},
bcL:function bcL(){},
bcb:function bcb(d,e){this.a=d
this.b=e},
bc8:function bc8(d,e){this.a=d
this.b=e},
bc9:function bc9(d){this.a=d},
bca:function bca(d,e){this.a=d
this.b=e},
bce:function bce(d){this.a=d},
bc7:function bc7(d){this.a=d},
bc5:function bc5(d){this.a=d},
bc6:function bc6(d,e){this.a=d
this.b=e},
bcc:function bcc(){},
bcd:function bcd(){},
bcs:function bcs(d){this.a=d},
bct:function bct(d){this.a=d},
bcu:function bcu(d){this.a=d},
bcv:function bcv(d){this.a=d},
bcr:function bcr(d){this.a=d},
bcw:function bcw(d){this.a=d},
bcO:function bcO(d){this.a=d},
aiR:function aiR(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
XD:function XD(d,e){this.c=d
this.a=e},
yF:function yF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
M5:function M5(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
anD:function anD(d,e){var _=this
_.d=$
_.e5$=d
_.bd$=e
_.c=_.a=null},
bJD:function bJD(d,e){this.a=d
this.b=e},
a3m:function a3m(){},
cH2(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ad(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bn(j,"video/"))m=C.c.c_(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bI(k.h(0,"bytesSent"))
n=l==null?d:C.e.B(l)
l=A.bI(k.h(0,"packetsSent"))
o=l==null?d:C.e.B(l)
u=A.bI(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bI(k.h(0,"frameWidth"))
v=l==null?d:C.e.B(l)
l=A.bI(k.h(0,"frameHeight"))
w=l==null?d:C.e.B(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bI(k.h(0,a2))
p=l==null?d:C.e.B(l)
r=A.bI(k.h(0,"jitter"))
if(r==null)r=d
i=A.bI(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bI(k.h(0,a2))
q=l==null?d:C.e.B(l)
s=A.bI(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bI(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bI(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.B(l)
l=A.bI(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.S(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cfi(d){var x=new B.bWE(),w=J.J(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aH(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bWE:function bWE(){},
aZY:function aZY(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b__:function b__(d){this.a=d},
b_0:function b_0(d){this.a=d},
b_1:function b_1(d){this.a=d},
aZZ:function aZZ(d){this.a=d},
a69:function a69(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aBg:function aBg(d){this.a=d},
aBh:function aBh(d){this.a=d},
cfx(d){var x=y.U,w=A.D(new A.ai(A.a(d.split(" "),y.s),new B.bXj(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.o(C.b.gS(w),0).toUpperCase()
return(J.o(C.b.gS(w),0)+J.o(C.b.gaz(w),0)).toUpperCase()},
bXj:function bXj(){},
a9Y:function a9Y(){this.a=null},
aUN:function aUN(){},
oI:function oI(d,e,f){this.e=d
this.a=e
this.b=f},
aPZ:function aPZ(d){this.a=d},
aQ_:function aQ_(d){this.a=d},
c09(d){var x=new B.aat(d)
x.aId(d)
return x},
aat:function aat(d){this.d=d
this.c=null},
aPW:function aPW(d){this.a=d},
aPX:function aPX(d){this.a=d},
aPY:function aPY(d){this.a=d},
RD:function RD(){},
aPL:function aPL(){},
aPM:function aPM(){},
aPN:function aPN(d){this.a=d},
aPK:function aPK(d){this.a=d},
csR(d,e){var x=y.N
x=new B.acq(d,e,A.z(x,y.E),A.z(x,y.z))
x.aIn(d,e)
return x},
acq:function acq(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aUP:function aUP(d){this.a=d},
aUQ:function aUQ(d){this.a=d},
aUR:function aUR(d){this.a=d},
aUS:function aUS(d){this.a=d},
aUT:function aUT(d){this.a=d},
aUU:function aUU(d){this.a=d},
aUV:function aUV(d){this.a=d},
aUW:function aUW(d){this.a=d},
aUO:function aUO(d){this.a=d},
aUX:function aUX(d){this.a=d},
csU(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d4(x,A.W(x).i("d4<1,aC>"))
x=J.ck(x,new B.aV0(),y.W)
return A.D(x,!0,x.$ti.i("az.E"))},
csT(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aV_(w))
return w},
csS(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aUZ(w))
return w},
aV0:function aV0(){},
aV_:function aV_(d){this.a=d},
aUZ:function aUZ(d){this.a=d},
acs:function acs(d){this.a=d},
aV1:function aV1(){},
c0I:function c0I(d){this.a=d},
cFn(){return C.b.na(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bXr())!==-1},
bXr:function bXr(){},
c9Y(){var x=A.a([],y.d),w=$.c9Z
$.c9Z=w+1
return new B.TF(w,x,D.aNw,$.aj())},
TF:function TF(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aV7:function aV7(d){this.a=d},
aV3:function aV3(d){this.a=d},
aV4:function aV4(d){this.a=d},
aV5:function aV5(d){this.a=d},
aV6:function aV6(){},
c0J(d,e,f){return new B.TH(d,f,e,null)},
TH:function TH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
TI:function TI(){this.c=this.a=null},
aV8:function aV8(){},
aVa:function aVa(d){this.a=d},
aV9:function aV9(d){this.a=d},
c7S(d,e,f,g){var x,w={}
w.a=d
x=new B.a8F(g.i("a8F<0>"))
x.aHU(e,f,w,g)
return x},
a8F:function a8F(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aJ2:function aJ2(d,e){this.a=d
this.b=e},
aJ1:function aJ1(d){this.a=d},
Zl:function Zl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bgp:function bgp(){},
aeY:function aeY(d){this.b=this.a=$
this.$ti=d},
aeZ:function aeZ(){},
bZQ(d,e){return B.cmp(d,e)},
cmp(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bZQ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.YV("ws")&&!d.YV("wss"))throw A.l(A.fb(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.zK(r,A.hY(null,null,null,!1,y.D))
u=new A.aD($.aI,y.cF)
p=new A.bf(u,y.V)
if(J.q(r.readyState,1))p.d4(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hO(new B.KE("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pr(r,"open",!1,y.C).gS(0).be(0,new B.aAa(p,q),y.H)
t=y.C
s=y.H
new A.pr(r,"error",!1,t).gS(0).be(0,new B.aAb(p,q),s)
A.hL(r,"message",new B.aAc(q),!1,y.m)
new A.pr(r,"close",!1,t).gS(0).be(0,new B.aAd(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bZQ,w)},
zK:function zK(d,e){this.a=d
this.b=e},
aAa:function aAa(d,e){this.a=d
this.b=e},
aAb:function aAb(d,e){this.a=d
this.b=e},
aAc:function aAc(d){this.a=d},
aAd:function aAd(d,e){this.a=d
this.b=e},
c1n(){return new B.KD("Connection Closed")},
uN:function uN(){},
Ka:function Ka(d){this.a=d},
FD:function FD(d){this.a=d},
G2:function G2(d,e){this.a=d
this.b=e},
KE:function KE(d){this.a=d},
KD:function KD(d){this.a=d},
clI(d){var x=null,w=$.aI,v=new B.aeY(y.Z),u=y.X,t=A.hY(x,x,x,!0,u),s=A.hY(x,x,x,!0,u)
v.a=B.c7S(new A.cX(s,A.x(s).i("cX<1>")),new A.MA(t),!0,u)
v.b=B.c7S(new A.cX(t,A.x(t).i("cX<1>")),new A.MA(s),!1,u)
v=new B.awx(new A.bf(new A.aD(w,y.d4),y.w),v)
v.aHE(d)
return v},
awx:function awx(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
awB:function awB(d){this.a=d},
awy:function awy(d){this.a=d},
awz:function awz(d){this.a=d},
awA:function awA(d,e){this.a=d
this.b=e},
awC:function awC(d){this.a=d},
asT:function asT(d,e){this.b=d
this.a=e},
agv:function agv(d){this.a=d},
cEV(d){switch(d){case"new":return D.aNj
case"checking":return D.aNk
case"connected":return D.aNm
case"completed":return D.aNl
case"failed":return D.OH
case"disconnected":return D.aNo
case"closed":return D.OI
case"count":return D.aNn}return D.OI},
cEW(d){switch(d){case"new":return D.OJ
case"gathering":return D.aNp
case"complete":return D.aNq}return D.OJ},
cHl(d){switch(d){case"stable":return D.aNr
case"have-local-offer":return D.aNs
case"have-local-pranswer":return D.aNu
case"have-remote-offer":return D.aNt
case"have-remote-pranswer":return D.aNv
case"closed":return D.OS}return D.OS},
cGO(d){switch(d){case"new":return D.OM
case"connecting":return D.ON
case"connected":return D.OO
case"closed":return D.v1
case"disconnected":return D.OL
case"failed":return D.OK}return D.v1},
cgq(d){if(d==null)return null
return $.cHL.h(0,d)},
xI:function xI(d,e){this.a=d
this.b=e},
TB:function TB(d,e){this.a=d
this.b=e},
xG:function xG(d,e){this.a=d
this.b=e},
nC:function nC(d,e){this.a=d
this.b=e},
act:function act(d,e){this.a=d
this.b=e},
xH:function xH(d,e){this.a=d
this.b=e},
aUM:function aUM(){},
RE:function RE(){},
HZ:function HZ(){},
aPJ:function aPJ(){},
IW:function IW(d,e,f){this.a=d
this.b=e
this.c=f},
TC:function TC(){},
c0H:function c0H(){},
acr:function acr(){},
IX:function IX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
IV:function IV(d){this.b=d},
aUY:function aUY(d){this.d=d},
TD:function TD(){},
aV2:function aV2(){},
CG:function CG(d,e){this.a=d
this.b=e},
VE:function VE(d,e,f){this.a=d
this.b=e
this.d=f},
TE:function TE(d,e){this.b=d
this.c=e},
TG:function TG(d,e,f){this.a=d
this.b=e
this.c=f},
c2Q(){var x=0,w=A.k(y.H),v
var $async$c2Q=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c2Q,w)},
c_M(d){var x=0,w=A.k(y.y)
var $async$c_M=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$c_M,w)},
aaL(d){var x=0,w=A.k(y.H),v
var $async$aaL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b4F("enableSpeakerphone",A.S(["enable",d],y.N,v),v,v),$async$aaL)
case 2:return A.i(null,w)}})
return A.j($async$aaL,w)},
aRQ(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aRQ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.ka(y.f.a(A.EZ(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.VB(0,u),$async$aRQ)
case 5:case 4:v=A.dv(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aRQ,w)},
b4F(d,e,f,g){return B.cwh(d,e,f,g,f.i("0?"))},
cwh(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b4F=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b4E(),$async$b4F)
case 3:v=D.Ki.ca(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b4F,w)},
b4E(){var x=0,w=A.k(y.H),v,u
var $async$b4E=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cbS?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Ki.ca("initialize",A.S(["options",A.z(v,u)],v,u),!1,y.H),$async$b4E)
case 4:$.cbS=!0
case 3:return A.i(null,w)}})
return A.j($async$b4E,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.GE.prototype={
D(d,e){this.a.D(0,e)},
dP(d,e){this.a.dP(d,e)},
ah(d){return this.a.ah(0)},
$ien:1}
B.Vf.prototype={
hW(d){var x=A.cE("subscription"),w=A.hY(new B.b08(x),null,null,!0,this.$ti.y[1])
x.b=d.i7(new B.b09(this,w),w.goZ(w),w.grV())
return new A.cX(w,A.x(w).i("cX<1>"))}}
B.axW.prototype={}
B.JH.prototype={}
B.a6u.prototype={}
B.wh.prototype={
T(){return new B.YD(A.ba(y.N),C.U)}}
B.YD.prototype={
a_(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a5()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.aZY(B.c9Y(),B.c9Y())
p.d!==$&&A.aJ()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a69(new A.db(o,o,y.g),new A.db(o,o,y.n))
p.e!==$&&A.aJ()
p.e=v
x.ch=new B.bcQ(p)
p.fy=!0
p.fx!==$&&A.aJ()
p.fx=new B.a9Y()
u=w.x
if(u!=null){t=$.jc()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jc()
t=p.r
s=w.e
q=w.d
u.bkH(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Uk()
return}if(x.f)p.RM()
p.rr()},
RM(){var x=0,w=A.k(y.H),v,u=this,t
var $async$RM=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.tw("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$RM)
case 3:case 1:return A.i(v,w)}})
return A.j($async$RM,w)},
m(){var x=this,w=x.cy
if(w!=null)w.Y(0)
w=x.db
if(w!=null)w.Y(0)
w=x.dx
if(w!=null)w.Y(0)
w=x.dy
if(w!=null)w.Y(0)
w=x.fr
if(w!=null)w.Y(0)
w=x.fx
w===$&&A.e()
w.eb()
if(x.fy)w.hu()
w=$.jc()
if(!(w.r&&w.a===x.r&&!x.y)){B.bVu()
w=x.d
w===$&&A.e()
w.hu()
w=x.e
w===$&&A.e()
w.M9()}x.ab()},
Uk(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Uk=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.gtz()
o=$.jc()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pA(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aP(o,0,!1).es(m)}B.cf8(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.c(o.bj("/messagerie/appels/"+s.r+"/signaux"),$async$Uk)
case 7:r=e
for(o=J.ad(r),m=s.f;o.t();){q=o.gH(o)
p=B.c0T(q)
m.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.m6(A.b("Appel termin\xe9"))
x=1
break $async$outer}}u=2
x=6
break
case 4:u=3
k=t
x=6
break
case 3:x=2
break
case 6:o=s.c!=null
if(!o||s.y){x=1
break}n.f=new B.bcE(s)
n.r=new B.bcF(s)
n.w=new B.bcG(s)
s.z=!0
if(o)s.p(new B.bcH())
s.dx=A.j6(C.cs,new B.bcI(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.bV(n,A.x(n).i("bV<1>")).dj(s.gapz())
o=o.w
s.fr=new A.bV(o,A.x(o).i("bV<1>")).dj(new B.bcJ())
s.cy=A.j6(C.eg,new B.bcK(s))
s.xe()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Uk,w)},
aQf(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.di(C.eh,new B.bcg(this))},
rr(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rr=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rr)
case 10:r=e
j=s.r=B.axX(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.c(i.E3(j.c),$async$rr)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jc()
i.bks(j)
B.cf8(s.r)
if(s.a.f)i.WT()
q=B.axX(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.m6(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.gtz()
g="ice"
s.a.toString
j=$.ao()
p=j.XK()
o=s.IO()
x=12
return A.c(p,$async$rr)
case 12:n=e
m=B.cnp(n)
x=15
return A.c(o,$async$rr)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.bcj(s))
x=16
return A.c(A.hS(C.mN,null,y.z),$async$rr)
case 16:if(s.c==null){x=1
break}s.m6(null)
x=1
break
case 14:s.aQf()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.vZ(A.S(["iceServers",m.a],y.N,y.z),!1),$async$rr)
case 17:j.f=new B.bck(s)
j.r=new B.bcl(s)
j.w=new B.bcm(s)
if(s.c==null){x=1
break}s.p(new B.bcn(s))
i.brd()
s.dx=A.j6(C.cs,new B.bco(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.bV(i,A.x(i).i("bV<1>")).dj(s.gapz())
i=j.w
s.fr=new A.bV(i,A.x(i).i("bV<1>")).dj(new B.bcp())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.aq(l)!==0){s.a.toString
$.ao()
j.Wp(C.c.pw("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.j6(C.eg,new B.bcq(s))
s.xe()
u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
if(s.c==null){x=1
break}A.pE().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aAh(A.t(k)))
j=s.c
j.toString
i=k instanceof A.co?k.a:s.b_X(g)
j.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.m6(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rr,w)},
b_X(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
IO(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$IO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a2j(),$async$IO)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.EW(!1),$async$IO)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IO,w)},
a2j(){var x=0,w=A.k(y.y),v,u=this
var $async$a2j=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.avj(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a2j,w)},
xe(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$xe=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.c(p.bj("/messagerie/appels/"+s.r+"/signaux"),$async$xe)
case 7:r=e
for(p=J.ad(r);p.t();){q=p.gH(p)
s.apA(B.c0T(q))}u=2
x=6
break
case 4:u=3
n=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$xe,w)},
apA(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.JG(d)
break
case"reponse":if(!t.a.f)return
v=B.cg0(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.VA(A.S(["sdp",v.a,"type",v.b],y.N,y.z)).be(0,new B.bcM(t),y.a).h7(new B.bcN(t))
break
case"candidat_ice":u=B.cD0(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Vv(A.S(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Hv()
break
case"refuse":t.m6(A.b("Appel refus\xe9"))
break
case"annule":t.m6(A.b("Appel annul\xe9"))
break
case"termine":t.m6(A.b("Appel termin\xe9"))
break}},
Hv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Hv=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qb(),$async$Hv)
case 9:if(e)if(s.c!=null&&!s.y)s.p(new B.bcf(s))
u=2
x=8
break
case 6:u=5
o=t
x=8
break
case 5:x=2
break
case 8:case 4:if(s.c==null||s.y||s.x){x=1
break}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Dx(),$async$Hv)
case 14:r=e
if(s.c!=null&&!s.y)s.S0("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.m6(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hv,w)},
JG(d){return this.b7R(d)},
b7R(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$JG=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cg0(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qb(),$async$JG)
case 9:if(f)if(s.c!=null&&!s.y)s.p(new B.bcA(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.p(new B.bcB(s))
$.jc().avF("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Dy(A.S(["sdp",n.a,"type",n.b],y.N,y.z)),$async$JG)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.TP()
s.S0("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.m6(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$JG,w)},
TP(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$TP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.eb()
u.p(new B.bcx(u,!1))
t=$.jc()
t.bti()
s=u.Q
t.aav(u.as,s)
B.c2Q()
case 1:return A.i(v,w)}})
return A.j($async$TP,w)},
x9(d,e,f){return this.aRX(d,e,f)},
S0(d,e){return this.x9(d,e,!0)},
aRX(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$x9=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.c(s.atB(t.r,e,d),$async$x9)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.m6(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$x9,w)},
Ju(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Ju=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.eb()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ao()
x=9
return A.c(q.Mw(r,"termine"),$async$Ju)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bVu()
$.jc().OH()
r=s.c
if(r!=null)A.R(r,!1).cg()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ju,w)},
anh(){var x=this
if(!x.x||x.y)return
$.jc().buS()
x.p(new B.bcy(x))
$.aW.aW$.push(new B.bcz(x))},
m6(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.eb()
x=v.r
if(x.length!==0){v.a.toString
w=$.ao()
w.Mw(x,"termine").h7(new B.bcL())}if(d!=null&&v.c!=null)v.c.C(y.q).f.K(A.P(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.bVu()
$.jc().OH()
x=v.c
if(x!=null)A.R(x,!1).cg()},
QR(){var x=0,w=A.k(y.H),v=this,u,t
var $async$QR=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a1l(u),$async$QR)
case 2:if(v.c!=null)v.p(new B.bcb(v,u))
$.jc().aav(v.as,u)
return A.i(null,w)}})
return A.j($async$QR,w)},
QQ(){var x=0,w=A.k(y.H),v=this,u,t
var $async$QQ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.QL(!v.as),$async$QQ)
case 2:u=$.jc()
t=v.Q
u.aav(v.as,t)
return A.i(null,w)}})
return A.j($async$QQ,w)},
QL(d){return this.aKb(d)},
aKb(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$QL=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.G7(d),$async$QL)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a8(o)
A.pE().$1("Appel : haut-parleur impossible : "+A.aAh(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.bc8(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$QL,w)},
AQ(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$AQ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.CU(),$async$AQ)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.PR(!0),$async$AQ)
case 6:if(u.c==null||u.y){x=1
break}u.p(new B.bc9(u))
$.jc().avE(!0)
u.S0("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.PR(q),$async$AQ)
case 7:if(u.c!=null)u.p(new B.bca(u,q))
$.jc().avE(q)
case 1:return A.i(v,w)}})
return A.j($async$AQ,w)},
GU(){var x=0,w=A.k(y.H),v=this,u
var $async$GU=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.VJ(),$async$GU)
case 2:return A.i(null,w)}})
return A.j($async$GU,w)},
aoS(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jc()
if(w.x){u=A.b(v)
x=C.d.ao(w.cx.a,1e6)
return u+" "+(C.c.by(C.d.k(C.d.ao(x,60)),2,"0")+":"+C.c.by(C.d.k(C.d.aj(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
QS(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$QS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.CU(),$async$QS)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.bce(u))
$.jc().avF("video")
u.S0("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$QS,w)},
GC(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$GC=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Qd(),$async$GC)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bX(s)?A.b("Statistiques indisponibles pour cet appel."):B.cfi(s)
t=u.c
t.toString
x=4
return A.c(A.bJ(null,null,!0,null,new B.bc7(r),t,null,!0,y.H),$async$GC)
case 4:case 1:return A.i(v,w)}})
return A.j($async$GC,w)},
GX(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$GX=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.D0(),$async$GX)
case 5:if(u.c!=null)u.p(new B.bcc())
x=1
break
case 4:x=6
return A.c(t.zu(),$async$GX)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.K(A.P(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.bcd())
case 1:return A.i(v,w)}})
return A.j($async$GX,w)},
b2P(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.ai8,u,new B.bcs(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.e4,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.b4(x?D.afq:D.afl,C.f,u,u)
t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bct(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e4,u,u,u),u,u))}if(v.x){t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.ai5,u,new B.bcu(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.e4,u,u,u),u,u))
t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.ahV,u,new B.bcv(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.e4,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.el(D.qF,new B.bcw(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pA(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eo(p,B.c0J(o.e,!1,D.OT),C.r,!1,p,q.gafS(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bN(A.H(A.a([new B.M5(x,v,u,56,p),C.Q,B.ce3(x,22),C.u,A.d(q.aoS(),p,p,p,p,p,D.wn,p,p,p)],y.p),C.n,C.h,C.H),p,p)}x=A.a([A.abR(0,x)],y.p)
if(q.ch)x.push(A.h5(p,A.n_(A.Q(12),B.c0J(o.d,!0,D.OT),C.b4),160,p,p,16,16,110))
if(q.ch)x.push(A.h5(p,new A.aw(36,36,A.aL(!1,D.ai7,C.k,p,C.o,p,p,p,p,q.gafS(),p,A.cv(C.a6X,p,p,p,p,C.P,C.cU,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.h5(p,new B.XD(q.gang(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.h5(24,B.ccc(q.ay,!0,v,o,q.gafV(),q.gafR(),q.gafT(),q.gafU(),q.gam0(),q.gamV(),!0),p,p,0,0,p,p))
x=A.eV(C.bA,x,C.i,C.bw,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.h5(p,A.oN(B.c0J(o.e,!1,D.v3),0),1,p,0,p,0,1))
if(q.x)v.push(A.h5(p,new B.XD(q.gang(),p),p,p,16,p,16,p))
o=B.ce3(q.a.e,24)
u=A.d(q.aoS(),p,p,p,p,p,D.wn,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.as(A.bN(new B.M5(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.H(A.a([C.Q,o,C.u,new A.O(C.mV,u,p),t,B.ccc(q.ay,!1,r,s,q.gafV(),q.gafR(),q.gafT(),q.gafU(),q.gam0(),q.gamV(),q.x),C.Q],x),C.n,C.h,C.j))
v=A.eV(C.bA,v,C.i,C.bw,p)
o=v}return A.aU1(w,A.e7(p,C.m,A.ft(!0,o,C.P,!0),p,p,p),new B.bcO(q),y.K)}}
B.aiR.prototype={
A(d){var x,w,v=this,u=null,t=A.Q(28),s=A.as(new B.yF(C.t3,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.afs:D.aft,q=A.b("Appel vid\xe9o")
r=A.as(new B.yF(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.afd:D.afc
w=y.p
q=A.ab(A.a([s,r,A.as(new B.yF(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.j)
x=A.b("Plus")
return A.a1(u,A.H(A.a([q,C.Q,A.ab(A.a([A.as(new B.yF(C.BG,!1,x,v.r?v.Q:u,u,u),1),A.as(new B.yF(D.BB,!1,A.b("Terminer"),v.as,C.ea,u),1),D.adu],w),C.n,C.h,C.j)],w),C.n,C.h,C.H),C.k,u,u,new A.ah(D.qF,u,u,t,u,u,C.y),u,u,u,C.AQ,D.aak,u,u,u)}}
B.XD.prototype={
A(d){var x=null
return A.H(A.a([new A.aw(48,48,A.aL(!1,D.ahU,C.k,x,C.o,x,x,x,x,this.c,x,A.cv(C.k2,x,x,x,x,C.P,C.cU,x,x)),x),C.af,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.SC,x,x,x)],y.p),C.n,C.h,C.H)}}
B.yF.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.k2
if(!r)x=C.f
else x=u.d?C.m:C.f
r=u.f
w=r==null?0.4:1
v=A.cv(s,t,t,t,t,C.P,C.cU,t,t)
return A.oN(A.H(A.a([new A.aw(72,72,A.aL(!1,A.b4(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.aV2,C.a9,t,t)],y.p),C.n,C.h,C.H),w)}}
B.M5.prototype={
T(){return new B.anD(null,null)}}
B.anD.prototype={
a_(){var x,w=this
w.a5()
x=A.cb(null,A.cM(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Oq(0,!0)
w.d!==$&&A.aJ()
w.d=x},
aZ(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cM(0,0,x?1100:2400,0)
w.Oq(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aGZ()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.l6(v,x,v,v,t):A.l6(C.t,v,A.d(B.cfx(u.c),v,v,v,v,v,A.L(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.A,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.aw(r,r,A.i7(q,new B.bJD(w,s),u),v)}}
B.a3m.prototype={
m(){var x=this,w=x.bd$
if(w!=null)w.R(0,x.gf9())
x.bd$=null
x.ab()},
bM(){this.cE()
this.cv()
this.fa()}}
B.aZY.prototype={
EW(d){return this.bt_(!1)},
bt_(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$EW=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.is(0),$async$EW)
case 3:$.avT()
s=y.N
r=A.S(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.RD().A3(0,A.S(["audio",r,"video",!1],s,y.z)),$async$EW)
case 4:q=f
u.b=q
t.sAh(0,q)
case 1:return A.i(v,w)}})
return A.j($async$EW,w)},
vZ(d,e){return this.btP(d,!1)},
btP(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vZ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.is(0),$async$vZ)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.EW(!1),$async$vZ)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.avT().a8u(d,A.z(y.N,y.z)),$async$vZ)
case 6:t=v.a=g
s=u.FX(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Vs(0,p,u),$async$vZ)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.c(v.C7(),$async$vZ)
case 11:t.e=new B.b__(v)
t.Q=new B.b_0(v)
t.d=new B.b_1(v)
return A.i(null,w)}})
return A.j($async$vZ,w)},
aQ6(d){var x,w,v,u=this
u.c=d
x=d.pA(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sAh(0,d)
u.GO()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sAh(0,d)
v=u.r
if(v!=null)v.$0()}}},
GO(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$GO=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Pj(0)
if(m==null)m=C.a_
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aRQ(n,s),$async$GO)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a8(l)
A.pE().$1("Appel : volume distant impossible : "+A.aAh(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$GO,w)},
C7(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$C7=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.S(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.csU(o)
m=B.csT(o)
B.csS(o)
r=new B.aUY(m)
q=r.d
if(q==null||J.aq(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Gb(r),$async$C7)
case 7:u=2
x=6
break
case 4:u=3
h=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$C7,w)},
Dx(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Dx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.WB(0),$async$Dx)
case 3:t=e
x=4
return A.c(s.G9(0,t),$async$Dx)
case 4:v=A.S(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Dx,w)},
Dy(d){return this.bjI(d)},
bjI(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Dy=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Gc(0,new B.CG(d.h(0,"sdp"),d.h(0,"type"))),$async$Dy)
case 3:x=4
return A.c(s.Wy(0),$async$Dy)
case 4:t=f
x=5
return A.c(s.G9(0,t),$async$Dy)
case 5:v=A.S(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Dy,w)},
VA(d){return this.bfA(d)},
bfA(d){var x=0,w=A.k(y.H),v=this,u
var $async$VA=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ak("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Gc(0,new B.CG(d.h(0,"sdp"),d.h(0,"type"))),$async$VA)
case 2:return A.i(null,w)}})
return A.j($async$VA,w)},
Vv(d){return this.bfk(d)},
bfk(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Vv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Vm(new B.IW(A.a6(d.h(0,"candidate")),A.a6(d.h(0,"sdpMid")),A.dS(d.h(0,"sdpMLineIndex")))),$async$Vv)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Vv,w)},
a1l(d){return this.aBc(d)},
aBc(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a1l=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Pj(0)
if(r==null)r=C.a_
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slo(0,t)
return A.i(null,w)}})
return A.j($async$a1l,w)},
G7(d){return this.aB1(d)},
aB1(d){var x=0,w=A.k(y.H),v=this
var $async$G7=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aaL(d),$async$G7)
case 2:v.CW=d
x=3
return A.c(v.GO(),$async$G7)
case 3:return A.i(null,w)}})
return A.j($async$G7,w)},
PR(d){return this.aAU(d)},
aAU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$PR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pA(0)
if(s==null)s=C.a_
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slo(0,d)
return A.i(null,w)}})
return A.j($async$PR,w)},
VJ(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$VJ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pA(0)
if(s==null)s=D.Et
if(s.length===0){x=1
break}x=3
return A.c(B.c_M(C.b.gS(s)),$async$VJ)
case 3:case 1:return A.i(v,w)}})
return A.j($async$VJ,w)},
qb(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qb=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pA(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.avT()
m=y.N
l=y.S
x=7
return A.c(new B.RD().A3(0,A.S(["audio",!1,"video",A.S(["facingMode","user","width",A.S(["ideal",640],m,l),"height",A.S(["ideal",480],m,l),"frameRate",A.S(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qb)
case 7:r=a2
q=J.c56(r)
if(J.aq(q)===0){v=!1
x=1
break}p=J.eN(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dv(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cZ(m,y.H),$async$qb)
case 8:s.d.sAh(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.ckS(e,p,m),$async$qb)
case 9:o=a2
s.as=o
x=10
return A.c(s.C7(),$async$qb)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c55(m)
if(m==null)m=C.a_
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a4s(n)
if(!i.b(g)){f=new A.aD($.aI,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qb)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qb,w)},
CU(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$CU=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qb(),$async$CU)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Dx(),$async$CU)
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
case 7:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$CU,w)},
zu(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$zu=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.c5()===C.aW){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.avT()
x=7
return A.c(new B.RD().FL(A.S(["video",!0,"audio",!1],y.N,y.z)),$async$zu)
case 7:q=a3
p=J.c56(q)
if(J.aq(p)===0){v=!1
x=1
break}o=J.eN(p)
l=s.b
k=l==null?null:l.pA(0)
n=k==null?D.Et:k
s.ax=J.aq(n)!==0?J.eN(n):null
x=8
return A.c(r.a_P(o),$async$zu)
case 8:s.at=q
s.ay=!0
s.d.sAh(0,q)
x=9
return A.c(s.C7(),$async$zu)
case 9:o.c=new B.aZZ(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.c55(l)
if(l==null)l=C.a_
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a4s(m)
if(!g.b(e)){d=new A.aD($.aI,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$zu)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zu,w)},
D0(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$D0=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a_P(q),$async$D0)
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
o=o==null?null:o.FX(0)
if(o==null)o=C.a_
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a4s(p)
if(!k.b(i)){h=new A.aD($.aI,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$D0)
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
s.d.sAh(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$D0,w)},
Qd(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Qd=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.clh(o),$async$Qd)
case 7:r=e
q=B.cH2(r,s.Q)
s.Q=q
A.pE().$1("Appel : statistiques : "+B.cfi(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aT
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Qd,w)},
hu(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hu=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.FX(0)
if(p==null)p=C.a_
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a4s(r)
if(!m.b(k)){j=new A.aD($.aI,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hu)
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
return A.c(B.aaL(!1),$async$hu)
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
p=p==null?null:p.ah(0)
x=20
return A.c(y.x.b(p)?p:A.cZ(p,y.H),$async$hu)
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
p=p==null?null:p.FX(0)
if(p==null)p=C.a_
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a4s(q)
if(!m.b(k)){j=new A.aD($.aI,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hu)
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
return A.c(s.d.m(),$async$hu)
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
return A.c(s.e.m(),$async$hu)
case 38:u=2
x=37
break
case 35:u=34
a0=t
x=37
break
case 34:x=2
break
case 37:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$hu,w)}}
B.a69.prototype={
gbhQ(){return this.b!=null&&!this.e},
Wp(d,e){return this.bhR(d,e)},
bhR(d,e){var x=0,w=A.k(y.H),v=this
var $async$Wp=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.GN(),$async$Wp)
case 2:return A.i(null,w)}})
return A.j($async$Wp,w)},
GN(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$GN=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aq(r)===0){x=1
break}u=4
q=B.clI(B.bZQ(A.cu(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$GN)
case 7:s.f=0
p=s.y
if(p!=null&&J.aq(p)!==0)try{o=y.N
q.gku().a.D(0,C.a5.fp(A.S(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.cX(o,A.x(o).i("cX<1>")).bh(s.gb6Y(),!0,s.gb58(),new B.aBg(s))
u=2
x=6
break
case 4:u=3
m=t
s.a5f()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$GN,w)},
b6Z(d){var x,w,v,u
try{x=C.a5.da(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.o(x,"type"),"signal_appel"))return
w=J.o(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.c0T(w))}catch(u){}},
a5f(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.auY[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.di(A.cM(0,0,0,x),new B.aBh(w))},
M9(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$M9=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cZ(s,y.H),$async$M9)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gku().ah(0)
x=7
return A.c(y._.b(s)?s:A.cZ(s,y.z),$async$M9)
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
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$M9,w)}}
B.a9Y.prototype={
tw(d){return this.bql(d)},
bql(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$tw=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a52():r).aS(0),$async$tw)
case 6:r=t.a
r.toString
x=7
return A.c(r.wv(A.vK(A.cu("asset:///"+d,0,null),null,null),null,!0),$async$tw)
case 7:x=8
return A.c(t.a.jj(C.JY),$async$tw)
case 8:x=9
return A.c(t.a.iD(1),$async$tw)
case 9:x=10
return A.c(t.a.ee(0),$async$tw)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a8(p)
A.pE().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$tw,w)},
eb(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$eb=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.cZ(s,y.H),$async$eb)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$eb,w)},
hu(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hu=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cZ(s,y.H),$async$hu)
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
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$hu,w)}}
B.aUN.prototype={
a8u(d,e){return this.bjm(d,e)},
bjm(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a8u=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.S(["mandatory",A.z(r,r),"optional",A.a([A.S(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hE(u,y.N,y.z)
t.v(0,d)
s=new r(y.m.a(A.bR(t)))
t=J.n(s)
v=B.csR(C.d2.gn7().bm(new A.fd(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a8u,w)}}
B.oI.prototype={
Pj(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d4(w,A.W(w).i("d4<1,aC>"))
J.fG(w,new B.aPZ(x))
return x},
pA(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d4(w,A.W(w).i("d4<1,aC>"))
J.fG(w,new B.aQ_(x))
return x},
FX(d){var x=A.D(this.Pj(0),!0,y.G)
C.b.v(x,this.pA(0))
return x}}
B.aat.prototype={
aId(d){var x=this,w=x.d
w.addEventListener("ended",A.bP(new B.aPW(x)))
w.addEventListener("mute",A.bP(new B.aPX(x)))
w.addEventListener("unmute",A.bP(new B.aPY(x)))},
slo(d,e){this.d.enabled=e},
VB(d,e){return this.bfD(0,e)},
bfD(d,e){var x=0,w=A.k(y.H),v=this
var $async$VB=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dt(v.d.applyConstraints(y.m.a(A.bR(e))),y.X),$async$VB)
case 2:return A.i(null,w)}})
return A.j($async$VB,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.RD.prototype={
A3(d,e){return this.aA5(0,e)},
aA5(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$A3=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cFn())if(y.f.b(e.h(0,"video"))&&J.o(e.h(0,"video"),"facingMode")!=null)J.fH(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aPL())
e.ce(0,"audio",new B.aPM())}catch(a0){A.pD("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eS(e.h(0,"audio"),i,i).ad(0,"optional")&&y.F.b(J.o(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.o(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fG(s,new B.aPN(r))
J.fH(e.h(0,"audio"),"optional")
J.mO(e.h(0,"audio"),r)}}catch(a0){q=A.a8(a0)
p=A.bj(a0)
A.pD("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bR(e)
x=10
return A.c(A.dt(o.getUserMedia(h.a(n)),h),$async$A3)
case 10:m=a2
i=m
h=i.id
v=new B.oI(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dt(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$A3)
case 11:l=a2
h=l
g=h.id
v=new B.oI(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
i=J.n(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$A3,w)},
FL(d){return this.azs(d)},
azs(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$FL=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bR(d)
n=y.m
x=10
return A.c(A.dt(s.getDisplayMedia(n.a(r)),n),$async$FL)
case 10:q=f
n=q
m=n.id
v=new B.oI(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bR(A.S(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dt(n.getUserMedia({video:m,audio:l}),y.m),$async$FL)
case 11:p=f
l=p
m=l.id
v=new B.oI(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a8(j)
n=J.n(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$FL,w)}}
B.acq.prototype={
aIn(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bP(new B.aUP(x)))
w.addEventListener("icecandidate",A.bP(new B.aUQ(x)))
w.addEventListener("iceconnectionstatechange",A.bP(new B.aUR(x)))
w.onicegatheringstatechange=A.bP(new B.aUS(x))
w.addEventListener("signalingstatechange",A.bP(new B.aUT(x)))
if(!$.c3D())w.addEventListener("connectionstatechange",A.bP(new B.aUU(x)))
w.addEventListener("negotiationneeded",A.bP(new B.aUV(x)))
w.addEventListener("track",A.bP(new B.aUW(x)))},
WB(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$WB=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dt(s.createOffer(y.m.a(A.bR(A.z(y.N,y.z)))),y.A),$async$WB)
case 3:t=f
v=new B.CG(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$WB,w)},
Wy(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Wy=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dt(s.createAnswer(y.m.a(A.bR(A.z(y.N,y.z)))),y.A),$async$Wy)
case 3:t=f
v=new B.CG(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Wy,w)},
G9(d,e){return this.aB6(0,e)},
aB6(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$G9=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dt(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$G9)
case 2:return A.i(null,w)}})
return A.j($async$G9,w)},
Gc(d,e){return this.aBm(0,e)},
aBm(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Gc=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dt(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Gc)
case 2:return A.i(null,w)}})
return A.j($async$Gc,w)},
Vm(d){return this.beT(d)},
beT(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Vm=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dt(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Vm)
case 2:return A.i(null,w)}})
return A.j($async$Vm,w)},
Pw(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Pw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dt(r.getStats(),y.m),$async$Pw)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a3H(new B.aUX(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Pw,w)},
ah(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ah=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dv(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ah,w)},
Vs(d,e,f){return this.bff(0,e,f)},
bff(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Vs=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.acs(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vs,w)}}
B.acs.prototype={
a_P(d){return this.bvk(d)},
bvk(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_P=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a8(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a_P,w)},
Gb(d){return this.aBe(d)},
aBe(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Gb=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("a4<1,am<m,@>>")
n=A.bR(A.D(new A.a4(o,new B.aV1(),n),!0,n.i("az.E")))
o=n==null?A.bR([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dt(p.setParameters(r),y.X),$async$Gb)
case 7:x=8
return A.c(A.dv(!0,y.y),$async$Gb)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a8(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Gb,w)}}
B.c0I.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a8(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.TF.prototype={
savS(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Eh()
if(x!=null)x.style.objectFit=e},
apH(){var x=this,w=x.Eh(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.asz(u,x.z!=null,0,t))},
sAh(d,e){var x,w,v,u,t=this
if(e==null){x=t.Eh()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pA(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ad(y.l.b(x)?x:new A.d4(x,A.W(x).i("d4<1,aC>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Pj(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ad(y.l.b(x)?x:new A.d4(x,A.W(x).i("d4<1,aC>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aRR()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Eh()
if(u!=null){u.srcObject=t.x
x=t.Eh()
x.toString
t.afz(x)}t.sn(0,t.a.bim(t.z!=null))},
aRR(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Eh(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].Y(0)
q=u.Eh()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eL()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
is(d){var x=0,w=A.k(y.H),v=this
var $async$is=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Nh()
$.rF().w4("RTCVideoRenderer-"+v.Q,new B.aV7(v),!0)
return A.i(null,w)}})
return A.j($async$is,w)},
afz(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.TH.prototype={
T(){return new B.TI()}}
B.TI.prototype={
a_(){var x,w,v=this
v.a5()
v.a.c.aa(0,v.gb1y())
x=v.a
w=x.c
w.as=x.e
w.savS(0,x.d===D.v3?"contain":"cover")},
b1z(){if(this.c!=null)this.p(new B.aV8())},
m(){if(this.c!=null)this.ab()},
aZ(d){var x,w
this.ba(d)
A.di(A.cM(0,0,10,0),new B.aVa(this))
x=this.a
w=x.c
w.savS(0,x.d===D.v3?"contain":"cover")},
A(d){return new A.qq(new B.aV9(this),null)}}
B.a8F.prototype={
aHU(d,e,f,g){var x=this,w=$.aI
x.a!==$&&A.aJ()
x.a=new B.Zl(d,x,new A.bf(new A.aD(w,y.c),y.u),e)
if(f.a.giN())f.a=new B.Vf(g.i("@<0>").aO(g).i("Vf<1,2>")).hW(f.a)
w=A.hY(null,new B.aJ2(f,x),null,!0,g)
x.b!==$&&A.aJ()
x.b=w},
alQ(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.ah(0)}}
B.Zl.prototype={
D(d,e){if(this.e)throw A.l(A.ak("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dP(d,e){if(this.e)throw A.l(A.ak("Cannot add event after closing."))
if(this.d)return
this.aUz(d,e)},
h5(d){return this.dP(d,null)},
aUz(d,e){var x=this
if(x.w){x.a.a.dP(d,e)
return}x.c.k0(d,e)
x.alR()
x.b.alQ()
x.a.a.ah(0).h7(new B.bgp())},
ah(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.alQ()
x.c.d4(0,x.a.a.ah(0))}return x.c.a},
alR(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.di(0)
return},
$ien:1}
B.aeY.prototype={}
B.aeZ.prototype={}
B.zK.prototype={
agQ(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.G2(d,e))
x.ah(0)},
adl(d){var x
if((this.b.b&4)!==0)throw A.l(B.c1n())
x=A.bR(d)
x.toString
this.a.send(x)},
yp(d,e,f){return this.bhv(0,e,f)},
bhv(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$yp=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c1n())
u.ah(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$yp,w)},
$ic1m:1}
B.uN.prototype={}
B.Ka.prototype={
l(d,e){if(e==null)return!1
return e instanceof B.Ka&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.FD.prototype={
l(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.FD&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.he(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.G2.prototype={
l(d,e){if(e==null)return!1
return e instanceof B.G2&&e.a===this.a&&e.b===this.b},
gE(d){return A.he([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.KE.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibl:1}
B.KD.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.awx.prototype={
gku(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aS()
v=w.w=new B.asT(w,x)}return v},
aHE(d){d.ix(0,new B.awB(this),new B.awC(this),y.a)}}
B.asT.prototype={
ah(d){var x=this.b
x.e=x.d=null
return this.aDf(0)}}
B.agv.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibl:1}
B.xI.prototype={
J(){return"RTCSignalingState."+this.b}}
B.TB.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.xG.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nC.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.act.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.xH.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aUM.prototype={}
B.RE.prototype={}
B.HZ.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aPJ.prototype={}
B.IW.prototype={}
B.TC.prototype={}
B.c0H.prototype={}
B.acr.prototype={}
B.IX.prototype={}
B.IV.prototype={}
B.aUY.prototype={}
B.TD.prototype={}
B.aV2.prototype={}
B.CG.prototype={}
B.VE.prototype={}
B.TE.prototype={}
B.TG.prototype={
asz(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.TG(x,w,v)},
bim(d){return this.asz(null,d,null,null)},
k(d){var x=this
return A.a7(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ax<~>()","~()","~(JH)","bC(IW)","bC(TE)","bC(nC)","~(@)","oI(@)","IV(aC)","am<m,@>(IX)","bC(c1m)","~(uN)"])
B.b08.prototype={
$0(){return J.ckV(this.a.bc())},
$S:1}
B.b09.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a8(v)
if(y.i.b(u)){x=u
w=A.bj(v)
this.b.dP(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bWb.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a5.fp(A.S(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:21}
B.bWa.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.axY.prototype={
$1(d){if(d==null)return null
return A.cl(J.n(d))},
$S:131}
B.bcQ.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bcP())},
$S:0}
B.bcP.prototype={
$0(){},
$S:0}
B.bcE.prototype={
$1(d){this.a.x9("candidat_ice",d,!1)},
$S:138}
B.bcF.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bcD(x))},
$S:0}
B.bcD.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bcG.prototype={
$0(){this.a.m6(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bcH.prototype={
$0(){},
$S:0}
B.bcI.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.bcC(x,w))},
$S:37}
B.bcC.prototype={
$0(){return this.a.cx=new A.aP(Date.now(),0,!1).es(this.b)},
$S:0}
B.bcJ.prototype={
$1(d){},
$S:219}
B.bcK.prototype={
$1(d){this.a.xe()},
$S:37}
B.bcg.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.x9("annule",C.aT,!1)
x.m6(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bcj.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bck.prototype={
$1(d){this.a.x9("candidat_ice",d,!1)},
$S:138}
B.bcl.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bci(x))},
$S:0}
B.bci.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bcm.prototype={
$0(){this.a.m6(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bcn.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bco.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.p(new B.bch(x,w))},
$S:37}
B.bch.prototype={
$0(){return this.a.cx=new A.aP(Date.now(),0,!1).es(this.b)},
$S:0}
B.bcp.prototype={
$1(d){},
$S:219}
B.bcq.prototype={
$1(d){this.a.xe()},
$S:37}
B.bcM.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.TP()},
$S:36}
B.bcN.prototype={
$1(d){this.a.m6(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bcf.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bcA.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bcB.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bcx.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aP(Date.now(),0,!1)
x.cx=C.U},
$S:0}
B.bcy.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bcz.prototype={
$1(d){var x=this.a.c
if(x!=null)A.R(x,!1).cg()},
$S:7}
B.bcL.prototype={
$1(d){return A.z(y.N,y.z)},
$S:189}
B.bcb.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bc8.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bc9.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bca.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bce.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bc7.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e4,x,x,x),v=this.a,u=A.dD(A.d(v,x,x,x,x,x,C.e4,x,x,x),x,C.r,x,x,C.I)
return A.bK(A.a([A.aT(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bc5(d),x,x),A.aT(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bc6(v,d),x,x)],y.p),D.qF,u,x,w)},
$S:6}
B.bc5.prototype={
$0(){return A.R(this.a,!1).cg()},
$S:0}
B.bc6.prototype={
$0(){var x,w,v=null
A.w3(new A.pX(this.a))
x=this.b
A.R(x,!1).cg()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.K(A.P(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bcc.prototype={
$0(){},
$S:0}
B.bcd.prototype={
$0(){},
$S:0}
B.bcs.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.GU()},
$S:0}
B.bct.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.GX()},
$S:0}
B.bcu.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).cg()
x.GC()},
$S:0}
B.bcv.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).Ny().be(0,new B.bcr(x),y.H)},
$S:0}
B.bcr.prototype={
$1(d){return this.a.anh()},
$S:12}
B.bcw.prototype={
$1(d){return A.ft(!0,A.H(this.a,C.n,C.h,C.H),C.P,!0)},
$S:153}
B.bcO.prototype={
$2(d,e){if(!d)this.a.Ju()},
$S:241}
B.bJD.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cbo(A.a1(u,u,C.k,u,u,new A.ah(u,u,A.c0(C.t.b6(t*(1-s)),3),u,u,u,C.b3),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a1(u,u,C.k,u,u,new A.ah(u,u,A.c0(C.t,2),u,u,u,C.b3),u,w,u,u,u,u,u,w)
e.toString
return A.eV(C.X,A.a([s,w,e],y.p),C.i,C.bw,u)},
$S:1120}
B.bWE.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aL(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1121}
B.b__.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.S(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b_0.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aQ6(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b_1.prototype={
$1(d){var x
if(d===D.OH){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aZZ.prototype={
$0(){var x=this.a
if(x.ay){x.D0()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.aBg.prototype={
$1(d){return this.a.a5f()},
$S:22}
B.aBh.prototype={
$0(){var x=this.a
if(!x.e)x.GN()},
$S:0}
B.bXj.prototype={
$1(d){return d.length!==0},
$S:8}
B.aPZ.prototype={
$1(d){return this.a.push(B.c09(d))},
$S:22}
B.aQ_.prototype={
$1(d){return this.a.push(B.c09(d))},
$S:22}
B.aPW.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:26}
B.aPX.prototype={
$1(d){},
$S:26}
B.aPY.prototype={
$1(d){},
$S:26}
B.aPL.prototype={
$0(){return!1},
$S:35}
B.aPM.prototype={
$0(){return!1},
$S:35}
B.aPN.prototype={
$1(d){J.fG(d,new B.aPK(this.a))},
$S:138}
B.aPK.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:47}
B.aUP.prototype={
$1(d){},
$S:26}
B.aUQ.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.IW(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:26}
B.aUR.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cEV(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.c3D())switch(w.cx.a){case 0:w.cy=D.OM
break
case 1:w.cy=D.ON
break
case 3:w.cy=D.OO
break
case 5:w.cy=D.OK
break
case 6:w.cy=D.OL
break
case 7:w.cy=D.v1
break
default:break}},
$S:33}
B.aUS.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cEW(w.iceGatheringState)},
$S:33}
B.aUT.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cHl(w.signalingState)},
$S:33}
B.aUU.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cGO(w.connectionState)},
$S:33}
B.aUV.prototype={
$1(d){},
$S:33}
B.aUW.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.c09(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d4(w,A.W(w).i("d4<1,aC>"))
v=J.ck(w,new B.aUO(v),y.h)
u.$1(new B.TE(A.D(v,!0,v.$ti.i("az.E")),x))}},
$S:26}
B.aUO.prototype={
$1(d){return new B.oI(d,d.id,this.a.as)},
$S:z+7}
B.aUX.prototype={
$2(d,e){var x,w,v=y.M.a(A.EZ(d)),u=A.z(y.N,y.z)
for(x=v.gdV(v),x=x.ga0(x);x.t();){w=x.gH(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.VE(d.id,d.type,u))},
$S:1122}
B.aV0.prototype={
$1(d){var x,w="id",v=y.f.a(A.EZ(d)),u=J.dc(v)
if(u.ad(v,w))u.j(v,w,C.e.B(A.io(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.IV(x)},
$S:z+8}
B.aV_.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.EZ(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bk(j)
x=d.maxFramerate
x=x==null?o:A.bk(x)
w=d.minBitrate
w=w==null?o:A.bk(w)
v=d.numTemporalLayers
v=v==null?o:A.bk(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bk(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.S(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cgq(p.h(0,"priority"))
l=k==null?D.v2:k
this.a.push(new B.IX(q,r,s,u,t,v,w,x,j,l,B.cgq(p.h(0,"networkPriority"))))},
$S:22}
B.aUZ.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bk(v)
u=d.parameters
u=u==null?s:A.EZ(u)
t=y.z
t=A.S(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.acr())},
$S:22}
B.aV1.prototype={
$1(d){var x,w,v=A.z(y.N,y.z)
v.j(0,"active",d.b)
x=d.a
if(x!=null)v.j(0,"rid",x)
x=d.c
if(x!=null)v.j(0,"maxBitrate",x)
x=d.e
if(x!=null)v.j(0,"maxFramerate",x)
x=d.d
if(x!=null)v.j(0,"minBitrate",x)
x=d.f
if(x!=null)v.j(0,"numTemporalLayers",x)
x=d.r
if(x!=null)v.j(0,"scaleResolutionDownBy",x)
x=d.x
if(x!=null)v.j(0,"scalabilityMode",x)
x=d.w
if(x!=null)v.j(0,"ssrc",x)
x=$.ckz()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bXr.prototype={
$1(d){return J.iu(self.window.navigator.userAgent,A.bQ(d,!1,!1))},
$S:8}
B.aV7.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].Y(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.afz(t)
v=y.bU.c
w.push(A.hL(t,"canplay",new B.aV3(x),!1,v))
w.push(A.hL(t,"resize",new B.aV4(x),!1,v))
w.push(A.hL(t,"error",new B.aV5(t),!1,v))
w.push(A.hL(t,"ended",new B.aV6(),!1,v))
return t},
$S:149}
B.aV3.prototype={
$1(d){this.a.apH()},
$S:22}
B.aV4.prototype={
$1(d){this.a.apH()},
$S:22}
B.aV5.prototype={
$1(d){var x,w,v=this.a.error
A.pD("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.K1.h(0,A.av(v,"code"))
x.toString
w=!J.q(A.av(v,"message"),"")?A.av(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.nv(x,C.K0.h(0,A.av(v,"code")),w,null))},
$S:21}
B.aV6.prototype={
$1(d){},
$S:22}
B.aV8.prototype={
$0(){},
$S:0}
B.aVa.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aV9.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aJU("RTCVideoRenderer-"+w.Q)
else w=A.a1(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bN(A.a1(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1123}
B.aJ2.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.i7(w.glh(w),new B.aJ1(v),w.grV())},
$S:0}
B.aJ1.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.alR()
x=x.b
x===$&&A.e()
x.ah(0)},
$S:0}
B.bgp.prototype={
$1(d){},
$S:24}
B.aAa.prototype={
$1(d){this.a.d4(0,this.b)},
$S:26}
B.aAb.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hO(new B.KE("Failed to connect WebSocket"))
else this.b.agQ(1006,"error")},
$S:26}
B.aAc.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cE("data")
if(typeof x==="string")w.b=new B.Ka(A.bo(x))
else if(typeof x==="object"&&A.c8s(y.m.a(x),"ArrayBuffer"))w.b=new B.FD(A.I8(y.R.a(x),0,null))
else throw A.l(A.ak("unexpected message type: "+J.aG(x).k(0)))
v.D(0,w.bc())},
$S:21}
B.aAd.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d4(0,this.b)
this.b.agQ(d.code,d.reason)},
$S:26}
B.awB.prototype={
$1(d){var x=d.b,w=this.a
new A.cX(x,A.x(x).i("cX<1>")).dj(new B.awy(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.cX(x,A.x(x).i("cX<1>")).bqF(new B.awz(d),new B.awA(w,d))
w.f.di(0)},
$S:z+10}
B.awy.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Ka
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.D(0,w)
break $label0$0}x=d instanceof B.FD
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.D(0,v)
break $label0$0}if(d instanceof B.G2){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ah(0)}}},
$S:z+11}
B.awz.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.af(B.c1n())
s=A.bR(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.adl(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.adl(new Uint8Array(A.bn(u)))
break $label1$1}t=A.aY("Cannot send "+J.aG(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a8(r) instanceof B.KD))throw r}},
$S:16}
B.awA.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.yp(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a8(q) instanceof B.KD))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.awC.prototype={
$1(d){var x,w=d instanceof A.Wn?d:new B.agv(J.n(d)),v=this.a
v.f.hO(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.h5(w)
v=v.a
v===$&&A.e()
v.ah(0)},
$S:33};(function aliases(){var x=B.GE.prototype
x.aDf=x.ah
x=B.a3m.prototype
x.aGZ=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.YD.prototype,"gapz","apA",2)
w(v,"gamV","Ju",0)
w(v,"gang","anh",1)
w(v,"gafU","QR",0)
w(v,"gafT","QQ",0)
w(v,"gafR","AQ",0)
w(v,"gafS","GU",0)
w(v,"gafV","QS",0)
w(v,"gam0","b2P",1)
x(v=B.a69.prototype,"gb6Y","b6Z",6)
w(v,"gb58","a5f",1)
w(B.TF.prototype,"ge4","m",0)
w(B.TI.prototype,"gb1y","b1z",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a2,[B.GE,B.axW,B.JH,B.a6u,B.aZY,B.a69,B.a9Y,B.aUM,B.RE,B.HZ,B.aPJ,B.TC,B.TD,B.aV2,B.aeZ,B.Zl,B.aeY,B.zK,B.uN,B.KE,B.agv,B.IW,B.c0H,B.acr,B.IX,B.IV,B.aUY,B.CG,B.VE,B.TE,B.TG])
v(B.Vf,A.fX)
w(A.zV,[B.b08,B.bWa,B.bcQ,B.bcP,B.bcF,B.bcD,B.bcG,B.bcH,B.bcC,B.bcg,B.bcj,B.bcl,B.bci,B.bcm,B.bcn,B.bch,B.bcf,B.bcA,B.bcB,B.bcx,B.bcy,B.bcb,B.bc8,B.bc9,B.bca,B.bce,B.bc5,B.bc6,B.bcc,B.bcd,B.bcs,B.bct,B.bcu,B.bcv,B.aZZ,B.aBh,B.aPL,B.aPM,B.aV8,B.aVa,B.aJ2,B.aJ1,B.awA])
w(A.pY,[B.b09,B.bWb,B.axY,B.bcE,B.bcI,B.bcJ,B.bcK,B.bck,B.bco,B.bcp,B.bcq,B.bcM,B.bcN,B.bcz,B.bcL,B.bc7,B.bcr,B.bcw,B.bWE,B.b__,B.b_0,B.b_1,B.aBg,B.bXj,B.aPZ,B.aQ_,B.aPW,B.aPX,B.aPY,B.aPN,B.aUP,B.aUQ,B.aUR,B.aUS,B.aUT,B.aUU,B.aUV,B.aUW,B.aUO,B.aV0,B.aV_,B.aUZ,B.aV1,B.bXr,B.aV7,B.aV3,B.aV4,B.aV5,B.aV6,B.bgp,B.aAa,B.aAb,B.aAc,B.aAd,B.awB,B.awy,B.awz,B.awC])
w(A.a3,[B.wh,B.M5,B.TH])
w(A.a9,[B.YD,B.a3m,B.TI])
w(A.OJ,[B.bcO,B.bJD,B.aPK,B.aUX,B.aV9])
w(A.a_,[B.aiR,B.XD,B.yF])
v(B.anD,B.a3m)
v(B.aUN,B.aUM)
v(B.oI,B.RE)
v(B.aat,B.HZ)
v(B.RD,B.aPJ)
v(B.acq,B.TC)
v(B.acs,B.TD)
v(B.c0I,B.aV2)
v(B.TF,A.dF)
w(B.aeZ,[B.a8F,B.awx])
w(B.uN,[B.Ka,B.FD,B.G2])
v(B.KD,B.KE)
v(B.asT,B.GE)
w(A.aku,[B.xI,B.TB,B.xG,B.nC,B.act,B.xH])
x(B.a3m,A.f6)})()
A.asv(b.typeUniverse,JSON.parse('{"GE":{"en":["1"]},"Vf":{"fX":["1","2"],"fX.S":"1","fX.T":"2"},"M5":{"a3":[],"p":[]},"wh":{"a3":[],"p":[]},"YD":{"a9":["wh"]},"aiR":{"a_":[],"p":[]},"XD":{"a_":[],"p":[]},"yF":{"a_":[],"p":[]},"anD":{"a9":["M5"]},"oI":{"RE":[]},"aat":{"HZ":[]},"acq":{"TC":[]},"acs":{"TD":[]},"TF":{"dF":["TG"],"b3":[]},"TH":{"a3":[],"p":[]},"TI":{"a9":["TH"]},"Zl":{"en":["1"]},"zK":{"c1m":[]},"Ka":{"uN":[]},"FD":{"uN":[]},"G2":{"uN":[]},"KE":{"bl":[]},"KD":{"bl":[]},"asT":{"en":["@"]},"agv":{"bl":[]}}'))
A.ccS(b.typeUniverse,JSON.parse('{"GE":1,"Zl":1,"aeZ":1}'))
var y=(function rtii(){var x=A.ay
return{b:x("zK"),L:x("bl"),_:x("ax<@>"),x:x("ax<~>"),T:x("B<am<m,K>>"),t:x("B<am<m,@>>"),Q:x("B<HZ>"),B:x("B<acr>"),O:x("B<IX>"),o:x("B<VE>"),d:x("B<jt<@>>"),s:x("B<m>"),p:x("B<p>"),r:x("B<a2?>"),m:x("aC"),M:x("Rl<a2?,a2?>"),l:x("F<aC>"),F:x("F<am<m,@>>"),J:x("F<VE>"),j:x("F<@>"),I:x("F<w>"),P:x("am<m,@>"),f:x("am<@,@>"),E:x("RE"),G:x("HZ"),h:x("oI"),R:x("qA"),a:x("bC"),K:x("a2"),W:x("IV"),Y:x("TC"),e:x("TD"),v:x("CG"),Z:x("aeY<a2?>"),N:x("m"),i:x("ra"),k:x("fE"),D:x("uN"),U:x("ai<m>"),g:x("db<JH>"),n:x("db<~>"),V:x("bf<zK>"),u:x("bf<@>"),w:x("bf<~>"),bU:x("YK<aC>"),C:x("pr<aC>"),cF:x("aD<zK>"),c:x("aD<@>"),d4:x("aD<~>"),q:x("EB"),y:x("K"),z:x("@"),S:x("w"),A:x("aC?"),cO:x("am<m,@>?"),X:x("a2?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qF=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a7_=new B.a6u(C.bU)
D.aak=new A.T(8,20,8,20)
D.adu=new A.eK(1,C.bk,C.vV,null)
D.BB=new A.ac(57639,"MaterialIcons",null,!1)
D.afc=new A.ac(58337,"MaterialIcons",null,!1)
D.afd=new A.ac(58341,"MaterialIcons",null,!1)
D.afl=new A.ac(58721,"MaterialIcons",null,!0)
D.afq=new A.ac(58888,"MaterialIcons",null,!1)
D.afs=new A.ac(59048,"MaterialIcons",null,!1)
D.aft=new A.ac(59049,"MaterialIcons",null,!1)
D.ahV=new A.ar(C.t0,null,C.f,null,null)
D.ahU=new A.ar(C.t0,28,C.f,null,null)
D.afy=new A.ac(61044,"MaterialIcons",null,!1)
D.ai5=new A.ar(D.afy,null,C.f,null,null)
D.BO=new A.ac(58923,"MaterialIcons",null,!1)
D.ai8=new A.ar(D.BO,null,C.f,null,null)
D.ai7=new A.ar(D.BO,20,C.f,null,null)
D.auY=A.a(x([1,2,4,8,16]),A.ay("B<w>"))
D.Et=A.a(x([]),y.Q)
D.Ki=new A.fN("FlutterWebRTC.Method",C.bi,null)
D.aNj=new B.nC(0,"RTCIceConnectionStateNew")
D.aNk=new B.nC(1,"RTCIceConnectionStateChecking")
D.aNl=new B.nC(2,"RTCIceConnectionStateCompleted")
D.aNm=new B.nC(3,"RTCIceConnectionStateConnected")
D.aNn=new B.nC(4,"RTCIceConnectionStateCount")
D.OH=new B.nC(5,"RTCIceConnectionStateFailed")
D.aNo=new B.nC(6,"RTCIceConnectionStateDisconnected")
D.OI=new B.nC(7,"RTCIceConnectionStateClosed")
D.OJ=new B.TB(0,"RTCIceGatheringStateNew")
D.aNp=new B.TB(1,"RTCIceGatheringStateGathering")
D.aNq=new B.TB(2,"RTCIceGatheringStateComplete")
D.v1=new B.xG(0,"RTCPeerConnectionStateClosed")
D.OK=new B.xG(1,"RTCPeerConnectionStateFailed")
D.OL=new B.xG(2,"RTCPeerConnectionStateDisconnected")
D.OM=new B.xG(3,"RTCPeerConnectionStateNew")
D.ON=new B.xG(4,"RTCPeerConnectionStateConnecting")
D.OO=new B.xG(5,"RTCPeerConnectionStateConnected")
D.OP=new B.xH(0,"veryLow")
D.v2=new B.xH(1,"low")
D.OQ=new B.xH(2,"medium")
D.OR=new B.xH(3,"high")
D.aNr=new B.xI(0,"RTCSignalingStateStable")
D.aNs=new B.xI(1,"RTCSignalingStateHaveLocalOffer")
D.aNt=new B.xI(2,"RTCSignalingStateHaveRemoteOffer")
D.aNu=new B.xI(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aNv=new B.xI(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OS=new B.xI(5,"RTCSignalingStateClosed")
D.aNw=new B.TG(0,0,0)
D.v3=new B.act(0,"RTCVideoViewObjectFitContain")
D.OT=new B.act(1,"RTCVideoViewObjectFitCover")
D.wn=new A.A(!0,C.aB,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aV2=new A.A(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.c2v=null
$.cbS=!1
$.c9Z=1
$.cHL=A.S(["very-low",D.OP,"low",D.v2,"medium",D.OQ,"high",D.OR],y.N,A.ay("xH"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cLB","avT",()=>new B.aUN())
x($,"cJC","c3D",()=>C.c.q(A.av(A.av(A.av(A.c3i(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cQK","ckz",()=>A.S([D.OP,"very-low",D.v2,"low",D.OQ,"medium",D.OR,"high"],A.ay("xH"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"om1eZTJM+ryrIa6YdVEjdu15ZO4=");