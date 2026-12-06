((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Hi:function Hi(){},W9:function W9(d){this.$ti=d},b2i:function b2i(d){this.a=d},b2j:function b2j(d,e){this.a=d
this.b=e},
cmP(d){var x
B.c23()
if(d.length===0)return
x=A.bW(new B.c2M(d))
self.window.addEventListener("beforeunload",x)
$.ca6=new B.c2L(x)},
c23(){var x=$.ca6
if(x!=null)x.$0()
$.ca6=null},
c2M:function c2M(d){this.a=d},
c2L:function c2L(d){this.a=d},
aA2(d){var x,w,v=new B.aA3(),u=J.J(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.aa(u.h(d,"appele_id"))
A.aa(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aA1(t,x,w)},
c8t(d){var x,w,v,u=J.J(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kq(t,y.N,y.z):C.aT
if(u.h(d,"cree_le")!=null)A.c1(J.m(u.h(d,"cree_le")))
return new B.Kp(s,x,w,v)},
cv8(d){var x,w,v,u,t,s,r=J.J(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a8B
x=A.a([],y.t)
for(r=J.ac(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kq(s,u,t))}return new B.a7X(x)},
cnJ(d){var x=J.J(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.ox(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.aqR(w,v)},
cKO(d){var x,w,v=J.J(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aqW(u,A.jQ(w)?w:null,v)},
aA1:function aA1(d,e,f){this.a=d
this.c=e
this.w=f},
aA3:function aA3(){},
Kp:function Kp(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a7X:function a7X(d){this.a=d},
axj(d){return B.cLM(d)},
cLM(d){var x=0,w=A.k(y.y),v
var $async$axj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$axj,w)},
ceR(d,e,f,g,h,i,j,k,l,m){return new B.wM(f,m,h,l,i,d,j,k,e,g,null)},
cjT(d,e,f,g,h,i,j,k,l,m,n){return new B.akz(e,g,f,d,n,k,j,i,h,l,m,null)},
clL(d,e){var x=null
return new A.L(C.nu,A.d(d.toUpperCase(),x,2,C.V,x,x,A.P(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
wM:function wM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ZE:function ZE(d,e){var _=this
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
bfr:function bfr(d){this.a=d},
bfq:function bfq(){},
bff:function bff(d){this.a=d},
bfg:function bfg(d){this.a=d},
bfe:function bfe(d){this.a=d},
bfh:function bfh(d){this.a=d},
bfi:function bfi(){},
bfj:function bfj(d){this.a=d},
bfd:function bfd(d,e){this.a=d
this.b=e},
bfk:function bfk(){},
bfl:function bfl(d){this.a=d},
beS:function beS(d){this.a=d},
beV:function beV(d){this.a=d},
beW:function beW(d){this.a=d},
beX:function beX(d){this.a=d},
beU:function beU(d){this.a=d},
beY:function beY(d){this.a=d},
beZ:function beZ(d){this.a=d},
bf_:function bf_(d){this.a=d},
beT:function beT(d,e){this.a=d
this.b=e},
bf0:function bf0(){},
bf1:function bf1(d){this.a=d},
bfn:function bfn(d){this.a=d},
bfo:function bfo(d){this.a=d},
beR:function beR(d){this.a=d},
bfb:function bfb(d){this.a=d},
bfc:function bfc(d){this.a=d},
bf8:function bf8(d,e){this.a=d
this.b=e},
bf9:function bf9(d){this.a=d},
bfa:function bfa(d){this.a=d},
bfm:function bfm(){},
beN:function beN(d,e){this.a=d
this.b=e},
beK:function beK(d,e){this.a=d
this.b=e},
beL:function beL(d){this.a=d},
beM:function beM(d,e){this.a=d
this.b=e},
beQ:function beQ(d){this.a=d},
beJ:function beJ(d){this.a=d},
beH:function beH(d){this.a=d},
beI:function beI(d,e){this.a=d
this.b=e},
beO:function beO(){},
beP:function beP(){},
bf3:function bf3(d){this.a=d},
bf4:function bf4(d){this.a=d},
bf5:function bf5(d){this.a=d},
bf6:function bf6(d){this.a=d},
bf2:function bf2(d){this.a=d},
bf7:function bf7(d){this.a=d},
bfp:function bfp(d){this.a=d},
akz:function akz(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Yy:function Yy(d,e){this.c=d
this.a=e},
zi:function zi(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
MP:function MP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
apz:function apz(d,e){var _=this
_.d=$
_.dY$=d
_.bb$=e
_.c=_.a=null},
bQk:function bQk(d,e){this.a=d
this.b=e},
a4Q:function a4Q(){},
cOR(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ac(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.br(j,"video/"))m=C.c.bY(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bj(k.h(0,"bytesSent"))
n=l==null?d:C.e.B(l)
l=A.bj(k.h(0,"packetsSent"))
o=l==null?d:C.e.B(l)
u=A.bj(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bj(k.h(0,"frameWidth"))
v=l==null?d:C.e.B(l)
l=A.bj(k.h(0,"frameHeight"))
w=l==null?d:C.e.B(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
p=l==null?d:C.e.B(l)
r=A.bj(k.h(0,"jitter"))
if(r==null)r=d
i=A.bj(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
q=l==null?d:C.e.B(l)
s=A.bj(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bj(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bj(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.B(l)
l=A.bj(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.B(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.U(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cmZ(d){var x=new B.c3e(),w=J.J(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aA(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c3e:function c3e(){},
b15:function b15(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b17:function b17(d){this.a=d},
b18:function b18(d){this.a=d},
b19:function b19(d){this.a=d},
b16:function b16(d){this.a=d},
a7D:function a7D(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aDm:function aDm(d){this.a=d},
aDn:function aDn(d){this.a=d},
cne(d){var x=y.U,w=A.D(new A.ad(A.a(d.split(" "),y.s),new B.c3U(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gT(w),0).toUpperCase()
return(J.p(C.b.gT(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c3U:function c3U(){},
abv:function abv(){this.a=null},
aWV:function aWV(){},
pa:function pa(d,e,f){this.e=d
this.a=e
this.b=f},
aS7:function aS7(d){this.a=d},
aS8:function aS8(d){this.a=d},
c7J(d){var x=new B.ac3(d)
x.aL0(d)
return x},
ac3:function ac3(d){this.d=d
this.c=null},
aS4:function aS4(d){this.a=d},
aS5:function aS5(d){this.a=d},
aS6:function aS6(d){this.a=d},
Sm:function Sm(){},
aRU:function aRU(){},
aRV:function aRV(){},
aRW:function aRW(d){this.a=d},
aRT:function aRT(d){this.a=d},
cAy(d,e){var x=y.N
x=new B.ae3(d,e,A.y(x,y.E),A.y(x,y.z))
x.aLa(d,e)
return x},
ae3:function ae3(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aWX:function aWX(d){this.a=d},
aWY:function aWY(d){this.a=d},
aWZ:function aWZ(d){this.a=d},
aX_:function aX_(d){this.a=d},
aX0:function aX0(d){this.a=d},
aX1:function aX1(d){this.a=d},
aX2:function aX2(d){this.a=d},
aX3:function aX3(d){this.a=d},
aWW:function aWW(d){this.a=d},
aX4:function aX4(d){this.a=d},
cAB(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d7(x,A.V(x).i("d7<1,aD>"))
x=J.cp(x,new B.aX8(),y.W)
return A.D(x,!0,x.$ti.i("aB.E"))},
cAA(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aX7(w))
return w},
cAz(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aX6(w))
return w},
aX8:function aX8(){},
aX7:function aX7(d){this.a=d},
aX6:function aX6(d){this.a=d},
ae5:function ae5(d){this.a=d},
aX9:function aX9(){},
c8i:function c8i(d){this.a=d},
cNb(){return C.b.nn(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c41())!==-1},
c41:function c41(){},
chE(){var x=A.a([],y.d),w=$.chF
$.chF=w+1
return new B.Ux(w,x,D.aPB,$.ae())},
Ux:function Ux(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aXf:function aXf(d){this.a=d},
aXb:function aXb(d){this.a=d},
aXc:function aXc(d){this.a=d},
aXd:function aXd(d){this.a=d},
aXe:function aXe(){},
c8j(d,e,f){return new B.Uz(d,f,e,null)},
Uz:function Uz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UA:function UA(){this.c=this.a=null},
aXg:function aXg(){},
aXi:function aXi(d){this.a=d},
aXh:function aXh(d){this.a=d},
cfx(d,e,f,g){var x,w={}
w.a=d
x=new B.aaa(g.i("aaa<0>"))
x.aKH(e,f,w,g)
return x},
aaa:function aaa(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aLb:function aLb(d,e){this.a=d
this.b=e},
aLa:function aLa(d){this.a=d},
a_m:function a_m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bj0:function bj0(){},
agB:function agB(d){this.b=this.a=$
this.$ti=d},
agC:function agC(){},
c6r(d,e){return B.cu8(d,e)},
cu8(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c6r=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a_P("ws")&&!d.a_P("wss"))throw A.l(A.fl(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Ak(r,A.i6(null,null,null,!1,y.D))
u=new A.aE($.aL,y.cF)
p=new A.bk(u,y.V)
if(J.q(r.readyState,1))p.d7(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hZ(new B.Ll("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pT(r,"open",!1,y.C).gT(0).bj(0,new B.aCg(p,q),y.H)
t=y.C
s=y.H
new A.pT(r,"error",!1,t).gT(0).bj(0,new B.aCh(p,q),s)
A.hQ(r,"message",new B.aCi(q),!1,y.m)
new A.pT(r,"close",!1,t).gT(0).bj(0,new B.aCj(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c6r,w)},
Ak:function Ak(d,e){this.a=d
this.b=e},
aCg:function aCg(d,e){this.a=d
this.b=e},
aCh:function aCh(d,e){this.a=d
this.b=e},
aCi:function aCi(d){this.a=d},
aCj:function aCj(d,e){this.a=d
this.b=e},
c8Y(){return new B.Lk("Connection Closed")},
vf:function vf(){},
KQ:function KQ(d){this.a=d},
Gg:function Gg(d){this.a=d},
GG:function GG(d,e){this.a=d
this.b=e},
Ll:function Ll(d){this.a=d},
Lk:function Lk(d){this.a=d},
ctr(d){var x=null,w=$.aL,v=new B.agB(y.Z),u=y.X,t=A.i6(x,x,x,!0,u),s=A.i6(x,x,x,!0,u)
v.a=B.cfx(new A.d_(s,A.x(s).i("d_<1>")),new A.Nj(t),!0,u)
v.b=B.cfx(new A.d_(t,A.x(t).i("d_<1>")),new A.Nj(s),!1,u)
v=new B.ayy(new A.bk(new A.aE(w,y.d4),y.w),v)
v.aKr(d)
return v},
ayy:function ayy(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
ayC:function ayC(d){this.a=d},
ayz:function ayz(d){this.a=d},
ayA:function ayA(d){this.a=d},
ayB:function ayB(d,e){this.a=d
this.b=e},
ayD:function ayD(d){this.a=d},
auR:function auR(d,e){this.b=d
this.a=e},
ai9:function ai9(d){this.a=d},
cMJ(d){switch(d){case"new":return D.aPo
case"checking":return D.aPp
case"connected":return D.aPr
case"completed":return D.aPq
case"failed":return D.PY
case"disconnected":return D.aPt
case"closed":return D.PZ
case"count":return D.aPs}return D.PZ},
cMK(d){switch(d){case"new":return D.Q_
case"gathering":return D.aPu
case"complete":return D.aPv}return D.Q_},
cP9(d){switch(d){case"stable":return D.aPw
case"have-local-offer":return D.aPx
case"have-local-pranswer":return D.aPz
case"have-remote-offer":return D.aPy
case"have-remote-pranswer":return D.aPA
case"closed":return D.Q8}return D.Q8},
cOC(d){switch(d){case"new":return D.Q2
case"connecting":return D.Q3
case"connected":return D.Q4
case"closed":return D.vN
case"disconnected":return D.Q1
case"failed":return D.Q0}return D.vN},
co8(d){if(d==null)return null
return $.cPy.h(0,d)},
yl:function yl(d,e){this.a=d
this.b=e},
Ut:function Ut(d,e){this.a=d
this.b=e},
yj:function yj(d,e){this.a=d
this.b=e},
o1:function o1(d,e){this.a=d
this.b=e},
ae6:function ae6(d,e){this.a=d
this.b=e},
yk:function yk(d,e){this.a=d
this.b=e},
aWU:function aWU(){},
Sn:function Sn(){},
IF:function IF(){},
aRS:function aRS(){},
JF:function JF(d,e,f){this.a=d
this.b=e
this.c=f},
Uu:function Uu(){},
c8h:function c8h(){},
ae4:function ae4(){},
JG:function JG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
JE:function JE(d){this.b=d},
aX5:function aX5(d){this.d=d},
Uv:function Uv(){},
aXa:function aXa(){},
Di:function Di(d,e){this.a=d
this.b=e},
Wy:function Wy(d,e,f){this.a=d
this.b=e
this.d=f},
Uw:function Uw(d,e){this.b=d
this.c=e},
Uy:function Uy(d,e,f){this.a=d
this.b=e
this.c=f},
car(){var x=0,w=A.k(y.H),v
var $async$car=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$car,w)},
c7m(d){var x=0,w=A.k(y.y)
var $async$c7m=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$c7m,w)},
acn(d){var x=0,w=A.k(y.H),v
var $async$acn=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b6Q("enableSpeakerphone",A.U(["enable",d],y.N,v),v,v),$async$acn)
case 2:return A.i(null,w)}})
return A.j($async$acn,w)},
aTZ(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aTZ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kq(y.f.a(A.FB(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Xi(0,u),$async$aTZ)
case 5:case 4:v=A.dE(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aTZ,w)},
b6Q(d,e,f,g){return B.cE1(d,e,f,g,f.i("0?"))},
cE1(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b6Q=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b6P(),$async$b6Q)
case 3:v=D.Lw.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6Q,w)},
b6P(){var x=0,w=A.k(y.H),v,u
var $async$b6P=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cjy?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Lw.cf("initialize",A.U(["options",A.y(v,u)],v,u),!1,y.H),$async$b6P)
case 4:$.cjy=!0
case 3:return A.i(null,w)}})
return A.j($async$b6P,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Hi.prototype={
E(d,e){this.a.E(0,e)},
dW(d,e){this.a.dW(d,e)},
ai(d){return this.a.ai(0)},
$ies:1}
B.W9.prototype={
i6(d){var x=A.cI("subscription"),w=A.i6(new B.b2i(x),null,null,!0,this.$ti.y[1])
x.b=d.ik(new B.b2j(this,w),w.gpi(w),w.gti())
return new A.d_(w,A.x(w).i("d_<1>"))}}
B.aA1.prototype={}
B.Kp.prototype={}
B.a7X.prototype={}
B.wM.prototype={
P(){return new B.ZE(A.ba(y.N),C.W)}}
B.ZE.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b15(B.chE(),B.chE())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a7D(new A.dc(o,o,y.g),new A.dc(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bfr(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.abv()
u=w.x
if(u!=null){t=$.jm()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jm()
t=p.r
s=w.e
q=w.d
u.bpn(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.VY()
return}if(x.f)p.Th()
p.rP()},
Th(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Th=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.tT("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Th)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Th,w)},
l(){var x=this,w=x.cy
if(w!=null)w.a_(0)
w=x.db
if(w!=null)w.a_(0)
w=x.dx
if(w!=null)w.a_(0)
w=x.dy
if(w!=null)w.a_(0)
w=x.fr
if(w!=null)w.a_(0)
w=x.fx
w===$&&A.e()
w.e9()
if(x.fy)w.hu()
w=$.jm()
if(!(w.r&&w.a===x.r&&!x.y)){B.c23()
w=x.d
w===$&&A.e()
w.hu()
w=x.e
w===$&&A.e()
w.Ne()}x.a7()},
VY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.gtX()
o=$.jm()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pS(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aM(o,0,!1).ez(m)}B.cmP(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.c(o.be("/messagerie/appels/"+s.r+"/signaux"),$async$VY)
case 7:r=e
for(o=J.ac(r),m=s.f;o.t();){q=o.gG(o)
p=B.c8t(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mh(A.b("Appel termin\xe9"))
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
break}n.f=new B.bff(s)
n.r=new B.bfg(s)
n.w=new B.bfh(s)
s.z=!0
if(o)s.m(new B.bfi())
s.dx=A.jf(C.cz,new B.bfj(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c4(n,A.x(n).i("c4<1>")).dk(s.gas1())
o=o.w
s.fr=new A.c4(o,A.x(o).i("c4<1>")).dk(new B.bfk())
s.cy=A.jf(C.ev,new B.bfl(s))
s.xN()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$VY,w)},
aTf(){var x=this.db
if(x!=null)x.a_(0)
this.db=A.dp(C.e0,new B.beS(this))},
rP(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rP=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rP)
case 10:r=e
j=s.r=B.aA2(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.c(i.EV(j.c),$async$rP)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jm()
i.bp5(j)
B.cmP(s.r)
if(s.a.f)i.YH()
q=B.aA2(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mh(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.gtX()
g="ice"
s.a.toString
j=$.ao()
p=j.Zz()
o=s.JK()
x=12
return A.c(p,$async$rP)
case 12:n=e
m=B.cv8(n)
x=15
return A.c(o,$async$rP)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.m(new B.beV(s))
x=16
return A.c(A.i0(C.nj,null,y.z),$async$rP)
case 16:if(s.c==null){x=1
break}s.mh(null)
x=1
break
case 14:s.aTf()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wu(A.U(["iceServers",m.a],y.N,y.z),!1),$async$rP)
case 17:j.f=new B.beW(s)
j.r=new B.beX(s)
j.w=new B.beY(s)
if(s.c==null){x=1
break}s.m(new B.beZ(s))
i.bw8()
s.dx=A.jf(C.cz,new B.bf_(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c4(i,A.x(i).i("c4<1>")).dk(s.gas1())
i=j.w
s.fr=new A.c4(i,A.x(i).i("c4<1>")).dk(new B.bf0())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.au(l)!==0){s.a.toString
$.ao()
j.Yb(C.c.pO("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.jf(C.ev,new B.bf1(s))
s.xN()
u=2
x=6
break
case 4:u=3
f=t
k=A.a7(f)
if(s.c==null){x=1
break}A.q5().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aCn(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cm?k.a:s.b3w(g)
j.C(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mh(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rP,w)},
b3w(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
JK(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$JK=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a4k(),$async$JK)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.FN(!1),$async$JK)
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
return A.j($async$JK,w)},
a4k(){var x=0,w=A.k(y.y),v,u=this
var $async$a4k=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.axj(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a4k,w)},
xN(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$xN=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.c(p.be("/messagerie/appels/"+s.r+"/signaux"),$async$xN)
case 7:r=e
for(p=J.ac(r);p.t();){q=p.gG(p)
s.as2(B.c8t(q))}u=2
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
return A.j($async$xN,w)},
as2(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.KE(d)
break
case"reponse":if(!t.a.f)return
v=B.cnJ(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Xh(A.U(["sdp",v.a,"type",v.b],y.N,y.z)).bj(0,new B.bfn(t),y.a).hk(new B.bfo(t))
break
case"candidat_ice":u=B.cKO(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Xb(A.U(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Ip()
break
case"refuse":t.mh(A.b("Appel refus\xe9"))
break
case"annule":t.mh(A.b("Appel annul\xe9"))
break
case"termine":t.mh(A.b("Appel termin\xe9"))
break}},
Ip(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Ip=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qx(),$async$Ip)
case 9:if(e)if(s.c!=null&&!s.y)s.m(new B.beR(s))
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
return A.c(q.En(),$async$Ip)
case 14:r=e
if(s.c!=null&&!s.y)s.Tz("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ip,w)},
KE(d){return this.bbF(d)},
bbF(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$KE=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cnJ(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qx(),$async$KE)
case 9:if(f)if(s.c!=null&&!s.y)s.m(new B.bfb(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.m(new B.bfc(s))
$.jm().ayc("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Eo(A.U(["sdp",n.a,"type",n.b],y.N,y.z)),$async$KE)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Vr()
s.Tz("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$KE,w)},
Vr(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Vr=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.a_(0)
t=u.fx
t===$&&A.e()
t.e9()
u.m(new B.bf8(u,!1))
t=$.jm()
t.byj()
s=u.Q
t.acL(u.as,s)
B.car()
case 1:return A.i(v,w)}})
return A.j($async$Vr,w)},
xH(d,e,f){return this.aV_(d,e,f)},
Tz(d,e){return this.xH(d,e,!0)},
aV_(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xH=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.c(s.aw7(t.r,e,d),$async$xH)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$xH,w)},
Kt(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Kt=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.a_(0)
r=s.fx
r===$&&A.e()
r.e9()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ao()
x=9
return A.c(q.NG(r,"termine"),$async$Kt)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c23()
$.jm().Q2()
r=s.c
if(r!=null)A.N(r,!1).c1()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Kt,w)},
apG(){var x=this
if(!x.x||x.y)return
$.jm().bzW()
x.m(new B.bf9(x))
$.aW.aW$.push(new B.bfa(x))},
mh(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.a_(0)
x=v.fx
x===$&&A.e()
x.e9()
x=v.r
if(x.length!==0){v.a.toString
w=$.ao()
w.NG(x,"termine").hk(new B.bfm())}if(d!=null&&v.c!=null)v.c.C(y.q).f.I(A.M(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c23()
$.jm().Q2()
x=v.c
if(x!=null)A.N(x,!1).c1()},
Sh(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Sh=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a3m(u),$async$Sh)
case 2:if(v.c!=null)v.m(new B.beN(v,u))
$.jm().acL(v.as,u)
return A.i(null,w)}})
return A.j($async$Sh,w)},
Sg(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Sg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Sb(!v.as),$async$Sg)
case 2:u=$.jm()
t=v.Q
u.acL(v.as,t)
return A.i(null,w)}})
return A.j($async$Sg,w)},
Sb(d){return this.aN0(d)},
aN0(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Sb=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.H0(d),$async$Sb)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a7(o)
A.q5().$1("Appel : haut-parleur impossible : "+A.aCn(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.m(new B.beK(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Sb,w)},
Bw(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Bw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.DH(),$async$Bw)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Rf(!0),$async$Bw)
case 6:if(u.c==null||u.y){x=1
break}u.m(new B.beL(u))
$.jm().ayb(!0)
u.Tz("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Rf(q),$async$Bw)
case 7:if(u.c!=null)u.m(new B.beM(u,q))
$.jm().ayb(q)
case 1:return A.i(v,w)}})
return A.j($async$Bw,w)},
HP(){var x=0,w=A.k(y.H),v=this,u
var $async$HP=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Xq(),$async$HP)
case 2:return A.i(null,w)}})
return A.j($async$HP,w)},
arh(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jm()
if(w.x){u=A.b(v)
x=C.d.au(w.cx.a,1e6)
return u+" "+(C.c.by(C.d.k(C.d.au(x,60)),2,"0")+":"+C.c.by(C.d.k(C.d.ac(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Si(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Si=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.DH(),$async$Si)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.m(new B.beQ(u))
$.jm().ayc("video")
u.Tz("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Si,w)},
Hv(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Hv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.RC(),$async$Hv)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bZ(s)?A.b("Statistiques indisponibles pour cet appel."):B.cmZ(s)
t=u.c
t.toString
x=4
return A.c(A.bp(null,null,!0,null,new B.beJ(r),t,null,!0,y.H),$async$Hv)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Hv,w)},
HS(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$HS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.DO(),$async$HS)
case 5:if(u.c!=null)u.m(new B.beO())
x=1
break
case 4:x=6
return A.c(t.A9(),$async$HS)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.m(new B.beP())
case 1:return A.i(v,w)}})
return A.j($async$HS,w)},
b6u(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.ajO,u,new B.bf3(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.eg,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.b0(x?D.ah5:D.ah0,C.h,u,u)
t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bf4(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eg,u,u,u),u,u))}if(v.x){t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.ajL,u,new B.bf5(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.eg,u,u,u),u,u))
t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.ajA,u,new B.bf6(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.eg,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e8(D.rb,new B.bf7(t),x,!1,u,y.H)},
u(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pS(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.ep(p,B.c8j(o.e,!1,D.Q9),C.q,!1,p,q.gai7(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b_)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bE(A.E(A.a([new B.MP(x,v,u,56,p),C.Q,B.clL(x,22),C.r,A.d(q.arh(),p,p,p,p,p,D.x8,p,p,p)],y.p),C.n,C.f,C.H),p,p)}x=A.a([A.adt(0,x)],y.p)
if(q.ch)x.push(A.ha(p,A.no(A.S(12),B.c8j(o.d,!0,D.Q9),C.aY),160,p,p,16,16,110))
if(q.ch)x.push(A.ha(p,new A.aw(36,36,A.aI(!1,D.ajN,C.k,p,C.o,p,p,p,p,q.gai7(),p,A.cu(C.a8y,p,p,p,p,C.N,C.d_,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.ha(p,new B.Yy(q.gapF(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.ha(24,B.cjT(q.ay,!0,v,o,q.gaia(),q.gai6(),q.gai8(),q.gai9(),q.gaon(),q.gapj(),!0),p,p,0,0,p,p))
x=A.eV(C.bD,x,C.i,C.bu,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.ha(p,A.pg(B.c8j(o.e,!1,D.vP),0),1,p,0,p,0,1))
if(q.x)v.push(A.ha(p,new B.Yy(q.gapF(),p),p,p,16,p,16,p))
o=B.clL(q.a.e,24)
u=A.d(q.arh(),p,p,p,p,p,D.x8,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.af(A.bE(new B.MP(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.E(A.a([C.Q,o,C.r,new A.L(C.nu,u,p),t,B.cjT(q.ay,!1,r,s,q.gaia(),q.gai6(),q.gai8(),q.gai9(),q.gaon(),q.gapj(),q.x),C.Q],x),C.n,C.f,C.j))
v=A.eV(C.bD,v,C.i,C.bu,p)
o=v}return A.adr(w,A.dN(p,C.m,A.f4(!0,o,C.N,!0),p,p,p),new B.bfp(q),y.K)}}
B.akz.prototype={
u(d){var x,w,v=this,u=null,t=A.S(28),s=A.af(new B.zi(C.ty,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.ah7:D.ah8,q=A.b("Appel vid\xe9o")
r=A.af(new B.zi(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.agU:D.agT
w=y.p
q=A.a4(A.a([s,r,A.af(new B.zi(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.j,u)
x=A.b("Plus")
return A.a0(u,A.E(A.a([q,C.Q,A.a4(A.a([A.af(new B.zi(C.CF,!1,x,v.r?v.Q:u,u,u),1),A.af(new B.zi(D.Cz,!1,A.b("Terminer"),v.as,C.en,u),1),D.af9],w),C.n,C.f,C.j,u)],w),C.n,C.f,C.H),C.k,u,u,new A.ah(D.rb,u,u,t,u,u,C.y),u,u,u,C.BL,D.ac_,u,u,u)}}
B.Yy.prototype={
u(d){var x=null
return A.E(A.a([new A.aw(48,48,A.aI(!1,D.ajz,C.k,x,C.o,x,x,x,x,this.c,x,A.cu(C.kA,x,x,x,x,C.N,C.d_,x,x)),x),C.a8,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.TU,x,x,x)],y.p),C.n,C.f,C.H)}}
B.zi.prototype={
u(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.kA
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cu(s,t,t,t,t,C.N,C.d_,t,t)
return A.pg(A.E(A.a([new A.aw(72,72,A.aI(!1,A.b0(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.r,A.d(u.e,t,t,t,t,t,D.aXv,C.a9,t,t)],y.p),C.n,C.f,C.H),w)}}
B.MP.prototype={
P(){return new B.apz(null,null)}}
B.apz.prototype={
X(){var x,w=this
w.a0()
x=A.cg(null,A.cN(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.PL(0,!0)
w.d!==$&&A.aN()
w.d=x},
aV(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cN(0,0,x?1100:2400,0)
w.PL(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aJE()},
u(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.lp(v,x,v,v,t):A.lp(C.v,v,A.d(B.cne(u.c),v,v,v,v,v,A.P(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.aw(r,r,A.ii(q,new B.bQk(w,s),u),v)}}
B.a4Q.prototype={
l(){var x=this,w=x.bb$
if(w!=null)w.R(0,x.geR())
x.bb$=null
x.a7()},
bP(){this.cE()
this.cp()
this.eS()}}
B.b15.prototype={
FN(d){return this.by0(!1)},
by0(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$FN=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iA(0),$async$FN)
case 3:$.axU()
s=y.N
r=A.U(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Sm().AI(0,A.U(["audio",r,"video",!1],s,y.z)),$async$FN)
case 4:q=f
u.b=q
t.sAW(0,q)
case 1:return A.i(v,w)}})
return A.j($async$FN,w)},
wu(d,e){return this.byQ(d,!1)},
byQ(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wu=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iA(0),$async$wu)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.FN(!1),$async$wu)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.axU().aaI(d,A.y(y.N,y.z)),$async$wu)
case 6:t=v.a=g
s=u.GP(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.X8(0,p,u),$async$wu)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.c(v.CP(),$async$wu)
case 11:t.e=new B.b17(v)
t.Q=new B.b18(v)
t.d=new B.b19(v)
return A.i(null,w)}})
return A.j($async$wu,w)},
aT4(d){var x,w,v,u=this
u.c=d
x=d.pS(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sAW(0,d)
u.HJ()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sAW(0,d)
v=u.r
if(v!=null)v.$0()}}},
HJ(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$HJ=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.QH(0)
if(m==null)m=C.a0
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aTZ(n,s),$async$HJ)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a7(l)
A.q5().$1("Appel : volume distant impossible : "+A.aCn(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$HJ,w)},
CP(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$CP=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.U(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cAB(o)
m=B.cAA(o)
B.cAz(o)
r=new B.aX5(m)
q=r.d
if(q==null||J.au(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.H4(r),$async$CP)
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
return A.j($async$CP,w)},
En(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$En=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.an("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Yn(0),$async$En)
case 3:t=e
x=4
return A.c(s.H2(0,t),$async$En)
case 4:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$En,w)},
Eo(d){return this.boi(d)},
boi(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Eo=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.an("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.H5(0,new B.Di(d.h(0,"sdp"),d.h(0,"type"))),$async$Eo)
case 3:x=4
return A.c(s.Yk(0),$async$Eo)
case 4:t=f
x=5
return A.c(s.H2(0,t),$async$Eo)
case 5:v=A.U(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Eo,w)},
Xh(d){return this.bk_(d)},
bk_(d){var x=0,w=A.k(y.H),v=this,u
var $async$Xh=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.an("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.H5(0,new B.Di(d.h(0,"sdp"),d.h(0,"type"))),$async$Xh)
case 2:return A.i(null,w)}})
return A.j($async$Xh,w)},
Xb(d){return this.bjI(d)},
bjI(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Xb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.X2(new B.JF(A.aa(d.h(0,"candidate")),A.aa(d.h(0,"sdpMid")),A.e_(d.h(0,"sdpMLineIndex")))),$async$Xb)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Xb,w)},
a3m(d){return this.aDO(d)},
aDO(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3m=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.QH(0)
if(r==null)r=C.a0
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slB(0,t)
return A.i(null,w)}})
return A.j($async$a3m,w)},
H0(d){return this.aDD(d)},
aDD(d){var x=0,w=A.k(y.H),v=this
var $async$H0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.acn(d),$async$H0)
case 2:v.CW=d
x=3
return A.c(v.HJ(),$async$H0)
case 3:return A.i(null,w)}})
return A.j($async$H0,w)},
Rf(d){return this.aDv(d)},
aDv(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Rf=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pS(0)
if(s==null)s=C.a0
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slB(0,d)
return A.i(null,w)}})
return A.j($async$Rf,w)},
Xq(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Xq=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pS(0)
if(s==null)s=D.FD
if(s.length===0){x=1
break}x=3
return A.c(B.c7m(C.b.gT(s)),$async$Xq)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Xq,w)},
qx(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qx=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pS(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.axU()
m=y.N
l=y.S
x=7
return A.c(new B.Sm().AI(0,A.U(["audio",!1,"video",A.U(["facingMode","user","width",A.U(["ideal",640],m,l),"height",A.U(["ideal",480],m,l),"frameRate",A.U(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qx)
case 7:r=a2
q=J.ccJ(r)
if(J.au(q)===0){v=!1
x=1
break}p=J.eZ(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dE(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.d0(m,y.H),$async$qx)
case 8:s.d.sAW(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.csB(e,p,m),$async$qx)
case 9:o=a2
s.as=o
x=10
return A.c(s.CP(),$async$qx)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.ccI(m)
if(m==null)m=C.a0
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a5Y(n)
if(!i.b(g)){f=new A.aE($.aL,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qx)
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
return A.j($async$qx,w)},
DH(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$DH=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qx(),$async$DH)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.En(),$async$DH)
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
return A.j($async$DH,w)},
A9(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$A9=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cb()===C.aX){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.axU()
x=7
return A.c(new B.Sm().GD(A.U(["video",!0,"audio",!1],y.N,y.z)),$async$A9)
case 7:q=a3
p=J.ccJ(q)
if(J.au(p)===0){v=!1
x=1
break}o=J.eZ(p)
l=s.b
k=l==null?null:l.pS(0)
n=k==null?D.FD:k
s.ax=J.au(n)!==0?J.eZ(n):null
x=8
return A.c(r.a1H(o),$async$A9)
case 8:s.at=q
s.ay=!0
s.d.sAW(0,q)
x=9
return A.c(s.CP(),$async$A9)
case 9:o.c=new B.b16(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.ccI(l)
if(l==null)l=C.a0
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a5Y(m)
if(!g.b(e)){d=new A.aE($.aL,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$A9)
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
return A.j($async$A9,w)},
DO(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$DO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a1H(q),$async$DO)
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
o=o==null?null:o.GP(0)
if(o==null)o=C.a0
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a5Y(p)
if(!k.b(i)){h=new A.aE($.aL,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$DO)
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
s.d.sAW(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$DO,w)},
RC(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$RC=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.ct0(o),$async$RC)
case 7:r=e
q=B.cOR(r,s.Q)
s.Q=q
A.q5().$1("Appel : statistiques : "+B.cmZ(q))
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
return A.j($async$RC,w)},
hu(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hu=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.GP(0)
if(p==null)p=C.a0
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a5Y(r)
if(!m.b(k)){j=new A.aE($.aL,n)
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
case 9:case 4:p.length===o||(0,A.H)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.acn(!1),$async$hu)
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
p=p==null?null:p.ai(0)
x=20
return A.c(y.x.b(p)?p:A.d0(p,y.H),$async$hu)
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
p=p==null?null:p.GP(0)
if(p==null)p=C.a0
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a5Y(q)
if(!m.b(k)){j=new A.aE($.aL,n)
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
case 27:case 22:p.length===o||(0,A.H)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.l(),$async$hu)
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
return A.c(s.e.l(),$async$hu)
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
B.a7D.prototype={
gbml(){return this.b!=null&&!this.e},
Yb(d,e){return this.bmm(d,e)},
bmm(d,e){var x=0,w=A.k(y.H),v=this
var $async$Yb=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.HI(),$async$Yb)
case 2:return A.i(null,w)}})
return A.j($async$Yb,w)},
HI(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$HI=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.au(r)===0){x=1
break}u=4
q=B.ctr(B.c6r(A.ct(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$HI)
case 7:s.f=0
p=s.y
if(p!=null&&J.au(p)!==0)try{o=y.N
q.gkF().a.E(0,C.a7.fl(A.U(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d_(o,A.x(o).i("d_<1>")).bn(s.gbaL(),!0,s.gb8V(),new B.aDm(s))
u=2
x=6
break
case 4:u=3
m=t
s.a7r()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HI,w)},
baM(d){var x,w,v,u
try{x=C.a7.d8(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.c8t(w))}catch(u){}},
a7r(){var x,w=this,v=w.c
if(v!=null)v.a_(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.awO[v]
w.f=v+1
v=w.d
if(v!=null)v.a_(0)
w.d=A.dp(A.cN(0,0,0,x),new B.aDn(w))},
Ne(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Ne=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.a_(0)
s=t.c
s=s==null?null:s.a_(0)
x=2
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$Ne)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkF().ai(0)
x=7
return A.c(y._.b(s)?s:A.d0(s,y.z),$async$Ne)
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
return A.j($async$Ne,w)}}
B.abv.prototype={
tT(d){return this.bvf(d)},
bvf(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$tT=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a6x():r).aU(0),$async$tT)
case 6:r=t.a
r.toString
x=7
return A.c(r.x_(A.wc(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$tT)
case 7:x=8
return A.c(t.a.jt(C.La),$async$tT)
case 8:x=9
return A.c(t.a.iN(1),$async$tT)
case 9:x=10
return A.c(t.a.ei(0),$async$tT)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a7(p)
A.q5().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$tT,w)},
e9(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$e9=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aU(0)
x=6
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$e9)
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
return A.j($async$e9,w)},
hu(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hu=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.d0(s,y.H),$async$hu)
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
B.aWV.prototype={
aaI(d,e){return this.bnV(d,e)},
bnV(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$aaI=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.U(["mandatory",A.y(r,r),"optional",A.a([A.U(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hK(u,y.N,y.z)
t.v(0,d)
s=new r(y.m.a(A.c0(t)))
t=J.m(s)
v=B.cAy(C.d8.gni().bp(new A.fm(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aaI,w)}}
B.pa.prototype={
QH(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d7(w,A.V(w).i("d7<1,aD>"))
J.fK(w,new B.aS7(x))
return x},
pS(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d7(w,A.V(w).i("d7<1,aD>"))
J.fK(w,new B.aS8(x))
return x},
GP(d){var x=A.D(this.QH(0),!0,y.G)
C.b.v(x,this.pS(0))
return x}}
B.ac3.prototype={
aL0(d){var x=this,w=x.d
w.addEventListener("ended",A.bW(new B.aS4(x)))
w.addEventListener("mute",A.bW(new B.aS5(x)))
w.addEventListener("unmute",A.bW(new B.aS6(x)))},
slB(d,e){this.d.enabled=e},
Xi(d,e){return this.bk2(0,e)},
bk2(d,e){var x=0,w=A.k(y.H),v=this
var $async$Xi=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dz(v.d.applyConstraints(y.m.a(A.c0(e))),y.X),$async$Xi)
case 2:return A.i(null,w)}})
return A.j($async$Xi,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.Sm.prototype={
AI(d,e){return this.aCG(0,e)},
aCG(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$AI=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cNb())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fL(e.h(0,"video"),"facingMode")
e.cj(0,"video",new B.aRU())
e.cj(0,"audio",new B.aRV())}catch(a0){A.q4("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f1(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fK(s,new B.aRW(r))
J.fL(e.h(0,"audio"),"optional")
J.nc(e.h(0,"audio"),r)}}catch(a0){q=A.a7(a0)
p=A.bo(a0)
A.q4("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c0(e)
x=10
return A.c(A.dz(o.getUserMedia(h.a(n)),h),$async$AI)
case 10:m=a2
i=m
h=i.id
v=new B.pa(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dz(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$AI)
case 11:l=a2
h=l
g=h.id
v=new B.pa(h,g,"local")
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
return A.j($async$AI,w)},
GD(d){return this.aC2(d)},
aC2(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$GD=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c0(d)
n=y.m
x=10
return A.c(A.dz(s.getDisplayMedia(n.a(r)),n),$async$GD)
case 10:q=f
n=q
m=n.id
v=new B.pa(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c0(A.U(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dz(n.getUserMedia({video:m,audio:l}),y.m),$async$GD)
case 11:p=f
l=p
m=l.id
v=new B.pa(l,m,"local")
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
return A.j($async$GD,w)}}
B.ae3.prototype={
aLa(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bW(new B.aWX(x)))
w.addEventListener("icecandidate",A.bW(new B.aWY(x)))
w.addEventListener("iceconnectionstatechange",A.bW(new B.aWZ(x)))
w.onicegatheringstatechange=A.bW(new B.aX_(x))
w.addEventListener("signalingstatechange",A.bW(new B.aX0(x)))
if(!$.cbf())w.addEventListener("connectionstatechange",A.bW(new B.aX1(x)))
w.addEventListener("negotiationneeded",A.bW(new B.aX2(x)))
w.addEventListener("track",A.bW(new B.aX3(x)))},
Yn(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Yn=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dz(s.createOffer(y.m.a(A.c0(A.y(y.N,y.z)))),y.A),$async$Yn)
case 3:t=f
v=new B.Di(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Yn,w)},
Yk(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Yk=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dz(s.createAnswer(y.m.a(A.c0(A.y(y.N,y.z)))),y.A),$async$Yk)
case 3:t=f
v=new B.Di(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Yk,w)},
H2(d,e){return this.aDI(0,e)},
aDI(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$H2=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dz(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$H2)
case 2:return A.i(null,w)}})
return A.j($async$H2,w)},
H5(d,e){return this.aDY(0,e)},
aDY(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$H5=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dz(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$H5)
case 2:return A.i(null,w)}})
return A.j($async$H5,w)},
X2(d){return this.bjg(d)},
bjg(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$X2=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dz(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$X2)
case 2:return A.i(null,w)}})
return A.j($async$X2,w)},
QU(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$QU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dz(r.getStats(),y.m),$async$QU)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5d(new B.aX4(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$QU,w)},
ai(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ai=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dE(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ai,w)},
X8(d,e,f){return this.bjD(0,e,f)},
bjD(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$X8=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ae5(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$X8,w)}}
B.ae5.prototype={
a1H(d){return this.bAp(d)},
bAp(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a1H=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a7(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a1H,w)},
H4(d){return this.aDQ(d)},
aDQ(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$H4=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.V(o).i("a6<1,ap<n,@>>")
n=A.c0(A.D(new A.a6(o,new B.aX9(),n),!0,n.i("aB.E")))
o=n==null?A.c0([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dz(p.setParameters(r),y.X),$async$H4)
case 7:x=8
return A.c(A.dE(!0,y.y),$async$H4)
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
return A.j($async$H4,w)}}
B.c8i.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a7(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.Ux.prototype={
sayp(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.F8()
if(x!=null)x.style.objectFit=e},
as9(){var x=this,w=x.F8(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.av4(u,x.z!=null,0,t))},
sAW(d,e){var x,w,v,u,t=this
if(e==null){x=t.F8()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pS(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ac(y.l.b(x)?x:new A.d7(x,A.V(x).i("d7<1,aD>")))
for(;x.t();){w=x.gG(x)
t.x.addTrack(w)}}if(e.QH(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ac(y.l.b(x)?x:new A.d7(x,A.V(x).i("d7<1,aD>")))
for(;x.t();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aUU()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.F8()
if(u!=null){u.srcObject=t.x
x=t.F8()
x.toString
t.ahP(x)}t.sp(0,t.a.bmS(t.z!=null))},
aUU(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
F8(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].a_(0)
q=u.F8()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eQ()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
iA(d){var x=0,w=A.k(y.H),v=this
var $async$iA=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.O0()
$.t4().wA("RTCVideoRenderer-"+v.Q,new B.aXf(v),!0)
return A.i(null,w)}})
return A.j($async$iA,w)},
ahP(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Uz.prototype={
P(){return new B.UA()}}
B.UA.prototype={
X(){var x,w,v=this
v.a0()
v.a.c.a9(0,v.gb5a())
x=v.a
w=x.c
w.as=x.e
w.sayp(0,x.d===D.vP?"contain":"cover")},
b5b(){if(this.c!=null)this.m(new B.aXg())},
l(){if(this.c!=null)this.a7()},
aV(d){var x,w
this.ba(d)
A.dp(A.cN(0,0,10,0),new B.aXi(this))
x=this.a
w=x.c
w.sayp(0,x.d===D.vP?"contain":"cover")},
u(d){return new A.nI(new B.aXh(this),null)}}
B.aaa.prototype={
aKH(d,e,f,g){var x=this,w=$.aL
x.a!==$&&A.aN()
x.a=new B.a_m(d,x,new A.bk(new A.aE(w,y.c),y.u),e)
if(f.a.giW())f.a=new B.W9(g.i("@<0>").aQ(g).i("W9<1,2>")).i6(f.a)
w=A.i6(null,new B.aLb(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
aod(){var x,w
this.d=!0
x=this.c
if(x!=null)x.a_(0)
w=this.b
w===$&&A.e()
w.ai(0)}}
B.a_m.prototype={
E(d,e){if(this.e)throw A.l(A.an("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dW(d,e){if(this.e)throw A.l(A.an("Cannot add event after closing."))
if(this.d)return
this.aXF(d,e)},
hi(d){return this.dW(d,null)},
aXF(d,e){var x=this
if(x.w){x.a.a.dW(d,e)
return}x.c.kg(d,e)
x.aoe()
x.b.aod()
x.a.a.ai(0).hk(new B.bj0())},
ai(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aod()
x.c.d7(0,x.a.a.ai(0))}return x.c.a},
aoe(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dj(0)
return},
$ies:1}
B.agB.prototype={}
B.agC.prototype={}
B.Ak.prototype={
ajb(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.GG(d,e))
x.ai(0)},
afA(d){var x
if((this.b.b&4)!==0)throw A.l(B.c8Y())
x=A.c0(d)
x.toString
this.a.send(x)},
z1(d,e,f){return this.bm0(0,e,f)},
bm0(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$z1=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c8Y())
u.ai(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$z1,w)},
$ic8X:1}
B.vf.prototype={}
B.KQ.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.KQ&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.Gg.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Gg&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.hk(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.GG.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.GG&&e.a===this.a&&e.b===this.b},
gF(d){return A.hk([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Ll.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibt:1}
B.Lk.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.ayy.prototype={
gkF(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.auR(w,x)}return v},
aKr(d){d.iG(0,new B.ayC(this),new B.ayD(this),y.a)}}
B.auR.prototype={
ai(d){var x=this.b
x.e=x.d=null
return this.aFR(0)}}
B.ai9.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibt:1}
B.yl.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Ut.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yj.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.o1.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ae6.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yk.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aWU.prototype={}
B.Sn.prototype={}
B.IF.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aRS.prototype={}
B.JF.prototype={}
B.Uu.prototype={}
B.c8h.prototype={}
B.ae4.prototype={}
B.JG.prototype={}
B.JE.prototype={}
B.aX5.prototype={}
B.Uv.prototype={}
B.aXa.prototype={}
B.Di.prototype={}
B.Wy.prototype={}
B.Uw.prototype={}
B.Uy.prototype={
av4(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Uy(x,w,v)},
bmS(d){return this.av4(null,d,null,null)},
k(d){var x=this
return A.a9(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["az<~>()","~()","~(Kp)","bK(JF)","bK(Uw)","bK(o1)","~(@)","pa(@)","JE(aD)","ap<n,@>(JG)","bK(c8X)","~(vf)"])
B.b2i.prototype={
$0(){return J.csE(this.a.bf())},
$S:1}
B.b2j.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a7(v)
if(y.i.b(u)){x=u
w=A.bo(v)
this.b.dW(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c2M.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.fl(A.U(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:21}
B.c2L.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aA3.prototype={
$1(d){if(d==null)return null
return A.c1(J.m(d))},
$S:126}
B.bfr.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfq())},
$S:0}
B.bfq.prototype={
$0(){},
$S:0}
B.bff.prototype={
$1(d){this.a.xH("candidat_ice",d,!1)},
$S:157}
B.bfg.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfe(x))},
$S:0}
B.bfe.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bfh.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bfi.prototype={
$0(){},
$S:0}
B.bfj.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bfd(x,w))},
$S:38}
B.bfd.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).ez(this.b)},
$S:0}
B.bfk.prototype={
$1(d){},
$S:215}
B.bfl.prototype={
$1(d){this.a.xN()},
$S:38}
B.beS.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xH("annule",C.aT,!1)
x.mh(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.beV.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.beW.prototype={
$1(d){this.a.xH("candidat_ice",d,!1)},
$S:157}
B.beX.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.beU(x))},
$S:0}
B.beU.prototype={
$0(){return this.a.id=!0},
$S:0}
B.beY.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.beZ.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bf_.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.beT(x,w))},
$S:38}
B.beT.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).ez(this.b)},
$S:0}
B.bf0.prototype={
$1(d){},
$S:215}
B.bf1.prototype={
$1(d){this.a.xN()},
$S:38}
B.bfn.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Vr()},
$S:37}
B.bfo.prototype={
$1(d){this.a.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.beR.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfb.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfc.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bf8.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aM(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.bf9.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bfa.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).c1()},
$S:7}
B.bfm.prototype={
$1(d){return A.y(y.N,y.z)},
$S:224}
B.beN.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.beK.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.beL.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.beM.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.beQ.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.beJ.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eg,x,x,x),v=this.a,u=A.dr(A.d(v,x,x,x,x,x,C.eg,x,x,x),x,C.q,x,x,x,C.D)
return A.bw(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.beH(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.beI(v,d),x,x)],y.p),D.rb,u,x,w)},
$S:6}
B.beH.prototype={
$0(){return A.N(this.a,!1).c1()},
$S:0}
B.beI.prototype={
$0(){var x,w,v=null
A.wy(new A.qn(this.a))
x=this.b
A.N(x,!1).c1()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.I(A.M(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.beO.prototype={
$0(){},
$S:0}
B.beP.prototype={
$0(){},
$S:0}
B.bf3.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).c1()
x.HP()},
$S:0}
B.bf4.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).c1()
x.HS()},
$S:0}
B.bf5.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).c1()
x.Hv()},
$S:0}
B.bf6.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).OO().bj(0,new B.bf2(x),y.H)},
$S:0}
B.bf2.prototype={
$1(d){return this.a.apG()},
$S:10}
B.bf7.prototype={
$1(d){return A.f4(!0,A.E(this.a,C.n,C.f,C.H),C.N,!0)},
$S:92}
B.bfp.prototype={
$2(d,e){if(!d)this.a.Kt()},
$S:233}
B.bQk.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cj4(A.a0(u,u,C.k,u,u,new A.ah(u,u,A.c_(C.v.b7(t*(1-s)),3),u,u,u,C.b2),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.k,u,u,new A.ah(u,u,A.c_(C.v,2),u,u,u,C.b2),u,w,u,u,u,u,u,w)
e.toString
return A.eV(C.Z,A.a([s,w,e],y.p),C.i,C.bu,u)},
$S:1149}
B.c3e.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aM(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1150}
B.b17.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.U(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b18.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aT4(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b19.prototype={
$1(d){var x
if(d===D.PY){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b16.prototype={
$0(){var x=this.a
if(x.ay){x.DO()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aDm.prototype={
$1(d){return this.a.a7r()},
$S:23}
B.aDn.prototype={
$0(){var x=this.a
if(!x.e)x.HI()},
$S:0}
B.c3U.prototype={
$1(d){return d.length!==0},
$S:8}
B.aS7.prototype={
$1(d){return this.a.push(B.c7J(d))},
$S:23}
B.aS8.prototype={
$1(d){return this.a.push(B.c7J(d))},
$S:23}
B.aS4.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:25}
B.aS5.prototype={
$1(d){},
$S:25}
B.aS6.prototype={
$1(d){},
$S:25}
B.aRU.prototype={
$0(){return!1},
$S:36}
B.aRV.prototype={
$0(){return!1},
$S:36}
B.aRW.prototype={
$1(d){J.fK(d,new B.aRT(this.a))},
$S:157}
B.aRT.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aWX.prototype={
$1(d){},
$S:25}
B.aWY.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.JF(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:25}
B.aWZ.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cMJ(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cbf())switch(w.cx.a){case 0:w.cy=D.Q2
break
case 1:w.cy=D.Q3
break
case 3:w.cy=D.Q4
break
case 5:w.cy=D.Q0
break
case 6:w.cy=D.Q1
break
case 7:w.cy=D.vN
break
default:break}},
$S:33}
B.aX_.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cMK(w.iceGatheringState)},
$S:33}
B.aX0.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cP9(w.signalingState)},
$S:33}
B.aX1.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cOC(w.connectionState)},
$S:33}
B.aX2.prototype={
$1(d){},
$S:33}
B.aX3.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.c7J(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d7(w,A.V(w).i("d7<1,aD>"))
v=J.cp(w,new B.aWW(v),y.h)
u.$1(new B.Uw(A.D(v,!0,v.$ti.i("aB.E")),x))}},
$S:25}
B.aWW.prototype={
$1(d){return new B.pa(d,d.id,this.a.as)},
$S:z+7}
B.aX4.prototype={
$2(d,e){var x,w,v=y.M.a(A.FB(d)),u=A.y(y.N,y.z)
for(x=v.gdX(v),x=x.ga2(x);x.t();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Wy(d.id,d.type,u))},
$S:1151}
B.aX8.prototype={
$1(d){var x,w="id",v=y.f.a(A.FB(d)),u=J.dg(v)
if(u.ag(v,w))u.j(v,w,C.e.B(A.iA(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.JE(x)},
$S:z+8}
B.aX7.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.FB(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bn(j)
x=d.maxFramerate
x=x==null?o:A.bn(x)
w=d.minBitrate
w=w==null?o:A.bn(w)
v=d.numTemporalLayers
v=v==null?o:A.bn(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bn(t)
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
k=B.co8(p.h(0,"priority"))
l=k==null?D.vO:k
this.a.push(new B.JG(q,r,s,u,t,v,w,x,j,l,B.co8(p.h(0,"networkPriority"))))},
$S:23}
B.aX6.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bn(v)
u=d.parameters
u=u==null?s:A.FB(u)
t=y.z
t=A.U(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ae4())},
$S:23}
B.aX9.prototype={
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
x=$.csi()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c41.prototype={
$1(d){return J.iF(self.window.navigator.userAgent,A.bV(d,!1,!1))},
$S:8}
B.aXf.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].a_(0)
C.b.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ahP(t)
v=y.bU.c
w.push(A.hQ(t,"canplay",new B.aXb(x),!1,v))
w.push(A.hQ(t,"resize",new B.aXc(x),!1,v))
w.push(A.hQ(t,"error",new B.aXd(t),!1,v))
w.push(A.hQ(t,"ended",new B.aXe(),!1,v))
return t},
$S:142}
B.aXb.prototype={
$1(d){this.a.as9()},
$S:23}
B.aXc.prototype={
$1(d){this.a.as9()},
$S:23}
B.aXd.prototype={
$1(d){var x,w,v=this.a.error
A.q4("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Le.h(0,A.ay(v,"code"))
x.toString
w=!J.q(A.ay(v,"message"),"")?A.ay(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.nV(x,C.Ld.h(0,A.ay(v,"code")),w,null))},
$S:21}
B.aXe.prototype={
$1(d){},
$S:23}
B.aXg.prototype={
$0(){},
$S:0}
B.aXi.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aXh.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aM2("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bE(A.a0(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1152}
B.aLb.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.ik(w.glv(w),new B.aLa(v),w.gti())},
$S:0}
B.aLa.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aoe()
x=x.b
x===$&&A.e()
x.ai(0)},
$S:0}
B.bj0.prototype={
$1(d){},
$S:24}
B.aCg.prototype={
$1(d){this.a.d7(0,this.b)},
$S:25}
B.aCh.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hZ(new B.Ll("Failed to connect WebSocket"))
else this.b.ajb(1006,"error")},
$S:25}
B.aCi.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cI("data")
if(typeof x==="string")w.b=new B.KQ(A.by(x))
else if(typeof x==="object"&&A.cg7(y.m.a(x),"ArrayBuffer"))w.b=new B.Gg(A.IP(y.R.a(x),0,null))
else throw A.l(A.an("unexpected message type: "+J.aK(x).k(0)))
v.E(0,w.bf())},
$S:21}
B.aCj.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d7(0,this.b)
this.b.ajb(d.code,d.reason)},
$S:25}
B.ayC.prototype={
$1(d){var x=d.b,w=this.a
new A.d_(x,A.x(x).i("d_<1>")).dk(new B.ayz(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d_(x,A.x(x).i("d_<1>")).bvA(new B.ayA(d),new B.ayB(w,d))
w.f.dj(0)},
$S:z+10}
B.ayz.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.KQ
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Gg
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.GG){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ai(0)}}},
$S:z+11}
B.ayA.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.al(B.c8Y())
s=A.c0(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.afA(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.afA(new Uint8Array(A.bv(u)))
break $label1$1}t=A.b1("Cannot send "+J.aK(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a7(r) instanceof B.Lk))throw r}},
$S:17}
B.ayB.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.z1(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a7(q) instanceof B.Lk))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.ayD.prototype={
$1(d){var x,w=d instanceof A.Xi?d:new B.ai9(J.m(d)),v=this.a
v.f.hZ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hi(w)
v=v.a
v===$&&A.e()
v.ai(0)},
$S:33};(function aliases(){var x=B.Hi.prototype
x.aFR=x.ai
x=B.a4Q.prototype
x.aJE=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ZE.prototype,"gas1","as2",2)
w(v,"gapj","Kt",0)
w(v,"gapF","apG",1)
w(v,"gai9","Sh",0)
w(v,"gai8","Sg",0)
w(v,"gai6","Bw",0)
w(v,"gai7","HP",0)
w(v,"gaia","Si",0)
w(v,"gaon","b6u",1)
x(v=B.a7D.prototype,"gbaL","baM",6)
w(v,"gb8V","a7r",1)
w(B.Ux.prototype,"gea","l",0)
w(B.UA.prototype,"gb5a","b5b",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a5,[B.Hi,B.aA1,B.Kp,B.a7X,B.b15,B.a7D,B.abv,B.aWU,B.Sn,B.IF,B.aRS,B.Uu,B.Uv,B.aXa,B.agC,B.a_m,B.agB,B.Ak,B.vf,B.Ll,B.ai9,B.JF,B.c8h,B.ae4,B.JG,B.JE,B.aX5,B.Di,B.Wy,B.Uw,B.Uy])
v(B.W9,A.h0)
w(A.Av,[B.b2i,B.c2L,B.bfr,B.bfq,B.bfg,B.bfe,B.bfh,B.bfi,B.bfd,B.beS,B.beV,B.beX,B.beU,B.beY,B.beZ,B.beT,B.beR,B.bfb,B.bfc,B.bf8,B.bf9,B.beN,B.beK,B.beL,B.beM,B.beQ,B.beH,B.beI,B.beO,B.beP,B.bf3,B.bf4,B.bf5,B.bf6,B.b16,B.aDn,B.aRU,B.aRV,B.aXg,B.aXi,B.aLb,B.aLa,B.ayB])
w(A.qo,[B.b2j,B.c2M,B.aA3,B.bff,B.bfj,B.bfk,B.bfl,B.beW,B.bf_,B.bf0,B.bf1,B.bfn,B.bfo,B.bfa,B.bfm,B.beJ,B.bf2,B.bf7,B.c3e,B.b17,B.b18,B.b19,B.aDm,B.c3U,B.aS7,B.aS8,B.aS4,B.aS5,B.aS6,B.aRW,B.aWX,B.aWY,B.aWZ,B.aX_,B.aX0,B.aX1,B.aX2,B.aX3,B.aWW,B.aX8,B.aX7,B.aX6,B.aX9,B.c41,B.aXf,B.aXb,B.aXc,B.aXd,B.aXe,B.bj0,B.aCg,B.aCh,B.aCi,B.aCj,B.ayC,B.ayz,B.ayA,B.ayD])
w(A.Y,[B.wM,B.MP,B.Uz])
w(A.a2,[B.ZE,B.a4Q,B.UA])
w(A.Pr,[B.bfp,B.bQk,B.aRT,B.aX4,B.aXh])
w(A.X,[B.akz,B.Yy,B.zi])
v(B.apz,B.a4Q)
v(B.aWV,B.aWU)
v(B.pa,B.Sn)
v(B.ac3,B.IF)
v(B.Sm,B.aRS)
v(B.ae3,B.Uu)
v(B.ae5,B.Uv)
v(B.c8i,B.aXa)
v(B.Ux,A.dK)
w(B.agC,[B.aaa,B.ayy])
w(B.vf,[B.KQ,B.Gg,B.GG])
v(B.Lk,B.Ll)
v(B.auR,B.Hi)
w(A.ame,[B.yl,B.Ut,B.yj,B.o1,B.ae6,B.yk])
x(B.a4Q,A.eU)})()
A.aut(b.typeUniverse,JSON.parse('{"Hi":{"es":["1"]},"W9":{"h0":["1","2"],"h0.S":"1","h0.T":"2"},"MP":{"Y":[],"o":[]},"wM":{"Y":[],"o":[]},"ZE":{"a2":["wM"]},"akz":{"X":[],"o":[]},"Yy":{"X":[],"o":[]},"zi":{"X":[],"o":[]},"apz":{"a2":["MP"]},"pa":{"Sn":[]},"ac3":{"IF":[]},"ae3":{"Uu":[]},"ae5":{"Uv":[]},"Ux":{"dK":["Uy"],"b_":[]},"Uz":{"Y":[],"o":[]},"UA":{"a2":["Uz"]},"a_m":{"es":["1"]},"Ak":{"c8X":[]},"KQ":{"vf":[]},"Gg":{"vf":[]},"GG":{"vf":[]},"Ll":{"bt":[]},"Lk":{"bt":[]},"auR":{"es":["@"]},"ai9":{"bt":[]}}'))
A.ckA(b.typeUniverse,JSON.parse('{"Hi":1,"a_m":1,"agC":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("Ak"),L:x("bt"),_:x("az<@>"),x:x("az<~>"),T:x("B<ap<n,K>>"),t:x("B<ap<n,@>>"),Q:x("B<IF>"),B:x("B<ae4>"),O:x("B<JG>"),o:x("B<Wy>"),d:x("B<jF<@>>"),s:x("B<n>"),p:x("B<o>"),r:x("B<a5?>"),m:x("aD"),M:x("S4<a5?,a5?>"),l:x("F<aD>"),F:x("F<ap<n,@>>"),J:x("F<Wy>"),j:x("F<@>"),I:x("F<w>"),P:x("ap<n,@>"),f:x("ap<@,@>"),E:x("Sn"),G:x("IF"),h:x("pa"),R:x("qW"),a:x("bK"),K:x("a5"),W:x("JE"),Y:x("Uu"),e:x("Uv"),v:x("Di"),Z:x("agB<a5?>"),N:x("n"),i:x("ry"),k:x("fI"),D:x("vf"),U:x("ad<n>"),g:x("dc<Kp>"),n:x("dc<~>"),V:x("bk<Ak>"),u:x("bk<@>"),w:x("bk<~>"),bU:x("ZL<aD>"),C:x("pT<aD>"),cF:x("aE<Ak>"),c:x("aE<@>"),d4:x("aE<~>"),q:x("Fc"),y:x("K"),z:x("@"),S:x("w"),A:x("aD?"),cO:x("ap<n,@>?"),X:x("a5?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rb=new A.Q(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.a8B=new B.a7X(C.c_)
D.ac_=new A.R(8,20,8,20)
D.af9=new A.et(1,C.bc,C.wF,null)
D.Cz=new A.ab(57639,"MaterialIcons",null,!1)
D.agT=new A.ab(58337,"MaterialIcons",null,!1)
D.agU=new A.ab(58341,"MaterialIcons",null,!1)
D.ah0=new A.ab(58721,"MaterialIcons",null,!0)
D.ah5=new A.ab(58888,"MaterialIcons",null,!1)
D.ah7=new A.ab(59048,"MaterialIcons",null,!1)
D.ah8=new A.ab(59049,"MaterialIcons",null,!1)
D.ajA=new A.ar(C.nU,null,C.h,null,null)
D.ajz=new A.ar(C.nU,28,C.h,null,null)
D.ahc=new A.ab(61044,"MaterialIcons",null,!1)
D.ajL=new A.ar(D.ahc,null,C.h,null,null)
D.CN=new A.ab(58923,"MaterialIcons",null,!1)
D.ajO=new A.ar(D.CN,null,C.h,null,null)
D.ajN=new A.ar(D.CN,20,C.h,null,null)
D.awO=A.a(x([1,2,4,8,16]),A.aA("B<w>"))
D.FD=A.a(x([]),y.Q)
D.Lw=new A.fR("FlutterWebRTC.Method",C.bo,null)
D.aPo=new B.o1(0,"RTCIceConnectionStateNew")
D.aPp=new B.o1(1,"RTCIceConnectionStateChecking")
D.aPq=new B.o1(2,"RTCIceConnectionStateCompleted")
D.aPr=new B.o1(3,"RTCIceConnectionStateConnected")
D.aPs=new B.o1(4,"RTCIceConnectionStateCount")
D.PY=new B.o1(5,"RTCIceConnectionStateFailed")
D.aPt=new B.o1(6,"RTCIceConnectionStateDisconnected")
D.PZ=new B.o1(7,"RTCIceConnectionStateClosed")
D.Q_=new B.Ut(0,"RTCIceGatheringStateNew")
D.aPu=new B.Ut(1,"RTCIceGatheringStateGathering")
D.aPv=new B.Ut(2,"RTCIceGatheringStateComplete")
D.vN=new B.yj(0,"RTCPeerConnectionStateClosed")
D.Q0=new B.yj(1,"RTCPeerConnectionStateFailed")
D.Q1=new B.yj(2,"RTCPeerConnectionStateDisconnected")
D.Q2=new B.yj(3,"RTCPeerConnectionStateNew")
D.Q3=new B.yj(4,"RTCPeerConnectionStateConnecting")
D.Q4=new B.yj(5,"RTCPeerConnectionStateConnected")
D.Q5=new B.yk(0,"veryLow")
D.vO=new B.yk(1,"low")
D.Q6=new B.yk(2,"medium")
D.Q7=new B.yk(3,"high")
D.aPw=new B.yl(0,"RTCSignalingStateStable")
D.aPx=new B.yl(1,"RTCSignalingStateHaveLocalOffer")
D.aPy=new B.yl(2,"RTCSignalingStateHaveRemoteOffer")
D.aPz=new B.yl(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aPA=new B.yl(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Q8=new B.yl(5,"RTCSignalingStateClosed")
D.aPB=new B.Uy(0,0,0)
D.vP=new B.ae6(0,"RTCVideoViewObjectFitContain")
D.Q9=new B.ae6(1,"RTCVideoViewObjectFitCover")
D.x8=new A.A(!0,C.aE,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXv=new A.A(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ca6=null
$.cjy=!1
$.chF=1
$.cPy=A.U(["very-low",D.Q5,"low",D.vO,"medium",D.Q6,"high",D.Q7],y.N,A.aA("yk"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cTm","axU",()=>new B.aWV())
x($,"cRp","cbf",()=>C.c.q(A.ay(A.ay(A.ay(A.caV(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cYv","csi",()=>A.U([D.Q5,"very-low",D.vO,"low",D.Q6,"medium",D.Q7,"high"],A.aA("yk"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"m4nDkC7G1HsPvhPyu+ke+B77S9E=");