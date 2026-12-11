((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={It:function It(){},XJ:function XJ(d){this.$ti=d},b5G:function b5G(d){this.a=d},b5H:function b5H(d,e){this.a=d
this.b=e},
cxS(d){var x
B.ccv()
if(d.length===0)return
x=A.c9(new B.cdk(d))
self.window.addEventListener("beforeunload",x)
$.ckU=new B.cdj(x)},
ccv(){var x=$.ckU
if(x!=null)x.$0()
$.ckU=null},
cdk:function cdk(d){this.a=d},
cdj:function cdj(d){this.a=d},
aCU(d){var x,w,v=new B.aCV(),u=J.O(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ak(u.h(d,"appele_id"))
A.ak(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aCT(t,x,w)},
cjf(d){var x,w,v,u=J.O(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kV(t,y.N,y.z):C.aZ
if(u.h(d,"cree_le")!=null)A.bE(J.m(u.h(d,"cree_le")))
return new B.Lw(s,x,w,v)},
cGe(d){var x,w,v,u,t,s,r=J.O(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahl
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kV(s,u,t))}return new B.aaf(x)},
cyN(d){var x=J.O(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pd(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.aty(w,v)},
cWh(d){var x,w,v=J.O(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atD(u,A.jc(w)?w:null,v)},
aCT:function aCT(d,e,f){this.a=d
this.c=e
this.w=f},
aCV:function aCV(){},
Lw:function Lw(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aaf:function aaf(d){this.a=d},
aA6(d){return B.cXi(d)},
cXi(d){var x=0,w=A.l(y.y),v
var $async$aA6=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aA6,w)},
cpH(d,e,f,g,h,i,j,k,l,m){return new B.xq(f,m,h,l,i,d,j,k,e,g,null)},
cuL(d,e,f,g,h,i,j,k,l,m,n){return new B.amZ(e,g,f,d,n,k,j,i,h,l,m,null)},
cwM(d,e){var x=null
return new A.I(C.ol,A.c(d.toUpperCase(),x,2,C.U,x,x,A.t(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a5,x,x),x)},
xq:function xq(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a0p:function a0p(d,e){var _=this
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
bjL:function bjL(d){this.a=d},
bjK:function bjK(){},
bjz:function bjz(d){this.a=d},
bjA:function bjA(d){this.a=d},
bjy:function bjy(d){this.a=d},
bjB:function bjB(d){this.a=d},
bjC:function bjC(){},
bjD:function bjD(d){this.a=d},
bjx:function bjx(d,e){this.a=d
this.b=e},
bjE:function bjE(){},
bjF:function bjF(d){this.a=d},
bjb:function bjb(d){this.a=d},
bje:function bje(d){this.a=d},
bjf:function bjf(d){this.a=d},
bjg:function bjg(d){this.a=d},
bjd:function bjd(d){this.a=d},
bjh:function bjh(d){this.a=d},
bji:function bji(d){this.a=d},
bjj:function bjj(d){this.a=d},
bjc:function bjc(d,e){this.a=d
this.b=e},
bjk:function bjk(){},
bjl:function bjl(d){this.a=d},
bjH:function bjH(d){this.a=d},
bjI:function bjI(d){this.a=d},
bja:function bja(d){this.a=d},
bjv:function bjv(d){this.a=d},
bjw:function bjw(d){this.a=d},
bjs:function bjs(d,e){this.a=d
this.b=e},
bjt:function bjt(d){this.a=d},
bju:function bju(d){this.a=d},
bjG:function bjG(){},
bj6:function bj6(d,e){this.a=d
this.b=e},
bj3:function bj3(d,e){this.a=d
this.b=e},
bj4:function bj4(d){this.a=d},
bj5:function bj5(d,e){this.a=d
this.b=e},
bj9:function bj9(d){this.a=d},
bj2:function bj2(d){this.a=d},
bj0:function bj0(d){this.a=d},
bj1:function bj1(d,e){this.a=d
this.b=e},
bj7:function bj7(){},
bj8:function bj8(){},
bjn:function bjn(d){this.a=d},
bjo:function bjo(d){this.a=d},
bjp:function bjp(d){this.a=d},
bjq:function bjq(d){this.a=d},
bjm:function bjm(d){this.a=d},
bjr:function bjr(d){this.a=d},
bjJ:function bjJ(d){this.a=d},
amZ:function amZ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_9:function a_9(d,e){this.c=d
this.a=e},
zZ:function zZ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
O0:function O0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ase:function ase(d,e){var _=this
_.d=$
_.dj$=d
_.b1$=e
_.c=_.a=null},
bZh:function bZh(d,e){this.a=d
this.b=e},
a72:function a72(){},
d_y(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ab(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.d.bi(j,"video/"))m=C.d.bL(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
n=l==null?d:C.f.D(l)
l=A.be(k.h(0,"packetsSent"))
o=l==null?d:C.f.D(l)
u=A.be(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.be(k.h(0,"frameWidth"))
v=l==null?d:C.f.D(l)
l=A.be(k.h(0,"frameHeight"))
w=l==null?d:C.f.D(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
p=l==null?d:C.f.D(l)
r=A.be(k.h(0,"jitter"))
if(r==null)r=d
i=A.be(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
q=l==null?d:C.f.D(l)
s=A.be(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.be(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.be(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.f.D(l)
l=A.be(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.f.D(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cy2(d){var x=new B.cdO(),w=J.O(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ap(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cdO:function cdO(){},
b4l:function b4l(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b4n:function b4n(d){this.a=d},
b4o:function b4o(d){this.a=d},
b4p:function b4p(d){this.a=d},
b4m:function b4m(d){this.a=d},
a9W:function a9W(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aGf:function aGf(d){this.a=d},
aGg:function aGg(d){this.a=d},
cyh(d){var x=y.U,w=A.G(new A.ad(A.a(d.split(" "),y.s),new B.cey(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gO(w),0).toUpperCase()
return(J.q(C.c.gO(w),0)+J.q(C.c.gaB(w),0)).toUpperCase()},
cey:function cey(){},
adU:function adU(){this.a=null},
b_1:function b_1(){},
pQ:function pQ(d,e,f){this.e=d
this.a=e
this.b=f},
aVc:function aVc(d){this.a=d},
aVd:function aVd(d){this.a=d},
ciw(d){var x=new B.aen(d)
x.aPM(d)
return x},
aen:function aen(d){this.d=d
this.c=null},
aV9:function aV9(d){this.a=d},
aVa:function aVa(d){this.a=d},
aVb:function aVb(d){this.a=d},
TQ:function TQ(){},
aUZ:function aUZ(){},
aV_:function aV_(){},
aV0:function aV0(d){this.a=d},
aUY:function aUY(d){this.a=d},
cLO(d,e){var x=y.N
x=new B.ago(d,e,A.z(x,y.E),A.z(x,y.z))
x.aPW(d,e)
return x},
ago:function ago(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b_3:function b_3(d){this.a=d},
b_4:function b_4(d){this.a=d},
b_5:function b_5(d){this.a=d},
b_6:function b_6(d){this.a=d},
b_7:function b_7(d){this.a=d},
b_8:function b_8(d){this.a=d},
b_9:function b_9(d){this.a=d},
b_a:function b_a(d){this.a=d},
b_2:function b_2(d){this.a=d},
b_b:function b_b(d){this.a=d},
cLR(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aJ>"))
x=J.cx(x,new B.b_f(),y.W)
return A.G(x,!0,x.$ti.i("aC.E"))},
cLQ(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aH(x,new B.b_e(w))
return w},
cLP(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aH(x,new B.b_d(w))
return w},
b_f:function b_f(){},
b_e:function b_e(d){this.a=d},
b_d:function b_d(d){this.a=d},
agq:function agq(d){this.a=d},
b_g:function b_g(){},
cj4:function cj4(d){this.a=d},
cYL(){return C.c.lh(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.ceG())!==-1},
ceG:function ceG(){},
csB(){var x=A.a([],y.d),w=$.csC
$.csC=w+1
return new B.W1(w,x,D.bb9,$.aa())},
W1:function W1(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b_m:function b_m(d){this.a=d},
b_i:function b_i(d){this.a=d},
b_j:function b_j(d){this.a=d},
b_k:function b_k(d){this.a=d},
b_l:function b_l(){},
cj5(d,e,f){return new B.W3(d,f,e,null)},
W3:function W3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
W4:function W4(){this.c=this.a=null},
b_n:function b_n(){},
b_p:function b_p(d){this.a=d},
b_o:function b_o(d){this.a=d},
cqp(d,e,f,g){var x,w={}
w.a=d
x=new B.acz(g.i("acz<0>"))
x.aPs(e,f,w,g)
return x},
acz:function acz(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aO9:function aO9(d,e){this.a=d
this.b=e},
aO8:function aO8(d){this.a=d},
a1b:function a1b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bnB:function bnB(){},
aiX:function aiX(d){this.b=this.a=$
this.$ti=d},
aiY:function aiY(){},
chd(d,e){return B.cFe(d,e)},
cFe(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$chd=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a2H("ws")&&!d.a2H("wss"))throw A.n(A.fv(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.B8(r,A.il(null,null,null,!1,y.D))
u=new A.aM($.aQ,y.cF)
p=new A.bt(u,y.V)
if(J.r(r.readyState,1))p.dd(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i4(new B.Mw("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qz(r,"open",!1,y.C).gO(0).bp(0,new B.aF7(p,q),y.H)
t=y.C
s=y.H
new A.qz(r,"error",!1,t).gO(0).bp(0,new B.aF8(p,q),s)
A.i6(r,"message",new B.aF9(q),!1,y.m)
new A.qz(r,"close",!1,t).gO(0).bp(0,new B.aFa(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$chd,w)},
B8:function B8(d,e){this.a=d
this.b=e},
aF7:function aF7(d,e){this.a=d
this.b=e},
aF8:function aF8(d,e){this.a=d
this.b=e},
aF9:function aF9(d){this.a=d},
aFa:function aFa(d,e){this.a=d
this.b=e},
cjI(){return new B.Mv("Connection Closed")},
vT:function vT(){},
LZ:function LZ(d){this.a=d},
Hs:function Hs(d){this.a=d},
HS:function HS(d,e){this.a=d
this.b=e},
Mw:function Mw(d){this.a=d},
Mv:function Mv(d){this.a=d},
cEy(d){var x=null,w=$.aQ,v=new B.aiX(y.Z),u=y.X,t=A.il(x,x,x,!0,u),s=A.il(x,x,x,!0,u)
v.a=B.cqp(new A.dc(s,A.y(s).i("dc<1>")),new A.Ox(t),!0,u)
v.b=B.cqp(new A.dc(t,A.y(t).i("dc<1>")),new A.Ox(s),!1,u)
v=new B.aBl(new A.bt(new A.aM(w,y.d4),y.w),v)
v.aPc(d)
return v},
aBl:function aBl(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aBp:function aBp(d){this.a=d},
aBm:function aBm(d){this.a=d},
aBn:function aBn(d){this.a=d},
aBo:function aBo(d,e){this.a=d
this.b=e},
aBq:function aBq(d){this.a=d},
axA:function axA(d,e){this.b=d
this.a=e},
akx:function akx(d){this.a=d},
cYg(d){switch(d){case"new":return D.baX
case"checking":return D.baY
case"connected":return D.bb_
case"completed":return D.baZ
case"failed":return D.RL
case"disconnected":return D.bb1
case"closed":return D.RM
case"count":return D.bb0}return D.RM},
cYh(d){switch(d){case"new":return D.RN
case"gathering":return D.bb2
case"complete":return D.bb3}return D.RN},
d_R(d){switch(d){case"stable":return D.bb4
case"have-local-offer":return D.bb5
case"have-local-pranswer":return D.bb7
case"have-remote-offer":return D.bb6
case"have-remote-pranswer":return D.bb8
case"closed":return D.RW}return D.RW},
d_d(d){switch(d){case"new":return D.RQ
case"connecting":return D.RR
case"connected":return D.RS
case"closed":return D.xi
case"disconnected":return D.RP
case"failed":return D.RO}return D.xi},
cze(d){if(d==null)return null
return $.d0g.h(0,d)},
yZ:function yZ(d,e){this.a=d
this.b=e},
VY:function VY(d,e){this.a=d
this.b=e},
yX:function yX(d,e){this.a=d
this.b=e},
oG:function oG(d,e){this.a=d
this.b=e},
agr:function agr(d,e){this.a=d
this.b=e},
yY:function yY(d,e){this.a=d
this.b=e},
b_0:function b_0(){},
TR:function TR(){},
JQ:function JQ(){},
aUX:function aUX(){},
KN:function KN(d,e,f){this.a=d
this.b=e
this.c=f},
VZ:function VZ(){},
cj3:function cj3(){},
agp:function agp(){},
KO:function KO(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
KM:function KM(d){this.b=d},
b_c:function b_c(d){this.d=d},
W_:function W_(){},
b_h:function b_h(){},
Ev:function Ev(d,e){this.a=d
this.b=e},
Y8:function Y8(d,e,f){this.a=d
this.b=e
this.d=f},
W0:function W0(d,e){this.b=d
this.c=e},
W2:function W2(d,e,f){this.a=d
this.b=e
this.c=f},
clg(){var x=0,w=A.l(y.H),v
var $async$clg=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$clg,w)},
ci8(d){var x=0,w=A.l(y.y)
var $async$ci8=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.n("The is not a video track => "+d.l(0))
throw A.n("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$ci8,w)},
aeH(d){var x=0,w=A.l(y.H),v
var $async$aeH=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.bai("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$aeH)
case 2:return A.j(null,w)}})
return A.k($async$aeH,w)},
aX5(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aX5=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kV(y.f.a(A.GR(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.ZU(0,u),$async$aX5)
case 5:case 4:v=A.dQ(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aX5,w)},
bai(d,e,f,g){return B.cPl(d,e,f,g,f.i("0?"))},
cPl(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bai=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.bah(),$async$bai)
case 3:v=D.Ni.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bai,w)},
bah(){var x=0,w=A.l(y.H),v,u
var $async$bah=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cuq?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.Ni.cj("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bah)
case 4:$.cuq=!0
case 3:return A.j(null,w)}})
return A.k($async$bah,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.It.prototype={
F(d,e){this.a.F(0,e)},
e9(d,e){this.a.e9(d,e)},
ao(d){return this.a.ao(0)},
$ieI:1}
B.XJ.prototype={
ie(d){var x=A.cP("subscription"),w=A.il(new B.b5G(x),null,null,!0,this.$ti.y[1])
x.b=d.is(new B.b5H(this,w),w.gpC(w),w.gtS())
return new A.dc(w,A.y(w).i("dc<1>"))}}
B.aCT.prototype={}
B.Lw.prototype={}
B.aaf.prototype={}
B.xq.prototype={
R(){return new B.a0p(A.ba(y.N),C.Y)}}
B.a0p.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b4l(B.csB(),B.csB())
p.d!==$&&A.aS()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a9W(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aS()
p.e=v
x.ch=new B.bjL(p)
p.fy=!0
p.fx!==$&&A.aS()
p.fx=new B.adU()
u=w.x
if(u!=null){t=$.jF()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jF()
t=p.r
s=w.e
q=w.d
u.bxL(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Uq()
return}if(x.f)p.VI()
p.ti()},
VI(){var x=0,w=A.l(y.H),v,u=this,t
var $async$VI=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uu("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$VI)
case 3:case 1:return A.j(v,w)}})
return A.k($async$VI,w)},
m(){var x=this,w=x.cy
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
if(x.fy)w.hB()
w=$.jF()
if(!(w.r&&w.a===x.r&&!x.y)){B.ccv()
w=x.d
w===$&&A.e()
w.hB()
w=x.e
w===$&&A.e()
w.P4()}x.a5()},
Uq(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Uq=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.an()
s.w=o.goO()
o=$.jF()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qd(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aL(o,0,!1).es(m)}B.cxS(s.r)
u=4
s.a.toString
o=$.an()
x=7
return A.d(o.bb("/messagerie/appels/"+s.r+"/signaux"),$async$Uq)
case 7:r=e
for(o=J.ab(r),m=s.f;o.u();){q=o.gG(o)
p=B.cjf(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mE(A.b("Appel termin\xe9"))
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
break}n.f=new B.bjz(s)
n.r=new B.bjA(s)
n.w=new B.bjB(s)
s.z=!0
if(o)s.k(new B.bjC())
s.dx=A.i4(C.ce,new B.bjD(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).dh(s.gaw8())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).dh(new B.bjE())
s.cy=A.i4(C.eh,new B.bjF(s))
s.yr()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Uq,w)},
aZf(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dj(C.ei,new B.bjb(this))},
ti(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$ti=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$ti)
case 10:r=e
j=s.r=B.aCU(r).a
x=8
break
case 9:i=$.an()
x=11
return A.d(i.FW(j.c),$async$ti)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jF()
i.bxt(j)
B.cxS(s.r)
if(s.a.f)i.a0r()
q=B.aCU(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mE(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.an()
s.w=j.goO()
g="ice"
s.a.toString
j=$.an()
p=j.a1l()
o=s.Lc()
x=12
return A.d(p,$async$ti)
case 12:n=e
m=B.cGe(n)
x=15
return A.d(o,$async$ti)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bje(s))
x=16
return A.d(A.fS(C.o9,null,y.z),$async$ti)
case 16:if(s.c==null){x=1
break}s.mE(null)
x=1
break
case 14:s.aZf()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.x8(A.X(["iceServers",m.a],y.N,y.z),!1),$async$ti)
case 17:j.f=new B.bjf(s)
j.r=new B.bjg(s)
j.w=new B.bjh(s)
if(s.c==null){x=1
break}s.k(new B.bji(s))
i.bEK()
s.dx=A.i4(C.ce,new B.bjj(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).dh(s.gaw8())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).dh(new B.bjk())
s.a.toString
i=$.an()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.an()
j.a_T(C.d.kG("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.i4(C.eh,new B.bjl(s))
s.yr()
u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
if(s.c==null){x=1
break}A.qK().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aFe(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cc?k.a:s.ba1(g)
j.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mE(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$ti,w)},
ba1(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Lc(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Lc=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a7p(),$async$Lc)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.GV(!1),$async$Lc)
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
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Lc,w)},
a7p(){var x=0,w=A.l(y.y),v,u=this
var $async$a7p=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aA6(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a7p,w)},
yr(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yr=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.an()
x=7
return A.d(p.bb("/messagerie/appels/"+s.r+"/signaux"),$async$yr)
case 7:r=e
for(p=J.ab(r);p.u();){q=p.gG(p)
s.aw9(B.cjf(q))}u=2
x=6
break
case 4:u=3
n=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$yr,w)},
aw9(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Mb(d)
break
case"reponse":if(!t.a.f)return
v=B.cyN(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.ZT(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bp(0,new B.bjH(t),y.a).hr(new B.bjI(t))
break
case"candidat_ice":u=B.cWh(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.ZL(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.JK()
break
case"refuse":t.mE(A.b("Appel refus\xe9"))
break
case"annule":t.mE(A.b("Appel annul\xe9"))
break
case"termine":t.mE(A.b("Appel termin\xe9"))
break}},
JK(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$JK=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qY(),$async$JK)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bja(s))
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
return A.d(q.Fl(),$async$JK)
case 14:r=e
if(s.c!=null&&!s.y)s.W0("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JK,w)},
Mb(d){return this.biZ(d)},
biZ(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Mb=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cyN(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qY(),$async$Mb)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bjv(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bjw(s))
$.jF().aCq("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.Fm(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Mb)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Y3()
s.W0("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Mb,w)},
Y3(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Y3=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d8()
u.k(new B.bjs(u,!1))
t=$.jF()
t.bH5()
s=u.Q
t.ag5(u.as,s)
B.clg()
case 1:return A.j(v,w)}})
return A.k($async$Y3,w)},
yl(d,e,f){return this.b0a(d,e,f)},
W0(d,e){return this.yl(d,e,!0)},
b0a(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yl=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.an()
x=6
return A.d(s.aAk(t.r,e,d),$async$yl)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yl,w)},
M0(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$M0=A.h(function(d,e){if(d===1){t=e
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
q=$.an()
x=9
return A.d(q.Pz(r,"termine"),$async$M0)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.ccv()
$.jF().Se()
r=s.c
if(r!=null)A.N(r,!1).bA()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$M0,w)},
atE(){var x=this
if(!x.x||x.y)return
$.jF().bIV()
x.k(new B.bjt(x))
$.aV.aY$.push(new B.bju(x))},
mE(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d8()
x=v.r
if(x.length!==0){v.a.toString
w=$.an()
w.Pz(x,"termine").hr(new B.bjG())}if(d!=null&&v.c!=null)v.c.v(y.q).f.E(A.K(u,u,u,u,u,C.k,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.ccv()
$.jF().Se()
x=v.c
if(x!=null)A.N(x,!1).bA()},
Uz(){var x=0,w=A.l(y.H),v=this,u,t
var $async$Uz=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a6o(u),$async$Uz)
case 2:if(v.c!=null)v.k(new B.bj6(v,u))
$.jF().ag5(v.as,u)
return A.j(null,w)}})
return A.k($async$Uz,w)},
Uy(){var x=0,w=A.l(y.H),v=this,u,t
var $async$Uy=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.Ur(!v.as),$async$Uy)
case 2:u=$.jF()
t=v.Q
u.ag5(v.as,t)
return A.j(null,w)}})
return A.k($async$Uy,w)},
Ur(d){return this.aS_(d)},
aS_(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Ur=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.Ic(d),$async$Ur)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ae(o)
A.qK().$1("Appel : haut-parleur impossible : "+A.aFe(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bj3(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$Ur,w)},
Cc(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$Cc=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.EE(),$async$Cc)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.Tq(!0),$async$Cc)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bj4(u))
$.jF().aCp(!0)
u.W0("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.Tq(q),$async$Cc)
case 7:if(u.c!=null)u.k(new B.bj5(u,q))
$.jF().aCp(q)
case 1:return A.j(v,w)}})
return A.k($async$Cc,w)},
J6(){var x=0,w=A.l(y.H),v=this,u
var $async$J6=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.a_1(),$async$J6)
case 2:return A.j(null,w)}})
return A.k($async$J6,w)},
avh(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jF()
if(w.x){u=A.b(v)
x=C.e.au(w.cx.a,1e6)
return u+" "+(C.d.bd(C.e.l(C.e.au(x,60)),2,"0")+":"+C.d.bd(C.e.l(C.e.a4(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
UA(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$UA=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.EE(),$async$UA)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bj9(u))
$.jF().aCq("video")
u.W0("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$UA,w)},
IK(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$IK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.TN(),$async$IK)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bS(s)?A.b("Statistiques indisponibles pour cet appel."):B.cy2(s)
t=u.c
t.toString
x=4
return A.d(A.bp(null,null,!0,null,new B.bj2(r),t,null,!0,y.H),$async$IK)
case 4:case 1:return A.j(v,w)}})
return A.k($async$IK,w)},
J9(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$J9=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.EK(),$async$J9)
case 5:if(u.c!=null)u.k(new B.bj7())
x=1
break
case 4:x=6
return A.d(t.AP(),$async$J9)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bj8())
case 1:return A.j(v,w)}})
return A.k($async$J9,w)},
bdh(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.azj,u,u,new B.bjn(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.dw,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aD(x?D.awA:D.awv,C.h,u,u)
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bjo(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.dw,u,u,u),u,u))}if(v.x){t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.azh,u,u,new B.bjp(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.dw,u,u,u),u,u))
t.push(A.aT(!1,u,u,u,!0,u,u,!0,!1,D.az0,u,u,new B.bjq(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.dw,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dT(D.ta,new B.bjr(t),x,!1,u,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qd(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e5(p,B.cj5(o.e,!1,D.RX),C.x,!1,p,q.galB(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bn(A.A(A.a([new B.O0(x,v,u,56,p),C.X,B.cwM(x,22),C.w,A.c(q.avh(),p,p,p,p,p,D.yB,p,p,p)],y.p),C.n,C.i,C.I),p,p)}x=A.a([A.yS(0,x)],y.p)
if(q.ch)x.push(A.eS(p,A.jk(A.Q(12),B.cj5(o.d,!0,D.RX),C.aP),160,p,p,16,16,110))
if(q.ch)x.push(A.eS(p,new A.ah(36,36,A.aE(!1,D.azi,C.m,p,C.o,p,p,p,p,q.galB(),p,A.cC(C.ahh,p,p,p,p,C.S,C.cB,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eS(p,new B.a_9(q.gatD(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eS(24,B.cuL(q.ay,!0,v,o,q.galF(),q.galA(),q.galC(),q.galD(),q.gase(),q.gath(),!0),p,p,0,0,p,p))
x=A.em(C.bn,x,C.k,C.bi,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eS(p,A.ow(B.cj5(o.e,!1,D.xk),0),1,p,0,p,0,1))
if(q.x)v.push(A.eS(p,new B.a_9(q.gatD(),p),p,p,16,p,16,p))
o=B.cwM(q.a.e,24)
u=A.c(q.avh(),p,p,p,p,p,D.yB,C.a5,p,p)
t=q.a
s=t.e
t=t.r
t=A.Z(A.bn(new B.O0(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.X,o,C.w,new A.I(C.ol,u,p),t,B.cuL(q.ay,!1,r,s,q.galF(),q.galA(),q.galC(),q.galD(),q.gase(),q.gath(),q.x),C.X],x),C.n,C.i,C.l))
v=A.em(C.bn,v,C.k,C.bi,p)
o=v}return A.afL(w,A.dG(p,C.j,A.eK(!0,o,C.S,!0),p,p,p),new B.bjJ(q),y.K)}}
B.amZ.prototype={
A(d){var x,w,v=this,u=null,t=A.Q(28),s=A.Z(new B.zZ(C.uQ,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awB:D.awC,q=A.b("Appel vid\xe9o")
r=A.Z(new B.zZ(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awn:D.awm
w=y.p
q=A.W(A.a([s,r,A.Z(new B.zZ(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.i,C.l,u,u)
x=A.b("Plus")
return A.V(u,A.A(A.a([q,C.X,A.W(A.a([A.Z(new B.zZ(C.E6,!1,x,v.r?v.Q:u,u,u),1),A.Z(new B.zZ(D.E2,!1,A.b("Terminer"),v.as,C.bT,u),1),D.at7],w),C.n,C.i,C.l,u,u)],w),C.n,C.i,C.I),C.m,u,u,new A.Y(D.ta,u,u,t,u,u,C.A),u,u,u,C.Db,D.an8,u,u,u)}}
B.a_9.prototype={
A(d){var x=null
return A.A(A.a([new A.ah(48,48,A.aE(!1,D.az_,C.m,x,C.o,x,x,x,x,this.c,x,A.cC(C.lf,x,x,x,x,C.S,C.cB,x,x)),x),C.a0,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.VI,x,x,x)],y.p),C.n,C.i,C.I)}}
B.zZ.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.lf
if(!r)x=C.h
else x=u.d?C.j:C.h
r=u.f
w=r==null?0.4:1
v=A.cC(s,t,t,t,t,C.S,C.cB,t,t)
return A.ow(A.A(A.a([new A.ah(72,72,A.aE(!1,A.aD(u.c,x,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.w,A.c(u.e,t,t,t,t,t,D.bjL,C.a5,t,t)],y.p),C.n,C.i,C.I),w)}}
B.O0.prototype={
R(){return new B.ase(null,null)}}
B.ase.prototype={
W(){var x,w=this
w.a0()
x=A.cm(null,A.cK(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.RW(0,!0)
w.d!==$&&A.aS()
w.d=x},
aZ(d){var x,w
this.bc(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cK(0,0,x?1100:2400,0)
w.RW(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aOi()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.ix(v,x,v,v,t):A.ix(C.r,v,A.c(B.cyh(u.c),v,v,v,v,v,A.t(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ah(r,r,A.hR(q,new B.bZh(w,s),u),v)}}
B.a72.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.geo())
x.b1$=null
x.a5()},
bK(){this.cm()
this.cb()
this.ep()}}
B.b4l.prototype={
GV(d){return this.bGN(!1)},
bGN(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$GV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iH(0),$async$GV)
case 3:$.aAI()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.TQ().Bm(0,A.X(["audio",r,"video",!1],s,y.z)),$async$GV)
case 4:q=f
u.b=q
t.sBz(0,q)
case 1:return A.j(v,w)}})
return A.k($async$GV,w)},
x8(d,e){return this.bHD(d,!1)},
bHD(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$x8=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iH(0),$async$x8)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.GV(!1),$async$x8)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aAI().ae5(d,A.z(y.N,y.z)),$async$x8)
case 6:t=v.a=g
s=u.I_(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.ZI(0,p,u),$async$x8)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.d(v.DH(),$async$x8)
case 11:t.e=new B.b4n(v)
t.Q=new B.b4o(v)
t.d=new B.b4p(v)
return A.j(null,w)}})
return A.k($async$x8,w)},
aZ2(d){var x,w,v,u=this
u.c=d
x=d.qd(0)
w=x.length!==0?C.c.gO(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBz(0,d)
u.J_()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBz(0,d)
v=u.r
if(v!=null)v.$0()}}},
J_(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$J_=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.SV(0)
if(m==null)m=C.a8
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aX5(n,s),$async$J_)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ae(l)
A.qK().$1("Appel : volume distant impossible : "+A.aFe(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$J_,w)},
DH(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$DH=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cLR(o)
m=B.cLQ(o)
B.cLP(o)
r=new B.b_c(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.Ig(r),$async$DH)
case 7:u=2
x=6
break
case 4:u=3
h=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$DH,w)},
Fl(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Fl=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a06(0),$async$Fl)
case 3:t=e
x=4
return A.d(s.Ie(0,t),$async$Fl)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fl,w)},
Fm(d){return this.bwE(d)},
bwE(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Fm=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.Ih(0,new B.Ev(d.h(0,"sdp"),d.h(0,"type"))),$async$Fm)
case 3:x=4
return A.d(s.a03(0),$async$Fm)
case 4:t=f
x=5
return A.d(s.Ie(0,t),$async$Fm)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fm,w)},
ZT(d){return this.bsc(d)},
bsc(d){var x=0,w=A.l(y.H),v=this,u
var $async$ZT=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.Ih(0,new B.Ev(d.h(0,"sdp"),d.h(0,"type"))),$async$ZT)
case 2:return A.j(null,w)}})
return A.k($async$ZT,w)},
ZL(d){return this.brT(d)},
brT(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$ZL=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.ZC(new B.KN(A.ak(d.h(0,"candidate")),A.ak(d.h(0,"sdpMid")),A.ef(d.h(0,"sdpMLineIndex")))),$async$ZL)
case 3:case 1:return A.j(v,w)}})
return A.k($async$ZL,w)},
a6o(d){return this.aIa(d)},
aIa(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6o=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.SV(0)
if(r==null)r=C.a8
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slT(0,t)
return A.j(null,w)}})
return A.k($async$a6o,w)},
Ic(d){return this.aI_(d)},
aI_(d){var x=0,w=A.l(y.H),v=this
var $async$Ic=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.aeH(d),$async$Ic)
case 2:v.CW=d
x=3
return A.d(v.J_(),$async$Ic)
case 3:return A.j(null,w)}})
return A.k($async$Ic,w)},
Tq(d){return this.aHR(d)},
aHR(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$Tq=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qd(0)
if(s==null)s=C.a8
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slT(0,d)
return A.j(null,w)}})
return A.k($async$Tq,w)},
a_1(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a_1=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qd(0)
if(s==null)s=D.Hi
if(s.length===0){x=1
break}x=3
return A.d(B.ci8(C.c.gO(s)),$async$a_1)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a_1,w)},
qY(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qY=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qd(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aAI()
m=y.N
l=y.S
x=7
return A.d(new B.TQ().Bm(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qY)
case 7:r=a2
q=J.cnA(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.fb(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dQ(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.d0(m,y.H),$async$qY)
case 8:s.d.sBz(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cDK(e,p,m),$async$qY)
case 9:o=a2
s.as=o
x=10
return A.d(s.DH(),$async$qY)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cnz(m)
if(m==null)m=C.a8
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a8h(n)
if(!i.b(g)){f=new A.aM($.aQ,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$qY)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.F)(m),++h
x=11
break
case 13:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$qY,w)},
EE(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$EE=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qY(),$async$EE)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.Fl(),$async$EE)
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
case 7:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$EE,w)},
AP(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AP=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.ck()===C.b6){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aAI()
x=7
return A.d(new B.TQ().HN(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AP)
case 7:q=a3
p=J.cnA(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.fb(p)
l=s.b
k=l==null?null:l.qd(0)
n=k==null?D.Hi:k
s.ax=J.av(n)!==0?J.fb(n):null
x=8
return A.d(r.a4D(o),$async$AP)
case 8:s.at=q
s.ay=!0
s.d.sBz(0,q)
x=9
return A.d(s.DH(),$async$AP)
case 9:o.c=new B.b4m(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cnz(l)
if(l==null)l=C.a8
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a8h(m)
if(!g.b(e)){d=new A.aM($.aQ,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$AP)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.F)(l),++f
x=10
break
case 12:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$AP,w)},
EK(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EK=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a4D(q),$async$EK)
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
o=o==null?null:o.I_(0)
if(o==null)o=C.a8
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a8h(p)
if(!k.b(i)){h=new A.aM($.aQ,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$EK)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.F)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBz(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$EK,w)},
TN(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$TN=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aZ
x=1
break}u=4
x=7
return A.d(J.cE8(o),$async$TN)
case 7:r=e
q=B.d_y(r,s.Q)
s.Q=q
A.qK().$1("Appel : statistiques : "+B.cy2(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aZ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$TN,w)},
hB(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hB=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.I_(0)
if(p==null)p=C.a8
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a8h(r)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hB)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.F)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.d(B.aeH(!1),$async$hB)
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
p=p==null?null:p.ao(0)
x=20
return A.d(y.x.b(p)?p:A.d0(p,y.H),$async$hB)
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
p=p==null?null:p.I_(0)
if(p==null)p=C.a8
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a8h(q)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hB)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.F)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.d(s.d.m(),$async$hB)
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
return A.d(s.e.m(),$async$hB)
case 38:u=2
x=37
break
case 35:u=34
a0=t
x=37
break
case 34:x=2
break
case 37:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$hB,w)}}
B.a9W.prototype={
gbuG(){return this.b!=null&&!this.e},
a_T(d,e){return this.buH(d,e)},
buH(d,e){var x=0,w=A.l(y.H),v=this
var $async$a_T=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.IZ(),$async$a_T)
case 2:return A.j(null,w)}})
return A.k($async$a_T,w)},
IZ(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$IZ=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cEy(B.chd(A.cs(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$IZ)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkP().a.F(0,C.af.eY(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dc(o,A.y(o).i("dc<1>")).bw(s.gbi2(),!0,s.gbg4(),new B.aGf(s))
u=2
x=6
break
case 4:u=3
m=t
s.aaK()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IZ,w)},
bi3(d){var x,w,v,u
try{x=C.af.cW(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cjf(w))}catch(u){}},
aaK(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aO0[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dj(A.cK(0,0,0,x),new B.aGg(w))},
P4(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$P4=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$P4)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkP().ao(0)
x=7
return A.d(y._.b(s)?s:A.d0(s,y.z),$async$P4)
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
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$P4,w)}}
B.adU.prototype={
uu(d){return this.bDQ(d)},
bDQ(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uu=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.PY():r).aV(0),$async$uu)
case 6:r=t.a
r.toString
x=7
return A.d(r.xG(A.wR(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$uu)
case 7:x=8
return A.d(t.a.jG(C.MO),$async$uu)
case 8:x=9
return A.d(t.a.iW(1),$async$uu)
case 9:x=10
return A.d(t.a.em(0),$async$uu)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ae(p)
A.qK().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uu,w)},
d8(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$d8=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aV(0)
x=6
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$d8)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$d8,w)},
hB(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hB=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$hB)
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
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$hB,w)}}
B.b_1.prototype={
ae5(d,e){return this.bwe(d,e)},
bwe(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$ae5=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hZ(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cb(t)))
t=J.m(s)
v=B.cLO(C.df.gnD().bx(new A.fx(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ae5,w)}}
B.pQ.prototype={
SV(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aJ>"))
J.fZ(w,new B.aVc(x))
return x},
qd(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aJ>"))
J.fZ(w,new B.aVd(x))
return x},
I_(d){var x=A.G(this.SV(0),!0,y.G)
C.c.t(x,this.qd(0))
return x}}
B.aen.prototype={
aPM(d){var x=this,w=x.d
w.addEventListener("ended",A.c9(new B.aV9(x)))
w.addEventListener("mute",A.c9(new B.aVa(x)))
w.addEventListener("unmute",A.c9(new B.aVb(x)))},
slT(d,e){this.d.enabled=e},
ZU(d,e){return this.bsf(0,e)},
bsf(d,e){var x=0,w=A.l(y.H),v=this
var $async$ZU=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dK(v.d.applyConstraints(y.m.a(A.cb(e))),y.X),$async$ZU)
case 2:return A.j(null,w)}})
return A.k($async$ZU,w)},
aV(d){var x=0,w=A.l(y.H),v=this
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aV,w)}}
B.TQ.prototype={
Bm(d,e){return this.aH1(0,e)},
aH1(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bm=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cYL())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hj(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aUZ())
e.ce(0,"audio",new B.aV_())}catch(a0){A.qJ("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eZ(e.h(0,"audio"),i,i).af(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fZ(s,new B.aV0(r))
J.hj(e.h(0,"audio"),"optional")
J.nQ(e.h(0,"audio"),r)}}catch(a0){q=A.ae(a0)
p=A.bB(a0)
A.qJ("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cb(e)
x=10
return A.d(A.dK(o.getUserMedia(h.a(n)),h),$async$Bm)
case 10:m=a2
i=m
h=i.id
v=new B.pQ(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dK(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bm)
case 11:l=a2
h=l
g=h.id
v=new B.pQ(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
i=J.m(k)
throw A.n("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Bm,w)},
HN(d){return this.aGq(d)},
aGq(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HN=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cb(d)
n=y.m
x=10
return A.d(A.dK(s.getDisplayMedia(n.a(r)),n),$async$HN)
case 10:q=f
n=q
m=n.id
v=new B.pQ(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cb(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dK(n.getUserMedia({video:m,audio:l}),y.m),$async$HN)
case 11:p=f
l=p
m=l.id
v=new B.pQ(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ae(j)
n=J.m(o)
throw A.n("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$HN,w)}}
B.ago.prototype={
aPW(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c9(new B.b_3(x)))
w.addEventListener("icecandidate",A.c9(new B.b_4(x)))
w.addEventListener("iceconnectionstatechange",A.c9(new B.b_5(x)))
w.onicegatheringstatechange=A.c9(new B.b_6(x))
w.addEventListener("signalingstatechange",A.c9(new B.b_7(x)))
if(!$.cm8())w.addEventListener("connectionstatechange",A.c9(new B.b_8(x)))
w.addEventListener("negotiationneeded",A.c9(new B.b_9(x)))
w.addEventListener("track",A.c9(new B.b_a(x)))},
a06(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a06=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dK(s.createOffer(y.m.a(A.cb(A.z(y.N,y.z)))),y.A),$async$a06)
case 3:t=f
v=new B.Ev(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a06,w)},
a03(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a03=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dK(s.createAnswer(y.m.a(A.cb(A.z(y.N,y.z)))),y.A),$async$a03)
case 3:t=f
v=new B.Ev(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a03,w)},
Ie(d,e){return this.aI4(0,e)},
aI4(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Ie=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dK(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Ie)
case 2:return A.j(null,w)}})
return A.k($async$Ie,w)},
Ih(d,e){return this.aIk(0,e)},
aIk(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Ih=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dK(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Ih)
case 2:return A.j(null,w)}})
return A.k($async$Ih,w)},
ZC(d){return this.brq(d)},
brq(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$ZC=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dK(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$ZC)
case 2:return A.j(null,w)}})
return A.k($async$ZC,w)},
T6(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$T6=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dK(r.getStats(),y.m),$async$T6)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7r(new B.b_b(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$T6,w)},
ao(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$ao=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dQ(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ao,w)},
ZI(d,e,f){return this.brN(0,e,f)},
brN(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$ZI=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agq(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ZI,w)}}
B.agq.prototype={
a4D(d){return this.bJo(d)},
bJo(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a4D=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ae(q)
if(y.L.b(s)){t=s
throw A.n("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.j(null,w)}})
return A.k($async$a4D,w)},
Ig(d){return this.aIc(d)},
aIc(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ig=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("a9<1,at<o,@>>")
n=A.cb(A.G(new A.a9(o,new B.b_g(),n),!0,n.i("aC.E")))
o=n==null?A.cb([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dK(p.setParameters(r),y.X),$async$Ig)
case 7:x=8
return A.d(A.dQ(!0,y.y),$async$Ig)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ae(l)
if(y.L.b(p)){q=p
throw A.n("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Ig,w)}}
B.cj4.prototype={
aV(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ae(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.n("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aV,w)}}
B.W1.prototype={
saCD(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Ga()
if(x!=null)x.style.objectFit=e},
awg(){var x=this,w=x.Ga(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.azg(u,x.z!=null,0,t))},
sBz(d,e){var x,w,v,u,t=this
if(e==null){x=t.Ga()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qd(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aJ>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.SV(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aJ>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b04()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Ga()
if(u!=null){u.srcObject=t.x
x=t.Ga()
x.toString
t.alh(x)}t.sp(0,t.a.bvb(t.z!=null))},
b04(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Ga(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.Ga()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eV()
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iH(d){var x=0,w=A.l(y.H),v=this
var $async$iH=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.Pj()
$.tJ().xd("RTCVideoRenderer-"+v.Q,new B.b_m(v),!0)
return A.j(null,w)}})
return A.k($async$iH,w)},
alh(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.W3.prototype={
R(){return new B.W4()}}
B.W4.prototype={
W(){var x,w,v=this
v.a0()
v.a.c.ac(0,v.gbbO())
x=v.a
w=x.c
w.as=x.e
w.saCD(0,x.d===D.xk?"contain":"cover")},
bbP(){if(this.c!=null)this.k(new B.b_n())},
m(){if(this.c!=null)this.a5()},
aZ(d){var x,w
this.bc(d)
A.dj(A.cK(0,0,10,0),new B.b_p(this))
x=this.a
w=x.c
w.saCD(0,x.d===D.xk?"contain":"cover")},
A(d){return new A.ho(new B.b_o(this),null)}}
B.acz.prototype={
aPs(d,e,f,g){var x=this,w=$.aQ
x.a!==$&&A.aS()
x.a=new B.a1b(d,x,new A.bt(new A.aM(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.XJ(g.i("@<0>").aW(g).i("XJ<1,2>")).ie(f.a)
w=A.il(null,new B.aO9(f,x),null,!0,g)
x.b!==$&&A.aS()
x.b=w},
as4(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.ao(0)}}
B.a1b.prototype={
F(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
e9(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.b32(d,e)},
ho(d){return this.e9(d,null)},
b32(d,e){var x=this
if(x.w){x.a.a.e9(d,e)
return}x.c.kr(d,e)
x.as5()
x.b.as4()
x.a.a.ao(0).hr(new B.bnB())},
ao(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.as4()
x.c.dd(0,x.a.a.ao(0))}return x.c.a},
as5(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.du(0)
return},
$ieI:1}
B.aiX.prototype={}
B.aiY.prototype={}
B.B8.prototype={
amJ(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.HS(d,e))
x.ao(0)},
aj_(d){var x
if((this.b.b&4)!==0)throw A.n(B.cjI())
x=A.cb(d)
x.toString
this.a.send(x)},
zG(d,e,f){return this.buj(0,e,f)},
buj(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$zG=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.n(B.cjI())
u.ao(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$zG,w)},
$icjH:1}
B.vT.prototype={}
B.LZ.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.LZ&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.Hs.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hs&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hx(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HS.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HS&&e.a===this.a&&e.b===this.b},
gH(d){return A.hx([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Mw.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibJ:1}
B.Mv.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aBl.prototype={
gkP(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aR()
v=w.w=new B.axA(w,x)}return v},
aPc(d){d.iQ(0,new B.aBp(this),new B.aBq(this),y.a)}}
B.axA.prototype={
ao(d){var x=this.b
x.e=x.d=null
return this.aKk(0)}}
B.akx.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibJ:1}
B.yZ.prototype={
K(){return"RTCSignalingState."+this.b}}
B.VY.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yX.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oG.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.agr.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yY.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b_0.prototype={}
B.TR.prototype={}
B.JQ.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aUX.prototype={}
B.KN.prototype={}
B.VZ.prototype={}
B.cj3.prototype={}
B.agp.prototype={}
B.KO.prototype={}
B.KM.prototype={}
B.b_c.prototype={}
B.W_.prototype={}
B.b_h.prototype={}
B.Ev.prototype={}
B.Y8.prototype={}
B.W0.prototype={}
B.W2.prototype={
azg(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.W2(x,w,v)},
bvb(d){return this.azg(null,d,null,null)},
l(d){var x=this
return A.ai(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ay<~>()","~()","~(Lw)","bW(KN)","bW(W0)","bW(oG)","~(@)","pQ(@)","KM(aJ)","at<o,@>(KO)","bW(cjH)","~(vT)"])
B.b5G.prototype={
$0(){return J.cDN(this.a.bk())},
$S:1}
B.b5H.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ae(v)
if(y.i.b(u)){x=u
w=A.bB(v)
this.b.e9(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cdk.prototype={
$1(d){var x,w,v,u=$.an().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.af.eY(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cdj.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aCV.prototype={
$1(d){if(d==null)return null
return A.bE(J.m(d))},
$S:106}
B.bjL.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjK())},
$S:0}
B.bjK.prototype={
$0(){},
$S:0}
B.bjz.prototype={
$1(d){this.a.yl("candidat_ice",d,!1)},
$S:159}
B.bjA.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjy(x))},
$S:0}
B.bjy.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bjB.prototype={
$0(){this.a.mE(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjC.prototype={
$0(){},
$S:0}
B.bjD.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bjx(x,w))},
$S:33}
B.bjx.prototype={
$0(){return this.a.cx=new A.aL(Date.now(),0,!1).es(this.b)},
$S:0}
B.bjE.prototype={
$1(d){},
$S:232}
B.bjF.prototype={
$1(d){this.a.yr()},
$S:33}
B.bjb.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yl("annule",C.aZ,!1)
x.mE(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bje.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bjf.prototype={
$1(d){this.a.yl("candidat_ice",d,!1)},
$S:159}
B.bjg.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjd(x))},
$S:0}
B.bjd.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bjh.prototype={
$0(){this.a.mE(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bji.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bjj.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bjc(x,w))},
$S:33}
B.bjc.prototype={
$0(){return this.a.cx=new A.aL(Date.now(),0,!1).es(this.b)},
$S:0}
B.bjk.prototype={
$1(d){},
$S:232}
B.bjl.prototype={
$1(d){this.a.yr()},
$S:33}
B.bjH.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Y3()},
$S:36}
B.bjI.prototype={
$1(d){this.a.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bja.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjv.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjw.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bjs.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aL(Date.now(),0,!1)
x.cx=C.Y},
$S:0}
B.bjt.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bju.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bA()},
$S:9}
B.bjG.prototype={
$1(d){return A.z(y.N,y.z)},
$S:226}
B.bj6.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bj3.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bj4.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bj5.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bj9.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bj2.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.dw,x,x,x),v=this.a,u=A.cU(A.c(v,x,x,x,x,x,C.dw,x,x,x),x,C.x,x,x,x,C.H)
return A.bA(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bj0(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bj1(v,d),x,x)],y.p),D.ta,u,x,w)},
$S:7}
B.bj0.prototype={
$0(){return A.N(this.a,!1).bA()},
$S:0}
B.bj1.prototype={
$0(){var x,w,v=null
A.xa(new A.r_(this.a))
x=this.b
A.N(x,!1).bA()
w=A.b("Statistiques copi\xe9es.")
x.v(y.q).f.E(A.K(v,v,v,v,v,C.k,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bj7.prototype={
$0(){},
$S:0}
B.bj8.prototype={
$0(){},
$S:0}
B.bjn.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.J6()},
$S:0}
B.bjo.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.J9()},
$S:0}
B.bjp.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.IK()},
$S:0}
B.bjq.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).QP().bp(0,new B.bjm(x),y.H)},
$S:0}
B.bjm.prototype={
$1(d){return this.a.atE()},
$S:6}
B.bjr.prototype={
$1(d){return A.eK(!0,A.A(this.a,C.n,C.i,C.I),C.S,!0)},
$S:79}
B.bjJ.prototype={
$2(d,e){if(!d)this.a.M0()},
$S:247}
B.bZh.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.ctX(A.V(u,u,C.m,u,u,new A.Y(u,u,A.bf(C.r.aI(t*(1-s)),C.z,3),u,u,u,C.aN),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.m,u,u,new A.Y(u,u,A.bf(C.r,C.z,2),u,u,u,C.aN),u,w,u,u,u,u,u,w)
e.toString
return A.em(C.a3,A.a([s,w,e],y.p),C.k,C.bi,u)},
$S:1217}
B.cdO.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aE(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1218}
B.b4n.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b4o.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gO(x):null
if(w!=null)this.a.aZ2(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b4p.prototype={
$1(d){var x
if(d===D.RL){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b4m.prototype={
$0(){var x=this.a
if(x.ay){x.EK()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aGf.prototype={
$1(d){return this.a.aaK()},
$S:24}
B.aGg.prototype={
$0(){var x=this.a
if(!x.e)x.IZ()},
$S:0}
B.cey.prototype={
$1(d){return d.length!==0},
$S:5}
B.aVc.prototype={
$1(d){return this.a.push(B.ciw(d))},
$S:24}
B.aVd.prototype={
$1(d){return this.a.push(B.ciw(d))},
$S:24}
B.aV9.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:26}
B.aVa.prototype={
$1(d){},
$S:26}
B.aVb.prototype={
$1(d){},
$S:26}
B.aUZ.prototype={
$0(){return!1},
$S:39}
B.aV_.prototype={
$0(){return!1},
$S:39}
B.aV0.prototype={
$1(d){J.fZ(d,new B.aUY(this.a))},
$S:159}
B.aUY.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:51}
B.b_3.prototype={
$1(d){},
$S:26}
B.b_4.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.KN(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:26}
B.b_5.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cYg(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cm8())switch(w.cx.a){case 0:w.cy=D.RQ
break
case 1:w.cy=D.RR
break
case 3:w.cy=D.RS
break
case 5:w.cy=D.RO
break
case 6:w.cy=D.RP
break
case 7:w.cy=D.xi
break
default:break}},
$S:34}
B.b_6.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cYh(w.iceGatheringState)},
$S:34}
B.b_7.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d_R(w.signalingState)},
$S:34}
B.b_8.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d_d(w.connectionState)},
$S:34}
B.b_9.prototype={
$1(d){},
$S:34}
B.b_a.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.ciw(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aJ>"))
v=J.cx(w,new B.b_2(v),y.h)
u.$1(new B.W0(A.G(v,!0,v.$ti.i("aC.E")),x))}},
$S:26}
B.b_2.prototype={
$1(d){return new B.pQ(d,d.id,this.a.as)},
$S:z+7}
B.b_b.prototype={
$2(d,e){var x,w,v=y.M.a(A.GR(d)),u=A.z(y.N,y.z)
for(x=v.gdv(v),x=x.ga1(x);x.u();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Y8(d.id,d.type,u))},
$S:1219}
B.b_f.prototype={
$1(d){var x,w="id",v=y.f.a(A.GR(d)),u=J.dt(v)
if(u.af(v,w))u.j(v,w,C.f.D(A.i8(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.KM(x)},
$S:z+8}
B.b_e.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GR(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bz(j)
x=d.maxFramerate
x=x==null?o:A.bz(x)
w=d.minBitrate
w=w==null?o:A.bz(w)
v=d.numTemporalLayers
v=v==null?o:A.bz(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bz(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.X(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cze(p.h(0,"priority"))
l=k==null?D.xj:k
this.a.push(new B.KO(q,r,s,u,t,v,w,x,j,l,B.cze(p.h(0,"networkPriority"))))},
$S:24}
B.b_d.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bz(v)
u=d.parameters
u=u==null?s:A.GR(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.agp())},
$S:24}
B.b_g.prototype={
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
x=$.cDr()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.ceG.prototype={
$1(d){return J.ib(self.window.navigator.userAgent,A.bM(d,!1,!1))},
$S:5}
B.b_m.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.F)(w),++u)w[u].Z(0)
C.c.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.alh(t)
v=y.bU.c
w.push(A.i6(t,"canplay",new B.b_i(x),!1,v))
w.push(A.i6(t,"resize",new B.b_j(x),!1,v))
w.push(A.i6(t,"error",new B.b_k(t),!1,v))
w.push(A.i6(t,"ended",new B.b_l(),!1,v))
return t},
$S:157}
B.b_i.prototype={
$1(d){this.a.awg()},
$S:24}
B.b_j.prototype={
$1(d){this.a.awg()},
$S:24}
B.b_k.prototype={
$1(d){var x,w,v=this.a.error
A.qJ("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.MS.h(0,A.aB(v,"code"))
x.toString
w=!J.r(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.n(A.oA(x,C.MR.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.b_l.prototype={
$1(d){},
$S:24}
B.b_n.prototype={
$0(){},
$S:0}
B.b_p.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b_o.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aP0("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.bn(A.V(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1220}
B.aO9.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.is(w.glJ(w),new B.aO8(v),w.gtS())},
$S:0}
B.aO8.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.as5()
x=x.b
x===$&&A.e()
x.ao(0)},
$S:0}
B.bnB.prototype={
$1(d){},
$S:25}
B.aF7.prototype={
$1(d){this.a.dd(0,this.b)},
$S:26}
B.aF8.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i4(new B.Mw("Failed to connect WebSocket"))
else this.b.amJ(1006,"error")},
$S:26}
B.aF9.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cP("data")
if(typeof x==="string")w.b=new B.LZ(A.bN(x))
else if(typeof x==="object"&&A.cqZ(y.m.a(x),"ArrayBuffer"))w.b=new B.Hs(A.K_(y.R.a(x),0,null))
else throw A.n(A.aq("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bk())},
$S:23}
B.aFa.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dd(0,this.b)
this.b.amJ(d.code,d.reason)},
$S:26}
B.aBp.prototype={
$1(d){var x=d.b,w=this.a
new A.dc(x,A.y(x).i("dc<1>")).dh(new B.aBm(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dc(x,A.y(x).i("dc<1>")).bEb(new B.aBn(d),new B.aBo(w,d))
w.f.du(0)},
$S:z+10}
B.aBm.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LZ
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.Hs
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.HS){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ao(0)}}},
$S:z+11}
B.aBn.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.cjI())
s=A.cb(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.aj_(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.aj_(new Uint8Array(A.bH(u)))
break $label1$1}t=A.b7("Cannot send "+J.aO(d).l(0))
throw A.n(t)}}catch(r){if(!(A.ae(r) instanceof B.Mv))throw r}},
$S:18}
B.aBo.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zG(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ae(q) instanceof B.Mv))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aBq.prototype={
$1(d){var x,w=d instanceof A.YV?d:new B.akx(J.m(d)),v=this.a
v.f.i4(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.ho(w)
v=v.a
v===$&&A.e()
v.ao(0)},
$S:34};(function aliases(){var x=B.It.prototype
x.aKk=x.ao
x=B.a72.prototype
x.aOi=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0p.prototype,"gaw8","aw9",2)
w(v,"gath","M0",0)
w(v,"gatD","atE",1)
w(v,"galD","Uz",0)
w(v,"galC","Uy",0)
w(v,"galA","Cc",0)
w(v,"galB","J6",0)
w(v,"galF","UA",0)
w(v,"gase","bdh",1)
x(v=B.a9W.prototype,"gbi2","bi3",6)
w(v,"gbg4","aaK",1)
w(B.W1.prototype,"gdL","m",0)
w(B.W4.prototype,"gbbO","bbP",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.It,B.aCT,B.Lw,B.aaf,B.b4l,B.a9W,B.adU,B.b_0,B.TR,B.JQ,B.aUX,B.VZ,B.W_,B.b_h,B.aiY,B.a1b,B.aiX,B.B8,B.vT,B.Mw,B.akx,B.KN,B.cj3,B.agp,B.KO,B.KM,B.b_c,B.Ev,B.Y8,B.W0,B.W2])
v(B.XJ,A.he)
w(A.Bj,[B.b5G,B.cdj,B.bjL,B.bjK,B.bjA,B.bjy,B.bjB,B.bjC,B.bjx,B.bjb,B.bje,B.bjg,B.bjd,B.bjh,B.bji,B.bjc,B.bja,B.bjv,B.bjw,B.bjs,B.bjt,B.bj6,B.bj3,B.bj4,B.bj5,B.bj9,B.bj0,B.bj1,B.bj7,B.bj8,B.bjn,B.bjo,B.bjp,B.bjq,B.b4m,B.aGg,B.aUZ,B.aV_,B.b_n,B.b_p,B.aO9,B.aO8,B.aBo])
w(A.r0,[B.b5H,B.cdk,B.aCV,B.bjz,B.bjD,B.bjE,B.bjF,B.bjf,B.bjj,B.bjk,B.bjl,B.bjH,B.bjI,B.bju,B.bjG,B.bj2,B.bjm,B.bjr,B.cdO,B.b4n,B.b4o,B.b4p,B.aGf,B.cey,B.aVc,B.aVd,B.aV9,B.aVa,B.aVb,B.aV0,B.b_3,B.b_4,B.b_5,B.b_6,B.b_7,B.b_8,B.b_9,B.b_a,B.b_2,B.b_f,B.b_e,B.b_d,B.b_g,B.ceG,B.b_m,B.b_i,B.b_j,B.b_k,B.b_l,B.bnB,B.aF7,B.aF8,B.aF9,B.aFa,B.aBp,B.aBm,B.aBn,B.aBq])
w(A.a2,[B.xq,B.O0,B.W3])
w(A.a4,[B.a0p,B.a72,B.W4])
w(A.QQ,[B.bjJ,B.bZh,B.aUY,B.b_b,B.b_o])
w(A.a1,[B.amZ,B.a_9,B.zZ])
v(B.ase,B.a72)
v(B.b_1,B.b_0)
v(B.pQ,B.TR)
v(B.aen,B.JQ)
v(B.TQ,B.aUX)
v(B.ago,B.VZ)
v(B.agq,B.W_)
v(B.cj4,B.b_h)
v(B.W1,A.dJ)
w(B.aiY,[B.acz,B.aBl])
w(B.vT,[B.LZ,B.Hs,B.HS])
v(B.Mv,B.Mw)
v(B.axA,B.It)
w(A.aoI,[B.yZ,B.VY,B.yX,B.oG,B.agr,B.yY])
x(B.a72,A.eA)})()
A.axa(b.typeUniverse,JSON.parse('{"It":{"eI":["1"]},"XJ":{"he":["1","2"],"he.S":"1","he.T":"2"},"O0":{"a2":[],"p":[]},"xq":{"a2":[],"p":[]},"a0p":{"a4":["xq"]},"amZ":{"a1":[],"p":[]},"a_9":{"a1":[],"p":[]},"zZ":{"a1":[],"p":[]},"ase":{"a4":["O0"]},"pQ":{"TR":[]},"aen":{"JQ":[]},"ago":{"VZ":[]},"agq":{"W_":[]},"W1":{"dJ":["W2"],"aZ":[]},"W3":{"a2":[],"p":[]},"W4":{"a4":["W3"]},"a1b":{"eI":["1"]},"B8":{"cjH":[]},"LZ":{"vT":[]},"Hs":{"vT":[]},"HS":{"vT":[]},"Mw":{"bJ":[]},"Mv":{"bJ":[]},"axA":{"eI":["@"]},"akx":{"bJ":[]}}'))
A.cvv(b.typeUniverse,JSON.parse('{"It":1,"a1b":1,"aiY":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("B8"),L:x("bJ"),_:x("ay<@>"),x:x("ay<~>"),T:x("C<at<o,S>>"),t:x("C<at<o,@>>"),Q:x("C<JQ>"),B:x("C<agp>"),O:x("C<KO>"),o:x("C<Y8>"),d:x("C<k2<@>>"),s:x("C<o>"),p:x("C<p>"),r:x("C<af?>"),m:x("aJ"),M:x("Tv<af?,af?>"),l:x("J<aJ>"),F:x("J<at<o,@>>"),J:x("J<Y8>"),j:x("J<@>"),I:x("J<x>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("TR"),G:x("JQ"),h:x("pQ"),R:x("rw"),a:x("bW"),K:x("af"),W:x("KM"),Y:x("VZ"),e:x("W_"),v:x("Ev"),Z:x("aiX<af?>"),N:x("o"),i:x("td"),k:x("fY"),D:x("vT"),U:x("ad<o>"),g:x("dl<Lw>"),n:x("dl<~>"),V:x("bt<B8>"),u:x("bt<@>"),w:x("bt<~>"),bU:x("a0w<aJ>"),C:x("qz<aJ>"),cF:x("aM<B8>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("Gr"),y:x("S"),z:x("@"),S:x("x"),A:x("aJ?"),cO:x("at<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ta=new A.P(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.ahl=new B.aaf(C.c4)
D.an8=new A.T(8,20,8,20)
D.at7=new A.dB(1,C.aS,C.y8,null)
D.E2=new A.ac(57639,"MaterialIcons",null,!1)
D.awm=new A.ac(58337,"MaterialIcons",null,!1)
D.awn=new A.ac(58341,"MaterialIcons",null,!1)
D.awv=new A.ac(58721,"MaterialIcons",null,!0)
D.awA=new A.ac(58888,"MaterialIcons",null,!1)
D.awB=new A.ac(59048,"MaterialIcons",null,!1)
D.awC=new A.ac(59049,"MaterialIcons",null,!1)
D.az0=new A.ax(C.uM,null,C.h,null,null)
D.az_=new A.ax(C.uM,28,C.h,null,null)
D.awI=new A.ac(61044,"MaterialIcons",null,!1)
D.azh=new A.ax(D.awI,null,C.h,null,null)
D.Ed=new A.ac(58923,"MaterialIcons",null,!1)
D.azj=new A.ax(D.Ed,null,C.h,null,null)
D.azi=new A.ax(D.Ed,20,C.h,null,null)
D.aO0=A.a(x([1,2,4,8,16]),A.aA("C<x>"))
D.Hi=A.a(x([]),y.Q)
D.Ni=new A.fU("FlutterWebRTC.Method",C.by,null)
D.baX=new B.oG(0,"RTCIceConnectionStateNew")
D.baY=new B.oG(1,"RTCIceConnectionStateChecking")
D.baZ=new B.oG(2,"RTCIceConnectionStateCompleted")
D.bb_=new B.oG(3,"RTCIceConnectionStateConnected")
D.bb0=new B.oG(4,"RTCIceConnectionStateCount")
D.RL=new B.oG(5,"RTCIceConnectionStateFailed")
D.bb1=new B.oG(6,"RTCIceConnectionStateDisconnected")
D.RM=new B.oG(7,"RTCIceConnectionStateClosed")
D.RN=new B.VY(0,"RTCIceGatheringStateNew")
D.bb2=new B.VY(1,"RTCIceGatheringStateGathering")
D.bb3=new B.VY(2,"RTCIceGatheringStateComplete")
D.xi=new B.yX(0,"RTCPeerConnectionStateClosed")
D.RO=new B.yX(1,"RTCPeerConnectionStateFailed")
D.RP=new B.yX(2,"RTCPeerConnectionStateDisconnected")
D.RQ=new B.yX(3,"RTCPeerConnectionStateNew")
D.RR=new B.yX(4,"RTCPeerConnectionStateConnecting")
D.RS=new B.yX(5,"RTCPeerConnectionStateConnected")
D.RT=new B.yY(0,"veryLow")
D.xj=new B.yY(1,"low")
D.RU=new B.yY(2,"medium")
D.RV=new B.yY(3,"high")
D.bb4=new B.yZ(0,"RTCSignalingStateStable")
D.bb5=new B.yZ(1,"RTCSignalingStateHaveLocalOffer")
D.bb6=new B.yZ(2,"RTCSignalingStateHaveRemoteOffer")
D.bb7=new B.yZ(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bb8=new B.yZ(4,"RTCSignalingStateHaveRemotePrAnswer")
D.RW=new B.yZ(5,"RTCSignalingStateClosed")
D.bb9=new B.W2(0,0,0)
D.xk=new B.agr(0,"RTCVideoViewObjectFitContain")
D.RX=new B.agr(1,"RTCVideoViewObjectFitCover")
D.yB=new A.B(!0,C.aY,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bjL=new A.B(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ckU=null
$.cuq=!1
$.csC=1
$.d0g=A.X(["very-low",D.RT,"low",D.xj,"medium",D.RU,"high",D.RV],y.N,A.aA("yY"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d47","aAI",()=>new B.b_1())
x($,"d29","cm8",()=>C.d.q(A.aB(A.aB(A.aB(A.clN(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d9i","cDr",()=>A.X([D.RT,"very-low",D.xj,"low",D.RU,"medium",D.RV,"high"],A.aA("yY"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"xdNOSGg6tvdU6inH6sOXQbgdTgU=");