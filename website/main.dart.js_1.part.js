((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={HI:function HI(){},WI:function WI(d){this.$ti=d},b3h:function b3h(d){this.a=d},b3i:function b3i(d,e){this.a=d
this.b=e},
cqd(d){var x
B.c5j()
if(d.length===0)return
x=A.c4(new B.c63(d))
self.window.addEventListener("beforeunload",x)
$.cdu=new B.c62(x)},
c5j(){var x=$.cdu
if(x!=null)x.$0()
$.cdu=null},
c63:function c63(d){this.a=d},
c62:function c62(d){this.a=d},
aAU(d){var x,w,v=new B.aAV(),u=J.L(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.af(u.h(d,"appele_id"))
A.af(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aAT(t,x,w)},
cbQ(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kD(t,y.N,y.z):C.aT
if(u.h(d,"cree_le")!=null)A.c0(J.m(u.h(d,"cree_le")))
return new B.KN(s,x,w,v)},
cyA(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.afc
x=A.a([],y.t)
for(r=J.ah(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kD(s,u,t))}return new B.a8H(x)},
cr8(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oI(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.arH(w,v)},
cOn(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.arM(u,A.jq(w)?w:null,v)},
aAT:function aAT(d,e,f){this.a=d
this.c=e
this.w=f},
aAV:function aAV(){},
KN:function KN(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a8H:function a8H(d){this.a=d},
aya(d){return B.cPl(d)},
cPl(d){var x=0,w=A.k(y.y),v
var $async$aya=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aya,w)},
cie(d,e,f,g,h,i,j,k,l,m){return new B.wV(f,m,h,l,i,d,j,k,e,g,null)},
cnd(d,e,f,g,h,i,j,k,l,m,n){return new B.aln(e,g,f,d,n,k,j,i,h,l,m,null)},
cp7(d,e){var x=null
return new A.K(C.nR,A.d(d.toUpperCase(),x,2,C.Z,x,x,A.I(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.ab,x,x),x)},
wV:function wV(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a_e:function a_e(d,e){var _=this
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
bgR:function bgR(d){this.a=d},
bgQ:function bgQ(){},
bgF:function bgF(d){this.a=d},
bgG:function bgG(d){this.a=d},
bgE:function bgE(d){this.a=d},
bgH:function bgH(d){this.a=d},
bgI:function bgI(){},
bgJ:function bgJ(d){this.a=d},
bgD:function bgD(d,e){this.a=d
this.b=e},
bgK:function bgK(){},
bgL:function bgL(d){this.a=d},
bgh:function bgh(d){this.a=d},
bgk:function bgk(d){this.a=d},
bgl:function bgl(d){this.a=d},
bgm:function bgm(d){this.a=d},
bgj:function bgj(d){this.a=d},
bgn:function bgn(d){this.a=d},
bgo:function bgo(d){this.a=d},
bgp:function bgp(d){this.a=d},
bgi:function bgi(d,e){this.a=d
this.b=e},
bgq:function bgq(){},
bgr:function bgr(d){this.a=d},
bgN:function bgN(d){this.a=d},
bgO:function bgO(d){this.a=d},
bgg:function bgg(d){this.a=d},
bgB:function bgB(d){this.a=d},
bgC:function bgC(d){this.a=d},
bgy:function bgy(d,e){this.a=d
this.b=e},
bgz:function bgz(d){this.a=d},
bgA:function bgA(d){this.a=d},
bgM:function bgM(){},
bgc:function bgc(d,e){this.a=d
this.b=e},
bg9:function bg9(d,e){this.a=d
this.b=e},
bga:function bga(d){this.a=d},
bgb:function bgb(d,e){this.a=d
this.b=e},
bgf:function bgf(d){this.a=d},
bg8:function bg8(d){this.a=d},
bg6:function bg6(d){this.a=d},
bg7:function bg7(d,e){this.a=d
this.b=e},
bgd:function bgd(){},
bge:function bge(){},
bgt:function bgt(d){this.a=d},
bgu:function bgu(d){this.a=d},
bgv:function bgv(d){this.a=d},
bgw:function bgw(d){this.a=d},
bgs:function bgs(d){this.a=d},
bgx:function bgx(d){this.a=d},
bgP:function bgP(d){this.a=d},
aln:function aln(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Z6:function Z6(d,e){this.c=d
this.a=e},
zx:function zx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Nd:function Nd(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aqo:function aqo(d,e){var _=this
_.d=$
_.dJ$=d
_.b8$=e
_.c=_.a=null},
bTx:function bTx(d,e){this.a=d
this.b=e},
a5C:function a5C(){},
cSu(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ah(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.bt(j,"video/"))m=C.c.c0(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
n=l==null?d:C.e.C(l)
l=A.bd(k.h(0,"packetsSent"))
o=l==null?d:C.e.C(l)
u=A.bd(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bd(k.h(0,"frameWidth"))
v=l==null?d:C.e.C(l)
l=A.bd(k.h(0,"frameHeight"))
w=l==null?d:C.e.C(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
p=l==null?d:C.e.C(l)
r=A.bd(k.h(0,"jitter"))
if(r==null)r=d
i=A.bd(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
q=l==null?d:C.e.C(l)
s=A.bd(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bd(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bd(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.C(l)
l=A.bd(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.C(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cqn(d){var x=new B.c6w(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c6w:function c6w(){},
b2_:function b2_(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b21:function b21(d){this.a=d},
b22:function b22(d){this.a=d},
b23:function b23(d){this.a=d},
b20:function b20(d){this.a=d},
a8n:function a8n(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aEd:function aEd(d){this.a=d},
aEe:function aEe(d){this.a=d},
cqC(d){var x=y.U,w=A.E(new A.ai(A.a(d.split(" "),y.s),new B.c7b(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gT(w),0).toUpperCase()
return(J.p(C.b.gT(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c7b:function c7b(){},
acj:function acj(){this.a=null},
aXP:function aXP(){},
po:function po(d,e,f){this.e=d
this.a=e
this.b=f},
aT1:function aT1(d){this.a=d},
aT2:function aT2(d){this.a=d},
cb8(d){var x=new B.acR(d)
x.aMv(d)
return x},
acR:function acR(d){this.d=d
this.c=null},
aSZ:function aSZ(d){this.a=d},
aT_:function aT_(d){this.a=d},
aT0:function aT0(d){this.a=d},
SQ:function SQ(){},
aSO:function aSO(){},
aSP:function aSP(){},
aSQ:function aSQ(d){this.a=d},
aSN:function aSN(d){this.a=d},
cE3(d,e){var x=y.N
x=new B.aeS(d,e,A.y(x,y.E),A.y(x,y.z))
x.aMF(d,e)
return x},
aeS:function aeS(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aXR:function aXR(d){this.a=d},
aXS:function aXS(d){this.a=d},
aXT:function aXT(d){this.a=d},
aXU:function aXU(d){this.a=d},
aXV:function aXV(d){this.a=d},
aXW:function aXW(d){this.a=d},
aXX:function aXX(d){this.a=d},
aXY:function aXY(d){this.a=d},
aXQ:function aXQ(d){this.a=d},
aXZ:function aXZ(d){this.a=d},
cE6(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>"))
x=J.cu(x,new B.aY2(),y.W)
return A.E(x,!0,x.$ti.i("aC.E"))},
cE5(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aY1(w))
return w},
cE4(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aY0(w))
return w},
aY2:function aY2(){},
aY1:function aY1(d){this.a=d},
aY0:function aY0(d){this.a=d},
aeU:function aeU(d){this.a=d},
aY3:function aY3(){},
cbG:function cbG(d){this.a=d},
cQN(){return C.b.my(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c7j())!==-1},
c7j:function c7j(){},
cl1(){var x=A.a([],y.d),w=$.cl2
$.cl2=w+1
return new B.V1(w,x,D.b5D,$.ae())},
V1:function V1(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aY9:function aY9(d){this.a=d},
aY5:function aY5(d){this.a=d},
aY6:function aY6(d){this.a=d},
aY7:function aY7(d){this.a=d},
aY8:function aY8(){},
cbH(d,e,f){return new B.V3(d,f,e,null)},
V3:function V3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V4:function V4(){this.c=this.a=null},
aYa:function aYa(){},
aYc:function aYc(d){this.a=d},
aYb:function aYb(d){this.a=d},
ciU(d,e,f,g){var x,w={}
w.a=d
x=new B.aaY(g.i("aaY<0>"))
x.aMb(e,f,w,g)
return x},
aaY:function aaY(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aM2:function aM2(d,e){this.a=d
this.b=e},
aM1:function aM1(d){this.a=d},
a_Y:function a_Y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bkv:function bkv(){},
aho:function aho(d){this.b=this.a=$
this.$ti=d},
ahp:function ahp(){},
c9O(d,e){return B.cxz(d,e)},
cxz(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c9O=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a0L("ws")&&!d.a0L("wss"))throw A.l(A.fo(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.AC(r,A.i9(null,null,null,!1,y.D))
u=new A.aG($.aM,y.cF)
p=new A.bl(u,y.V)
if(J.r(r.readyState,1))p.d9(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i0(new B.LL("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.q7(r,"open",!1,y.C).gT(0).bk(0,new B.aD7(p,q),y.H)
t=y.C
s=y.H
new A.q7(r,"error",!1,t).gT(0).bk(0,new B.aD8(p,q),s)
A.hT(r,"message",new B.aD9(q),!1,y.m)
new A.q7(r,"close",!1,t).gT(0).bk(0,new B.aDa(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c9O,w)},
AC:function AC(d,e){this.a=d
this.b=e},
aD7:function aD7(d,e){this.a=d
this.b=e},
aD8:function aD8(d,e){this.a=d
this.b=e},
aD9:function aD9(d){this.a=d},
aDa:function aDa(d,e){this.a=d
this.b=e},
cck(){return new B.LK("Connection Closed")},
vl:function vl(){},
Lf:function Lf(d){this.a=d},
GI:function GI(d){this.a=d},
H6:function H6(d,e){this.a=d
this.b=e},
LL:function LL(d){this.a=d},
LK:function LK(d){this.a=d},
cwS(d){var x=null,w=$.aM,v=new B.aho(y.Z),u=y.X,t=A.i9(x,x,x,!0,u),s=A.i9(x,x,x,!0,u)
v.a=B.ciU(new A.d4(s,A.x(s).i("d4<1>")),new A.NJ(t),!0,u)
v.b=B.ciU(new A.d4(t,A.x(t).i("d4<1>")),new A.NJ(s),!1,u)
v=new B.azr(new A.bl(new A.aG(w,y.d4),y.w),v)
v.aLW(d)
return v},
azr:function azr(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
azv:function azv(d){this.a=d},
azs:function azs(d){this.a=d},
azt:function azt(d){this.a=d},
azu:function azu(d,e){this.a=d
this.b=e},
azw:function azw(d){this.a=d},
avI:function avI(d,e){this.b=d
this.a=e},
aiX:function aiX(d){this.a=d},
cQi(d){switch(d){case"new":return D.b5q
case"checking":return D.b5r
case"connected":return D.b5t
case"completed":return D.b5s
case"failed":return D.QD
case"disconnected":return D.b5v
case"closed":return D.QE
case"count":return D.b5u}return D.QE},
cQj(d){switch(d){case"new":return D.QF
case"gathering":return D.b5w
case"complete":return D.b5x}return D.QF},
cSN(d){switch(d){case"stable":return D.b5y
case"have-local-offer":return D.b5z
case"have-local-pranswer":return D.b5B
case"have-remote-offer":return D.b5A
case"have-remote-pranswer":return D.b5C
case"closed":return D.QO}return D.QO},
cSe(d){switch(d){case"new":return D.QI
case"connecting":return D.QJ
case"connected":return D.QK
case"closed":return D.wb
case"disconnected":return D.QH
case"failed":return D.QG}return D.wb},
crz(d){if(d==null)return null
return $.cTc.h(0,d)},
yw:function yw(d,e){this.a=d
this.b=e},
UY:function UY(d,e){this.a=d
this.b=e},
yu:function yu(d,e){this.a=d
this.b=e},
oc:function oc(d,e){this.a=d
this.b=e},
aeV:function aeV(d,e){this.a=d
this.b=e},
yv:function yv(d,e){this.a=d
this.b=e},
aXO:function aXO(){},
SR:function SR(){},
J5:function J5(){},
aSM:function aSM(){},
K3:function K3(d,e,f){this.a=d
this.b=e
this.c=f},
UZ:function UZ(){},
cbF:function cbF(){},
aeT:function aeT(){},
K4:function K4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
K2:function K2(d){this.b=d},
aY_:function aY_(d){this.d=d},
V_:function V_(){},
aY4:function aY4(){},
DS:function DS(d,e){this.a=d
this.b=e},
X6:function X6(d,e,f){this.a=d
this.b=e
this.d=f},
V0:function V0(d,e){this.b=d
this.c=e},
V2:function V2(d,e,f){this.a=d
this.b=e
this.c=f},
cdP(){var x=0,w=A.k(y.H),v
var $async$cdP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cdP,w)},
caJ(d){var x=0,w=A.k(y.y)
var $async$caJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$caJ,w)},
adb(d){var x=0,w=A.k(y.H),v
var $async$adb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b7P("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$adb)
case 2:return A.i(null,w)}})
return A.j($async$adb,w)},
aUU(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aUU=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kD(y.f.a(A.G4(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Y8(0,u),$async$aUU)
case 5:case 4:v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aUU,w)},
b7P(d,e,f,g){return B.cHx(d,e,f,g,f.i("0?"))},
cHx(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b7P=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b7O(),$async$b7P)
case 3:v=D.Mb.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b7P,w)},
b7O(){var x=0,w=A.k(y.H),v,u
var $async$b7O=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cmT?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Mb.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b7O)
case 4:$.cmT=!0
case 3:return A.i(null,w)}})
return A.j($async$b7O,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.HI.prototype={
E(d,e){this.a.E(0,e)},
e2(d,e){this.a.e2(d,e)},
al(d){return this.a.al(0)},
$iey:1}
B.WI.prototype={
i8(d){var x=A.cI("subscription"),w=A.i9(new B.b3h(x),null,null,!0,this.$ti.y[1])
x.b=d.im(new B.b3i(this,w),w.gpo(w),w.gtt())
return new A.d4(w,A.x(w).i("d4<1>"))}}
B.aAT.prototype={}
B.KN.prototype={}
B.a8H.prototype={}
B.wV.prototype={
P(){return new B.a_e(A.b7(y.N),C.X)}}
B.a_e.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b2_(B.cl1(),B.cl1())
p.d!==$&&A.aO()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a8n(new A.dh(o,o,y.g),new A.dh(o,o,y.n))
p.e!==$&&A.aO()
p.e=v
x.ch=new B.bgR(p)
p.fy=!0
p.fx!==$&&A.aO()
p.fx=new B.acj()
u=w.x
if(u!=null){t=$.jt()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jt()
t=p.r
s=w.e
q=w.d
u.bs7(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.WL()
return}if(x.f)p.U2()
p.rX()},
U2(){var x=0,w=A.k(y.H),v,u=this,t
var $async$U2=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.u3("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$U2)
case 3:case 1:return A.i(v,w)}})
return A.j($async$U2,w)},
l(){var x=this,w=x.cy
if(w!=null)w.Z(0)
w=x.db
if(w!=null)w.Z(0)
w=x.dx
if(w!=null)w.Z(0)
w=x.dy
if(w!=null)w.Z(0)
w=x.fr
if(w!=null)w.Z(0)
w=x.fx
w===$&&A.e()
w.d8()
if(x.fy)w.hw()
w=$.jt()
if(!(w.r&&w.a===x.r&&!x.y)){B.c5j()
w=x.d
w===$&&A.e()
w.hw()
w=x.e
w===$&&A.e()
w.NP()}x.a5()},
WL(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$WL=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.goB()
o=$.jt()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pZ(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).eL(m)}B.cqd(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bd("/messagerie/appels/"+s.r+"/signaux"),$async$WL)
case 7:r=e
for(o=J.ah(r),m=s.f;o.t();){q=o.gH(o)
p=B.cbQ(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mk(A.b("Appel termin\xe9"))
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
break}n.f=new B.bgF(s)
n.r=new B.bgG(s)
n.w=new B.bgH(s)
s.z=!0
if(o)s.m(new B.bgI())
s.dx=A.j1(C.cs,new B.bgJ(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c9(n,A.x(n).i("c9<1>")).df(s.gath())
o=o.w
s.fr=new A.c9(o,A.x(o).i("c9<1>")).df(new B.bgK())
s.cy=A.j1(C.eE,new B.bgL(s))
s.y_()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$WL,w)},
aVm(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dg(C.e5,new B.bgh(this))},
rX(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rX)
case 10:r=e
j=s.r=B.aAU(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.Fn(j.c),$async$rX)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jt()
i.brQ(j)
B.cqd(s.r)
if(s.a.f)i.Zz()
q=B.aAU(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mk(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.goB()
g="ice"
s.a.toString
j=$.al()
p=j.a_s()
o=s.Kf()
x=12
return A.c(p,$async$rX)
case 12:n=e
m=B.cyA(n)
x=15
return A.c(o,$async$rX)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.m(new B.bgk(s))
x=16
return A.c(A.i3(C.nG,null,y.z),$async$rX)
case 16:if(s.c==null){x=1
break}s.mk(null)
x=1
break
case 14:s.aVm()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wH(A.V(["iceServers",m.a],y.N,y.z),!1),$async$rX)
case 17:j.f=new B.bgl(s)
j.r=new B.bgm(s)
j.w=new B.bgn(s)
if(s.c==null){x=1
break}s.m(new B.bgo(s))
i.byZ()
s.dx=A.j1(C.cs,new B.bgp(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c9(i,A.x(i).i("c9<1>")).df(s.gath())
i=j.w
s.fr=new A.c9(i,A.x(i).i("c9<1>")).df(new B.bgq())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.ax(l)!==0){s.a.toString
$.al()
j.Z4(C.c.pU("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.j1(C.eE,new B.bgr(s))
s.y_()
u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
if(s.c==null){x=1
break}A.qj().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aDe(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ca?k.a:s.b5G(g)
j.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mk(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rX,w)},
b5G(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Kf(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Kf=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a5j(),$async$Kf)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Gg(!1),$async$Kf)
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
return A.j($async$Kf,w)},
a5j(){var x=0,w=A.k(y.y),v,u=this
var $async$a5j=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.aya(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a5j,w)},
y_(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$y_=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.bd("/messagerie/appels/"+s.r+"/signaux"),$async$y_)
case 7:r=e
for(p=J.ah(r);p.t();){q=p.gH(p)
s.ati(B.cbQ(q))}u=2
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
return A.j($async$y_,w)},
ati(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ld(d)
break
case"reponse":if(!t.a.f)return
v=B.cr8(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Y7(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bk(0,new B.bgN(t),y.a).hm(new B.bgO(t))
break
case"candidat_ice":u=B.cOn(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Y0(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.IW()
break
case"refuse":t.mk(A.b("Appel refus\xe9"))
break
case"annule":t.mk(A.b("Appel annul\xe9"))
break
case"termine":t.mk(A.b("Appel termin\xe9"))
break}},
IW(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IW=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$IW)
case 9:if(e)if(s.c!=null&&!s.y)s.m(new B.bgg(s))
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
return A.c(q.EO(),$async$IW)
case 14:r=e
if(s.c!=null&&!s.y)s.Uk("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IW,w)},
Ld(d){return this.be6(d)},
be6(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ld=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cr8(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$Ld)
case 9:if(f)if(s.c!=null&&!s.y)s.m(new B.bgB(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.m(new B.bgC(s))
$.jt().azs("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.EP(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Ld)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Wg()
s.Uk("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ld,w)},
Wg(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Wg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d8()
u.m(new B.bgy(u,!1))
t=$.jt()
t.bB9()
s=u.Q
t.adT(u.as,s)
B.cdP()
case 1:return A.i(v,w)}})
return A.j($async$Wg,w)},
xU(d,e,f){return this.aX7(d,e,f)},
Uk(d,e){return this.xU(d,e,!0)},
aX7(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xU=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.axm(t.r,e,d),$async$xU)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$xU,w)},
L2(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$L2=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.d8()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.Oh(r,"termine"),$async$L2)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c5j()
$.jt().QI()
r=s.c
if(r!=null)A.N(r,!1).bP()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$L2,w)},
aqT(){var x=this
if(!x.x||x.y)return
$.jt().bCQ()
x.m(new B.bgz(x))
$.aU.aX$.push(new B.bgA(x))},
mk(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d8()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.Oh(x,"termine").hm(new B.bgM())}if(d!=null&&v.c!=null)v.c.B(y.q).f.G(A.M(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c5j()
$.jt().QI()
x=v.c
if(x!=null)A.N(x,!1).bP()},
SZ(){var x=0,w=A.k(y.H),v=this,u,t
var $async$SZ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a4h(u),$async$SZ)
case 2:if(v.c!=null)v.m(new B.bgc(v,u))
$.jt().adT(v.as,u)
return A.i(null,w)}})
return A.j($async$SZ,w)},
SY(){var x=0,w=A.k(y.H),v=this,u,t
var $async$SY=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.ST(!v.as),$async$SY)
case 2:u=$.jt()
t=v.Q
u.adT(v.as,t)
return A.i(null,w)}})
return A.j($async$SY,w)},
ST(d){return this.aOD(d)},
aOD(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$ST=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Hw(d),$async$ST)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a7(o)
A.qj().$1("Appel : haut-parleur impossible : "+A.aDe(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.m(new B.bg9(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$ST,w)},
BQ(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BQ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.E9(),$async$BQ)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.RV(!0),$async$BQ)
case 6:if(u.c==null||u.y){x=1
break}u.m(new B.bga(u))
$.jt().azr(!0)
u.Uk("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.RV(q),$async$BQ)
case 7:if(u.c!=null)u.m(new B.bgb(u,q))
$.jt().azr(q)
case 1:return A.i(v,w)}})
return A.j($async$BQ,w)},
Ik(){var x=0,w=A.k(y.H),v=this,u
var $async$Ik=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Yg(),$async$Ik)
case 2:return A.i(null,w)}})
return A.j($async$Ik,w)},
ast(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jt()
if(w.x){u=A.b(v)
x=C.d.ap(w.cx.a,1e6)
return u+" "+(C.c.be(C.d.k(C.d.ap(x,60)),2,"0")+":"+C.c.be(C.d.k(C.d.a7(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
T_(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$T_=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.E9(),$async$T_)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.m(new B.bgf(u))
$.jt().azs("video")
u.Uk("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$T_,w)},
I0(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$I0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Sh(),$async$I0)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bV(s)?A.b("Statistiques indisponibles pour cet appel."):B.cqn(s)
t=u.c
t.toString
x=4
return A.c(A.bs(null,null,!0,null,new B.bg8(r),t,null,!0,y.H),$async$I0)
case 4:case 1:return A.i(v,w)}})
return A.j($async$I0,w)},
In(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$In=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Eg(),$async$In)
case 5:if(u.c!=null)u.m(new B.bgd())
x=1
break
case 4:x=6
return A.c(t.Ar(),$async$In)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.m(new B.bge())
case 1:return A.i(v,w)}})
return A.j($async$In,w)},
b8F(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.auv,u,u,new B.bgt(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.ep,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aW(x?D.arJ:D.arE,C.f,u,u)
t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bgu(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.ep,u,u,u),u,u))}if(v.x){t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.aus,u,u,new B.bgv(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.ep,u,u,u),u,u))
t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.auh,u,u,new B.bgw(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.ep,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dY(D.rx,new B.bgx(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pZ(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ek(p,B.cbH(o.e,!1,D.QP),C.t,!1,p,q.gajg(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.by(A.F(A.a([new B.Nd(x,v,u,56,p),C.S,B.cp7(x,22),C.u,A.d(q.ast(),p,p,p,p,p,D.xy,p,p,p)],y.p),C.n,C.h,C.K),p,p)}x=A.a([A.UJ(0,x)],y.p)
if(q.ch)x.push(A.hm(p,A.kN(A.T(12),B.cbH(o.d,!0,D.QP),C.aW),160,p,p,16,16,110))
if(q.ch)x.push(A.hm(p,new A.an(36,36,A.aI(!1,D.auu,C.m,p,C.o,p,p,p,p,q.gajg(),p,A.cm(C.af9,p,p,p,p,C.Q,C.cP,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hm(p,new B.Z6(q.gaqS(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hm(24,B.cnd(q.ay,!0,v,o,q.gajk(),q.gajf(),q.gajh(),q.gaji(),q.gapA(),q.gaqw(),!0),p,p,0,0,p,p))
x=A.eH(C.bD,x,C.i,C.br,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hm(p,A.o4(B.cbH(o.e,!1,D.wd),0),1,p,0,p,0,1))
if(q.x)v.push(A.hm(p,new B.Z6(q.gaqS(),p),p,p,16,p,16,p))
o=B.cp7(q.a.e,24)
u=A.d(q.ast(),p,p,p,p,p,D.xy,C.ab,p,p)
t=q.a
s=t.e
t=t.r
t=A.aa(A.by(new B.Nd(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.F(A.a([C.S,o,C.u,new A.K(C.nR,u,p),t,B.cnd(q.ay,!1,r,s,q.gajk(),q.gajf(),q.gajh(),q.gaji(),q.gapA(),q.gaqw(),q.x),C.S],x),C.n,C.h,C.k))
v=A.eH(C.bD,v,C.i,C.br,p)
o=v}return A.aef(w,A.dC(p,C.l,A.f2(!0,o,C.Q,!0),p,p,p),new B.bgP(q),y.K)}}
B.aln.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.aa(new B.zx(C.tX,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.arK:D.arL,q=A.b("Appel vid\xe9o")
r=A.aa(new B.zx(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.arx:D.arw
w=y.p
q=A.a2(A.a([s,r,A.aa(new B.zx(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.k,u,u)
x=A.b("Plus")
return A.a0(u,A.F(A.a([q,C.S,A.a2(A.a([A.aa(new B.zx(C.Da,!1,x,v.r?v.Q:u,u,u),1),A.aa(new B.zx(D.D6,!1,A.b("Terminer"),v.as,C.dv,u),1),D.aop],w),C.n,C.h,C.k,u,u)],w),C.n,C.h,C.K),C.m,u,u,new A.ac(D.rx,u,u,t,u,u,C.x),u,u,u,C.Ch,D.aiH,u,u,u)}}
B.Z6.prototype={
v(d){var x=null
return A.F(A.a([new A.an(48,48,A.aI(!1,D.aug,C.m,x,C.o,x,x,x,x,this.c,x,A.cm(C.l2,x,x,x,x,C.Q,C.cP,x,x)),x),C.a5,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Uy,x,x,x)],y.p),C.n,C.h,C.K)}}
B.zx.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.l2
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cm(s,t,t,t,t,C.Q,C.cP,t,t)
return A.o4(A.F(A.a([new A.an(72,72,A.aI(!1,A.aW(u.c,x,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bdB,C.ab,t,t)],y.p),C.n,C.h,C.K),w)}}
B.Nd.prototype={
P(){return new B.aqo(null,null)}}
B.aqo.prototype={
W(){var x,w=this
w.a_()
x=A.cj(null,A.cR(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Qp(0,!0)
w.d!==$&&A.aO()
w.d=x},
aW(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cR(0,0,x?1100:2400,0)
w.Qp(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aL6()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.kM(v,x,v,v,t):A.kM(C.q,v,A.d(B.cqC(u.c),v,v,v,v,v,A.I(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.an(r,r,A.hG(q,new B.bTx(w,s),u),v)}}
B.a5C.prototype={
l(){var x=this,w=x.b8$
if(w!=null)w.R(0,x.geI())
x.b8$=null
x.a5()},
bM(){this.cu()
this.cj()
this.eJ()}}
B.b2_.prototype={
Gg(d){return this.bAR(!1)},
bAR(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iF(0),$async$Gg)
case 3:$.ayO()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.SQ().B0(0,A.V(["audio",r,"video",!1],s,y.z)),$async$Gg)
case 4:q=f
u.b=q
t.sBe(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gg,w)},
wH(d,e){return this.bBG(d,!1)},
bBG(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wH=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iF(0),$async$wH)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Gg(!1),$async$wH)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.ayO().abO(d,A.y(y.N,y.z)),$async$wH)
case 6:t=v.a=g
s=u.Hk(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.XY(0,p,u),$async$wH)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.c(v.Df(),$async$wH)
case 11:t.e=new B.b21(v)
t.Q=new B.b22(v)
t.d=new B.b23(v)
return A.i(null,w)}})
return A.j($async$wH,w)},
aVb(d){var x,w,v,u=this
u.c=d
x=d.pZ(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBe(0,d)
u.Id()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBe(0,d)
v=u.r
if(v!=null)v.$0()}}},
Id(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Id=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Rm(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aUU(n,s),$async$Id)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a7(l)
A.qj().$1("Appel : volume distant impossible : "+A.aDe(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Id,w)},
Df(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Df=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cE6(o)
m=B.cE5(o)
B.cE4(o)
r=new B.aY_(m)
q=r.d
if(q==null||J.ax(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.HA(r),$async$Df)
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
return A.j($async$Df,w)},
EO(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Zg(0),$async$EO)
case 3:t=e
x=4
return A.c(s.Hy(0,t),$async$EO)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EO,w)},
EP(d){return this.br2(d)},
br2(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EP=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.HB(0,new B.DS(d.h(0,"sdp"),d.h(0,"type"))),$async$EP)
case 3:x=4
return A.c(s.Zd(0),$async$EP)
case 4:t=f
x=5
return A.c(s.Hy(0,t),$async$EP)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EP,w)},
Y7(d){return this.bmK(d)},
bmK(d){var x=0,w=A.k(y.H),v=this,u
var $async$Y7=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.HB(0,new B.DS(d.h(0,"sdp"),d.h(0,"type"))),$async$Y7)
case 2:return A.i(null,w)}})
return A.j($async$Y7,w)},
Y0(d){return this.bms(d)},
bms(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Y0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.XS(new B.K3(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e8(d.h(0,"sdpMLineIndex")))),$async$Y0)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Y0,w)},
a4h(d){return this.aF6(d)},
aF6(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4h=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Rm(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slD(0,t)
return A.i(null,w)}})
return A.j($async$a4h,w)},
Hw(d){return this.aEW(d)},
aEW(d){var x=0,w=A.k(y.H),v=this
var $async$Hw=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.adb(d),$async$Hw)
case 2:v.CW=d
x=3
return A.c(v.Id(),$async$Hw)
case 3:return A.i(null,w)}})
return A.j($async$Hw,w)},
RV(d){return this.aEO(d)},
aEO(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$RV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pZ(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slD(0,d)
return A.i(null,w)}})
return A.j($async$RV,w)},
Yg(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Yg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pZ(0)
if(s==null)s=D.Gi
if(s.length===0){x=1
break}x=3
return A.c(B.caJ(C.b.gT(s)),$async$Yg)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Yg,w)},
qF(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qF=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pZ(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.ayO()
m=y.N
l=y.S
x=7
return A.c(new B.SQ().B0(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qF)
case 7:r=a2
q=J.cg6(r)
if(J.ax(q)===0){v=!1
x=1
break}p=J.f5(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dJ(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cX(m,y.H),$async$qF)
case 8:s.d.sBe(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cw2(e,p,m),$async$qF)
case 9:o=a2
s.as=o
x=10
return A.c(s.Df(),$async$qF)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cg5(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a6J(n)
if(!i.b(g)){f=new A.aG($.aM,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qF)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.H)(m),++h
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
return A.j($async$qF,w)},
E9(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$E9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qF(),$async$E9)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.EO(),$async$E9)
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
return A.j($async$E9,w)},
Ar(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Ar=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cf()===C.b_){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.ayO()
x=7
return A.c(new B.SQ().H8(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$Ar)
case 7:q=a3
p=J.cg6(q)
if(J.ax(p)===0){v=!1
x=1
break}o=J.f5(p)
l=s.b
k=l==null?null:l.pZ(0)
n=k==null?D.Gi:k
s.ax=J.ax(n)!==0?J.f5(n):null
x=8
return A.c(r.a2E(o),$async$Ar)
case 8:s.at=q
s.ay=!0
s.d.sBe(0,q)
x=9
return A.c(s.Df(),$async$Ar)
case 9:o.c=new B.b20(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cg5(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a6J(m)
if(!g.b(e)){d=new A.aG($.aM,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Ar)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.H)(l),++f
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
return A.j($async$Ar,w)},
Eg(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Eg=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a2E(q),$async$Eg)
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
o=o==null?null:o.Hk(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a6J(p)
if(!k.b(i)){h=new A.aG($.aM,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Eg)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.H)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBe(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Eg,w)},
Sh(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Sh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.cwr(o),$async$Sh)
case 7:r=e
q=B.cSu(r,s.Q)
s.Q=q
A.qj().$1("Appel : statistiques : "+B.cqn(q))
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
return A.j($async$Sh,w)},
hw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Hk(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a6J(r)
if(!m.b(k)){j=new A.aG($.aM,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hw)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.H)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.adb(!1),$async$hw)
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
p=p==null?null:p.al(0)
x=20
return A.c(y.x.b(p)?p:A.cX(p,y.H),$async$hw)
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
p=p==null?null:p.Hk(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a6J(q)
if(!m.b(k)){j=new A.aG($.aM,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hw)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.H)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.l(),$async$hw)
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
return A.c(s.e.l(),$async$hw)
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
return A.j($async$hw,w)}}
B.a8n.prototype={
gbp5(){return this.b!=null&&!this.e},
Z4(d,e){return this.bp6(d,e)},
bp6(d,e){var x=0,w=A.k(y.H),v=this
var $async$Z4=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Ic(),$async$Z4)
case 2:return A.i(null,w)}})
return A.j($async$Z4,w)},
Ic(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Ic=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ax(r)===0){x=1
break}u=4
q=B.cwS(B.c9O(A.ct(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Ic)
case 7:s.f=0
p=s.y
if(p!=null&&J.ax(p)!==0)try{o=y.N
q.gkH().a.E(0,C.ac.f7(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d4(o,A.x(o).i("d4<1>")).bp(s.gbdc(),!0,s.gbbg(),new B.aEd(s))
u=2
x=6
break
case 4:u=3
m=t
s.a8y()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ic,w)},
bdd(d){var x,w,v,u
try{x=C.ac.d5(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cbQ(w))}catch(u){}},
a8y(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aJ6[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dg(A.cR(0,0,0,x),new B.aEe(w))},
NP(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$NP=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.c(y.x.b(s)?s:A.cX(s,y.H),$async$NP)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkH().al(0)
x=7
return A.c(y._.b(s)?s:A.cX(s,y.z),$async$NP)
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
return A.j($async$NP,w)}}
B.acj.prototype={
u3(d){return this.by4(d)},
by4(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$u3=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.P5():r).aU(0),$async$u3)
case 6:r=t.a
r.toString
x=7
return A.c(r.xd(A.wk(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$u3)
case 7:x=8
return A.c(t.a.jw(C.LP),$async$u3)
case 8:x=9
return A.c(t.a.iS(1),$async$u3)
case 9:x=10
return A.c(t.a.ei(0),$async$u3)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a7(p)
A.qj().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$u3,w)},
d8(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d8=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aU(0)
x=6
return A.c(y.x.b(s)?s:A.cX(s,y.H),$async$d8)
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
return A.j($async$d8,w)},
hw(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hw=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cX(s,y.H),$async$hw)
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
return A.j($async$hw,w)}}
B.aXP.prototype={
abO(d,e){return this.bqF(d,e)},
bqF(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$abO=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hN(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c6(t)))
t=J.m(s)
v=B.cE3(C.db.gnm().br(new A.fp(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$abO,w)}}
B.po.prototype={
Rm(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fQ(w,new B.aT1(x))
return x},
pZ(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fQ(w,new B.aT2(x))
return x},
Hk(d){var x=A.E(this.Rm(0),!0,y.G)
C.b.u(x,this.pZ(0))
return x}}
B.acR.prototype={
aMv(d){var x=this,w=x.d
w.addEventListener("ended",A.c4(new B.aSZ(x)))
w.addEventListener("mute",A.c4(new B.aT_(x)))
w.addEventListener("unmute",A.c4(new B.aT0(x)))},
slD(d,e){this.d.enabled=e},
Y8(d,e){return this.bmN(0,e)},
bmN(d,e){var x=0,w=A.k(y.H),v=this
var $async$Y8=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dD(v.d.applyConstraints(y.m.a(A.c6(e))),y.X),$async$Y8)
case 2:return A.i(null,w)}})
return A.j($async$Y8,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.SQ.prototype={
B0(d,e){return this.aDZ(0,e)},
aDZ(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B0=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cQN())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.h8(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aSO())
e.cc(0,"audio",new B.aSP())}catch(a0){A.qi("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f8(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fQ(s,new B.aSQ(r))
J.h8(e.h(0,"audio"),"optional")
J.no(e.h(0,"audio"),r)}}catch(a0){q=A.a7(a0)
p=A.br(a0)
A.qi("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c6(e)
x=10
return A.c(A.dD(o.getUserMedia(h.a(n)),h),$async$B0)
case 10:m=a2
i=m
h=i.id
v=new B.po(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dD(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B0)
case 11:l=a2
h=l
g=h.id
v=new B.po(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$B0,w)},
H8(d){return this.aDl(d)},
aDl(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$H8=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c6(d)
n=y.m
x=10
return A.c(A.dD(s.getDisplayMedia(n.a(r)),n),$async$H8)
case 10:q=f
n=q
m=n.id
v=new B.po(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c6(A.V(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dD(n.getUserMedia({video:m,audio:l}),y.m),$async$H8)
case 11:p=f
l=p
m=l.id
v=new B.po(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a7(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$H8,w)}}
B.aeS.prototype={
aMF(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c4(new B.aXR(x)))
w.addEventListener("icecandidate",A.c4(new B.aXS(x)))
w.addEventListener("iceconnectionstatechange",A.c4(new B.aXT(x)))
w.onicegatheringstatechange=A.c4(new B.aXU(x))
w.addEventListener("signalingstatechange",A.c4(new B.aXV(x)))
if(!$.ceD())w.addEventListener("connectionstatechange",A.c4(new B.aXW(x)))
w.addEventListener("negotiationneeded",A.c4(new B.aXX(x)))
w.addEventListener("track",A.c4(new B.aXY(x)))},
Zg(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createOffer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zg)
case 3:t=f
v=new B.DS(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zg,w)},
Zd(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zd=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createAnswer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zd)
case 3:t=f
v=new B.DS(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zd,w)},
Hy(d,e){return this.aF0(0,e)},
aF0(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Hy=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Hy)
case 2:return A.i(null,w)}})
return A.j($async$Hy,w)},
HB(d,e){return this.aFg(0,e)},
aFg(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HB=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HB)
case 2:return A.i(null,w)}})
return A.j($async$HB,w)},
XS(d){return this.bm0(d)},
bm0(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$XS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dD(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$XS)
case 2:return A.i(null,w)}})
return A.j($async$XS,w)},
Rz(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Rz=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dD(r.getStats(),y.m),$async$Rz)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a6_(new B.aXZ(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Rz,w)},
al(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$al=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$al,w)},
XY(d,e,f){return this.bmn(0,e,f)},
bmn(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$XY=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aeU(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$XY,w)}}
B.aeU.prototype={
a2E(d){return this.bDj(d)},
bDj(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a2E=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a7(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a2E,w)},
HA(d){return this.aF8(d)},
aF8(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HA=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("ab<1,at<o,@>>")
n=A.c6(A.E(new A.ab(o,new B.aY3(),n),!0,n.i("aC.E")))
o=n==null?A.c6([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dD(p.setParameters(r),y.X),$async$HA)
case 7:x=8
return A.c(A.dJ(!0,y.y),$async$HA)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a7(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HA,w)}}
B.cbG.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a7(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.V1.prototype={
sazF(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FC()
if(x!=null)x.style.objectFit=e},
atp(){var x=this,w=x.FC(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.awm(u,x.z!=null,0,t))},
sBe(d,e){var x,w,v,u,t=this
if(e==null){x=t.FC()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pZ(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Rm(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aX2()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FC()
if(u!=null){u.srcObject=t.x
x=t.FC()
x.toString
t.aiZ(x)}t.sn(0,t.a.bpC(t.z!=null))},
aX2(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FC(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Z(0)
q=u.FC()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eU()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
iF(d){var x=0,w=A.k(y.H),v=this
var $async$iF=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Os()
$.th().wM("RTCVideoRenderer-"+v.Q,new B.aY9(v),!0)
return A.i(null,w)}})
return A.j($async$iF,w)},
aiZ(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.V3.prototype={
P(){return new B.V4()}}
B.V4.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ab(0,v.gb7m())
x=v.a
w=x.c
w.as=x.e
w.sazF(0,x.d===D.wd?"contain":"cover")},
b7n(){if(this.c!=null)this.m(new B.aYa())},
l(){if(this.c!=null)this.a5()},
aW(d){var x,w
this.ba(d)
A.dg(A.cR(0,0,10,0),new B.aYc(this))
x=this.a
w=x.c
w.sazF(0,x.d===D.wd?"contain":"cover")},
v(d){return new A.ji(new B.aYb(this),null)}}
B.aaY.prototype={
aMb(d,e,f,g){var x=this,w=$.aM
x.a!==$&&A.aO()
x.a=new B.a_Y(d,x,new A.bl(new A.aG(w,y.c),y.u),e)
if(f.a.gj0())f.a=new B.WI(g.i("@<0>").aS(g).i("WI<1,2>")).i8(f.a)
w=A.i9(null,new B.aM2(f,x),null,!0,g)
x.b!==$&&A.aO()
x.b=w},
app(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.al(0)}}
B.a_Y.prototype={
E(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e2(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.aZP(d,e)},
hk(d){return this.e2(d,null)},
aZP(d,e){var x=this
if(x.w){x.a.a.e2(d,e)
return}x.c.kj(d,e)
x.apq()
x.b.app()
x.a.a.al(0).hm(new B.bkv())},
al(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.app()
x.c.d9(0,x.a.a.al(0))}return x.c.a},
apq(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dr(0)
return},
$iey:1}
B.aho.prototype={}
B.ahp.prototype={}
B.AC.prototype={
akk(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.H6(d,e))
x.al(0)},
agJ(d){var x
if((this.b.b&4)!==0)throw A.l(B.cck())
x=A.c6(d)
x.toString
this.a.send(x)},
zg(d,e,f){return this.boL(0,e,f)},
boL(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zg=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.cck())
u.al(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zg,w)},
$iccj:1}
B.vl.prototype={}
B.Lf.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.Lf&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.GI.prototype={
p(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.GI&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.hn(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.H6.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.H6&&e.a===this.a&&e.b===this.b},
gF(d){return A.hn([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.LL.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibA:1}
B.LK.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.azr.prototype={
gkH(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aN()
v=w.w=new B.avI(w,x)}return v},
aLW(d){d.iM(0,new B.azv(this),new B.azw(this),y.a)}}
B.avI.prototype={
al(d){var x=this.b
x.e=x.d=null
return this.aHb(0)}}
B.aiX.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibA:1}
B.yw.prototype={
K(){return"RTCSignalingState."+this.b}}
B.UY.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yu.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oc.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aeV.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yv.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aXO.prototype={}
B.SR.prototype={}
B.J5.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aSM.prototype={}
B.K3.prototype={}
B.UZ.prototype={}
B.cbF.prototype={}
B.aeT.prototype={}
B.K4.prototype={}
B.K2.prototype={}
B.aY_.prototype={}
B.V_.prototype={}
B.aY4.prototype={}
B.DS.prototype={}
B.X6.prototype={}
B.V0.prototype={}
B.V2.prototype={
awm(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.V2(x,w,v)},
bpC(d){return this.awm(null,d,null,null)},
k(d){var x=this
return A.ag(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(KN)","bO(K3)","bO(V0)","bO(oc)","~(@)","po(@)","K2(aE)","at<o,@>(K4)","bO(ccj)","~(vl)"])
B.b3h.prototype={
$0(){return J.cw5(this.a.bg())},
$S:1}
B.b3i.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a7(v)
if(y.i.b(u)){x=u
w=A.br(v)
this.b.e2(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c63.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.f7(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c62.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aAV.prototype={
$1(d){if(d==null)return null
return A.c0(J.m(d))},
$S:121}
B.bgR.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bgQ())},
$S:0}
B.bgQ.prototype={
$0(){},
$S:0}
B.bgF.prototype={
$1(d){this.a.xU("candidat_ice",d,!1)},
$S:148}
B.bgG.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bgE(x))},
$S:0}
B.bgE.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgH.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgI.prototype={
$0(){},
$S:0}
B.bgJ.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bgD(x,w))},
$S:36}
B.bgD.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eL(this.b)},
$S:0}
B.bgK.prototype={
$1(d){},
$S:223}
B.bgL.prototype={
$1(d){this.a.y_()},
$S:36}
B.bgh.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xU("annule",C.aT,!1)
x.mk(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bgk.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bgl.prototype={
$1(d){this.a.xU("candidat_ice",d,!1)},
$S:148}
B.bgm.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bgj(x))},
$S:0}
B.bgj.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgn.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgo.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bgp.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bgi(x,w))},
$S:36}
B.bgi.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eL(this.b)},
$S:0}
B.bgq.prototype={
$1(d){},
$S:223}
B.bgr.prototype={
$1(d){this.a.y_()},
$S:36}
B.bgN.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Wg()},
$S:38}
B.bgO.prototype={
$1(d){this.a.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bgg.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgB.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgC.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bgy.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.X},
$S:0}
B.bgz.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bgA.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bP()},
$S:7}
B.bgM.prototype={
$1(d){return A.y(y.N,y.z)},
$S:242}
B.bgc.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bg9.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bga.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bgb.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bgf.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bg8.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.ep,x,x,x),v=this.a,u=A.ds(A.d(v,x,x,x,x,x,C.ep,x,x,x),x,C.t,x,x,x,C.D)
return A.bw(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bg6(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bg7(v,d),x,x)],y.p),D.rx,u,x,w)},
$S:6}
B.bg6.prototype={
$0(){return A.N(this.a,!1).bP()},
$S:0}
B.bg7.prototype={
$0(){var x,w,v=null
A.wG(new A.qA(this.a))
x=this.b
A.N(x,!1).bP()
w=A.b("Statistiques copi\xe9es.")
x.B(y.q).f.G(A.M(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bgd.prototype={
$0(){},
$S:0}
B.bge.prototype={
$0(){},
$S:0}
B.bgt.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bP()
x.Ik()},
$S:0}
B.bgu.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bP()
x.In()},
$S:0}
B.bgv.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bP()
x.I0()},
$S:0}
B.bgw.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Pr().bk(0,new B.bgs(x),y.H)},
$S:0}
B.bgs.prototype={
$1(d){return this.a.aqT()},
$S:10}
B.bgx.prototype={
$1(d){return A.f2(!0,A.F(this.a,C.n,C.h,C.K),C.Q,!0)},
$S:80}
B.bgP.prototype={
$2(d,e){if(!d)this.a.L2()},
$S:210}
B.bTx.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cmp(A.a0(u,u,C.m,u,u,new A.ac(u,u,A.bQ(C.q.b_(t*(1-s)),C.z,3),u,u,u,C.aS),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.m,u,u,new A.ac(u,u,A.bQ(C.q,C.z,2),u,u,u,C.aS),u,w,u,u,u,u,u,w)
e.toString
return A.eH(C.a_,A.a([s,w,e],y.p),C.i,C.br,u)},
$S:1168}
B.c6w.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1169}
B.b21.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b22.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aVb(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b23.prototype={
$1(d){var x
if(d===D.QD){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b20.prototype={
$0(){var x=this.a
if(x.ay){x.Eg()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aEd.prototype={
$1(d){return this.a.a8y()},
$S:23}
B.aEe.prototype={
$0(){var x=this.a
if(!x.e)x.Ic()},
$S:0}
B.c7b.prototype={
$1(d){return d.length!==0},
$S:8}
B.aT1.prototype={
$1(d){return this.a.push(B.cb8(d))},
$S:23}
B.aT2.prototype={
$1(d){return this.a.push(B.cb8(d))},
$S:23}
B.aSZ.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aT_.prototype={
$1(d){},
$S:28}
B.aT0.prototype={
$1(d){},
$S:28}
B.aSO.prototype={
$0(){return!1},
$S:35}
B.aSP.prototype={
$0(){return!1},
$S:35}
B.aSQ.prototype={
$1(d){J.fQ(d,new B.aSN(this.a))},
$S:148}
B.aSN.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:50}
B.aXR.prototype={
$1(d){},
$S:28}
B.aXS.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.K3(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.aXT.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cQi(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ceD())switch(w.cx.a){case 0:w.cy=D.QI
break
case 1:w.cy=D.QJ
break
case 3:w.cy=D.QK
break
case 5:w.cy=D.QG
break
case 6:w.cy=D.QH
break
case 7:w.cy=D.wb
break
default:break}},
$S:33}
B.aXU.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cQj(w.iceGatheringState)},
$S:33}
B.aXV.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cSN(w.signalingState)},
$S:33}
B.aXW.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cSe(w.connectionState)},
$S:33}
B.aXX.prototype={
$1(d){},
$S:33}
B.aXY.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cb8(d.track)
w=d.streams
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
v=J.cu(w,new B.aXQ(v),y.h)
u.$1(new B.V0(A.E(v,!0,v.$ti.i("aC.E")),x))}},
$S:28}
B.aXQ.prototype={
$1(d){return new B.po(d,d.id,this.a.as)},
$S:z+7}
B.aXZ.prototype={
$2(d,e){var x,w,v=y.M.a(A.G4(d)),u=A.y(y.N,y.z)
for(x=v.gdI(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.X6(d.id,d.type,u))},
$S:1170}
B.aY2.prototype={
$1(d){var x,w="id",v=y.f.a(A.G4(d)),u=J.dm(v)
if(u.ai(v,w))u.j(v,w,C.e.C(A.ii(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.K2(x)},
$S:z+8}
B.aY1.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.G4(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bp(j)
x=d.maxFramerate
x=x==null?o:A.bp(x)
w=d.minBitrate
w=w==null?o:A.bp(w)
v=d.numTemporalLayers
v=v==null?o:A.bp(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bp(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.V(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.crz(p.h(0,"priority"))
l=k==null?D.wc:k
this.a.push(new B.K4(q,r,s,u,t,v,w,x,j,l,B.crz(p.h(0,"networkPriority"))))},
$S:23}
B.aY0.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bp(v)
u=d.parameters
u=u==null?s:A.G4(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aeT())},
$S:23}
B.aY3.prototype={
$1(d){var x,w,v=A.y(y.N,y.z)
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
x=$.cvK()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c7j.prototype={
$1(d){return J.il(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:8}
B.aY9.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].Z(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aiZ(t)
v=y.bU.c
w.push(A.hT(t,"canplay",new B.aY5(x),!1,v))
w.push(A.hT(t,"resize",new B.aY6(x),!1,v))
w.push(A.hT(t,"error",new B.aY7(t),!1,v))
w.push(A.hT(t,"ended",new B.aY8(),!1,v))
return t},
$S:150}
B.aY5.prototype={
$1(d){this.a.atp()},
$S:23}
B.aY6.prototype={
$1(d){this.a.atp()},
$S:23}
B.aY7.prototype={
$1(d){var x,w,v=this.a.error
A.qi("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.LT.h(0,A.az(v,"code"))
x.toString
w=!J.r(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.o6(x,C.LS.h(0,A.az(v,"code")),w,null))},
$S:22}
B.aY8.prototype={
$1(d){},
$S:23}
B.aYa.prototype={
$0(){},
$S:0}
B.aYc.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aYb.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aMU("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.by(A.a0(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1171}
B.aM2.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.im(w.glx(w),new B.aM1(v),w.gtt())},
$S:0}
B.aM1.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.apq()
x=x.b
x===$&&A.e()
x.al(0)},
$S:0}
B.bkv.prototype={
$1(d){},
$S:25}
B.aD7.prototype={
$1(d){this.a.d9(0,this.b)},
$S:28}
B.aD8.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i0(new B.LL("Failed to connect WebSocket"))
else this.b.akk(1006,"error")},
$S:28}
B.aD9.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cI("data")
if(typeof x==="string")w.b=new B.Lf(A.bF(x))
else if(typeof x==="object"&&A.cjt(y.m.a(x),"ArrayBuffer"))w.b=new B.GI(A.Jf(y.R.a(x),0,null))
else throw A.l(A.ar("unexpected message type: "+J.aL(x).k(0)))
v.E(0,w.bg())},
$S:22}
B.aDa.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.akk(d.code,d.reason)},
$S:28}
B.azv.prototype={
$1(d){var x=d.b,w=this.a
new A.d4(x,A.x(x).i("d4<1>")).df(new B.azs(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d4(x,A.x(x).i("d4<1>")).byq(new B.azt(d),new B.azu(w,d))
w.f.dr(0)},
$S:z+10}
B.azs.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Lf
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.GI
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.H6){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.al(0)}}},
$S:z+11}
B.azt.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ao(B.cck())
s=A.c6(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.agJ(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.agJ(new Uint8Array(A.bz(u)))
break $label1$1}t=A.b3("Cannot send "+J.aL(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a7(r) instanceof B.LK))throw r}},
$S:18}
B.azu.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.zg(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a7(q) instanceof B.LK))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.azw.prototype={
$1(d){var x,w=d instanceof A.XS?d:new B.aiX(J.m(d)),v=this.a
v.f.i0(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hk(w)
v=v.a
v===$&&A.e()
v.al(0)},
$S:33};(function aliases(){var x=B.HI.prototype
x.aHb=x.al
x=B.a5C.prototype
x.aL6=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_e.prototype,"gath","ati",2)
w(v,"gaqw","L2",0)
w(v,"gaqS","aqT",1)
w(v,"gaji","SZ",0)
w(v,"gajh","SY",0)
w(v,"gajf","BQ",0)
w(v,"gajg","Ik",0)
w(v,"gajk","T_",0)
w(v,"gapA","b8F",1)
x(v=B.a8n.prototype,"gbdc","bdd",6)
w(v,"gbbg","a8y",1)
w(B.V1.prototype,"ge8","l",0)
w(B.V4.prototype,"gb7m","b7n",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a8,[B.HI,B.aAT,B.KN,B.a8H,B.b2_,B.a8n,B.acj,B.aXO,B.SR,B.J5,B.aSM,B.UZ,B.V_,B.aY4,B.ahp,B.a_Y,B.aho,B.AC,B.vl,B.LL,B.aiX,B.K3,B.cbF,B.aeT,B.K4,B.K2,B.aY_,B.DS,B.X6,B.V0,B.V2])
v(B.WI,A.h3)
w(A.AO,[B.b3h,B.c62,B.bgR,B.bgQ,B.bgG,B.bgE,B.bgH,B.bgI,B.bgD,B.bgh,B.bgk,B.bgm,B.bgj,B.bgn,B.bgo,B.bgi,B.bgg,B.bgB,B.bgC,B.bgy,B.bgz,B.bgc,B.bg9,B.bga,B.bgb,B.bgf,B.bg6,B.bg7,B.bgd,B.bge,B.bgt,B.bgu,B.bgv,B.bgw,B.b20,B.aEe,B.aSO,B.aSP,B.aYa,B.aYc,B.aM2,B.aM1,B.azu])
w(A.qB,[B.b3i,B.c63,B.aAV,B.bgF,B.bgJ,B.bgK,B.bgL,B.bgl,B.bgp,B.bgq,B.bgr,B.bgN,B.bgO,B.bgA,B.bgM,B.bg8,B.bgs,B.bgx,B.c6w,B.b21,B.b22,B.b23,B.aEd,B.c7b,B.aT1,B.aT2,B.aSZ,B.aT_,B.aT0,B.aSQ,B.aXR,B.aXS,B.aXT,B.aXU,B.aXV,B.aXW,B.aXX,B.aXY,B.aXQ,B.aY2,B.aY1,B.aY0,B.aY3,B.c7j,B.aY9,B.aY5,B.aY6,B.aY7,B.aY8,B.bkv,B.aD7,B.aD8,B.aD9,B.aDa,B.azv,B.azs,B.azt,B.azw])
w(A.a_,[B.wV,B.Nd,B.V3])
w(A.a1,[B.a_e,B.a5C,B.V4])
w(A.PW,[B.bgP,B.bTx,B.aSN,B.aXZ,B.aYb])
w(A.Z,[B.aln,B.Z6,B.zx])
v(B.aqo,B.a5C)
v(B.aXP,B.aXO)
v(B.po,B.SR)
v(B.acR,B.J5)
v(B.SQ,B.aSM)
v(B.aeS,B.UZ)
v(B.aeU,B.V_)
v(B.cbG,B.aY4)
v(B.V1,A.dG)
w(B.ahp,[B.aaY,B.azr])
w(B.vl,[B.Lf,B.GI,B.H6])
v(B.LK,B.LL)
v(B.avI,B.HI)
w(A.an4,[B.yw,B.UY,B.yu,B.oc,B.aeV,B.yv])
x(B.a5C,A.eG)})()
A.avj(b.typeUniverse,JSON.parse('{"HI":{"ey":["1"]},"WI":{"h3":["1","2"],"h3.S":"1","h3.T":"2"},"Nd":{"a_":[],"n":[]},"wV":{"a_":[],"n":[]},"a_e":{"a1":["wV"]},"aln":{"Z":[],"n":[]},"Z6":{"Z":[],"n":[]},"zx":{"Z":[],"n":[]},"aqo":{"a1":["Nd"]},"po":{"SR":[]},"acR":{"J5":[]},"aeS":{"UZ":[]},"aeU":{"V_":[]},"V1":{"dG":["V2"],"b_":[]},"V3":{"a_":[],"n":[]},"V4":{"a1":["V3"]},"a_Y":{"ey":["1"]},"AC":{"ccj":[]},"Lf":{"vl":[]},"GI":{"vl":[]},"H6":{"vl":[]},"LL":{"bA":[]},"LK":{"bA":[]},"avI":{"ey":["@"]},"aiX":{"bA":[]}}'))
A.cnY(b.typeUniverse,JSON.parse('{"HI":1,"a_Y":1,"ahp":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("AC"),L:x("bA"),_:x("aB<@>"),x:x("aB<~>"),T:x("B<at<o,Q>>"),t:x("B<at<o,@>>"),Q:x("B<J5>"),B:x("B<aeT>"),O:x("B<K4>"),o:x("B<X6>"),d:x("B<jO<@>>"),s:x("B<o>"),p:x("B<n>"),r:x("B<a8?>"),m:x("aE"),M:x("Sx<a8?,a8?>"),l:x("G<aE>"),F:x("G<at<o,@>>"),J:x("G<X6>"),j:x("G<@>"),I:x("G<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("SR"),G:x("J5"),h:x("po"),R:x("r8"),a:x("bO"),K:x("a8"),W:x("K2"),Y:x("UZ"),e:x("V_"),v:x("DS"),Z:x("aho<a8?>"),N:x("o"),i:x("rL"),k:x("fP"),D:x("vl"),U:x("ai<o>"),g:x("dh<KN>"),n:x("dh<~>"),V:x("bl<AC>"),u:x("bl<@>"),w:x("bl<~>"),bU:x("a_l<aE>"),C:x("q7<aE>"),cF:x("aG<AC>"),c:x("aG<@>"),d4:x("aG<~>"),q:x("FG"),y:x("Q"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("at<o,@>?"),X:x("a8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rx=new A.S(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.v)
D.afc=new B.a8H(C.c5)
D.aiH=new A.R(8,20,8,20)
D.aop=new A.ec(1,C.b3,C.x3,null)
D.D6=new A.a9(57639,"MaterialIcons",null,!1)
D.arw=new A.a9(58337,"MaterialIcons",null,!1)
D.arx=new A.a9(58341,"MaterialIcons",null,!1)
D.arE=new A.a9(58721,"MaterialIcons",null,!0)
D.arJ=new A.a9(58888,"MaterialIcons",null,!1)
D.arK=new A.a9(59048,"MaterialIcons",null,!1)
D.arL=new A.a9(59049,"MaterialIcons",null,!1)
D.auh=new A.aq(C.oh,null,C.f,null,null)
D.aug=new A.aq(C.oh,28,C.f,null,null)
D.arQ=new A.a9(61044,"MaterialIcons",null,!1)
D.aus=new A.aq(D.arQ,null,C.f,null,null)
D.Di=new A.a9(58923,"MaterialIcons",null,!1)
D.auv=new A.aq(D.Di,null,C.f,null,null)
D.auu=new A.aq(D.Di,20,C.f,null,null)
D.aJ6=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.Gi=A.a(x([]),y.Q)
D.Mb=new A.fN("FlutterWebRTC.Method",C.bn,null)
D.b5q=new B.oc(0,"RTCIceConnectionStateNew")
D.b5r=new B.oc(1,"RTCIceConnectionStateChecking")
D.b5s=new B.oc(2,"RTCIceConnectionStateCompleted")
D.b5t=new B.oc(3,"RTCIceConnectionStateConnected")
D.b5u=new B.oc(4,"RTCIceConnectionStateCount")
D.QD=new B.oc(5,"RTCIceConnectionStateFailed")
D.b5v=new B.oc(6,"RTCIceConnectionStateDisconnected")
D.QE=new B.oc(7,"RTCIceConnectionStateClosed")
D.QF=new B.UY(0,"RTCIceGatheringStateNew")
D.b5w=new B.UY(1,"RTCIceGatheringStateGathering")
D.b5x=new B.UY(2,"RTCIceGatheringStateComplete")
D.wb=new B.yu(0,"RTCPeerConnectionStateClosed")
D.QG=new B.yu(1,"RTCPeerConnectionStateFailed")
D.QH=new B.yu(2,"RTCPeerConnectionStateDisconnected")
D.QI=new B.yu(3,"RTCPeerConnectionStateNew")
D.QJ=new B.yu(4,"RTCPeerConnectionStateConnecting")
D.QK=new B.yu(5,"RTCPeerConnectionStateConnected")
D.QL=new B.yv(0,"veryLow")
D.wc=new B.yv(1,"low")
D.QM=new B.yv(2,"medium")
D.QN=new B.yv(3,"high")
D.b5y=new B.yw(0,"RTCSignalingStateStable")
D.b5z=new B.yw(1,"RTCSignalingStateHaveLocalOffer")
D.b5A=new B.yw(2,"RTCSignalingStateHaveRemoteOffer")
D.b5B=new B.yw(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b5C=new B.yw(4,"RTCSignalingStateHaveRemotePrAnswer")
D.QO=new B.yw(5,"RTCSignalingStateClosed")
D.b5D=new B.V2(0,0,0)
D.wd=new B.aeV(0,"RTCVideoViewObjectFitContain")
D.QP=new B.aeV(1,"RTCVideoViewObjectFitCover")
D.xy=new A.z(!0,C.aK,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bdB=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cdu=null
$.cmT=!1
$.cl2=1
$.cTc=A.V(["very-low",D.QL,"low",D.wc,"medium",D.QM,"high",D.QN],y.N,A.aA("yv"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cX1","ayO",()=>new B.aXP())
x($,"cV4","ceD",()=>C.c.q(A.az(A.az(A.az(A.ceh(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d1c","cvK",()=>A.V([D.QL,"very-low",D.wc,"low",D.QM,"medium",D.QN,"high"],A.aA("yv"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"S8elVTvt4kPoOtiD4ysTXy/5iJk=");