((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={HI:function HI(){},WH:function WH(d){this.$ti=d},b3k:function b3k(d){this.a=d},b3l:function b3l(d,e){this.a=d
this.b=e},
cqg(d){var x
B.c5m()
if(d.length===0)return
x=A.c4(new B.c66(d))
self.window.addEventListener("beforeunload",x)
$.cdx=new B.c65(x)},
c5m(){var x=$.cdx
if(x!=null)x.$0()
$.cdx=null},
c66:function c66(d){this.a=d},
c65:function c65(d){this.a=d},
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
cbT(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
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
cyD(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.afc
x=A.a([],y.t)
for(r=J.ah(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kD(s,u,t))}return new B.a8G(x)},
crb(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oK(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.arH(w,v)},
cOq(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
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
a8G:function a8G(d){this.a=d},
aya(d){return B.cPo(d)},
cPo(d){var x=0,w=A.k(y.y),v
var $async$aya=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aya,w)},
cih(d,e,f,g,h,i,j,k,l,m){return new B.wV(f,m,h,l,i,d,j,k,e,g,null)},
cng(d,e,f,g,h,i,j,k,l,m,n){return new B.aln(e,g,f,d,n,k,j,i,h,l,m,null)},
cpa(d,e){var x=null
return new A.K(C.nR,A.d(d.toUpperCase(),x,2,C.Z,x,x,A.I(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.ab,x,x),x)},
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
a_d:function a_d(d,e){var _=this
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
bgU:function bgU(d){this.a=d},
bgT:function bgT(){},
bgI:function bgI(d){this.a=d},
bgJ:function bgJ(d){this.a=d},
bgH:function bgH(d){this.a=d},
bgK:function bgK(d){this.a=d},
bgL:function bgL(){},
bgM:function bgM(d){this.a=d},
bgG:function bgG(d,e){this.a=d
this.b=e},
bgN:function bgN(){},
bgO:function bgO(d){this.a=d},
bgk:function bgk(d){this.a=d},
bgn:function bgn(d){this.a=d},
bgo:function bgo(d){this.a=d},
bgp:function bgp(d){this.a=d},
bgm:function bgm(d){this.a=d},
bgq:function bgq(d){this.a=d},
bgr:function bgr(d){this.a=d},
bgs:function bgs(d){this.a=d},
bgl:function bgl(d,e){this.a=d
this.b=e},
bgt:function bgt(){},
bgu:function bgu(d){this.a=d},
bgQ:function bgQ(d){this.a=d},
bgR:function bgR(d){this.a=d},
bgj:function bgj(d){this.a=d},
bgE:function bgE(d){this.a=d},
bgF:function bgF(d){this.a=d},
bgB:function bgB(d,e){this.a=d
this.b=e},
bgC:function bgC(d){this.a=d},
bgD:function bgD(d){this.a=d},
bgP:function bgP(){},
bgf:function bgf(d,e){this.a=d
this.b=e},
bgc:function bgc(d,e){this.a=d
this.b=e},
bgd:function bgd(d){this.a=d},
bge:function bge(d,e){this.a=d
this.b=e},
bgi:function bgi(d){this.a=d},
bgb:function bgb(d){this.a=d},
bg9:function bg9(d){this.a=d},
bga:function bga(d,e){this.a=d
this.b=e},
bgg:function bgg(){},
bgh:function bgh(){},
bgw:function bgw(d){this.a=d},
bgx:function bgx(d){this.a=d},
bgy:function bgy(d){this.a=d},
bgz:function bgz(d){this.a=d},
bgv:function bgv(d){this.a=d},
bgA:function bgA(d){this.a=d},
bgS:function bgS(d){this.a=d},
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
Z5:function Z5(d,e){this.c=d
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
bTA:function bTA(d,e){this.a=d
this.b=e},
a5B:function a5B(){},
cSx(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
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
cqq(d){var x=new B.c6z(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c6z:function c6z(){},
b22:function b22(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b24:function b24(d){this.a=d},
b25:function b25(d){this.a=d},
b26:function b26(d){this.a=d},
b23:function b23(d){this.a=d},
a8m:function a8m(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aEd:function aEd(d){this.a=d},
aEe:function aEe(d){this.a=d},
cqF(d){var x=y.U,w=A.E(new A.ai(A.a(d.split(" "),y.s),new B.c7e(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gU(w),0).toUpperCase()
return(J.p(C.b.gU(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c7e:function c7e(){},
aci:function aci(){this.a=null},
aXS:function aXS(){},
po:function po(d,e,f){this.e=d
this.a=e
this.b=f},
aT4:function aT4(d){this.a=d},
aT5:function aT5(d){this.a=d},
cbb(d){var x=new B.acQ(d)
x.aMD(d)
return x},
acQ:function acQ(d){this.d=d
this.c=null},
aT1:function aT1(d){this.a=d},
aT2:function aT2(d){this.a=d},
aT3:function aT3(d){this.a=d},
SQ:function SQ(){},
aSR:function aSR(){},
aSS:function aSS(){},
aST:function aST(d){this.a=d},
aSQ:function aSQ(d){this.a=d},
cE6(d,e){var x=y.N
x=new B.aeR(d,e,A.y(x,y.E),A.y(x,y.z))
x.aMN(d,e)
return x},
aeR:function aeR(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aXU:function aXU(d){this.a=d},
aXV:function aXV(d){this.a=d},
aXW:function aXW(d){this.a=d},
aXX:function aXX(d){this.a=d},
aXY:function aXY(d){this.a=d},
aXZ:function aXZ(d){this.a=d},
aY_:function aY_(d){this.a=d},
aY0:function aY0(d){this.a=d},
aXT:function aXT(d){this.a=d},
aY1:function aY1(d){this.a=d},
cE9(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>"))
x=J.cu(x,new B.aY5(),y.W)
return A.E(x,!0,x.$ti.i("aC.E"))},
cE8(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aY4(w))
return w},
cE7(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aY3(w))
return w},
aY5:function aY5(){},
aY4:function aY4(d){this.a=d},
aY3:function aY3(d){this.a=d},
aeT:function aeT(d){this.a=d},
aY6:function aY6(){},
cbJ:function cbJ(d){this.a=d},
cQQ(){return C.b.my(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c7m())!==-1},
c7m:function c7m(){},
cl4(){var x=A.a([],y.d),w=$.cl5
$.cl5=w+1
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
aYc:function aYc(d){this.a=d},
aY8:function aY8(d){this.a=d},
aY9:function aY9(d){this.a=d},
aYa:function aYa(d){this.a=d},
aYb:function aYb(){},
cbK(d,e,f){return new B.V3(d,f,e,null)},
V3:function V3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
V4:function V4(){this.c=this.a=null},
aYd:function aYd(){},
aYf:function aYf(d){this.a=d},
aYe:function aYe(d){this.a=d},
ciX(d,e,f,g){var x,w={}
w.a=d
x=new B.aaX(g.i("aaX<0>"))
x.aMj(e,f,w,g)
return x},
aaX:function aaX(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aM2:function aM2(d,e){this.a=d
this.b=e},
aM1:function aM1(d){this.a=d},
a_X:function a_X(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bky:function bky(){},
aho:function aho(d){this.b=this.a=$
this.$ti=d},
ahp:function ahp(){},
c9R(d,e){return B.cxC(d,e)},
cxC(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c9R=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a0N("ws")&&!d.a0N("wss"))throw A.l(A.fo(d,"url","only ws: and wss: schemes are supported"))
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
else new A.q7(r,"open",!1,y.C).gU(0).bk(0,new B.aD7(p,q),y.H)
t=y.C
s=y.H
new A.q7(r,"error",!1,t).gU(0).bk(0,new B.aD8(p,q),s)
A.hU(r,"message",new B.aD9(q),!1,y.m)
new A.q7(r,"close",!1,t).gU(0).bk(0,new B.aDa(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c9R,w)},
AC:function AC(d,e){this.a=d
this.b=e},
aD7:function aD7(d,e){this.a=d
this.b=e},
aD8:function aD8(d,e){this.a=d
this.b=e},
aD9:function aD9(d){this.a=d},
aDa:function aDa(d,e){this.a=d
this.b=e},
ccn(){return new B.LK("Connection Closed")},
vl:function vl(){},
Lf:function Lf(d){this.a=d},
GI:function GI(d){this.a=d},
H6:function H6(d,e){this.a=d
this.b=e},
LL:function LL(d){this.a=d},
LK:function LK(d){this.a=d},
cwV(d){var x=null,w=$.aM,v=new B.aho(y.Z),u=y.X,t=A.i9(x,x,x,!0,u),s=A.i9(x,x,x,!0,u)
v.a=B.ciX(new A.d5(s,A.x(s).i("d5<1>")),new A.NJ(t),!0,u)
v.b=B.ciX(new A.d5(t,A.x(t).i("d5<1>")),new A.NJ(s),!1,u)
v=new B.azr(new A.bl(new A.aG(w,y.d4),y.w),v)
v.aM3(d)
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
cQl(d){switch(d){case"new":return D.b5q
case"checking":return D.b5r
case"connected":return D.b5t
case"completed":return D.b5s
case"failed":return D.QE
case"disconnected":return D.b5v
case"closed":return D.QF
case"count":return D.b5u}return D.QF},
cQm(d){switch(d){case"new":return D.QG
case"gathering":return D.b5w
case"complete":return D.b5x}return D.QG},
cSQ(d){switch(d){case"stable":return D.b5y
case"have-local-offer":return D.b5z
case"have-local-pranswer":return D.b5B
case"have-remote-offer":return D.b5A
case"have-remote-pranswer":return D.b5C
case"closed":return D.QP}return D.QP},
cSh(d){switch(d){case"new":return D.QJ
case"connecting":return D.QK
case"connected":return D.QL
case"closed":return D.wa
case"disconnected":return D.QI
case"failed":return D.QH}return D.wa},
crC(d){if(d==null)return null
return $.cTf.h(0,d)},
yw:function yw(d,e){this.a=d
this.b=e},
UY:function UY(d,e){this.a=d
this.b=e},
yu:function yu(d,e){this.a=d
this.b=e},
oe:function oe(d,e){this.a=d
this.b=e},
aeU:function aeU(d,e){this.a=d
this.b=e},
yv:function yv(d,e){this.a=d
this.b=e},
aXR:function aXR(){},
SR:function SR(){},
J5:function J5(){},
aSP:function aSP(){},
K3:function K3(d,e,f){this.a=d
this.b=e
this.c=f},
UZ:function UZ(){},
cbI:function cbI(){},
aeS:function aeS(){},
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
aY2:function aY2(d){this.d=d},
V_:function V_(){},
aY7:function aY7(){},
DS:function DS(d,e){this.a=d
this.b=e},
X5:function X5(d,e,f){this.a=d
this.b=e
this.d=f},
V0:function V0(d,e){this.b=d
this.c=e},
V2:function V2(d,e,f){this.a=d
this.b=e
this.c=f},
cdS(){var x=0,w=A.k(y.H),v
var $async$cdS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cdS,w)},
caM(d){var x=0,w=A.k(y.y)
var $async$caM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$caM,w)},
ada(d){var x=0,w=A.k(y.H),v
var $async$ada=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b7S("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$ada)
case 2:return A.i(null,w)}})
return A.j($async$ada,w)},
aUX(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aUX=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kD(y.f.a(A.G4(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Ya(0,u),$async$aUX)
case 5:case 4:v=A.dJ(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aUX,w)},
b7S(d,e,f,g){return B.cHA(d,e,f,g,f.i("0?"))},
cHA(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b7S=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b7R(),$async$b7S)
case 3:v=D.Mc.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b7S,w)},
b7R(){var x=0,w=A.k(y.H),v,u
var $async$b7R=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cmW?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Mc.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b7R)
case 4:$.cmW=!0
case 3:return A.i(null,w)}})
return A.j($async$b7R,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.HI.prototype={
E(d,e){this.a.E(0,e)},
e1(d,e){this.a.e1(d,e)},
al(d){return this.a.al(0)},
$iey:1}
B.WH.prototype={
i8(d){var x=A.cI("subscription"),w=A.i9(new B.b3k(x),null,null,!0,this.$ti.y[1])
x.b=d.im(new B.b3l(this,w),w.gpq(w),w.gtv())
return new A.d5(w,A.x(w).i("d5<1>"))}}
B.aAT.prototype={}
B.KN.prototype={}
B.a8G.prototype={}
B.wV.prototype={
P(){return new B.a_d(A.b8(y.N),C.U)}}
B.a_d.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b22(B.cl4(),B.cl4())
p.d!==$&&A.aO()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a8m(new A.dh(o,o,y.g),new A.dh(o,o,y.n))
p.e!==$&&A.aO()
p.e=v
x.ch=new B.bgU(p)
p.fy=!0
p.fx!==$&&A.aO()
p.fx=new B.aci()
u=w.x
if(u!=null){t=$.jt()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jt()
t=p.r
s=w.e
q=w.d
u.bsl(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.WP()
return}if(x.f)p.U6()
p.rY()},
U6(){var x=0,w=A.k(y.H),v,u=this,t
var $async$U6=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.u5("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$U6)
case 3:case 1:return A.i(v,w)}})
return A.j($async$U6,w)},
l(){var x=this,w=x.cy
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
w.cY()
if(x.fy)w.hw()
w=$.jt()
if(!(w.r&&w.a===x.r&&!x.y)){B.c5m()
w=x.d
w===$&&A.e()
w.hw()
w=x.e
w===$&&A.e()
w.NS()}x.a6()},
WP(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$WP=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.goC()
o=$.jt()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.q_(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).eq(m)}B.cqg(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.bd("/messagerie/appels/"+s.r+"/signaux"),$async$WP)
case 7:r=e
for(o=J.ah(r),m=s.f;o.t();){q=o.gH(o)
p=B.cbT(q)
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
break}n.f=new B.bgI(s)
n.r=new B.bgJ(s)
n.w=new B.bgK(s)
s.z=!0
if(o)s.m(new B.bgL())
s.dx=A.iD(C.cs,new B.bgM(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c9(n,A.x(n).i("c9<1>")).da(s.gatn())
o=o.w
s.fr=new A.c9(o,A.x(o).i("c9<1>")).da(new B.bgN())
s.cy=A.iD(C.e5,new B.bgO(s))
s.y_()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$WP,w)},
aVu(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dg(C.e6,new B.bgk(this))},
rY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rY)
case 10:r=e
j=s.r=B.aAU(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.Fo(j.c),$async$rY)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jt()
i.bs3(j)
B.cqg(s.r)
if(s.a.f)i.ZB()
q=B.aAU(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mk(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.goC()
g="ice"
s.a.toString
j=$.al()
p=j.a_u()
o=s.Kh()
x=12
return A.c(p,$async$rY)
case 12:n=e
m=B.cyD(n)
x=15
return A.c(o,$async$rY)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.m(new B.bgn(s))
x=16
return A.c(A.hM(C.nG,null,y.z),$async$rY)
case 16:if(s.c==null){x=1
break}s.mk(null)
x=1
break
case 14:s.aVu()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wI(A.V(["iceServers",m.a],y.N,y.z),!1),$async$rY)
case 17:j.f=new B.bgo(s)
j.r=new B.bgp(s)
j.w=new B.bgq(s)
if(s.c==null){x=1
break}s.m(new B.bgr(s))
i.bzc()
s.dx=A.iD(C.cs,new B.bgs(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c9(i,A.x(i).i("c9<1>")).da(s.gatn())
i=j.w
s.fr=new A.c9(i,A.x(i).i("c9<1>")).da(new B.bgt())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.al()
j.Z6(C.c.pW("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.iD(C.e5,new B.bgu(s))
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
i=k instanceof A.ca?k.a:s.b5S(g)
j.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mk(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rY,w)},
b5S(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Kh(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Kh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a5l(),$async$Kh)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Gh(!1),$async$Kh)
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
return A.j($async$Kh,w)},
a5l(){var x=0,w=A.k(y.y),v,u=this
var $async$a5l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.aya(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a5l,w)},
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
s.ato(B.cbT(q))}u=2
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
ato(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Lf(d)
break
case"reponse":if(!t.a.f)return
v=B.crb(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Y9(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bk(0,new B.bgQ(t),y.a).hm(new B.bgR(t))
break
case"candidat_ice":u=B.cOq(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Y2(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.IX()
break
case"refuse":t.mk(A.b("Appel refus\xe9"))
break
case"annule":t.mk(A.b("Appel annul\xe9"))
break
case"termine":t.mk(A.b("Appel termin\xe9"))
break}},
IX(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$IX)
case 9:if(e)if(s.c!=null&&!s.y)s.m(new B.bgj(s))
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
return A.c(q.EP(),$async$IX)
case 14:r=e
if(s.c!=null&&!s.y)s.Uo("offre",r)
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
return A.j($async$IX,w)},
Lf(d){return this.bei(d)},
bei(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Lf=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.crb(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qF(),$async$Lf)
case 9:if(f)if(s.c!=null&&!s.y)s.m(new B.bgE(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.m(new B.bgF(s))
$.jt().azy("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.EQ(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Lf)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Wk()
s.Uo("reponse",r)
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
return A.j($async$Lf,w)},
Wk(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Wk=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.cY()
u.m(new B.bgB(u,!1))
t=$.jt()
t.bBn()
s=u.Q
t.adW(u.as,s)
B.cdS()
case 1:return A.i(v,w)}})
return A.j($async$Wk,w)},
xU(d,e,f){return this.aXg(d,e,f)},
Uo(d,e){return this.xU(d,e,!0)},
aXg(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xU=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.axs(t.r,e,d),$async$xU)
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
L4(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$L4=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.cY()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.Ol(r,"termine"),$async$L4)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c5m()
$.jt().QM()
r=s.c
if(r!=null)A.N(r,!1).bP()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$L4,w)},
aqX(){var x=this
if(!x.x||x.y)return
$.jt().bD3()
x.m(new B.bgC(x))
$.aU.aX$.push(new B.bgD(x))},
mk(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.cY()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.Ol(x,"termine").hm(new B.bgP())}if(d!=null&&v.c!=null)v.c.B(y.q).f.G(A.M(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c5m()
$.jt().QM()
x=v.c
if(x!=null)A.N(x,!1).bP()},
T2(){var x=0,w=A.k(y.H),v=this,u,t
var $async$T2=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a4j(u),$async$T2)
case 2:if(v.c!=null)v.m(new B.bgf(v,u))
$.jt().adW(v.as,u)
return A.i(null,w)}})
return A.j($async$T2,w)},
T1(){var x=0,w=A.k(y.H),v=this,u,t
var $async$T1=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.SX(!v.as),$async$T1)
case 2:u=$.jt()
t=v.Q
u.adW(v.as,t)
return A.i(null,w)}})
return A.j($async$T1,w)},
SX(d){return this.aOL(d)},
aOL(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$SX=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Hx(d),$async$SX)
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
if(t.c!=null&&p!==t.as)t.m(new B.bgc(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$SX,w)},
BQ(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BQ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Ea(),$async$BQ)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.RZ(!0),$async$BQ)
case 6:if(u.c==null||u.y){x=1
break}u.m(new B.bgd(u))
$.jt().azx(!0)
u.Uo("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.RZ(q),$async$BQ)
case 7:if(u.c!=null)u.m(new B.bge(u,q))
$.jt().azx(q)
case 1:return A.i(v,w)}})
return A.j($async$BQ,w)},
Il(){var x=0,w=A.k(y.H),v=this,u
var $async$Il=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Yi(),$async$Il)
case 2:return A.i(null,w)}})
return A.j($async$Il,w)},
asx(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jt()
if(w.x){u=A.b(v)
x=C.d.ao(w.cx.a,1e6)
return u+" "+(C.c.be(C.d.k(C.d.ao(x,60)),2,"0")+":"+C.c.be(C.d.k(C.d.a7(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
T3(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$T3=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Ea(),$async$T3)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.m(new B.bgi(u))
$.jt().azy("video")
u.Uo("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$T3,w)},
I1(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$I1=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Sl(),$async$I1)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bV(s)?A.b("Statistiques indisponibles pour cet appel."):B.cqq(s)
t=u.c
t.toString
x=4
return A.c(A.bs(null,null,!0,null,new B.bgb(r),t,null,!0,y.H),$async$I1)
case 4:case 1:return A.i(v,w)}})
return A.j($async$I1,w)},
Io(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Io=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Eh(),$async$Io)
case 5:if(u.c!=null)u.m(new B.bgg())
x=1
break
case 4:x=6
return A.c(t.Aq(),$async$Io)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.B(y.q).f.G(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.m(new B.bgh())
case 1:return A.i(v,w)}})
return A.j($async$Io,w)},
b8R(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.auv,u,u,new B.bgw(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.eq,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aW(x?D.arJ:D.arE,C.f,u,u)
t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bgx(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eq,u,u,u),u,u))}if(v.x){t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.aus,u,u,new B.bgy(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.eq,u,u,u),u,u))
t.push(A.aQ(!1,u,u,u,!0,u,u,!0,!1,D.auh,u,u,new B.bgz(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.eq,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dY(D.rw,new B.bgA(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q_(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.el(p,B.cbK(o.e,!1,D.QQ),C.t,!1,p,q.gaji(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.by(A.F(A.a([new B.Nd(x,v,u,56,p),C.S,B.cpa(x,22),C.u,A.d(q.asx(),p,p,p,p,p,D.xy,p,p,p)],y.p),C.n,C.h,C.K),p,p)}x=A.a([A.UJ(0,x)],y.p)
if(q.ch)x.push(A.hm(p,A.kN(A.T(12),B.cbK(o.d,!0,D.QQ),C.aW),160,p,p,16,16,110))
if(q.ch)x.push(A.hm(p,new A.an(36,36,A.aI(!1,D.auu,C.m,p,C.o,p,p,p,p,q.gaji(),p,A.cm(C.af9,p,p,p,p,C.Q,C.cP,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hm(p,new B.Z5(q.gaqW(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hm(24,B.cng(q.ay,!0,v,o,q.gajm(),q.gajh(),q.gajj(),q.gajk(),q.gapE(),q.gaqA(),!0),p,p,0,0,p,p))
x=A.eB(C.bA,x,C.i,C.bn,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hm(p,A.o6(B.cbK(o.e,!1,D.wc),0),1,p,0,p,0,1))
if(q.x)v.push(A.hm(p,new B.Z5(q.gaqW(),p),p,p,16,p,16,p))
o=B.cpa(q.a.e,24)
u=A.d(q.asx(),p,p,p,p,p,D.xy,C.ab,p,p)
t=q.a
s=t.e
t=t.r
t=A.aa(A.by(new B.Nd(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.F(A.a([C.S,o,C.u,new A.K(C.nR,u,p),t,B.cng(q.ay,!1,r,s,q.gajm(),q.gajh(),q.gajj(),q.gajk(),q.gapE(),q.gaqA(),q.x),C.S],x),C.n,C.h,C.k))
v=A.eB(C.bA,v,C.i,C.bn,p)
o=v}return A.aee(w,A.dC(p,C.l,A.f2(!0,o,C.Q,!0),p,p,p),new B.bgS(q),y.K)}}
B.aln.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.aa(new B.zx(C.tW,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.arK:D.arL,q=A.b("Appel vid\xe9o")
r=A.aa(new B.zx(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.arx:D.arw
w=y.p
q=A.a2(A.a([s,r,A.aa(new B.zx(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.k,u,u)
x=A.b("Plus")
return A.a0(u,A.F(A.a([q,C.S,A.a2(A.a([A.aa(new B.zx(C.Db,!1,x,v.r?v.Q:u,u,u),1),A.aa(new B.zx(D.D7,!1,A.b("Terminer"),v.as,C.dv,u),1),D.aop],w),C.n,C.h,C.k,u,u)],w),C.n,C.h,C.K),C.m,u,u,new A.ac(D.rw,u,u,t,u,u,C.x),u,u,u,C.Ci,D.aiH,u,u,u)}}
B.Z5.prototype={
v(d){var x=null
return A.F(A.a([new A.an(48,48,A.aI(!1,D.aug,C.m,x,C.o,x,x,x,x,this.c,x,A.cm(C.l3,x,x,x,x,C.Q,C.cP,x,x)),x),C.a5,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Uz,x,x,x)],y.p),C.n,C.h,C.K)}}
B.zx.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.l3
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cm(s,t,t,t,t,C.Q,C.cP,t,t)
return A.o6(A.F(A.a([new A.an(72,72,A.aI(!1,A.aW(u.c,x,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bdB,C.ab,t,t)],y.p),C.n,C.h,C.K),w)}}
B.Nd.prototype={
P(){return new B.aqo(null,null)}}
B.aqo.prototype={
W(){var x,w=this
w.a_()
x=A.cj(null,A.cN(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Qt(0,!0)
w.d!==$&&A.aO()
w.d=x},
aW(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cN(0,0,x?1100:2400,0)
w.Qt(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aLe()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.kM(v,x,v,v,t):A.kM(C.q,v,A.d(B.cqF(u.c),v,v,v,v,v,A.I(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.an(r,r,A.hG(q,new B.bTA(w,s),u),v)}}
B.a5B.prototype={
l(){var x=this,w=x.b8$
if(w!=null)w.R(0,x.geJ())
x.b8$=null
x.a6()},
bM(){this.cu()
this.cj()
this.eK()}}
B.b22.prototype={
Gh(d){return this.bB4(!1)},
bB4(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iF(0),$async$Gh)
case 3:$.ayO()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.SQ().B_(0,A.V(["audio",r,"video",!1],s,y.z)),$async$Gh)
case 4:q=f
u.b=q
t.sBd(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gh,w)},
wI(d,e){return this.bBU(d,!1)},
bBU(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wI=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iF(0),$async$wI)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Gh(!1),$async$wI)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.ayO().abR(d,A.y(y.N,y.z)),$async$wI)
case 6:t=v.a=g
s=u.Hl(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Y_(0,p,u),$async$wI)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.c(v.Df(),$async$wI)
case 11:t.e=new B.b24(v)
t.Q=new B.b25(v)
t.d=new B.b26(v)
return A.i(null,w)}})
return A.j($async$wI,w)},
aVj(d){var x,w,v,u=this
u.c=d
x=d.q_(0)
w=x.length!==0?C.b.gU(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBd(0,d)
u.Ie()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBd(0,d)
v=u.r
if(v!=null)v.$0()}}},
Ie(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Ie=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Rq(0)
if(m==null)m=C.a4
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aUX(n,s),$async$Ie)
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
return A.j($async$Ie,w)},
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
l.h(0,"reducedSize")}B.cE9(o)
m=B.cE8(o)
B.cE7(o)
r=new B.aY2(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.HB(r),$async$Df)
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
EP(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Zi(0),$async$EP)
case 3:t=e
x=4
return A.c(s.Hz(0,t),$async$EP)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EP,w)},
EQ(d){return this.brg(d)},
brg(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EQ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.HC(0,new B.DS(d.h(0,"sdp"),d.h(0,"type"))),$async$EQ)
case 3:x=4
return A.c(s.Zf(0),$async$EQ)
case 4:t=f
x=5
return A.c(s.Hz(0,t),$async$EQ)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EQ,w)},
Y9(d){return this.bmY(d)},
bmY(d){var x=0,w=A.k(y.H),v=this,u
var $async$Y9=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.HC(0,new B.DS(d.h(0,"sdp"),d.h(0,"type"))),$async$Y9)
case 2:return A.i(null,w)}})
return A.j($async$Y9,w)},
Y2(d){return this.bmG(d)},
bmG(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Y2=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.XU(new B.K3(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e8(d.h(0,"sdpMLineIndex")))),$async$Y2)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Y2,w)},
a4j(d){return this.aFc(d)},
aFc(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4j=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Rq(0)
if(r==null)r=C.a4
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slD(0,t)
return A.i(null,w)}})
return A.j($async$a4j,w)},
Hx(d){return this.aF1(d)},
aF1(d){var x=0,w=A.k(y.H),v=this
var $async$Hx=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.ada(d),$async$Hx)
case 2:v.CW=d
x=3
return A.c(v.Ie(),$async$Hx)
case 3:return A.i(null,w)}})
return A.j($async$Hx,w)},
RZ(d){return this.aEU(d)},
aEU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$RZ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q_(0)
if(s==null)s=C.a4
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slD(0,d)
return A.i(null,w)}})
return A.j($async$RZ,w)},
Yi(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Yi=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q_(0)
if(s==null)s=D.Gj
if(s.length===0){x=1
break}x=3
return A.c(B.caM(C.b.gU(s)),$async$Yi)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Yi,w)},
qF(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qF=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.q_(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.ayO()
m=y.N
l=y.S
x=7
return A.c(new B.SQ().B_(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qF)
case 7:r=a2
q=J.cg9(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.f5(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dJ(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cR(m,y.H),$async$qF)
case 8:s.d.sBd(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cw5(e,p,m),$async$qF)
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
m=m==null?null:J.cg8(m)
if(m==null)m=C.a4
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a6I(n)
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
Ea(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Ea=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qF(),$async$Ea)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.EP(),$async$Ea)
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
return A.j($async$Ea,w)},
Aq(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Aq=A.f(function(a2,a3){if(a2===1){t=a3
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
return A.c(new B.SQ().H9(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$Aq)
case 7:q=a3
p=J.cg9(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.f5(p)
l=s.b
k=l==null?null:l.q_(0)
n=k==null?D.Gj:k
s.ax=J.aw(n)!==0?J.f5(n):null
x=8
return A.c(r.a2G(o),$async$Aq)
case 8:s.at=q
s.ay=!0
s.d.sBd(0,q)
x=9
return A.c(s.Df(),$async$Aq)
case 9:o.c=new B.b23(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cg8(l)
if(l==null)l=C.a4
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a6I(m)
if(!g.b(e)){d=new A.aG($.aM,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Aq)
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
return A.j($async$Aq,w)},
Eh(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Eh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a2G(q),$async$Eh)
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
o=o==null?null:o.Hl(0)
if(o==null)o=C.a4
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a6I(p)
if(!k.b(i)){h=new A.aG($.aM,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Eh)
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
s.d.sBd(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Eh,w)},
Sl(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Sl=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.cwu(o),$async$Sl)
case 7:r=e
q=B.cSx(r,s.Q)
s.Q=q
A.qj().$1("Appel : statistiques : "+B.cqq(q))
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
return A.j($async$Sl,w)},
hw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Hl(0)
if(p==null)p=C.a4
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a6I(r)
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
return A.c(B.ada(!1),$async$hw)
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
return A.c(y.x.b(p)?p:A.cR(p,y.H),$async$hw)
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
p=p==null?null:p.Hl(0)
if(p==null)p=C.a4
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a6I(q)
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
B.a8m.prototype={
gbpj(){return this.b!=null&&!this.e},
Z6(d,e){return this.bpk(d,e)},
bpk(d,e){var x=0,w=A.k(y.H),v=this
var $async$Z6=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Id(),$async$Z6)
case 2:return A.i(null,w)}})
return A.j($async$Z6,w)},
Id(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Id=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cwV(B.c9R(A.ct(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Id)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkH().a.E(0,C.ac.f7(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d5(o,A.x(o).i("d5<1>")).bp(s.gbdo(),!0,s.gbbs(),new B.aEd(s))
u=2
x=6
break
case 4:u=3
m=t
s.a8B()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Id,w)},
bdp(d){var x,w,v,u
try{x=C.ac.d6(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cbT(w))}catch(u){}},
a8B(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aJ6[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dg(A.cN(0,0,0,x),new B.aEe(w))},
NS(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$NS=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cR(s,y.H),$async$NS)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkH().al(0)
x=7
return A.c(y._.b(s)?s:A.cR(s,y.z),$async$NS)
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
return A.j($async$NS,w)}}
B.aci.prototype={
u5(d){return this.byi(d)},
byi(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$u5=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.P5():r).aR(0),$async$u5)
case 6:r=t.a
r.toString
x=7
return A.c(r.xe(A.wk(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$u5)
case 7:x=8
return A.c(t.a.jw(C.LQ),$async$u5)
case 8:x=9
return A.c(t.a.iS(1),$async$u5)
case 9:x=10
return A.c(t.a.ei(0),$async$u5)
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
return A.j($async$u5,w)},
cY(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$cY=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.c(y.x.b(s)?s:A.cR(s,y.H),$async$cY)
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
return A.j($async$cY,w)},
hw(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hw=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cR(s,y.H),$async$hw)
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
B.aXS.prototype={
abR(d,e){return this.bqT(d,e)},
bqT(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$abR=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hO(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c6(t)))
t=J.m(s)
v=B.cE6(C.db.gnn().br(new A.fp(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$abR,w)}}
B.po.prototype={
Rq(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fQ(w,new B.aT4(x))
return x},
q_(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
J.fQ(w,new B.aT5(x))
return x},
Hl(d){var x=A.E(this.Rq(0),!0,y.G)
C.b.u(x,this.q_(0))
return x}}
B.acQ.prototype={
aMD(d){var x=this,w=x.d
w.addEventListener("ended",A.c4(new B.aT1(x)))
w.addEventListener("mute",A.c4(new B.aT2(x)))
w.addEventListener("unmute",A.c4(new B.aT3(x)))},
slD(d,e){this.d.enabled=e},
Ya(d,e){return this.bn0(0,e)},
bn0(d,e){var x=0,w=A.k(y.H),v=this
var $async$Ya=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dD(v.d.applyConstraints(y.m.a(A.c6(e))),y.X),$async$Ya)
case 2:return A.i(null,w)}})
return A.j($async$Ya,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.SQ.prototype={
B_(d,e){return this.aE4(0,e)},
aE4(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B_=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cQQ())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.h7(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aSR())
e.cc(0,"audio",new B.aSS())}catch(a0){A.qi("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f8(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fQ(s,new B.aST(r))
J.h7(e.h(0,"audio"),"optional")
J.np(e.h(0,"audio"),r)}}catch(a0){q=A.a7(a0)
p=A.br(a0)
A.qi("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c6(e)
x=10
return A.c(A.dD(o.getUserMedia(h.a(n)),h),$async$B_)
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
return A.c(A.dD(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B_)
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
return A.j($async$B_,w)},
H9(d){return this.aDr(d)},
aDr(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$H9=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c6(d)
n=y.m
x=10
return A.c(A.dD(s.getDisplayMedia(n.a(r)),n),$async$H9)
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
return A.c(A.dD(n.getUserMedia({video:m,audio:l}),y.m),$async$H9)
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
return A.j($async$H9,w)}}
B.aeR.prototype={
aMN(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c4(new B.aXU(x)))
w.addEventListener("icecandidate",A.c4(new B.aXV(x)))
w.addEventListener("iceconnectionstatechange",A.c4(new B.aXW(x)))
w.onicegatheringstatechange=A.c4(new B.aXX(x))
w.addEventListener("signalingstatechange",A.c4(new B.aXY(x)))
if(!$.ceG())w.addEventListener("connectionstatechange",A.c4(new B.aXZ(x)))
w.addEventListener("negotiationneeded",A.c4(new B.aY_(x)))
w.addEventListener("track",A.c4(new B.aY0(x)))},
Zi(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zi=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createOffer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zi)
case 3:t=f
v=new B.DS(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zi,w)},
Zf(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Zf=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dD(s.createAnswer(y.m.a(A.c6(A.y(y.N,y.z)))),y.A),$async$Zf)
case 3:t=f
v=new B.DS(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Zf,w)},
Hz(d,e){return this.aF6(0,e)},
aF6(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Hz=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Hz)
case 2:return A.i(null,w)}})
return A.j($async$Hz,w)},
HC(d,e){return this.aFm(0,e)},
aFm(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HC=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dD(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HC)
case 2:return A.i(null,w)}})
return A.j($async$HC,w)},
XU(d){return this.bme(d)},
bme(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$XU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dD(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$XU)
case 2:return A.i(null,w)}})
return A.j($async$XU,w)},
RD(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$RD=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dD(r.getStats(),y.m),$async$RD)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5Z(new B.aY1(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$RD,w)},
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
Y_(d,e,f){return this.bmB(0,e,f)},
bmB(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Y_=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aeT(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Y_,w)}}
B.aeT.prototype={
a2G(d){return this.bDx(d)},
bDx(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a2G=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a7(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a2G,w)},
HB(d){return this.aFe(d)},
aFe(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HB=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.W(o).i("ab<1,at<o,@>>")
n=A.c6(A.E(new A.ab(o,new B.aY6(),n),!0,n.i("aC.E")))
o=n==null?A.c6([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dD(p.setParameters(r),y.X),$async$HB)
case 7:x=8
return A.c(A.dJ(!0,y.y),$async$HB)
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
return A.j($async$HB,w)}}
B.cbJ.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a7(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.V1.prototype={
sazL(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FD()
if(x!=null)x.style.objectFit=e},
atv(){var x=this,w=x.FD(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.aws(u,x.z!=null,0,t))},
sBd(d,e){var x,w,v,u,t=this
if(e==null){x=t.FD()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q_(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Rq(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ah(y.l.b(x)?x:new A.db(x,A.W(x).i("db<1,aE>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aXb()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FD()
if(u!=null){u.srcObject=t.x
x=t.FD()
x.toString
t.aj0(x)}t.sn(0,t.a.bpQ(t.z!=null))},
aXb(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FD(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Y(0)
q=u.FD()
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
$.th().wN("RTCVideoRenderer-"+v.Q,new B.aYc(v),!0)
return A.i(null,w)}})
return A.j($async$iF,w)},
aj0(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.V3.prototype={
P(){return new B.V4()}}
B.V4.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ab(0,v.gb7y())
x=v.a
w=x.c
w.as=x.e
w.sazL(0,x.d===D.wc?"contain":"cover")},
b7z(){if(this.c!=null)this.m(new B.aYd())},
l(){if(this.c!=null)this.a6()},
aW(d){var x,w
this.ba(d)
A.dg(A.cN(0,0,10,0),new B.aYf(this))
x=this.a
w=x.c
w.sazL(0,x.d===D.wc?"contain":"cover")},
v(d){return new A.ji(new B.aYe(this),null)}}
B.aaX.prototype={
aMj(d,e,f,g){var x=this,w=$.aM
x.a!==$&&A.aO()
x.a=new B.a_X(d,x,new A.bl(new A.aG(w,y.c),y.u),e)
if(f.a.gj0())f.a=new B.WH(g.i("@<0>").aT(g).i("WH<1,2>")).i8(f.a)
w=A.i9(null,new B.aM2(f,x),null,!0,g)
x.b!==$&&A.aO()
x.b=w},
apt(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.al(0)}}
B.a_X.prototype={
E(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e1(d,e){if(this.e)throw A.l(A.ar("Cannot add event after closing."))
if(this.d)return
this.b__(d,e)},
hk(d){return this.e1(d,null)},
b__(d,e){var x=this
if(x.w){x.a.a.e1(d,e)
return}x.c.kj(d,e)
x.apu()
x.b.apt()
x.a.a.al(0).hm(new B.bky())},
al(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.apt()
x.c.d9(0,x.a.a.al(0))}return x.c.a},
apu(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dr(0)
return},
$iey:1}
B.aho.prototype={}
B.ahp.prototype={}
B.AC.prototype={
akm(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.H6(d,e))
x.al(0)},
agM(d){var x
if((this.b.b&4)!==0)throw A.l(B.ccn())
x=A.c6(d)
x.toString
this.a.send(x)},
zg(d,e,f){return this.boZ(0,e,f)},
boZ(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zg=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.ccn())
u.al(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zg,w)},
$iccm:1}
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
aM3(d){d.iM(0,new B.azv(this),new B.azw(this),y.a)}}
B.avI.prototype={
al(d){var x=this.b
x.e=x.d=null
return this.aHj(0)}}
B.aiX.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibA:1}
B.yw.prototype={
K(){return"RTCSignalingState."+this.b}}
B.UY.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yu.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oe.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aeU.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yv.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aXR.prototype={}
B.SR.prototype={}
B.J5.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aSP.prototype={}
B.K3.prototype={}
B.UZ.prototype={}
B.cbI.prototype={}
B.aeS.prototype={}
B.K4.prototype={}
B.K2.prototype={}
B.aY2.prototype={}
B.V_.prototype={}
B.aY7.prototype={}
B.DS.prototype={}
B.X5.prototype={}
B.V0.prototype={}
B.V2.prototype={
aws(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.V2(x,w,v)},
bpQ(d){return this.aws(null,d,null,null)},
k(d){var x=this
return A.ag(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(KN)","bO(K3)","bO(V0)","bO(oe)","~(@)","po(@)","K2(aE)","at<o,@>(K4)","bO(ccm)","~(vl)"])
B.b3k.prototype={
$0(){return J.cw8(this.a.bg())},
$S:1}
B.b3l.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a7(v)
if(y.i.b(u)){x=u
w=A.br(v)
this.b.e1(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c66.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.f7(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c65.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aAV.prototype={
$1(d){if(d==null)return null
return A.c0(J.m(d))},
$S:125}
B.bgU.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bgT())},
$S:0}
B.bgT.prototype={
$0(){},
$S:0}
B.bgI.prototype={
$1(d){this.a.xU("candidat_ice",d,!1)},
$S:163}
B.bgJ.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bgH(x))},
$S:0}
B.bgH.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgK.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgL.prototype={
$0(){},
$S:0}
B.bgM.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bgG(x,w))},
$S:35}
B.bgG.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eq(this.b)},
$S:0}
B.bgN.prototype={
$1(d){},
$S:223}
B.bgO.prototype={
$1(d){this.a.y_()},
$S:35}
B.bgk.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xU("annule",C.aT,!1)
x.mk(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bgn.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bgo.prototype={
$1(d){this.a.xU("candidat_ice",d,!1)},
$S:163}
B.bgp.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bgm(x))},
$S:0}
B.bgm.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bgq.prototype={
$0(){this.a.mk(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bgr.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bgs.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bgl(x,w))},
$S:35}
B.bgl.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eq(this.b)},
$S:0}
B.bgt.prototype={
$1(d){},
$S:223}
B.bgu.prototype={
$1(d){this.a.y_()},
$S:35}
B.bgQ.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Wk()},
$S:38}
B.bgR.prototype={
$1(d){this.a.mk(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bgj.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgE.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bgF.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bgB.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.U},
$S:0}
B.bgC.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bgD.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bP()},
$S:7}
B.bgP.prototype={
$1(d){return A.y(y.N,y.z)},
$S:202}
B.bgf.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bgc.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bgd.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bge.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bgi.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bgb.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eq,x,x,x),v=this.a,u=A.ds(A.d(v,x,x,x,x,x,C.eq,x,x,x),x,C.t,x,x,x,C.D)
return A.bw(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bg9(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bga(v,d),x,x)],y.p),D.rw,u,x,w)},
$S:6}
B.bg9.prototype={
$0(){return A.N(this.a,!1).bP()},
$S:0}
B.bga.prototype={
$0(){var x,w,v=null
A.wG(new A.qA(this.a))
x=this.b
A.N(x,!1).bP()
w=A.b("Statistiques copi\xe9es.")
x.B(y.q).f.G(A.M(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bgg.prototype={
$0(){},
$S:0}
B.bgh.prototype={
$0(){},
$S:0}
B.bgw.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bP()
x.Il()},
$S:0}
B.bgx.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bP()
x.Io()},
$S:0}
B.bgy.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bP()
x.I1()},
$S:0}
B.bgz.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Pv().bk(0,new B.bgv(x),y.H)},
$S:0}
B.bgv.prototype={
$1(d){return this.a.aqX()},
$S:10}
B.bgA.prototype={
$1(d){return A.f2(!0,A.F(this.a,C.n,C.h,C.K),C.Q,!0)},
$S:82}
B.bgS.prototype={
$2(d,e){if(!d)this.a.L4()},
$S:205}
B.bTA.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cms(A.a0(u,u,C.m,u,u,new A.ac(u,u,A.bQ(C.q.b_(t*(1-s)),C.z,3),u,u,u,C.aS),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.m,u,u,new A.ac(u,u,A.bQ(C.q,C.z,2),u,u,u,C.aS),u,w,u,u,u,u,u,w)
e.toString
return A.eB(C.a_,A.a([s,w,e],y.p),C.i,C.bn,u)},
$S:1169}
B.c6z.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1170}
B.b24.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b25.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gU(x):null
if(w!=null)this.a.aVj(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b26.prototype={
$1(d){var x
if(d===D.QE){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b23.prototype={
$0(){var x=this.a
if(x.ay){x.Eh()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aEd.prototype={
$1(d){return this.a.a8B()},
$S:23}
B.aEe.prototype={
$0(){var x=this.a
if(!x.e)x.Id()},
$S:0}
B.c7e.prototype={
$1(d){return d.length!==0},
$S:8}
B.aT4.prototype={
$1(d){return this.a.push(B.cbb(d))},
$S:23}
B.aT5.prototype={
$1(d){return this.a.push(B.cbb(d))},
$S:23}
B.aT1.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aT2.prototype={
$1(d){},
$S:27}
B.aT3.prototype={
$1(d){},
$S:27}
B.aSR.prototype={
$0(){return!1},
$S:36}
B.aSS.prototype={
$0(){return!1},
$S:36}
B.aST.prototype={
$1(d){J.fQ(d,new B.aSQ(this.a))},
$S:163}
B.aSQ.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:49}
B.aXU.prototype={
$1(d){},
$S:27}
B.aXV.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.K3(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.aXW.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cQl(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ceG())switch(w.cx.a){case 0:w.cy=D.QJ
break
case 1:w.cy=D.QK
break
case 3:w.cy=D.QL
break
case 5:w.cy=D.QH
break
case 6:w.cy=D.QI
break
case 7:w.cy=D.wa
break
default:break}},
$S:33}
B.aXX.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cQm(w.iceGatheringState)},
$S:33}
B.aXY.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cSQ(w.signalingState)},
$S:33}
B.aXZ.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cSh(w.connectionState)},
$S:33}
B.aY_.prototype={
$1(d){},
$S:33}
B.aY0.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cbb(d.track)
w=d.streams
w=y.l.b(w)?w:new A.db(w,A.W(w).i("db<1,aE>"))
v=J.cu(w,new B.aXT(v),y.h)
u.$1(new B.V0(A.E(v,!0,v.$ti.i("aC.E")),x))}},
$S:27}
B.aXT.prototype={
$1(d){return new B.po(d,d.id,this.a.as)},
$S:z+7}
B.aY1.prototype={
$2(d,e){var x,w,v=y.M.a(A.G4(d)),u=A.y(y.N,y.z)
for(x=v.gdI(v),x=x.ga2(x);x.t();){w=x.gH(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.X5(d.id,d.type,u))},
$S:1171}
B.aY5.prototype={
$1(d){var x,w="id",v=y.f.a(A.G4(d)),u=J.dm(v)
if(u.ai(v,w))u.j(v,w,C.e.C(A.ii(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.K2(x)},
$S:z+8}
B.aY4.prototype={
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
k=B.crC(p.h(0,"priority"))
l=k==null?D.wb:k
this.a.push(new B.K4(q,r,s,u,t,v,w,x,j,l,B.crC(p.h(0,"networkPriority"))))},
$S:23}
B.aY3.prototype={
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
this.a.push(new B.aeS())},
$S:23}
B.aY6.prototype={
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
x=$.cvN()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c7m.prototype={
$1(d){return J.il(self.window.navigator.userAgent,A.bX(d,!1,!1))},
$S:8}
B.aYc.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].Y(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aj0(t)
v=y.bU.c
w.push(A.hU(t,"canplay",new B.aY8(x),!1,v))
w.push(A.hU(t,"resize",new B.aY9(x),!1,v))
w.push(A.hU(t,"error",new B.aYa(t),!1,v))
w.push(A.hU(t,"ended",new B.aYb(),!1,v))
return t},
$S:158}
B.aY8.prototype={
$1(d){this.a.atv()},
$S:23}
B.aY9.prototype={
$1(d){this.a.atv()},
$S:23}
B.aYa.prototype={
$1(d){var x,w,v=this.a.error
A.qi("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.LU.h(0,A.az(v,"code"))
x.toString
w=!J.r(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.o8(x,C.LT.h(0,A.az(v,"code")),w,null))},
$S:22}
B.aYb.prototype={
$1(d){},
$S:23}
B.aYd.prototype={
$0(){},
$S:0}
B.aYf.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aYe.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aMU("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.by(A.a0(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1172}
B.aM2.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.im(w.glx(w),new B.aM1(v),w.gtv())},
$S:0}
B.aM1.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.apu()
x=x.b
x===$&&A.e()
x.al(0)},
$S:0}
B.bky.prototype={
$1(d){},
$S:24}
B.aD7.prototype={
$1(d){this.a.d9(0,this.b)},
$S:27}
B.aD8.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i0(new B.LL("Failed to connect WebSocket"))
else this.b.akm(1006,"error")},
$S:27}
B.aD9.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cI("data")
if(typeof x==="string")w.b=new B.Lf(A.bF(x))
else if(typeof x==="object"&&A.cjw(y.m.a(x),"ArrayBuffer"))w.b=new B.GI(A.Jf(y.R.a(x),0,null))
else throw A.l(A.ar("unexpected message type: "+J.aL(x).k(0)))
v.E(0,w.bg())},
$S:22}
B.aDa.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.akm(d.code,d.reason)},
$S:27}
B.azv.prototype={
$1(d){var x=d.b,w=this.a
new A.d5(x,A.x(x).i("d5<1>")).da(new B.azs(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d5(x,A.x(x).i("d5<1>")).byE(new B.azt(d),new B.azu(w,d))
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
if((t.b.b&4)!==0)A.ao(B.ccn())
s=A.c6(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.agM(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.agM(new Uint8Array(A.bz(u)))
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
$1(d){var x,w=d instanceof A.XR?d:new B.aiX(J.m(d)),v=this.a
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
x.aHj=x.al
x=B.a5B.prototype
x.aLe=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_d.prototype,"gatn","ato",2)
w(v,"gaqA","L4",0)
w(v,"gaqW","aqX",1)
w(v,"gajk","T2",0)
w(v,"gajj","T1",0)
w(v,"gajh","BQ",0)
w(v,"gaji","Il",0)
w(v,"gajm","T3",0)
w(v,"gapE","b8R",1)
x(v=B.a8m.prototype,"gbdo","bdp",6)
w(v,"gbbs","a8B",1)
w(B.V1.prototype,"ge7","l",0)
w(B.V4.prototype,"gb7y","b7z",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a8,[B.HI,B.aAT,B.KN,B.a8G,B.b22,B.a8m,B.aci,B.aXR,B.SR,B.J5,B.aSP,B.UZ,B.V_,B.aY7,B.ahp,B.a_X,B.aho,B.AC,B.vl,B.LL,B.aiX,B.K3,B.cbI,B.aeS,B.K4,B.K2,B.aY2,B.DS,B.X5,B.V0,B.V2])
v(B.WH,A.h2)
w(A.AO,[B.b3k,B.c65,B.bgU,B.bgT,B.bgJ,B.bgH,B.bgK,B.bgL,B.bgG,B.bgk,B.bgn,B.bgp,B.bgm,B.bgq,B.bgr,B.bgl,B.bgj,B.bgE,B.bgF,B.bgB,B.bgC,B.bgf,B.bgc,B.bgd,B.bge,B.bgi,B.bg9,B.bga,B.bgg,B.bgh,B.bgw,B.bgx,B.bgy,B.bgz,B.b23,B.aEe,B.aSR,B.aSS,B.aYd,B.aYf,B.aM2,B.aM1,B.azu])
w(A.qB,[B.b3l,B.c66,B.aAV,B.bgI,B.bgM,B.bgN,B.bgO,B.bgo,B.bgs,B.bgt,B.bgu,B.bgQ,B.bgR,B.bgD,B.bgP,B.bgb,B.bgv,B.bgA,B.c6z,B.b24,B.b25,B.b26,B.aEd,B.c7e,B.aT4,B.aT5,B.aT1,B.aT2,B.aT3,B.aST,B.aXU,B.aXV,B.aXW,B.aXX,B.aXY,B.aXZ,B.aY_,B.aY0,B.aXT,B.aY5,B.aY4,B.aY3,B.aY6,B.c7m,B.aYc,B.aY8,B.aY9,B.aYa,B.aYb,B.bky,B.aD7,B.aD8,B.aD9,B.aDa,B.azv,B.azs,B.azt,B.azw])
w(A.a_,[B.wV,B.Nd,B.V3])
w(A.a1,[B.a_d,B.a5B,B.V4])
w(A.PW,[B.bgS,B.bTA,B.aSQ,B.aY1,B.aYe])
w(A.Z,[B.aln,B.Z5,B.zx])
v(B.aqo,B.a5B)
v(B.aXS,B.aXR)
v(B.po,B.SR)
v(B.acQ,B.J5)
v(B.SQ,B.aSP)
v(B.aeR,B.UZ)
v(B.aeT,B.V_)
v(B.cbJ,B.aY7)
v(B.V1,A.dG)
w(B.ahp,[B.aaX,B.azr])
w(B.vl,[B.Lf,B.GI,B.H6])
v(B.LK,B.LL)
v(B.avI,B.HI)
w(A.an4,[B.yw,B.UY,B.yu,B.oe,B.aeU,B.yv])
x(B.a5B,A.eH)})()
A.avj(b.typeUniverse,JSON.parse('{"HI":{"ey":["1"]},"WH":{"h2":["1","2"],"h2.S":"1","h2.T":"2"},"Nd":{"a_":[],"n":[]},"wV":{"a_":[],"n":[]},"a_d":{"a1":["wV"]},"aln":{"Z":[],"n":[]},"Z5":{"Z":[],"n":[]},"zx":{"Z":[],"n":[]},"aqo":{"a1":["Nd"]},"po":{"SR":[]},"acQ":{"J5":[]},"aeR":{"UZ":[]},"aeT":{"V_":[]},"V1":{"dG":["V2"],"b_":[]},"V3":{"a_":[],"n":[]},"V4":{"a1":["V3"]},"a_X":{"ey":["1"]},"AC":{"ccm":[]},"Lf":{"vl":[]},"GI":{"vl":[]},"H6":{"vl":[]},"LL":{"bA":[]},"LK":{"bA":[]},"avI":{"ey":["@"]},"aiX":{"bA":[]}}'))
A.co0(b.typeUniverse,JSON.parse('{"HI":1,"a_X":1,"ahp":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("AC"),L:x("bA"),_:x("aB<@>"),x:x("aB<~>"),T:x("B<at<o,Q>>"),t:x("B<at<o,@>>"),Q:x("B<J5>"),B:x("B<aeS>"),O:x("B<K4>"),o:x("B<X5>"),d:x("B<jO<@>>"),s:x("B<o>"),p:x("B<n>"),r:x("B<a8?>"),m:x("aE"),M:x("Sx<a8?,a8?>"),l:x("G<aE>"),F:x("G<at<o,@>>"),J:x("G<X5>"),j:x("G<@>"),I:x("G<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("SR"),G:x("J5"),h:x("po"),R:x("r8"),a:x("bO"),K:x("a8"),W:x("K2"),Y:x("UZ"),e:x("V_"),v:x("DS"),Z:x("aho<a8?>"),N:x("o"),i:x("rL"),k:x("fP"),D:x("vl"),U:x("ai<o>"),g:x("dh<KN>"),n:x("dh<~>"),V:x("bl<AC>"),u:x("bl<@>"),w:x("bl<~>"),bU:x("a_k<aE>"),C:x("q7<aE>"),cF:x("aG<AC>"),c:x("aG<@>"),d4:x("aG<~>"),q:x("FG"),y:x("Q"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("at<o,@>?"),X:x("a8?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rw=new A.S(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.v)
D.afc=new B.a8G(C.c5)
D.aiH=new A.R(8,20,8,20)
D.aop=new A.ed(1,C.b3,C.x3,null)
D.D7=new A.a9(57639,"MaterialIcons",null,!1)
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
D.Dj=new A.a9(58923,"MaterialIcons",null,!1)
D.auv=new A.aq(D.Dj,null,C.f,null,null)
D.auu=new A.aq(D.Dj,20,C.f,null,null)
D.aJ6=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.Gj=A.a(x([]),y.Q)
D.Mc=new A.fN("FlutterWebRTC.Method",C.bo,null)
D.b5q=new B.oe(0,"RTCIceConnectionStateNew")
D.b5r=new B.oe(1,"RTCIceConnectionStateChecking")
D.b5s=new B.oe(2,"RTCIceConnectionStateCompleted")
D.b5t=new B.oe(3,"RTCIceConnectionStateConnected")
D.b5u=new B.oe(4,"RTCIceConnectionStateCount")
D.QE=new B.oe(5,"RTCIceConnectionStateFailed")
D.b5v=new B.oe(6,"RTCIceConnectionStateDisconnected")
D.QF=new B.oe(7,"RTCIceConnectionStateClosed")
D.QG=new B.UY(0,"RTCIceGatheringStateNew")
D.b5w=new B.UY(1,"RTCIceGatheringStateGathering")
D.b5x=new B.UY(2,"RTCIceGatheringStateComplete")
D.wa=new B.yu(0,"RTCPeerConnectionStateClosed")
D.QH=new B.yu(1,"RTCPeerConnectionStateFailed")
D.QI=new B.yu(2,"RTCPeerConnectionStateDisconnected")
D.QJ=new B.yu(3,"RTCPeerConnectionStateNew")
D.QK=new B.yu(4,"RTCPeerConnectionStateConnecting")
D.QL=new B.yu(5,"RTCPeerConnectionStateConnected")
D.QM=new B.yv(0,"veryLow")
D.wb=new B.yv(1,"low")
D.QN=new B.yv(2,"medium")
D.QO=new B.yv(3,"high")
D.b5y=new B.yw(0,"RTCSignalingStateStable")
D.b5z=new B.yw(1,"RTCSignalingStateHaveLocalOffer")
D.b5A=new B.yw(2,"RTCSignalingStateHaveRemoteOffer")
D.b5B=new B.yw(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b5C=new B.yw(4,"RTCSignalingStateHaveRemotePrAnswer")
D.QP=new B.yw(5,"RTCSignalingStateClosed")
D.b5D=new B.V2(0,0,0)
D.wc=new B.aeU(0,"RTCVideoViewObjectFitContain")
D.QQ=new B.aeU(1,"RTCVideoViewObjectFitCover")
D.xy=new A.z(!0,C.aK,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bdB=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cdx=null
$.cmW=!1
$.cl5=1
$.cTf=A.V(["very-low",D.QM,"low",D.wb,"medium",D.QN,"high",D.QO],y.N,A.aA("yv"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cX4","ayO",()=>new B.aXS())
x($,"cV7","ceG",()=>C.c.q(A.az(A.az(A.az(A.cek(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d1f","cvN",()=>A.V([D.QM,"very-low",D.wb,"low",D.QN,"medium",D.QO,"high"],A.aA("yv"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"ZfgmEceDj2jA97vbiXe5bSOrXFQ=");