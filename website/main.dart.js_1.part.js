((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Iw:function Iw(){},XM:function XM(d){this.$ti=d},b5R:function b5R(d){this.a=d},b5S:function b5S(d,e){this.a=d
this.b=e},
cyw(d){var x
B.cd_()
if(d.length===0)return
x=A.c9(new B.cdQ(d))
self.window.addEventListener("beforeunload",x)
$.cly=new B.cdP(x)},
cd_(){var x=$.cly
if(x!=null)x.$0()
$.cly=null},
cdQ:function cdQ(d){this.a=d},
cdP:function cdP(d){this.a=d},
aD5(d){var x,w,v=new B.aD6(),u=J.O(d),t=u.h(d,"id")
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
return new B.aD4(t,x,w)},
cjT(d){var x,w,v,u=J.O(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kX(t,y.N,y.z):C.aZ
if(u.h(d,"cree_le")!=null)A.bE(J.m(u.h(d,"cree_le")))
return new B.Lz(s,x,w,v)},
cGT(d){var x,w,v,u,t,s,r=J.O(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahs
x=A.a([],y.t)
for(r=J.a9(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kX(s,u,t))}return new B.aan(x)},
czs(d){var x=J.O(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pe(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.atI(w,v)},
cWV(d){var x,w,v=J.O(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.atN(u,A.jd(w)?w:null,v)},
aD4:function aD4(d,e,f){this.a=d
this.c=e
this.w=f},
aD6:function aD6(){},
Lz:function Lz(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aan:function aan(d){this.a=d},
aAh(d){return B.cXY(d)},
cXY(d){var x=0,w=A.l(y.y),v
var $async$aAh=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aAh,w)},
cqm(d,e,f,g,h,i,j,k,l,m){return new B.xv(f,m,h,l,i,d,j,k,e,g,null)},
cvo(d,e,f,g,h,i,j,k,l,m,n){return new B.an6(e,g,f,d,n,k,j,i,h,l,m,null)},
cxp(d,e){var x=null
return new A.I(C.op,A.c(d.toUpperCase(),x,2,C.U,x,x,A.t(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a5,x,x),x)},
xv:function xv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a0u:function a0u(d,e){var _=this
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
bjW:function bjW(d){this.a=d},
bjV:function bjV(){},
bjK:function bjK(d){this.a=d},
bjL:function bjL(d){this.a=d},
bjJ:function bjJ(d){this.a=d},
bjM:function bjM(d){this.a=d},
bjN:function bjN(){},
bjO:function bjO(d){this.a=d},
bjI:function bjI(d,e){this.a=d
this.b=e},
bjP:function bjP(){},
bjQ:function bjQ(d){this.a=d},
bjm:function bjm(d){this.a=d},
bjp:function bjp(d){this.a=d},
bjq:function bjq(d){this.a=d},
bjr:function bjr(d){this.a=d},
bjo:function bjo(d){this.a=d},
bjs:function bjs(d){this.a=d},
bjt:function bjt(d){this.a=d},
bju:function bju(d){this.a=d},
bjn:function bjn(d,e){this.a=d
this.b=e},
bjv:function bjv(){},
bjw:function bjw(d){this.a=d},
bjS:function bjS(d){this.a=d},
bjT:function bjT(d){this.a=d},
bjl:function bjl(d){this.a=d},
bjG:function bjG(d){this.a=d},
bjH:function bjH(d){this.a=d},
bjD:function bjD(d,e){this.a=d
this.b=e},
bjE:function bjE(d){this.a=d},
bjF:function bjF(d){this.a=d},
bjR:function bjR(){},
bjh:function bjh(d,e){this.a=d
this.b=e},
bje:function bje(d,e){this.a=d
this.b=e},
bjf:function bjf(d){this.a=d},
bjg:function bjg(d,e){this.a=d
this.b=e},
bjk:function bjk(d){this.a=d},
bjd:function bjd(d){this.a=d},
bjb:function bjb(d){this.a=d},
bjc:function bjc(d,e){this.a=d
this.b=e},
bji:function bji(){},
bjj:function bjj(){},
bjy:function bjy(d){this.a=d},
bjz:function bjz(d){this.a=d},
bjA:function bjA(d){this.a=d},
bjB:function bjB(d){this.a=d},
bjx:function bjx(d){this.a=d},
bjC:function bjC(d){this.a=d},
bjU:function bjU(d){this.a=d},
an6:function an6(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_e:function a_e(d,e){this.c=d
this.a=e},
A2:function A2(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
O2:function O2(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
asn:function asn(d,e){var _=this
_.d=$
_.dk$=d
_.b1$=e
_.c=_.a=null},
bZC:function bZC(d,e){this.a=d
this.b=e},
a78:function a78(){},
d0e(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a9(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.d.bl(j,"video/"))m=C.d.bM(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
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
cyH(d){var x=new B.cej(),w=J.O(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ap(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cej:function cej(){},
b4w:function b4w(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b4y:function b4y(d){this.a=d},
b4z:function b4z(d){this.a=d},
b4A:function b4A(d){this.a=d},
b4x:function b4x(d){this.a=d},
aa3:function aa3(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aGr:function aGr(d){this.a=d},
aGs:function aGs(d){this.a=d},
cyW(d){var x=y.U,w=A.G(new A.ad(A.a(d.split(" "),y.s),new B.cf3(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gO(w),0).toUpperCase()
return(J.q(C.c.gO(w),0)+J.q(C.c.gaB(w),0)).toUpperCase()},
cf3:function cf3(){},
ae1:function ae1(){this.a=null},
b_c:function b_c(){},
pR:function pR(d,e,f){this.e=d
this.a=e
this.b=f},
aVo:function aVo(d){this.a=d},
aVp:function aVp(d){this.a=d},
cj7(d){var x=new B.aev(d)
x.aQ5(d)
return x},
aev:function aev(d){this.d=d
this.c=null},
aVl:function aVl(d){this.a=d},
aVm:function aVm(d){this.a=d},
aVn:function aVn(d){this.a=d},
TS:function TS(){},
aVa:function aVa(){},
aVb:function aVb(){},
aVc:function aVc(d){this.a=d},
aV9:function aV9(d){this.a=d},
cMr(d,e){var x=y.N
x=new B.agw(d,e,A.z(x,y.E),A.z(x,y.z))
x.aQf(d,e)
return x},
agw:function agw(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b_e:function b_e(d){this.a=d},
b_f:function b_f(d){this.a=d},
b_g:function b_g(d){this.a=d},
b_h:function b_h(d){this.a=d},
b_i:function b_i(d){this.a=d},
b_j:function b_j(d){this.a=d},
b_k:function b_k(d){this.a=d},
b_l:function b_l(d){this.a=d},
b_d:function b_d(d){this.a=d},
b_m:function b_m(d){this.a=d},
cMu(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aJ>"))
x=J.cx(x,new B.b_q(),y.W)
return A.G(x,!0,x.$ti.i("aD.E"))},
cMt(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aH(x,new B.b_p(w))
return w},
cMs(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aH(x,new B.b_o(w))
return w},
b_q:function b_q(){},
b_p:function b_p(d){this.a=d},
b_o:function b_o(d){this.a=d},
agy:function agy(d){this.a=d},
b_r:function b_r(){},
cjI:function cjI(d){this.a=d},
cZs(){return C.c.lh(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cfd())!==-1},
cfd:function cfd(){},
cte(){var x=A.a([],y.d),w=$.ctf
$.ctf=w+1
return new B.W4(w,x,D.bbk,$.ac())},
W4:function W4(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b_x:function b_x(d){this.a=d},
b_t:function b_t(d){this.a=d},
b_u:function b_u(d){this.a=d},
b_v:function b_v(d){this.a=d},
b_w:function b_w(){},
cjJ(d,e,f){return new B.W6(d,f,e,null)},
W6:function W6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
W7:function W7(){this.c=this.a=null},
b_y:function b_y(){},
b_A:function b_A(d){this.a=d},
b_z:function b_z(d){this.a=d},
cr4(d,e,f,g){var x,w={}
w.a=d
x=new B.acH(g.i("acH<0>"))
x.aPM(e,f,w,g)
return x},
acH:function acH(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aOl:function aOl(d,e){this.a=d
this.b=e},
aOk:function aOk(d){this.a=d},
a1g:function a1g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bnM:function bnM(){},
aj4:function aj4(d){this.b=this.a=$
this.$ti=d},
aj5:function aj5(){},
chN(d,e){return B.cFT(d,e)},
cFT(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$chN=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a2W("ws")&&!d.a2W("wss"))throw A.n(A.fw(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Ba(r,A.im(null,null,null,!1,y.D))
u=new A.aM($.aR,y.cF)
p=new A.bw(u,y.V)
if(J.r(r.readyState,1))p.de(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i5(new B.My("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qC(r,"open",!1,y.C).gO(0).br(0,new B.aFj(p,q),y.H)
t=y.C
s=y.H
new A.qC(r,"error",!1,t).gO(0).br(0,new B.aFk(p,q),s)
A.i6(r,"message",new B.aFl(q),!1,y.m)
new A.qC(r,"close",!1,t).gO(0).br(0,new B.aFm(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$chN,w)},
Ba:function Ba(d,e){this.a=d
this.b=e},
aFj:function aFj(d,e){this.a=d
this.b=e},
aFk:function aFk(d,e){this.a=d
this.b=e},
aFl:function aFl(d){this.a=d},
aFm:function aFm(d,e){this.a=d
this.b=e},
ckm(){return new B.Mx("Connection Closed")},
vW:function vW(){},
M0:function M0(d){this.a=d},
Hu:function Hu(d){this.a=d},
HU:function HU(d,e){this.a=d
this.b=e},
My:function My(d){this.a=d},
Mx:function Mx(d){this.a=d},
cFc(d){var x=null,w=$.aR,v=new B.aj4(y.Z),u=y.X,t=A.im(x,x,x,!0,u),s=A.im(x,x,x,!0,u)
v.a=B.cr4(new A.dc(s,A.y(s).i("dc<1>")),new A.Oz(t),!0,u)
v.b=B.cr4(new A.dc(t,A.y(t).i("dc<1>")),new A.Oz(s),!1,u)
v=new B.aBx(new A.bw(new A.aM(w,y.d4),y.w),v)
v.aPw(d)
return v},
aBx:function aBx(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aBB:function aBB(d){this.a=d},
aBy:function aBy(d){this.a=d},
aBz:function aBz(d){this.a=d},
aBA:function aBA(d,e){this.a=d
this.b=e},
aBC:function aBC(d){this.a=d},
axK:function axK(d,e){this.b=d
this.a=e},
akF:function akF(d){this.a=d},
cYY(d){switch(d){case"new":return D.bb7
case"checking":return D.bb8
case"connected":return D.bba
case"completed":return D.bb9
case"failed":return D.RR
case"disconnected":return D.bbc
case"closed":return D.RS
case"count":return D.bbb}return D.RS},
cYZ(d){switch(d){case"new":return D.RT
case"gathering":return D.bbd
case"complete":return D.bbe}return D.RT},
d0x(d){switch(d){case"stable":return D.bbf
case"have-local-offer":return D.bbg
case"have-local-pranswer":return D.bbi
case"have-remote-offer":return D.bbh
case"have-remote-pranswer":return D.bbj
case"closed":return D.S1}return D.S1},
d_U(d){switch(d){case"new":return D.RW
case"connecting":return D.RX
case"connected":return D.RY
case"closed":return D.xm
case"disconnected":return D.RV
case"failed":return D.RU}return D.xm},
czU(d){if(d==null)return null
return $.d0Y.h(0,d)},
z3:function z3(d,e){this.a=d
this.b=e},
W0:function W0(d,e){this.a=d
this.b=e},
z1:function z1(d,e){this.a=d
this.b=e},
oH:function oH(d,e){this.a=d
this.b=e},
agz:function agz(d,e){this.a=d
this.b=e},
z2:function z2(d,e){this.a=d
this.b=e},
b_b:function b_b(){},
TT:function TT(){},
JT:function JT(){},
aV8:function aV8(){},
KQ:function KQ(d,e,f){this.a=d
this.b=e
this.c=f},
W1:function W1(){},
cjH:function cjH(){},
agx:function agx(){},
KR:function KR(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
KP:function KP(d){this.b=d},
b_n:function b_n(d){this.d=d},
W2:function W2(){},
b_s:function b_s(){},
Ex:function Ex(d,e){this.a=d
this.b=e},
Yb:function Yb(d,e,f){this.a=d
this.b=e
this.d=f},
W3:function W3(d,e){this.b=d
this.c=e},
W5:function W5(d,e,f){this.a=d
this.b=e
this.c=f},
clV(){var x=0,w=A.l(y.H),v
var $async$clV=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$clV,w)},
ciJ(d){var x=0,w=A.l(y.y)
var $async$ciJ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.n("The is not a video track => "+d.l(0))
throw A.n("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$ciJ,w)},
aeP(d){var x=0,w=A.l(y.H),v
var $async$aeP=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.bat("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$aeP)
case 2:return A.j(null,w)}})
return A.k($async$aeP,w)},
aXh(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aXh=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kX(y.f.a(A.GT(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.a_6(0,u),$async$aXh)
case 5:case 4:v=A.dQ(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aXh,w)},
bat(d,e,f,g){return B.cPZ(d,e,f,g,f.i("0?"))},
cPZ(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bat=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.bas(),$async$bat)
case 3:v=D.No.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bat,w)},
bas(){var x=0,w=A.l(y.H),v,u
var $async$bas=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cv3?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.No.cj("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bas)
case 4:$.cv3=!0
case 3:return A.j(null,w)}})
return A.k($async$bas,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Iw.prototype={
F(d,e){this.a.F(0,e)},
e9(d,e){this.a.e9(d,e)},
am(d){return this.a.am(0)},
$ieJ:1}
B.XM.prototype={
ih(d){var x=A.cQ("subscription"),w=A.im(new B.b5R(x),null,null,!0,this.$ti.y[1])
x.b=d.iv(new B.b5S(this,w),w.gpG(w),w.gtU())
return new A.dc(w,A.y(w).i("dc<1>"))}}
B.aD4.prototype={}
B.Lz.prototype={}
B.aan.prototype={}
B.xv.prototype={
P(){return new B.a0u(A.ba(y.N),C.Y)}}
B.a0u.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b4w(B.cte(),B.cte())
p.d!==$&&A.aS()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.aa3(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aS()
p.e=v
x.ch=new B.bjW(p)
p.fy=!0
p.fx!==$&&A.aS()
p.fx=new B.ae1()
u=w.x
if(u!=null){t=$.jH()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jH()
t=p.r
s=w.e
q=w.d
u.byk(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.UB()
return}if(x.f)p.VU()
p.tk()},
VU(){var x=0,w=A.l(y.H),v,u=this,t
var $async$VU=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uw("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$VU)
case 3:case 1:return A.j(v,w)}})
return A.k($async$VU,w)},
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
w.d9()
if(x.fy)w.hE()
w=$.jH()
if(!(w.r&&w.a===x.r&&!x.y)){B.cd_()
w=x.d
w===$&&A.e()
w.hE()
w=x.e
w===$&&A.e()
w.Pb()}x.a5()},
UB(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$UB=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.an()
s.w=o.goO()
o=$.jH()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qg(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aL(o,0,!1).es(m)}B.cyw(s.r)
u=4
s.a.toString
o=$.an()
x=7
return A.d(o.bc("/messagerie/appels/"+s.r+"/signaux"),$async$UB)
case 7:r=e
for(o=J.a9(r),m=s.f;o.u();){q=o.gG(o)
p=B.cjT(q)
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
break}n.f=new B.bjK(s)
n.r=new B.bjL(s)
n.w=new B.bjM(s)
s.z=!0
if(o)s.k(new B.bjN())
s.dx=A.i4(C.cf,new B.bjO(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).di(s.gawn())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).di(new B.bjP())
s.cy=A.i4(C.ei,new B.bjQ(s))
s.yt()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$UB,w)},
aZE(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dj(C.ej,new B.bjm(this))},
tk(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tk=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$tk)
case 10:r=e
j=s.r=B.aD5(r).a
x=8
break
case 9:i=$.an()
x=11
return A.d(i.G_(j.c),$async$tk)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jH()
i.by2(j)
B.cyw(s.r)
if(s.a.f)i.a0G()
q=B.aD5(r)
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
p=j.a1A()
o=s.Lh()
x=12
return A.d(p,$async$tk)
case 12:n=e
m=B.cGT(n)
x=15
return A.d(o,$async$tk)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bjp(s))
x=16
return A.d(A.fT(C.oc,null,y.z),$async$tk)
case 16:if(s.c==null){x=1
break}s.mE(null)
x=1
break
case 14:s.aZE()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.x9(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tk)
case 17:j.f=new B.bjq(s)
j.r=new B.bjr(s)
j.w=new B.bjs(s)
if(s.c==null){x=1
break}s.k(new B.bjt(s))
i.bFj()
s.dx=A.i4(C.cf,new B.bju(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).di(s.gawn())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).di(new B.bjv())
s.a.toString
i=$.an()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.an()
j.a06(C.d.kH("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.i4(C.ei,new B.bjw(s))
s.yt()
u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
if(s.c==null){x=1
break}A.qN().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aFq(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cd?k.a:s.baq(g)
j.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mE(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tk,w)},
baq(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Lh(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Lh=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a7D(),$async$Lh)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.GZ(!1),$async$Lh)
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
return A.k($async$Lh,w)},
a7D(){var x=0,w=A.l(y.y),v,u=this
var $async$a7D=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aAh(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a7D,w)},
yt(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yt=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.an()
x=7
return A.d(p.bc("/messagerie/appels/"+s.r+"/signaux"),$async$yt)
case 7:r=e
for(p=J.a9(r);p.u();){q=p.gG(p)
s.awo(B.cjT(q))}u=2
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
return A.k($async$yt,w)},
awo(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Mh(d)
break
case"reponse":if(!t.a.f)return
v=B.czs(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a_5(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).br(0,new B.bjS(t),y.a).hu(new B.bjT(t))
break
case"candidat_ice":u=B.cWV(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.ZY(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.JO()
break
case"refuse":t.mE(A.b("Appel refus\xe9"))
break
case"annule":t.mE(A.b("Appel annul\xe9"))
break
case"termine":t.mE(A.b("Appel termin\xe9"))
break}},
JO(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$JO=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.r_(),$async$JO)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bjl(s))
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
return A.d(q.Fp(),$async$JO)
case 14:r=e
if(s.c!=null&&!s.y)s.Wc("offre",r)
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
return A.k($async$JO,w)},
Mh(d){return this.bjs(d)},
bjs(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Mh=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.czs(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.r_(),$async$Mh)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bjG(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bjH(s))
$.jH().aCF("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.Fq(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Mh)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Yg()
s.Wc("reponse",r)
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
return A.k($async$Mh,w)},
Yg(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Yg=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d9()
u.k(new B.bjD(u,!1))
t=$.jH()
t.bHF()
s=u.Q
t.agj(u.as,s)
B.clV()
case 1:return A.j(v,w)}})
return A.k($async$Yg,w)},
yn(d,e,f){return this.b0z(d,e,f)},
Wc(d,e){return this.yn(d,e,!0)},
b0z(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yn=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.an()
x=6
return A.d(s.aAz(t.r,e,d),$async$yn)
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
return A.k($async$yn,w)},
M6(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$M6=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.d9()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.an()
x=9
return A.d(q.PG(r,"termine"),$async$M6)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cd_()
$.jH().Sm()
r=s.c
if(r!=null)A.N(r,!1).bA()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$M6,w)},
atT(){var x=this
if(!x.x||x.y)return
$.jH().bJu()
x.k(new B.bjE(x))
$.aV.aZ$.push(new B.bjF(x))},
mE(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d9()
x=v.r
if(x.length!==0){v.a.toString
w=$.an()
w.PG(x,"termine").hu(new B.bjR())}if(d!=null&&v.c!=null)v.c.v(y.q).f.E(A.K(u,u,u,u,u,C.k,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.cd_()
$.jH().Sm()
x=v.c
if(x!=null)A.N(x,!1).bA()},
UK(){var x=0,w=A.l(y.H),v=this,u,t
var $async$UK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a6D(u),$async$UK)
case 2:if(v.c!=null)v.k(new B.bjh(v,u))
$.jH().agj(v.as,u)
return A.j(null,w)}})
return A.k($async$UK,w)},
UJ(){var x=0,w=A.l(y.H),v=this,u,t
var $async$UJ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.UC(!v.as),$async$UJ)
case 2:u=$.jH()
t=v.Q
u.agj(v.as,t)
return A.j(null,w)}})
return A.k($async$UJ,w)},
UC(d){return this.aSj(d)},
aSj(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$UC=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.Ig(d),$async$UC)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ae(o)
A.qN().$1("Appel : haut-parleur impossible : "+A.aFq(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bje(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$UC,w)},
Cf(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$Cf=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.EH(),$async$Cf)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.Ty(!0),$async$Cf)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bjf(u))
$.jH().aCE(!0)
u.Wc("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.Ty(q),$async$Cf)
case 7:if(u.c!=null)u.k(new B.bjg(u,q))
$.jH().aCE(q)
case 1:return A.j(v,w)}})
return A.k($async$Cf,w)},
J9(){var x=0,w=A.l(y.H),v=this,u
var $async$J9=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.a_f(),$async$J9)
case 2:return A.j(null,w)}})
return A.k($async$J9,w)},
avw(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jH()
if(w.x){u=A.b(v)
x=C.e.au(w.cx.a,1e6)
return u+" "+(C.d.b6(C.e.l(C.e.au(x,60)),2,"0")+":"+C.d.b6(C.e.l(C.e.a4(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
UL(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$UL=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.EH(),$async$UL)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bjk(u))
$.jH().aCF("video")
u.Wc("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$UL,w)},
IO(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$IO=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.TV(),$async$IO)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bT(s)?A.b("Statistiques indisponibles pour cet appel."):B.cyH(s)
t=u.c
t.toString
x=4
return A.d(A.bq(null,null,!0,null,new B.bjd(r),t,null,!0,y.H),$async$IO)
case 4:case 1:return A.j(v,w)}})
return A.k($async$IO,w)},
Jc(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Jc=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.EN(),$async$Jc)
case 5:if(u.c!=null)u.k(new B.bji())
x=1
break
case 4:x=6
return A.d(t.AS(),$async$Jc)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.v(y.q).f.E(A.K(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bjj())
case 1:return A.j(v,w)}})
return A.k($async$Jc,w)},
bdI(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,D.azs,u,u,new B.bjy(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.dw,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aC(x?D.awI:D.awD,C.h,u,u)
t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bjz(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.dw,u,u,u),u,u))}if(v.x){t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,D.azq,u,u,new B.bjA(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.dw,u,u,u),u,u))
t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,D.az9,u,u,new B.bjB(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.dw,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dU(D.tg,new B.bjC(t),x,!1,u,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qg(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e5(p,B.cjJ(o.e,!1,D.S2),C.w,!1,p,q.galQ(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bn(A.A(A.a([new B.O2(x,v,u,56,p),C.X,B.cxp(x,22),C.x,A.c(q.avw(),p,p,p,p,p,D.yE,p,p,p)],y.p),C.n,C.i,C.I),p,p)}x=A.a([A.yX(0,x)],y.p)
if(q.ch)x.push(A.eS(p,A.jl(A.Q(12),B.cjJ(o.d,!0,D.S2),C.aP),160,p,p,16,16,110))
if(q.ch)x.push(A.eS(p,new A.ah(36,36,A.aE(!1,D.azr,C.m,p,C.o,p,p,p,p,q.galQ(),p,A.cD(C.aho,p,p,p,p,C.S,C.cB,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eS(p,new B.a_e(q.gatS(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eS(24,B.cvo(q.ay,!0,v,o,q.galU(),q.galP(),q.galR(),q.galS(),q.gast(),q.gatw(),!0),p,p,0,0,p,p))
x=A.em(C.bo,x,C.k,C.bi,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eS(p,A.ox(B.cjJ(o.e,!1,D.xo),0),1,p,0,p,0,1))
if(q.x)v.push(A.eS(p,new B.a_e(q.gatS(),p),p,p,16,p,16,p))
o=B.cxp(q.a.e,24)
u=A.c(q.avw(),p,p,p,p,p,D.yE,C.a5,p,p)
t=q.a
s=t.e
t=t.r
t=A.Z(A.bn(new B.O2(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.X,o,C.x,new A.I(C.op,u,p),t,B.cvo(q.ay,!1,r,s,q.galU(),q.galP(),q.galR(),q.galS(),q.gast(),q.gatw(),q.x),C.X],x),C.n,C.i,C.l))
v=A.em(C.bo,v,C.k,C.bi,p)
o=v}return A.VK(w,A.dz(p,C.j,A.eG(!0,o,C.S,!0),p,p,p),new B.bjU(q),y.K)}}
B.an6.prototype={
A(d){var x,w,v=this,u=null,t=A.Q(28),s=A.Z(new B.A2(C.uV,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awJ:D.awK,q=A.b("Appel vid\xe9o")
r=A.Z(new B.A2(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awv:D.awu
w=y.p
q=A.W(A.a([s,r,A.Z(new B.A2(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.i,C.l,u,u)
x=A.b("Plus")
return A.V(u,A.A(A.a([q,C.X,A.W(A.a([A.Z(new B.A2(C.E9,!1,x,v.r?v.Q:u,u,u),1),A.Z(new B.A2(D.E5,!1,A.b("Terminer"),v.as,C.bU,u),1),D.atg],w),C.n,C.i,C.l,u,u)],w),C.n,C.i,C.I),C.m,u,u,new A.Y(D.tg,u,u,t,u,u,C.A),u,u,u,C.De,D.anh,u,u,u)}}
B.a_e.prototype={
A(d){var x=null
return A.A(A.a([new A.ah(48,48,A.aE(!1,D.az8,C.m,x,C.o,x,x,x,x,this.c,x,A.cD(C.lg,x,x,x,x,C.S,C.cB,x,x)),x),C.a0,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.VP,x,x,x)],y.p),C.n,C.i,C.I)}}
B.A2.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.lg
if(!r)x=C.h
else x=u.d?C.j:C.h
r=u.f
w=r==null?0.4:1
v=A.cD(s,t,t,t,t,C.S,C.cB,t,t)
return A.ox(A.A(A.a([new A.ah(72,72,A.aE(!1,A.aC(u.c,x,t,30),C.m,t,C.o,t,t,t,t,r,t,v),t),C.x,A.c(u.e,t,t,t,t,t,D.bjZ,C.a5,t,t)],y.p),C.n,C.i,C.I),w)}}
B.O2.prototype={
P(){return new B.asn(null,null)}}
B.asn.prototype={
W(){var x,w=this
w.a0()
x=A.cm(null,A.cL(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.S3(0,!0)
w.d!==$&&A.aS()
w.d=x},
aY(d){var x,w
this.bb(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cL(0,0,x?1100:2400,0)
w.S3(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aOB()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iy(v,x,v,v,t):A.iy(C.r,v,A.c(B.cyW(u.c),v,v,v,v,v,A.t(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ah(r,r,A.hR(q,new B.bZC(w,s),u),v)}}
B.a78.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.T(0,x.gep())
x.b1$=null
x.a5()},
bL(){this.cm()
this.cb()
this.eq()}}
B.b4w.prototype={
GZ(d){return this.bHm(!1)},
bHm(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$GZ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iL(0),$async$GZ)
case 3:$.aAU()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.TS().Bp(0,A.X(["audio",r,"video",!1],s,y.z)),$async$GZ)
case 4:q=f
u.b=q
t.sBC(0,q)
case 1:return A.j(v,w)}})
return A.k($async$GZ,w)},
x9(d,e){return this.bIc(d,!1)},
bIc(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$x9=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iL(0),$async$x9)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.GZ(!1),$async$x9)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aAU().aej(d,A.z(y.N,y.z)),$async$x9)
case 6:t=v.a=g
s=u.I3(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.ZV(0,p,u),$async$x9)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.d(v.DL(),$async$x9)
case 11:t.e=new B.b4y(v)
t.Q=new B.b4z(v)
t.d=new B.b4A(v)
return A.j(null,w)}})
return A.k($async$x9,w)},
aZr(d){var x,w,v,u=this
u.c=d
x=d.qg(0)
w=x.length!==0?C.c.gO(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBC(0,d)
u.J2()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBC(0,d)
v=u.r
if(v!=null)v.$0()}}},
J2(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$J2=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.T2(0)
if(m==null)m=C.a8
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aXh(n,s),$async$J2)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ae(l)
A.qN().$1("Appel : volume distant impossible : "+A.aFq(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$J2,w)},
DL(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$DL=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cMu(o)
m=B.cMt(o)
B.cMs(o)
r=new B.b_n(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.Ik(r),$async$DL)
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
return A.k($async$DL,w)},
Fp(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Fp=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a0k(0),$async$Fp)
case 3:t=e
x=4
return A.d(s.Ii(0,t),$async$Fp)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fp,w)},
Fq(d){return this.bxd(d)},
bxd(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Fq=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.Il(0,new B.Ex(d.h(0,"sdp"),d.h(0,"type"))),$async$Fq)
case 3:x=4
return A.d(s.a0h(0),$async$Fq)
case 4:t=f
x=5
return A.d(s.Ii(0,t),$async$Fq)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fq,w)},
a_5(d){return this.bsK(d)},
bsK(d){var x=0,w=A.l(y.H),v=this,u
var $async$a_5=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.n(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.Il(0,new B.Ex(d.h(0,"sdp"),d.h(0,"type"))),$async$a_5)
case 2:return A.j(null,w)}})
return A.k($async$a_5,w)},
ZY(d){return this.bsq(d)},
bsq(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$ZY=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.ZP(new B.KQ(A.ak(d.h(0,"candidate")),A.ak(d.h(0,"sdpMid")),A.ef(d.h(0,"sdpMLineIndex")))),$async$ZY)
case 3:case 1:return A.j(v,w)}})
return A.k($async$ZY,w)},
a6D(d){return this.aIt(d)},
aIt(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6D=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.T2(0)
if(r==null)r=C.a8
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slT(0,t)
return A.j(null,w)}})
return A.k($async$a6D,w)},
Ig(d){return this.aIi(d)},
aIi(d){var x=0,w=A.l(y.H),v=this
var $async$Ig=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.aeP(d),$async$Ig)
case 2:v.CW=d
x=3
return A.d(v.J2(),$async$Ig)
case 3:return A.j(null,w)}})
return A.k($async$Ig,w)},
Ty(d){return this.aI9(d)},
aI9(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$Ty=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qg(0)
if(s==null)s=C.a8
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slT(0,d)
return A.j(null,w)}})
return A.k($async$Ty,w)},
a_f(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a_f=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qg(0)
if(s==null)s=D.Hn
if(s.length===0){x=1
break}x=3
return A.d(B.ciJ(C.c.gO(s)),$async$a_f)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a_f,w)},
r_(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r_=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qg(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aAU()
m=y.N
l=y.S
x=7
return A.d(new B.TS().Bp(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r_)
case 7:r=a2
q=J.coe(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.fb(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dQ(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.d0(m,y.H),$async$r_)
case 8:s.d.sBC(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cEp(e,p,m),$async$r_)
case 9:o=a2
s.as=o
x=10
return A.d(s.DL(),$async$r_)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cod(m)
if(m==null)m=C.a8
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a8p(n)
if(!i.b(g)){f=new A.aM($.aR,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$r_)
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
return A.k($async$r_,w)},
EH(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$EH=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.r_(),$async$EH)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.Fp(),$async$EH)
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
return A.k($async$EH,w)},
AS(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AS=A.h(function(a2,a3){if(a2===1){t=a3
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
$.aAU()
x=7
return A.d(new B.TS().HR(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AS)
case 7:q=a3
p=J.coe(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.fb(p)
l=s.b
k=l==null?null:l.qg(0)
n=k==null?D.Hn:k
s.ax=J.av(n)!==0?J.fb(n):null
x=8
return A.d(r.a4S(o),$async$AS)
case 8:s.at=q
s.ay=!0
s.d.sBC(0,q)
x=9
return A.d(s.DL(),$async$AS)
case 9:o.c=new B.b4x(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cod(l)
if(l==null)l=C.a8
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a8p(m)
if(!g.b(e)){d=new A.aM($.aR,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$AS)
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
return A.k($async$AS,w)},
EN(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$EN=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a4S(q),$async$EN)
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
o=o==null?null:o.I3(0)
if(o==null)o=C.a8
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a8p(p)
if(!k.b(i)){h=new A.aM($.aR,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$EN)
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
s.d.sBC(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$EN,w)},
TV(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$TV=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aZ
x=1
break}u=4
x=7
return A.d(J.cEO(o),$async$TV)
case 7:r=e
q=B.d0e(r,s.Q)
s.Q=q
A.qN().$1("Appel : statistiques : "+B.cyH(q))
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
return A.k($async$TV,w)},
hE(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hE=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.I3(0)
if(p==null)p=C.a8
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a8p(r)
if(!m.b(k)){j=new A.aM($.aR,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hE)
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
return A.d(B.aeP(!1),$async$hE)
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
p=p==null?null:p.am(0)
x=20
return A.d(y.x.b(p)?p:A.d0(p,y.H),$async$hE)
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
p=p==null?null:p.I3(0)
if(p==null)p=C.a8
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a8p(q)
if(!m.b(k)){j=new A.aM($.aR,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hE)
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
return A.d(s.d.m(),$async$hE)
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
return A.d(s.e.m(),$async$hE)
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
return A.k($async$hE,w)}}
B.aa3.prototype={
gbve(){return this.b!=null&&!this.e},
a06(d,e){return this.bvf(d,e)},
bvf(d,e){var x=0,w=A.l(y.H),v=this
var $async$a06=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.J1(),$async$a06)
case 2:return A.j(null,w)}})
return A.k($async$a06,w)},
J1(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$J1=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cFc(B.chN(A.cs(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$J1)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkQ().a.F(0,C.af.eY(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dc(o,A.y(o).i("dc<1>")).bw(s.gbix(),!0,s.gbgw(),new B.aGr(s))
u=2
x=6
break
case 4:u=3
m=t
s.aaY()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$J1,w)},
biy(d){var x,w,v,u
try{x=C.af.cX(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cjT(w))}catch(u){}},
aaY(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aOa[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dj(A.cL(0,0,0,x),new B.aGs(w))},
Pb(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Pb=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$Pb)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkQ().am(0)
x=7
return A.d(y._.b(s)?s:A.d0(s,y.z),$async$Pb)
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
return A.k($async$Pb,w)}}
B.ae1.prototype={
uw(d){return this.bEp(d)},
bEp(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uw=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.Q_():r).aV(0),$async$uw)
case 6:r=t.a
r.toString
x=7
return A.d(r.xI(A.wW(A.cs("asset:///"+d,0,null),null,null),null,!0),$async$uw)
case 7:x=8
return A.d(t.a.jI(C.MU),$async$uw)
case 8:x=9
return A.d(t.a.j_(1),$async$uw)
case 9:x=10
return A.d(t.a.en(0),$async$uw)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ae(p)
A.qN().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uw,w)},
d9(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$d9=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aV(0)
x=6
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$d9)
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
return A.k($async$d9,w)},
hE(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hE=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.d0(s,y.H),$async$hE)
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
return A.k($async$hE,w)}}
B.b_c.prototype={
aej(d,e){return this.bwN(d,e)},
bwN(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$aej=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hZ(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cc(t)))
t=J.m(s)
v=B.cMr(C.df.gnE().bx(new A.fy(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aej,w)}}
B.pR.prototype={
T2(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aJ>"))
J.fZ(w,new B.aVo(x))
return x},
qg(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aJ>"))
J.fZ(w,new B.aVp(x))
return x},
I3(d){var x=A.G(this.T2(0),!0,y.G)
C.c.t(x,this.qg(0))
return x}}
B.aev.prototype={
aQ5(d){var x=this,w=x.d
w.addEventListener("ended",A.c9(new B.aVl(x)))
w.addEventListener("mute",A.c9(new B.aVm(x)))
w.addEventListener("unmute",A.c9(new B.aVn(x)))},
slT(d,e){this.d.enabled=e},
a_6(d,e){return this.bsN(0,e)},
bsN(d,e){var x=0,w=A.l(y.H),v=this
var $async$a_6=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dK(v.d.applyConstraints(y.m.a(A.cc(e))),y.X),$async$a_6)
case 2:return A.j(null,w)}})
return A.k($async$a_6,w)},
aV(d){var x=0,w=A.l(y.H),v=this
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aV,w)}}
B.TS.prototype={
Bp(d,e){return this.aHj(0,e)},
aHj(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Bp=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cZs())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hj(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aVa())
e.ce(0,"audio",new B.aVb())}catch(a0){A.qM("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eZ(e.h(0,"audio"),i,i).af(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fZ(s,new B.aVc(r))
J.hj(e.h(0,"audio"),"optional")
J.nR(e.h(0,"audio"),r)}}catch(a0){q=A.ae(a0)
p=A.bC(a0)
A.qM("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cc(e)
x=10
return A.d(A.dK(o.getUserMedia(h.a(n)),h),$async$Bp)
case 10:m=a2
i=m
h=i.id
v=new B.pR(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dK(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$Bp)
case 11:l=a2
h=l
g=h.id
v=new B.pR(h,g,"local")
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
return A.k($async$Bp,w)},
HR(d){return this.aGI(d)},
aGI(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$HR=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cc(d)
n=y.m
x=10
return A.d(A.dK(s.getDisplayMedia(n.a(r)),n),$async$HR)
case 10:q=f
n=q
m=n.id
v=new B.pR(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cc(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dK(n.getUserMedia({video:m,audio:l}),y.m),$async$HR)
case 11:p=f
l=p
m=l.id
v=new B.pR(l,m,"local")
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
return A.k($async$HR,w)}}
B.agw.prototype={
aQf(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c9(new B.b_e(x)))
w.addEventListener("icecandidate",A.c9(new B.b_f(x)))
w.addEventListener("iceconnectionstatechange",A.c9(new B.b_g(x)))
w.onicegatheringstatechange=A.c9(new B.b_h(x))
w.addEventListener("signalingstatechange",A.c9(new B.b_i(x)))
if(!$.cmN())w.addEventListener("connectionstatechange",A.c9(new B.b_j(x)))
w.addEventListener("negotiationneeded",A.c9(new B.b_k(x)))
w.addEventListener("track",A.c9(new B.b_l(x)))},
a0k(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a0k=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dK(s.createOffer(y.m.a(A.cc(A.z(y.N,y.z)))),y.A),$async$a0k)
case 3:t=f
v=new B.Ex(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0k,w)},
a0h(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a0h=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dK(s.createAnswer(y.m.a(A.cc(A.z(y.N,y.z)))),y.A),$async$a0h)
case 3:t=f
v=new B.Ex(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0h,w)},
Ii(d,e){return this.aIn(0,e)},
aIn(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Ii=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dK(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Ii)
case 2:return A.j(null,w)}})
return A.k($async$Ii,w)},
Il(d,e){return this.aID(0,e)},
aID(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Il=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dK(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Il)
case 2:return A.j(null,w)}})
return A.k($async$Il,w)},
ZP(d){return this.brY(d)},
brY(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$ZP=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dK(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$ZP)
case 2:return A.j(null,w)}})
return A.k($async$ZP,w)},
Te(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Te=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dK(r.getStats(),y.m),$async$Te)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a7x(new B.b_m(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Te,w)},
am(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$am=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dQ(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$am,w)},
ZV(d,e,f){return this.bsk(0,e,f)},
bsk(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$ZV=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.agy(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ZV,w)}}
B.agy.prototype={
a4S(d){return this.bJY(d)},
bJY(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a4S=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ae(q)
if(y.L.b(s)){t=s
throw A.n("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.j(null,w)}})
return A.k($async$a4S,w)},
Ik(d){return this.aIv(d)},
aIv(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ik=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ab<1,at<o,@>>")
n=A.cc(A.G(new A.ab(o,new B.b_r(),n),!0,n.i("aD.E")))
o=n==null?A.cc([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dK(p.setParameters(r),y.X),$async$Ik)
case 7:x=8
return A.d(A.dQ(!0,y.y),$async$Ik)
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
return A.k($async$Ik,w)}}
B.cjI.prototype={
aV(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ae(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.n("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aV,w)}}
B.W4.prototype={
saCT(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Ge()
if(x!=null)x.style.objectFit=e},
awv(){var x=this,w=x.Ge(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.azv(u,x.z!=null,0,t))},
sBC(d,e){var x,w,v,u,t=this
if(e==null){x=t.Ge()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qg(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a9(y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aJ>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.T2(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a9(y.l.b(x)?x:new A.dh(x,A.a_(x).i("dh<1,aJ>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b0t()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Ge()
if(u!=null){u.srcObject=t.x
x=t.Ge()
x.toString
t.alx(x)}t.sp(0,t.a.bvK(t.z!=null))},
b0t(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Ge(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.Ge()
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
iL(d){var x=0,w=A.l(y.H),v=this
var $async$iL=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.Pl()
$.tL().xe("RTCVideoRenderer-"+v.Q,new B.b_x(v),!0)
return A.j(null,w)}})
return A.k($async$iL,w)},
alx(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.W6.prototype={
P(){return new B.W7()}}
B.W7.prototype={
W(){var x,w,v=this
v.a0()
v.a.c.ac(0,v.gbce())
x=v.a
w=x.c
w.as=x.e
w.saCT(0,x.d===D.xo?"contain":"cover")},
bcf(){if(this.c!=null)this.k(new B.b_y())},
m(){if(this.c!=null)this.a5()},
aY(d){var x,w
this.bb(d)
A.dj(A.cL(0,0,10,0),new B.b_A(this))
x=this.a
w=x.c
w.saCT(0,x.d===D.xo?"contain":"cover")},
A(d){return new A.hp(new B.b_z(this),null)}}
B.acH.prototype={
aPM(d,e,f,g){var x=this,w=$.aR
x.a!==$&&A.aS()
x.a=new B.a1g(d,x,new A.bw(new A.aM(w,y.c),y.u),e)
if(f.a.gj8())f.a=new B.XM(g.i("@<0>").aW(g).i("XM<1,2>")).ih(f.a)
w=A.im(null,new B.aOl(f,x),null,!0,g)
x.b!==$&&A.aS()
x.b=w},
asj(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a1g.prototype={
F(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
e9(d,e){if(this.e)throw A.n(A.aq("Cannot add event after closing."))
if(this.d)return
this.b3r(d,e)},
hr(d){return this.e9(d,null)},
b3r(d,e){var x=this
if(x.w){x.a.a.e9(d,e)
return}x.c.ks(d,e)
x.ask()
x.b.asj()
x.a.a.am(0).hu(new B.bnM())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.asj()
x.c.de(0,x.a.a.am(0))}return x.c.a},
ask(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dw(0)
return},
$ieJ:1}
B.aj4.prototype={}
B.aj5.prototype={}
B.Ba.prototype={
amY(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.HU(d,e))
x.am(0)},
ajd(d){var x
if((this.b.b&4)!==0)throw A.n(B.ckm())
x=A.cc(d)
x.toString
this.a.send(x)},
zJ(d,e,f){return this.buS(0,e,f)},
buS(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$zJ=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.n(B.ckm())
u.am(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$zJ,w)},
$ickl:1}
B.vW.prototype={}
B.M0.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.M0&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.Hu.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Hu&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hx(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.HU.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.HU&&e.a===this.a&&e.b===this.b},
gH(d){return A.hx([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.My.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibJ:1}
B.Mx.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aBx.prototype={
gkQ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.axK(w,x)}return v},
aPw(d){d.iU(0,new B.aBB(this),new B.aBC(this),y.a)}}
B.axK.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aKD(0)}}
B.akF.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibJ:1}
B.z3.prototype={
K(){return"RTCSignalingState."+this.b}}
B.W0.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.z1.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oH.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.agz.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.z2.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b_b.prototype={}
B.TT.prototype={}
B.JT.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aV8.prototype={}
B.KQ.prototype={}
B.W1.prototype={}
B.cjH.prototype={}
B.agx.prototype={}
B.KR.prototype={}
B.KP.prototype={}
B.b_n.prototype={}
B.W2.prototype={}
B.b_s.prototype={}
B.Ex.prototype={}
B.Yb.prototype={}
B.W3.prototype={}
B.W5.prototype={
azv(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.W5(x,w,v)},
bvK(d){return this.azv(null,d,null,null)},
l(d){var x=this
return A.ai(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ay<~>()","~()","~(Lz)","bX(KQ)","bX(W3)","bX(oH)","~(@)","pR(@)","KP(aJ)","at<o,@>(KR)","bX(ckl)","~(vW)"])
B.b5R.prototype={
$0(){return J.cEs(this.a.bn())},
$S:1}
B.b5S.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ae(v)
if(y.i.b(u)){x=u
w=A.bC(v)
this.b.e9(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cdQ.prototype={
$1(d){var x,w,v,u=$.an().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.af.eY(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cdP.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aD6.prototype={
$1(d){if(d==null)return null
return A.bE(J.m(d))},
$S:110}
B.bjW.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjV())},
$S:0}
B.bjV.prototype={
$0(){},
$S:0}
B.bjK.prototype={
$1(d){this.a.yn("candidat_ice",d,!1)},
$S:169}
B.bjL.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjJ(x))},
$S:0}
B.bjJ.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bjM.prototype={
$0(){this.a.mE(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjN.prototype={
$0(){},
$S:0}
B.bjO.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bjI(x,w))},
$S:32}
B.bjI.prototype={
$0(){return this.a.cx=new A.aL(Date.now(),0,!1).es(this.b)},
$S:0}
B.bjP.prototype={
$1(d){},
$S:210}
B.bjQ.prototype={
$1(d){this.a.yt()},
$S:32}
B.bjm.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yn("annule",C.aZ,!1)
x.mE(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bjp.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bjq.prototype={
$1(d){this.a.yn("candidat_ice",d,!1)},
$S:169}
B.bjr.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bjo(x))},
$S:0}
B.bjo.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bjs.prototype={
$0(){this.a.mE(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bjt.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bju.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bjn(x,w))},
$S:32}
B.bjn.prototype={
$0(){return this.a.cx=new A.aL(Date.now(),0,!1).es(this.b)},
$S:0}
B.bjv.prototype={
$1(d){},
$S:210}
B.bjw.prototype={
$1(d){this.a.yt()},
$S:32}
B.bjS.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Yg()},
$S:35}
B.bjT.prototype={
$1(d){this.a.mE(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bjl.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjG.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bjH.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bjD.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aL(Date.now(),0,!1)
x.cx=C.Y},
$S:0}
B.bjE.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bjF.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bA()},
$S:9}
B.bjR.prototype={
$1(d){return A.z(y.N,y.z)},
$S:202}
B.bjh.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bje.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bjf.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bjg.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bjk.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bjd.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.dw,x,x,x),v=this.a,u=A.cU(A.c(v,x,x,x,x,x,C.dw,x,x,x),x,C.w,x,x,x,C.H)
return A.bB(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bjb(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bjc(v,d),x,x)],y.p),D.tg,u,x,w)},
$S:8}
B.bjb.prototype={
$0(){return A.N(this.a,!1).bA()},
$S:0}
B.bjc.prototype={
$0(){var x,w,v=null
A.xf(new A.r2(this.a))
x=this.b
A.N(x,!1).bA()
w=A.b("Statistiques copi\xe9es.")
x.v(y.q).f.E(A.K(v,v,v,v,v,C.k,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bji.prototype={
$0(){},
$S:0}
B.bjj.prototype={
$0(){},
$S:0}
B.bjy.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.J9()},
$S:0}
B.bjz.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.Jc()},
$S:0}
B.bjA.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bA()
x.IO()},
$S:0}
B.bjB.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).QW().br(0,new B.bjx(x),y.H)},
$S:0}
B.bjx.prototype={
$1(d){return this.a.atT()},
$S:6}
B.bjC.prototype={
$1(d){return A.eG(!0,A.A(this.a,C.n,C.i,C.I),C.S,!0)},
$S:77}
B.bjU.prototype={
$2(d,e){if(!d)this.a.M6()},
$S:185}
B.bZC.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cuA(A.V(u,u,C.m,u,u,new A.Y(u,u,A.bf(C.r.aI(t*(1-s)),C.z,3),u,u,u,C.aN),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.m,u,u,new A.Y(u,u,A.bf(C.r,C.z,2),u,u,u,C.aN),u,w,u,u,u,u,u,w)
e.toString
return A.em(C.a3,A.a([s,w,e],y.p),C.k,C.bi,u)},
$S:1223}
B.cej.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.f.aF(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1224}
B.b4y.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b4z.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gO(x):null
if(w!=null)this.a.aZr(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b4A.prototype={
$1(d){var x
if(d===D.RR){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b4x.prototype={
$0(){var x=this.a
if(x.ay){x.EN()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aGr.prototype={
$1(d){return this.a.aaY()},
$S:24}
B.aGs.prototype={
$0(){var x=this.a
if(!x.e)x.J1()},
$S:0}
B.cf3.prototype={
$1(d){return d.length!==0},
$S:5}
B.aVo.prototype={
$1(d){return this.a.push(B.cj7(d))},
$S:24}
B.aVp.prototype={
$1(d){return this.a.push(B.cj7(d))},
$S:24}
B.aVl.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aVm.prototype={
$1(d){},
$S:27}
B.aVn.prototype={
$1(d){},
$S:27}
B.aVa.prototype={
$0(){return!1},
$S:38}
B.aVb.prototype={
$0(){return!1},
$S:38}
B.aVc.prototype={
$1(d){J.fZ(d,new B.aV9(this.a))},
$S:169}
B.aV9.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.b_e.prototype={
$1(d){},
$S:27}
B.b_f.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.KQ(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.b_g.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cYY(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cmN())switch(w.cx.a){case 0:w.cy=D.RW
break
case 1:w.cy=D.RX
break
case 3:w.cy=D.RY
break
case 5:w.cy=D.RU
break
case 6:w.cy=D.RV
break
case 7:w.cy=D.xm
break
default:break}},
$S:34}
B.b_h.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cYZ(w.iceGatheringState)},
$S:34}
B.b_i.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d0x(w.signalingState)},
$S:34}
B.b_j.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d_U(w.connectionState)},
$S:34}
B.b_k.prototype={
$1(d){},
$S:34}
B.b_l.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cj7(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dh(w,A.a_(w).i("dh<1,aJ>"))
v=J.cx(w,new B.b_d(v),y.h)
u.$1(new B.W3(A.G(v,!0,v.$ti.i("aD.E")),x))}},
$S:27}
B.b_d.prototype={
$1(d){return new B.pR(d,d.id,this.a.as)},
$S:z+7}
B.b_m.prototype={
$2(d,e){var x,w,v=y.M.a(A.GT(d)),u=A.z(y.N,y.z)
for(x=v.gdz(v),x=x.ga1(x);x.u();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Yb(d.id,d.type,u))},
$S:1225}
B.b_q.prototype={
$1(d){var x,w="id",v=y.f.a(A.GT(d)),u=J.dt(v)
if(u.af(v,w))u.j(v,w,C.f.D(A.i8(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.KP(x)},
$S:z+8}
B.b_p.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.GT(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bA(j)
x=d.maxFramerate
x=x==null?o:A.bA(x)
w=d.minBitrate
w=w==null?o:A.bA(w)
v=d.numTemporalLayers
v=v==null?o:A.bA(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bA(t)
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
k=B.czU(p.h(0,"priority"))
l=k==null?D.xn:k
this.a.push(new B.KR(q,r,s,u,t,v,w,x,j,l,B.czU(p.h(0,"networkPriority"))))},
$S:24}
B.b_o.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bA(v)
u=d.parameters
u=u==null?s:A.GT(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.agx())},
$S:24}
B.b_r.prototype={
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
x=$.cE6()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cfd.prototype={
$1(d){return J.ib(self.window.navigator.userAgent,A.bM(d,!1,!1))},
$S:5}
B.b_x.prototype={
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
x.alx(t)
v=y.bU.c
w.push(A.i6(t,"canplay",new B.b_t(x),!1,v))
w.push(A.i6(t,"resize",new B.b_u(x),!1,v))
w.push(A.i6(t,"error",new B.b_v(t),!1,v))
w.push(A.i6(t,"ended",new B.b_w(),!1,v))
return t},
$S:160}
B.b_t.prototype={
$1(d){this.a.awv()},
$S:24}
B.b_u.prototype={
$1(d){this.a.awv()},
$S:24}
B.b_v.prototype={
$1(d){var x,w,v=this.a.error
A.qM("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.MY.h(0,A.aB(v,"code"))
x.toString
w=!J.r(A.aB(v,"message"),"")?A.aB(v,"message"):"No further diagnostic information can be determined or provided."
throw A.n(A.oB(x,C.MX.h(0,A.aB(v,"code")),w,null))},
$S:23}
B.b_w.prototype={
$1(d){},
$S:24}
B.b_y.prototype={
$0(){},
$S:0}
B.b_A.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b_z.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aPc("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.bn(A.V(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1226}
B.aOl.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iv(w.glJ(w),new B.aOk(v),w.gtU())},
$S:0}
B.aOk.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.ask()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bnM.prototype={
$1(d){},
$S:25}
B.aFj.prototype={
$1(d){this.a.de(0,this.b)},
$S:27}
B.aFk.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i5(new B.My("Failed to connect WebSocket"))
else this.b.amY(1006,"error")},
$S:27}
B.aFl.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cQ("data")
if(typeof x==="string")w.b=new B.M0(A.bO(x))
else if(typeof x==="object"&&A.crE(y.m.a(x),"ArrayBuffer"))w.b=new B.Hu(A.K2(y.R.a(x),0,null))
else throw A.n(A.aq("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bn())},
$S:23}
B.aFm.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.de(0,this.b)
this.b.amY(d.code,d.reason)},
$S:27}
B.aBB.prototype={
$1(d){var x=d.b,w=this.a
new A.dc(x,A.y(x).i("dc<1>")).di(new B.aBy(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dc(x,A.y(x).i("dc<1>")).bEL(new B.aBz(d),new B.aBA(w,d))
w.f.dw(0)},
$S:z+10}
B.aBy.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.M0
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.Hu
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.HU){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.aBz.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.ckm())
s=A.cc(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ajd(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ajd(new Uint8Array(A.bH(u)))
break $label1$1}t=A.b7("Cannot send "+J.aO(d).l(0))
throw A.n(t)}}catch(r){if(!(A.ae(r) instanceof B.Mx))throw r}},
$S:18}
B.aBA.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zJ(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ae(q) instanceof B.Mx))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aBC.prototype={
$1(d){var x,w=d instanceof A.YZ?d:new B.akF(J.m(d)),v=this.a
v.f.i5(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hr(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:34};(function aliases(){var x=B.Iw.prototype
x.aKD=x.am
x=B.a78.prototype
x.aOB=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a0u.prototype,"gawn","awo",2)
w(v,"gatw","M6",0)
w(v,"gatS","atT",1)
w(v,"galS","UK",0)
w(v,"galR","UJ",0)
w(v,"galP","Cf",0)
w(v,"galQ","J9",0)
w(v,"galU","UL",0)
w(v,"gast","bdI",1)
x(v=B.aa3.prototype,"gbix","biy",6)
w(v,"gbgw","aaY",1)
w(B.W4.prototype,"gdO","m",0)
w(B.W7.prototype,"gbce","bcf",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.af,[B.Iw,B.aD4,B.Lz,B.aan,B.b4w,B.aa3,B.ae1,B.b_b,B.TT,B.JT,B.aV8,B.W1,B.W2,B.b_s,B.aj5,B.a1g,B.aj4,B.Ba,B.vW,B.My,B.akF,B.KQ,B.cjH,B.agx,B.KR,B.KP,B.b_n,B.Ex,B.Yb,B.W3,B.W5])
v(B.XM,A.he)
w(A.Bl,[B.b5R,B.cdP,B.bjW,B.bjV,B.bjL,B.bjJ,B.bjM,B.bjN,B.bjI,B.bjm,B.bjp,B.bjr,B.bjo,B.bjs,B.bjt,B.bjn,B.bjl,B.bjG,B.bjH,B.bjD,B.bjE,B.bjh,B.bje,B.bjf,B.bjg,B.bjk,B.bjb,B.bjc,B.bji,B.bjj,B.bjy,B.bjz,B.bjA,B.bjB,B.b4x,B.aGs,B.aVa,B.aVb,B.b_y,B.b_A,B.aOl,B.aOk,B.aBA])
w(A.r3,[B.b5S,B.cdQ,B.aD6,B.bjK,B.bjO,B.bjP,B.bjQ,B.bjq,B.bju,B.bjv,B.bjw,B.bjS,B.bjT,B.bjF,B.bjR,B.bjd,B.bjx,B.bjC,B.cej,B.b4y,B.b4z,B.b4A,B.aGr,B.cf3,B.aVo,B.aVp,B.aVl,B.aVm,B.aVn,B.aVc,B.b_e,B.b_f,B.b_g,B.b_h,B.b_i,B.b_j,B.b_k,B.b_l,B.b_d,B.b_q,B.b_p,B.b_o,B.b_r,B.cfd,B.b_x,B.b_t,B.b_u,B.b_v,B.b_w,B.bnM,B.aFj,B.aFk,B.aFl,B.aFm,B.aBB,B.aBy,B.aBz,B.aBC])
w(A.a2,[B.xv,B.O2,B.W6])
w(A.a4,[B.a0u,B.a78,B.W7])
w(A.QS,[B.bjU,B.bZC,B.aV9,B.b_m,B.b_z])
w(A.a0,[B.an6,B.a_e,B.A2])
v(B.asn,B.a78)
v(B.b_c,B.b_b)
v(B.pR,B.TT)
v(B.aev,B.JT)
v(B.TS,B.aV8)
v(B.agw,B.W1)
v(B.agy,B.W2)
v(B.cjI,B.b_s)
v(B.W4,A.dJ)
w(B.aj5,[B.acH,B.aBx])
w(B.vW,[B.M0,B.Hu,B.HU])
v(B.Mx,B.My)
v(B.axK,B.Iw)
w(A.aoQ,[B.z3,B.W0,B.z1,B.oH,B.agz,B.z2])
x(B.a78,A.eB)})()
A.axk(b.typeUniverse,JSON.parse('{"Iw":{"eJ":["1"]},"XM":{"he":["1","2"],"he.S":"1","he.T":"2"},"O2":{"a2":[],"p":[]},"xv":{"a2":[],"p":[]},"a0u":{"a4":["xv"]},"an6":{"a0":[],"p":[]},"a_e":{"a0":[],"p":[]},"A2":{"a0":[],"p":[]},"asn":{"a4":["O2"]},"pR":{"TT":[]},"aev":{"JT":[]},"agw":{"W1":[]},"agy":{"W2":[]},"W4":{"dJ":["W5"],"aY":[]},"W6":{"a2":[],"p":[]},"W7":{"a4":["W6"]},"a1g":{"eJ":["1"]},"Ba":{"ckl":[]},"M0":{"vW":[]},"Hu":{"vW":[]},"HU":{"vW":[]},"My":{"bJ":[]},"Mx":{"bJ":[]},"axK":{"eJ":["@"]},"akF":{"bJ":[]}}'))
A.cw8(b.typeUniverse,JSON.parse('{"Iw":1,"a1g":1,"aj5":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("Ba"),L:x("bJ"),_:x("ay<@>"),x:x("ay<~>"),T:x("C<at<o,R>>"),t:x("C<at<o,@>>"),Q:x("C<JT>"),B:x("C<agx>"),O:x("C<KR>"),o:x("C<Yb>"),d:x("C<k3<@>>"),s:x("C<o>"),p:x("C<p>"),r:x("C<af?>"),m:x("aJ"),M:x("Tx<af?,af?>"),l:x("J<aJ>"),F:x("J<at<o,@>>"),J:x("J<Yb>"),j:x("J<@>"),I:x("J<x>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("TT"),G:x("JT"),h:x("pR"),R:x("rz"),a:x("bX"),K:x("af"),W:x("KP"),Y:x("W1"),e:x("W2"),v:x("Ex"),Z:x("aj4<af?>"),N:x("o"),i:x("tf"),k:x("fY"),D:x("vW"),U:x("ad<o>"),g:x("dl<Lz>"),n:x("dl<~>"),V:x("bw<Ba>"),u:x("bw<@>"),w:x("bw<~>"),bU:x("a0B<aJ>"),C:x("qC<aJ>"),cF:x("aM<Ba>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("Gt"),y:x("R"),z:x("@"),S:x("x"),A:x("aJ?"),cO:x("at<o,@>?"),X:x("af?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tg=new A.P(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.ahs=new B.aan(C.c5)
D.anh=new A.T(8,20,8,20)
D.atg=new A.dC(1,C.aS,C.yc,null)
D.E5=new A.aa(57639,"MaterialIcons",null,!1)
D.awu=new A.aa(58337,"MaterialIcons",null,!1)
D.awv=new A.aa(58341,"MaterialIcons",null,!1)
D.awD=new A.aa(58721,"MaterialIcons",null,!0)
D.awI=new A.aa(58888,"MaterialIcons",null,!1)
D.awJ=new A.aa(59048,"MaterialIcons",null,!1)
D.awK=new A.aa(59049,"MaterialIcons",null,!1)
D.az9=new A.ax(C.uR,null,C.h,null,null)
D.az8=new A.ax(C.uR,28,C.h,null,null)
D.awQ=new A.aa(61044,"MaterialIcons",null,!1)
D.azq=new A.ax(D.awQ,null,C.h,null,null)
D.Eg=new A.aa(58923,"MaterialIcons",null,!1)
D.azs=new A.ax(D.Eg,null,C.h,null,null)
D.azr=new A.ax(D.Eg,20,C.h,null,null)
D.aOa=A.a(x([1,2,4,8,16]),A.aA("C<x>"))
D.Hn=A.a(x([]),y.Q)
D.No=new A.fV("FlutterWebRTC.Method",C.by,null)
D.bb7=new B.oH(0,"RTCIceConnectionStateNew")
D.bb8=new B.oH(1,"RTCIceConnectionStateChecking")
D.bb9=new B.oH(2,"RTCIceConnectionStateCompleted")
D.bba=new B.oH(3,"RTCIceConnectionStateConnected")
D.bbb=new B.oH(4,"RTCIceConnectionStateCount")
D.RR=new B.oH(5,"RTCIceConnectionStateFailed")
D.bbc=new B.oH(6,"RTCIceConnectionStateDisconnected")
D.RS=new B.oH(7,"RTCIceConnectionStateClosed")
D.RT=new B.W0(0,"RTCIceGatheringStateNew")
D.bbd=new B.W0(1,"RTCIceGatheringStateGathering")
D.bbe=new B.W0(2,"RTCIceGatheringStateComplete")
D.xm=new B.z1(0,"RTCPeerConnectionStateClosed")
D.RU=new B.z1(1,"RTCPeerConnectionStateFailed")
D.RV=new B.z1(2,"RTCPeerConnectionStateDisconnected")
D.RW=new B.z1(3,"RTCPeerConnectionStateNew")
D.RX=new B.z1(4,"RTCPeerConnectionStateConnecting")
D.RY=new B.z1(5,"RTCPeerConnectionStateConnected")
D.RZ=new B.z2(0,"veryLow")
D.xn=new B.z2(1,"low")
D.S_=new B.z2(2,"medium")
D.S0=new B.z2(3,"high")
D.bbf=new B.z3(0,"RTCSignalingStateStable")
D.bbg=new B.z3(1,"RTCSignalingStateHaveLocalOffer")
D.bbh=new B.z3(2,"RTCSignalingStateHaveRemoteOffer")
D.bbi=new B.z3(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbj=new B.z3(4,"RTCSignalingStateHaveRemotePrAnswer")
D.S1=new B.z3(5,"RTCSignalingStateClosed")
D.bbk=new B.W5(0,0,0)
D.xo=new B.agz(0,"RTCVideoViewObjectFitContain")
D.S2=new B.agz(1,"RTCVideoViewObjectFitCover")
D.yE=new A.B(!0,C.aX,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bjZ=new A.B(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cly=null
$.cv3=!1
$.ctf=1
$.d0Y=A.X(["very-low",D.RZ,"low",D.xn,"medium",D.S_,"high",D.S0],y.N,A.aA("z2"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d4P","aAU",()=>new B.b_c())
x($,"d2R","cmN",()=>C.d.q(A.aB(A.aB(A.aB(A.cmr(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"da_","cE6",()=>A.X([D.RZ,"very-low",D.xn,"low",D.S_,"medium",D.S0,"high"],A.aA("z2"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"HHX348yydx4FpJ7IWXOKXPcej/I=");