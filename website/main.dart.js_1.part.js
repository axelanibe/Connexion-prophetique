((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Gn:function Gn(){},UN:function UN(d){this.$ti=d},aZJ:function aZJ(d){this.a=d},aZK:function aZK(d,e){this.a=d
this.b=e},
c8t(d){var x
B.bQq()
if(d.length===0)return
x=A.bE(new B.bR4(d))
self.window.addEventListener("beforeunload",x)
$.bXC=new B.bR3(x)},
bQq(){var x=$.bXC
if(x!=null)x.$0()
$.bXC=null},
bR4:function bR4(d){this.a=d},
bR3:function bR3(d){this.a=d},
awN(d){var x,w,v=new B.awO(),u=J.L(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.a0(u.h(d,"appele_id"))
A.a0(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.awM(t,x,w)},
bWf(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mv(t,y.N,y.z):C.aC
if(u.h(d,"cree_le")!=null)A.bH(J.o(u.h(d,"cree_le")))
return new B.Jq(s,x,w,v)},
cgg(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a2N
x=A.a([],y.t)
for(r=J.a7(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mv(s,u,t))}return new B.a63(x)},
c9l(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nS(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.aoc(w,v)},
cuJ(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aof(u,A.jz(w)?w:null,v)},
awM:function awM(d,e,f){this.a=d
this.c=e
this.w=f},
awO:function awO(){},
Jq:function Jq(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a63:function a63(d){this.a=d},
aub(d){return B.cvD(d)},
cvD(d){var x=0,w=A.i(y.y),v
var $async$aub=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aub,w)},
c12(d,e,f,g,h,i,j,k,l,m){return new B.vL(f,m,h,l,i,d,j,k,e,g,null)},
c5M(d,e,f,g,h,i,j,k,l,m,n){return new B.aid(e,g,f,d,n,k,j,i,h,l,m,null)},
c7y(d,e){var x=null
return new A.X(C.mK,A.k(d.toUpperCase(),x,2,C.W,x,x,A.bD(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.Q,x,x,!0,x,1.2,x,x,x,x,x,x),C.al,x,x),x)},
vL:function vL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
XZ:function XZ(d,e){var _=this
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
bbi:function bbi(d){this.a=d},
bbh:function bbh(){},
bb4:function bb4(d){this.a=d},
bb5:function bb5(d){this.a=d},
bb3:function bb3(d){this.a=d},
bb6:function bb6(d){this.a=d},
bb7:function bb7(){},
bb8:function bb8(d){this.a=d},
bb2:function bb2(d,e){this.a=d
this.b=e},
bb9:function bb9(){},
bba:function bba(d){this.a=d},
baI:function baI(d){this.a=d},
baL:function baL(d){this.a=d},
baM:function baM(d){this.a=d},
baN:function baN(d){this.a=d},
baK:function baK(d){this.a=d},
baO:function baO(d){this.a=d},
baP:function baP(d){this.a=d},
baQ:function baQ(d){this.a=d},
baJ:function baJ(d,e){this.a=d
this.b=e},
baR:function baR(){},
baS:function baS(d){this.a=d},
bbc:function bbc(d){this.a=d},
bbd:function bbd(d){this.a=d},
bbe:function bbe(d){this.a=d},
bbf:function bbf(d){this.a=d},
bb1:function bb1(d){this.a=d},
baZ:function baZ(d,e){this.a=d
this.b=e},
bb_:function bb_(d){this.a=d},
bb0:function bb0(d){this.a=d},
bbb:function bbb(){},
baE:function baE(d,e){this.a=d
this.b=e},
baC:function baC(d,e){this.a=d
this.b=e},
baD:function baD(d,e){this.a=d
this.b=e},
baH:function baH(d){this.a=d},
baB:function baB(d){this.a=d},
baz:function baz(d){this.a=d},
baA:function baA(d,e){this.a=d
this.b=e},
baF:function baF(){},
baG:function baG(){},
baU:function baU(d){this.a=d},
baV:function baV(d){this.a=d},
baW:function baW(d){this.a=d},
baX:function baX(d){this.a=d},
baT:function baT(d){this.a=d},
baY:function baY(d){this.a=d},
bbg:function bbg(d){this.a=d},
aid:function aid(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
WY:function WY(d,e){this.c=d
this.a=e},
y5:function y5(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
LI:function LI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amZ:function amZ(d,e){var _=this
_.d=$
_.dV$=d
_.b9$=e
_.c=_.a=null},
bEt:function bEt(d,e){this.a=d
this.b=e},
a2Y:function a2Y(){},
cyq(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a7(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.c.bn(j,"video/"))m=C.c.bU(j,6)}else if(l==="outbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b9(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.b9(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.b9(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.b9(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.b9(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b9(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.b9(k.h(0,"jitter"))
if(r==null)r=d
i=A.b9(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b9(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.b9(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.p(k.h(0,"state"),"succeeded")){i=A.b9(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.b9(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.b9(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.Q(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c8D(d){var x=new B.bRu(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aC(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bRu:function bRu(){},
aYx:function aYx(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aYz:function aYz(d){this.a=d},
aYA:function aYA(d){this.a=d},
aYB:function aYB(d){this.a=d},
aYy:function aYy(d){this.a=d},
a5L:function a5L(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aA1:function aA1(d){this.a=d},
aA2:function aA2(d){this.a=d},
c8T(d){var x=y.U,w=A.G(new A.ak(A.a(d.split(" "),y.s),new B.bRX(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaG(w),0)).toUpperCase()},
bRX:function bRX(){},
a9w:function a9w(){this.a=null},
aTn:function aTn(){},
oy:function oy(d,e){this.e=d
this.b=e},
aOC:function aOC(d){this.a=d},
aOD:function aOD(d){this.a=d},
bVu(d){var x=new B.aa3(d)
x.aHw(d)
return x},
aa3:function aa3(d){this.d=d
this.c=null},
aOz:function aOz(d){this.a=d},
aOA:function aOA(d){this.a=d},
aOB:function aOB(d){this.a=d},
Rh:function Rh(){},
aOo:function aOo(){},
aOp:function aOp(){},
aOq:function aOq(d){this.a=d},
aOn:function aOn(d){this.a=d},
clF(d,e){var x=y.N
x=new B.ac8(d,e,A.z(x,y.E),A.z(x,y.z))
x.aHG(d,e)
return x},
ac8:function ac8(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aTp:function aTp(d){this.a=d},
aTq:function aTq(d){this.a=d},
aTr:function aTr(d){this.a=d},
aTs:function aTs(d){this.a=d},
aTt:function aTt(d){this.a=d},
aTu:function aTu(d){this.a=d},
aTv:function aTv(d){this.a=d},
aTw:function aTw(d){this.a=d},
aTo:function aTo(d){this.a=d},
aTx:function aTx(d){this.a=d},
clI(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d4(x,A.a2(x).i("d4<1,ar>"))
x=J.cP(x,new B.aTB(),y.W)
return A.G(x,!0,x.$ti.i("ay.E"))},
clH(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aTA(w))
return w},
clG(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aTz(w))
return w},
aTB:function aTB(){},
aTA:function aTA(d){this.a=d},
aTz:function aTz(d){this.a=d},
aca:function aca(d){this.a=d},
aTC:function aTC(){},
bW4:function bW4(d){this.a=d},
cwV(){return C.b.m8(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bS4())!==-1},
bS4:function bS4(){},
c3J(){var x=A.a([],y.d),w=$.c3K
$.c3K=w+1
return new B.Tb(w,x,D.aE9,$.a8())},
Tb:function Tb(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aTI:function aTI(d){this.a=d},
aTE:function aTE(d){this.a=d},
aTF:function aTF(d){this.a=d},
aTG:function aTG(d){this.a=d},
aTH:function aTH(){},
bW5(d,e,f){return new B.Td(d,f,e,null)},
Td:function Td(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Te:function Te(){this.c=this.a=null},
aTJ:function aTJ(){},
aTL:function aTL(d){this.a=d},
aTK:function aTK(d){this.a=d},
c1H(d,e,f,g){var x,w={}
w.a=d
x=new B.a8f(g.i("a8f<0>"))
x.aHe(e,f,w,g)
return x},
a8f:function a8f(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aHH:function aHH(d,e){this.a=d
this.b=e},
aHG:function aHG(d){this.a=d},
YF:function YF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
beB:function beB(){},
aeG:function aeG(d){this.b=this.a=$
this.$ti=d},
aeH:function aeH(){},
bUd(d,e){return B.cfg(d,e)},
cfg(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bUd=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Z7("ws")&&!d.Z7("wss"))throw A.j(A.fh(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.z2(r,A.hM(null,null,null,!1,y.D))
u=new A.aw($.aC,y.cF)
p=new A.b8(u,y.V)
if(J.p(r.readyState,1))p.cY(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hN(new B.Kp("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pi(r,"open",!1,y.C).gS(0).bd(0,new B.ayV(p,q),y.H)
t=y.C
s=y.H
new A.pi(r,"error",!1,t).gS(0).bd(0,new B.ayW(p,q),s)
A.hz(r,"message",new B.ayX(q),!1,y.m)
new A.pi(r,"close",!1,t).gS(0).bd(0,new B.ayY(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bUd,w)},
z2:function z2(d,e){this.a=d
this.b=e},
ayV:function ayV(d,e){this.a=d
this.b=e},
ayW:function ayW(d,e){this.a=d
this.b=e},
ayX:function ayX(d){this.a=d},
ayY:function ayY(d,e){this.a=d
this.b=e},
bWJ(){return new B.Ko("Connection Closed")},
up:function up(){},
JU:function JU(d){this.a=d},
Fk:function Fk(d){this.a=d},
FL:function FL(d,e){this.a=d
this.b=e},
Kp:function Kp(d){this.a=d},
Ko:function Ko(d){this.a=d},
ceF(d){var x=null,w=$.aC,v=new B.aeG(y.Z),u=y.X,t=A.hM(x,x,x,!0,u),s=A.hM(x,x,x,!0,u)
v.a=B.c1H(new A.cN(s,A.u(s).i("cN<1>")),new A.Mb(t),!0,u)
v.b=B.c1H(new A.cN(t,A.u(t).i("cN<1>")),new A.Mb(s),!1,u)
v=new B.avj(new A.b8(new A.aw(w,y.d4),y.w),v)
v.aGZ(d)
return v},
avj:function avj(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
avn:function avn(d){this.a=d},
avk:function avk(d){this.a=d},
avl:function avl(d){this.a=d},
avm:function avm(d,e){this.a=d
this.b=e},
avo:function avo(d){this.a=d},
as9:function as9(d,e){this.b=d
this.a=e},
agc:function agc(d){this.a=d},
cwv(d){switch(d){case"new":return D.aDX
case"checking":return D.aDY
case"connected":return D.aE_
case"completed":return D.aDZ
case"failed":return D.Pf
case"disconnected":return D.aE1
case"closed":return D.Pg
case"count":return D.aE0}return D.Pg},
cww(d){switch(d){case"new":return D.Ph
case"gathering":return D.aE2
case"complete":return D.aE3}return D.Ph},
cyG(d){switch(d){case"stable":return D.aE4
case"have-local-offer":return D.aE5
case"have-local-pranswer":return D.aE7
case"have-remote-offer":return D.aE6
case"have-remote-pranswer":return D.aE8
case"closed":return D.Pq}return D.Pq},
cye(d){switch(d){case"new":return D.Pk
case"connecting":return D.Pl
case"connected":return D.Pm
case"closed":return D.uX
case"disconnected":return D.Pj
case"failed":return D.Pi}return D.uX},
c9J(d){if(d==null)return null
return $.cz2.h(0,d)},
xf:function xf(d,e){this.a=d
this.b=e},
T7:function T7(d,e){this.a=d
this.b=e},
xd:function xd(d,e){this.a=d
this.b=e},
nm:function nm(d,e){this.a=d
this.b=e},
acb:function acb(d,e){this.a=d
this.b=e},
xe:function xe(d,e){this.a=d
this.b=e},
aTm:function aTm(){},
Ri:function Ri(){},
HF:function HF(){},
aOm:function aOm(){},
IF:function IF(d,e,f){this.a=d
this.b=e
this.c=f},
T8:function T8(){},
bW3:function bW3(){},
ac9:function ac9(){},
IG:function IG(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
IE:function IE(){},
aTy:function aTy(d){this.d=d},
T9:function T9(){},
aTD:function aTD(){},
Cp:function Cp(d,e){this.a=d
this.b=e},
Vb:function Vb(d,e){this.b=d
this.d=e},
Ta:function Ta(d,e){this.b=d
this.c=e},
Tc:function Tc(d,e,f){this.a=d
this.b=e
this.c=f},
bXW(){var x=0,w=A.i(y.H),v
var $async$bXW=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bXW,w)},
bV9(d){var x=0,w=A.i(y.y)
var $async$bV9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bV9,w)},
aao(d){var x=0,w=A.i(y.H),v
var $async$aao=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b3o("enableSpeakerphone",A.Q(["enable",d],y.N,v),v,v),$async$aao)
case 2:return A.f(null,w)}})
return A.h($async$aao,w)},
aQs(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aQs=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mv(y.f.a(A.EJ(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.VF(0,u),$async$aQs)
case 5:case 4:v=A.ds(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aQs,w)},
b3o(d,e,f,g){return B.cp9(d,e,f,g,f.i("0?"))},
cp9(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b3o=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b3n(),$async$b3o)
case 3:v=D.KO.c9(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b3o,w)},
b3n(){var x=0,w=A.i(y.H),v,u
var $async$b3n=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c5B?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.KO.c9("initialize",A.Q(["options",A.z(v,u)],v,u),!1,y.H),$async$b3n)
case 4:$.c5B=!0
case 3:return A.f(null,w)}})
return A.h($async$b3n,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Gn.prototype={
D(d,e){this.a.D(0,e)},
dP(d,e){this.a.dP(d,e)},
av(d){return this.a.av(0)},
$ieg:1}
B.UN.prototype={
hY(d){var x=A.cu("subscription"),w=A.hM(new B.aZJ(x),null,null,!0,this.$ti.y[1])
x.b=d.i7(new B.aZK(this,w),w.goQ(w),w.grC())
return new A.cN(w,A.u(w).i("cN<1>"))}}
B.awM.prototype={}
B.Jq.prototype={}
B.a63.prototype={}
B.vL.prototype={
O(){return new B.XZ(A.b5(y.N),C.R)}}
B.XZ.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.X()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aYx(B.c3J(),B.c3J())
o.d!==$&&A.aP()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a5L(new A.cW(n,n,y.g),new A.cW(n,n,y.n))
o.e!==$&&A.aP()
o.e=v
x.ch=new B.bbi(o)
o.fx=!0
u=new B.a9w()
o.fr!==$&&A.aP()
o.fr=u
t=w.x
if(t!=null){s=$.jA()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jA()
s=o.r
r=w.e
p=w.d
t.bjd(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Ul()
return}if(x.f)u.tc("assets/audio/tonalite-appel.wav")
o.r7()},
m(){var x=this,w=x.cx
if(w!=null)w.Z(0)
w=x.cy
if(w!=null)w.Z(0)
w=x.db
if(w!=null)w.Z(0)
w=x.dx
if(w!=null)w.Z(0)
w=x.dy
if(w!=null)w.Z(0)
w=x.fr
w===$&&A.c()
w.e1()
if(x.fx)w.hf()
w=$.jA()
if(!(w.r&&w.a===x.r&&!x.y)){B.bQq()
w=x.d
w===$&&A.c()
w.hf()
w=x.e
w===$&&A.c()
w.LP()}x.a6()},
Ul(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ul=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aM()
s.w=o.gNs()
o=$.jA()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aK(o,0,!1).eQ(n)}B.c8t(s.r)
u=4
s.a.toString
o=$.aM()
x=7
return A.b(o.c3("/messagerie/appels/"+s.r+"/signaux"),$async$Ul)
case 7:r=e
for(o=J.a7(r),n=s.f;o.t();){q=o.gH(o)
p=B.bWf(q)
n.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lX(A.w("Appel termin\xe9"))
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
n.f=new B.bb4(s)
n.r=new B.bb5(s)
n.w=new B.bb6(s)
s.z=!0
if(o)s.p(new B.bb7())
s.db=A.jV(C.cw,new B.bb8(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bJ(n,A.u(n).i("bJ<1>")).df(s.gaoZ())
o=o.w
s.dy=new A.bJ(o,A.u(o).i("bJ<1>")).df(new B.bb9())
s.cx=A.jV(C.eG,new B.bba(s))
s.x_()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Ul,w)},
aOC(){var x=this.cy
if(x!=null)x.Z(0)
this.cy=A.db(C.de,new B.baI(this))},
r7(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$r7=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$r7)
case 10:r=a0
j=s.r=B.awN(r).a
x=8
break
case 9:i=$.aM()
x=11
return A.b(i.DM(j.c),$async$r7)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jA()
i.biU(j)
B.c8t(s.r)
if(s.a.f)i.X4()
q=B.awN(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lX(A.w("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aM()
s.w=j.gNs()
f="ice"
s.a.toString
j=$.aM()
p=j.XZ()
o=s.Ir()
x=12
return A.b(p,$async$r7)
case 12:n=a0
m=B.cgg(n)
x=15
return A.b(o,$async$r7)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.baL(s))
x=16
return A.b(A.iy(C.k9,null,y.z),$async$r7)
case 16:if(s.c==null){x=1
break}s.lX(null)
x=1
break
case 14:s.aOC()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vN(A.Q(["iceServers",m.a],y.N,y.z),h),$async$r7)
case 17:j.f=new B.baM(s)
j.r=new B.baN(s)
j.w=new B.baO(s)
if(s.c==null){x=1
break}s.p(new B.baP(s))
i.bpZ()
s.db=A.jV(C.cw,new B.baQ(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bJ(i,A.u(i).i("bJ<1>")).df(s.gaoZ())
i=j.w
s.dy=new A.bJ(i,A.u(i).i("bJ<1>")).df(new B.baR())
s.a.toString
i=$.aM()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.aM()
j.Ww(C.c.ts("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jV(C.eG,new B.baS(s))
s.x_()
u=2
x=6
break
case 4:u=3
e=t
k=A.ad(e)
if(s.c==null){x=1
break}A.nV().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.az1(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ef?k.a:s.aZn(f)
j.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lX(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$r7,w)},
aZn(d){if(d==="ice")return A.w("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.w("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.w("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Ir(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$Ir=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a2y(),$async$Ir)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.EC(s.a.d==="video"||s.at),$async$Ir)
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
return A.h($async$Ir,w)},
a2y(){var x=0,w=A.i(y.y),v,u=this
var $async$a2y=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.aub(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a2y,w)},
x_(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$x_=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aM()
x=7
return A.b(p.c3("/messagerie/appels/"+s.r+"/signaux"),$async$x_)
case 7:r=e
for(p=J.a7(r);p.t();){q=p.gH(p)
s.ap_(B.bWf(q))}u=2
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
return A.h($async$x_,w)},
ap_(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Jm(d)
break
case"reponse":if(!t.a.f)return
v=B.c9l(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.VE(A.Q(["sdp",v.a,"type",v.b],y.N,y.z)).bd(0,new B.bbc(t),y.a).fP(new B.bbd(t))
break
case"candidat_ice":u=B.cuJ(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.Vx(A.Q(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.Dg().bd(0,new B.bbe(t),y.a).fP(new B.bbf(t))
break
case"refuse":t.lX(A.w("Appel refus\xe9"))
break
case"annule":t.lX(A.w("Appel annul\xe9"))
break
case"termine":t.lX(A.w("Appel termin\xe9"))
break}},
Jm(d){return this.b62(d)},
b62(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jm=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c9l(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rD(),$async$Jm)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.bb1(s))
$.jA().auU("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.Dh(A.Q(["sdp",o.a,"type",o.b],y.N,y.z)),$async$Jm)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.TR()
s.a3D("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lX(A.w("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Jm,w)},
TR(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$TR=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Z(0)
t=u.fr
t===$&&A.c()
t.e1()
u.p(new B.baZ(u,!1))
t=$.jA()
t.bsb()
s=u.Q
t.aaC(u.as,s)
B.bXW()
case 1:return A.f(v,w)}})
return A.h($async$TR,w)},
wT(d,e,f){return this.aQh(d,e,f)},
a3D(d,e){return this.wT(d,e,!0)},
aQh(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wT=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aM()
x=6
return A.b(s.asV(t.r,e,d),$async$wT)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lX(A.w("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wT,w)},
Jc(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Jc=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Z(0)
r=s.fr
r===$&&A.c()
r.e1()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aM()
x=9
return A.b(q.Mi(r,"termine"),$async$Jc)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bQq()
$.jA().OD()
r=s.c
if(r!=null)A.R(r,!1).c7()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Jc,w)},
amH(){var x=this
if(!x.x||x.y)return
$.jA().btK()
x.p(new B.bb_(x))
$.aU.aT$.push(new B.bb0(x))},
lX(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Z(0)
x=v.fr
x===$&&A.c()
x.e1()
x=v.r
if(x.length!==0){v.a.toString
w=$.aM()
w.Mi(x,"termine").fP(new B.bbb())}if(d!=null&&v.c!=null)v.c.C(y.q).f.M(A.a5(u,u,u,u,u,C.i,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bQq()
$.jA().OD()
x=v.c
if(x!=null)A.R(x,!1).c7()},
QU(){var x=0,w=A.i(y.H),v=this,u,t
var $async$QU=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a1D(u),$async$QU)
case 2:if(v.c!=null)v.p(new B.baE(v,u))
$.jA().aaC(v.as,u)
return A.f(null,w)}})
return A.h($async$QU,w)},
QT(){var x=0,w=A.i(y.H),v=this,u,t
var $async$QT=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.QM(!v.as),$async$QT)
case 2:u=$.jA()
t=v.Q
u.aaC(v.as,t)
return A.f(null,w)}})
return A.h($async$QT,w)},
QM(d){return this.aJi(d)},
aJi(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$QM=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.FP(d),$async$QM)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ad(o)
A.nV().$1("Appel : haut-parleur impossible : "+A.az1(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.baC(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$QM,w)},
QR(){var x=0,w=A.i(y.H),v=this,u,t
var $async$QR=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a1z(u),$async$QR)
case 2:if(v.c!=null)v.p(new B.baD(v,u))
$.jA().bq9(u)
return A.f(null,w)}})
return A.h($async$QR,w)},
GE(){var x=0,w=A.i(y.H),v=this,u
var $async$GE=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.VO(),$async$GE)
case 2:return A.f(null,w)}})
return A.h($async$GE,w)},
aoh(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jA()
if(w.x){u=A.w(v)
x=C.d.aA(w.CW.a,1e6)
return u+" "+(C.c.bG(C.d.k(C.d.aA(x,60)),2,"0")+":"+C.c.bG(C.d.k(C.d.af(x,60)),2,"0"))}if(w.z)return w.a.f?A.w("\xc7a sonne\u2026"):A.w(v)
return A.w("Connexion\u2026")},
QV(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$QV=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.w("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Km(),$async$QV)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.w("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.baH(u))
$.jA().auU("video")
u.a3D("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$QV,w)},
Gm(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Gm=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Qb(),$async$Gm)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cx(s)?A.w("Statistiques indisponibles pour cet appel."):B.c8D(s)
t=u.c
t.toString
x=4
return A.b(A.c4(null,null,!0,null,new B.baB(r),t,null,!0,y.H),$async$Gm)
case 4:case 1:return A.f(v,w)}})
return A.h($async$Gm,w)},
GH(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$GH=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.CF(),$async$GH)
case 5:if(u.c!=null)u.p(new B.baF())
x=1
break
case 4:x=6
return A.b(t.zh(),$async$GH)
case 6:if(!e){t=u.c
if(t!=null){s=A.w("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.M(A.a5(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.baG())
case 1:return A.f(v,w)}})
return A.h($async$GH,w)},
b1e(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.abV,u,new B.baU(v),!1,u,u,u,u,u,A.k(A.w("Basculer"),u,u,u,u,u,C.cU,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.bR(x?D.a95:D.a91,C.h,u,u)
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.baV(v),!1,u,u,u,u,u,A.k(x?A.w("Arr\xeater le partage"):A.w("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cU,u,u,u),u,u))}if(v.x){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.abS,u,new B.baW(v),!1,u,u,u,u,u,A.k(A.w("Statistiques"),u,u,u,u,u,C.cU,u,u,u),u,u))
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.abK,u,new B.baX(v),!1,u,u,u,u,u,A.k(A.w("R\xe9duire"),u,u,u,u,u,C.cU,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.eZ(D.qr,new B.baY(t),x,!1,u,y.H)},
u(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qS(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eh(p,B.bW5(o.e,!1,D.Pr),C.q,!1,p,q.gafE(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aN)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cy(A.M(A.a([new B.LI(x,v,u,56,p),C.L,B.c7y(x,22),C.p,A.k(q.aoh(),p,p,p,p,p,D.wl,p,p,p)],y.p),C.m,C.f,C.H),p,p)}o=A.a([A.aby(0,x),A.h1(p,A.mH(A.a9(12),B.bW5(o.d,!0,D.Pr),C.aX),160,p,p,16,16,110),A.h1(p,new A.ax(36,36,A.aX(!1,D.abU,C.k,p,C.n,p,p,p,p,q.gafE(),p,A.cU(C.a27,p,p,p,p,C.M,C.dc,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.h1(p,new B.WY(q.gamG(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.h1(24,B.c5M(q.ay,!0,v,x,q.gafH(),q.gafD(),q.gafF(),q.gafG(),q.galu(),q.gaml(),!0),p,p,0,0,p,p))
o=A.eL(C.bp,o,C.i,C.bl,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.h1(p,A.tx(B.bW5(o.e,!1,D.uZ),0),1,p,0,p,0,1))
if(q.x)v.push(A.h1(p,new B.WY(q.gamG(),p),p,p,16,p,16,p))
o=B.c7y(q.a.e,24)
u=A.k(q.aoh(),p,p,p,p,p,D.wl,C.al,p,p)
t=q.a
s=t.e
t=t.r
t=A.aq(A.cy(new B.LI(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.M(A.a([C.L,o,C.p,new A.X(C.mK,u,p),t,B.c5M(q.ay,!1,r,s,q.gafH(),q.gafD(),q.gafF(),q.gafG(),q.galu(),q.gaml(),q.x),C.L],x),C.m,C.f,C.j))
v=A.eL(C.bp,v,C.i,C.bl,p)
o=v}return A.aSD(w,A.dH(p,C.l,A.fF(!0,o,C.M,!0),p,p,p),new B.bbg(q),y.K)}}
B.aid.prototype={
u(d){var x,w,v=this,u=null,t=A.a9(28),s=A.aq(new B.y5(C.rN,v.e,A.w("Haut-parleur"),v.x,u,u),1),r=v.f?D.a98:D.a99,q=A.w("Appel vid\xe9o")
r=A.aq(new B.y5(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a8V:D.a8U
w=y.p
q=A.ai(A.a([s,r,A.aq(new B.y5(x,q,A.w("Muet"),v.w,u,u),1)],w),C.m,C.f,C.j,u)
x=A.w("Plus")
return A.ah(u,A.M(A.a([q,C.L,A.ai(A.a([A.aq(new B.y5(C.BV,!1,x,v.r?v.Q:u,u,u),1),A.aq(new B.y5(D.BN,!1,A.w("Terminer"),v.as,C.eD,u),1),D.a7e],w),C.m,C.f,C.j,u)],w),C.m,C.f,C.H),C.k,u,u,new A.au(D.qr,u,u,t,u,u,C.B),u,u,u,C.rb,D.a6U,u,u,u)}}
B.WY.prototype={
u(d){var x=null
return A.M(A.a([new A.ax(48,48,A.aX(!1,D.abJ,C.k,x,C.n,x,x,x,x,this.c,x,A.cU(C.mh,x,x,x,x,C.M,C.dc,x)),x),C.a3,A.k(A.w("R\xe9duire"),x,x,x,x,x,C.Rk,x,x,x)],y.p),C.m,C.f,C.H)}}
B.y5.prototype={
u(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.mh
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cU(s,t,t,t,t,C.M,C.dc,t)
return A.tx(A.M(A.a([new A.ax(72,72,A.aX(!1,A.bR(u.c,x,t,30),C.k,t,C.n,t,t,t,t,r,t,v),t),C.p,A.k(u.e,t,t,t,t,t,D.aNY,C.al,t,t)],y.p),C.m,C.f,C.H),w)}}
B.LI.prototype={
O(){return new B.amZ(null,null)}}
B.amZ.prototype={
U(){var x,w=this
w.X()
x=A.bX(null,A.cq(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Om(0,!0)
w.d!==$&&A.aP()
w.d=x},
aV(d){var x,w
this.b7(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cq(0,0,x?1100:2400,0)
w.Om(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aGa()},
u(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mE(v,x,v,t):A.mE(C.t,v,A.k(B.c8T(u.c),v,v,v,v,v,A.bD(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.ax(r,r,A.hY(q,new B.bEt(w,s),u),v)}}
B.a2Y.prototype={
m(){var x=this,w=x.b9$
if(w!=null)w.P(0,x.geM())
x.b9$=null
x.a6()},
bL(){this.cB()
this.co()
this.eN()}}
B.aYx.prototype={
EC(d){return this.brT(d)},
brT(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$EC=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jq(0),$async$EC)
case 3:$.auH()
s=y.N
r=A.Q(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.Q(["facingMode","user","width",A.Q(["ideal",640],s,q),"height",A.Q(["ideal",480],s,q),"frameRate",A.Q(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.Rh().zP(0,A.Q(["audio",r,"video",q],s,y.z)),$async$EC)
case 4:p=f
u.b=p
t.sA2(0,p)
case 1:return A.f(v,w)}})
return A.h($async$EC,w)},
vN(d,e){return this.bsI(d,e)},
bsI(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vN=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jq(0),$async$vN)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.EC(e),$async$vN)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.auH().a8x(d,A.z(y.N,y.z)),$async$vN)
case 6:t=v.a=g
s=u.FE(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.Vu(0,p,u),$async$vN)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.b(v.BF(),$async$vN)
case 11:t.e=new B.aYz(v)
t.Q=new B.aYA(v)
t.d=new B.aYB(v)
return A.f(null,w)}})
return A.h($async$vN,w)},
aOq(d){var x,w,v,u=this
u.c=d
x=d.qS(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sA2(0,d)
u.Gz()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sA2(0,d)
v=u.r
if(v!=null)v.$0()}}},
Gz(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Gz=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Pk(0)
if(m==null)m=C.X
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aQs(n,s),$async$Gz)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ad(l)
A.nV().$1("Appel : volume distant impossible : "+A.az1(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Gz,w)},
BF(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$BF=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.Q(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.clI(o)
m=B.clH(o)
B.clG(o)
r=new B.aTy(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.FT(r),$async$BF)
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
return A.h($async$BF,w)},
Dg(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Dg=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ae("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.WI(0),$async$Dg)
case 3:t=e
x=4
return A.b(s.FR(0,t),$async$Dg)
case 4:v=A.Q(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Dg,w)},
Dh(d){return this.bih(d)},
bih(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Dh=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ae("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.FU(0,new B.Cp(d.h(0,"sdp"),d.h(0,"type"))),$async$Dh)
case 3:x=4
return A.b(s.WF(0),$async$Dh)
case 4:t=f
x=5
return A.b(s.FR(0,t),$async$Dh)
case 5:v=A.Q(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Dh,w)},
VE(d){return this.bdY(d)},
bdY(d){var x=0,w=A.i(y.H),v=this,u
var $async$VE=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.ae("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.FU(0,new B.Cp(d.h(0,"sdp"),d.h(0,"type"))),$async$VE)
case 2:return A.f(null,w)}})
return A.h($async$VE,w)},
Vx(d){return this.bdD(d)},
bdD(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$Vx=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.Vo(new B.IF(A.a0(d.h(0,"candidate")),A.a0(d.h(0,"sdpMid")),A.dS(d.h(0,"sdpMLineIndex")))),$async$Vx)
case 3:case 1:return A.f(v,w)}})
return A.h($async$Vx,w)},
a1D(d){return this.aAp(d)},
aAp(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a1D=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Pk(0)
if(r==null)r=C.X
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].slg(0,t)
return A.f(null,w)}})
return A.h($async$a1D,w)},
FP(d){return this.aAe(d)},
aAe(d){var x=0,w=A.i(y.H),v=this
var $async$FP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.aao(d),$async$FP)
case 2:v.CW=d
x=3
return A.b(v.Gz(),$async$FP)
case 3:return A.f(null,w)}})
return A.h($async$FP,w)},
a1z(d){return this.aA6(d)},
aA6(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a1z=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qS(0)
if(s==null)s=C.X
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].slg(0,d)
return A.f(null,w)}})
return A.h($async$a1z,w)},
VO(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$VO=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qS(0)
if(s==null)s=D.F4
if(s.length===0){x=1
break}x=3
return A.b(B.bV9(C.b.gS(s)),$async$VO)
case 3:case 1:return A.f(v,w)}})
return A.h($async$VO,w)},
rD(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rD=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qS(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.auH()
m=y.N
l=y.S
x=7
return A.b(new B.Rh().zP(0,A.Q(["audio",!1,"video",A.Q(["facingMode","user","width",A.Q(["ideal",640],m,l),"height",A.Q(["ideal",480],m,l),"frameRate",A.Q(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rD)
case 7:r=a2
q=J.bZX(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.ha(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.ds(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cI(m,y.H),$async$rD)
case 8:s.d.sA2(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.cdR(e,p,m),$async$rD)
case 9:o=a2
s.as=o
x=10
return A.b(s.BF(),$async$rD)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bZW(m)
if(m==null)m=C.X
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a46(n)
if(!i.b(g)){f=new A.aw($.aC,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rD)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$rD,w)},
Km(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$Km=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rD(),$async$Km)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.Dg(),$async$Km)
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
return A.h($async$Km,w)},
zh(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$zh=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bP()===C.aH){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.auH()
x=7
return A.b(new B.Rh().Fs(A.Q(["video",!0,"audio",!1],y.N,y.z)),$async$zh)
case 7:q=a3
p=J.bZX(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.ha(p)
l=s.b
k=l==null?null:l.qS(0)
n=k==null?D.F4:k
s.ax=J.az(n)!==0?J.ha(n):null
x=8
return A.b(r.a00(o),$async$zh)
case 8:s.at=q
s.ay=!0
s.d.sA2(0,q)
x=9
return A.b(s.BF(),$async$zh)
case 9:o.c=new B.aYy(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bZW(l)
if(l==null)l=C.X
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a46(m)
if(!g.b(e)){d=new A.aw($.aC,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$zh)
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
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zh,w)},
CF(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$CF=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.a00(q),$async$CF)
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
o=o==null?null:o.FE(0)
if(o==null)o=C.X
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a46(p)
if(!k.b(i)){h=new A.aw($.aC,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$CF)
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
s.d.sA2(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$CF,w)},
Qb(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Qb=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aC
x=1
break}u=4
x=7
return A.b(J.cee(o),$async$Qb)
case 7:r=e
q=B.cyq(r,s.Q)
s.Q=q
A.nV().$1("Appel : statistiques : "+B.c8D(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aC
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Qb,w)},
hf(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hf=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.FE(0)
if(p==null)p=C.X
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a46(r)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$hf)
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
return A.b(B.aao(!1),$async$hf)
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
p=p==null?null:p.av(0)
x=20
return A.b(y.x.b(p)?p:A.cI(p,y.H),$async$hf)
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
p=p==null?null:p.FE(0)
if(p==null)p=C.X
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a46(q)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$hf)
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
return A.b(s.d.m(),$async$hf)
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
return A.b(s.e.m(),$async$hf)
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
return A.h($async$hf,w)}}
B.a5L.prototype={
gbgm(){return this.b!=null&&!this.e},
Ww(d,e){return this.bgn(d,e)},
bgn(d,e){var x=0,w=A.i(y.H),v=this
var $async$Ww=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.Gx(),$async$Ww)
case 2:return A.f(null,w)}})
return A.h($async$Ww,w)},
Gx(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Gx=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.ceF(B.bUd(A.c8(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$Gx)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkm().a.D(0,C.a2.ff(A.Q(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cN(o,A.u(o).i("cN<1>")).bk(s.gb5f(),!0,s.gb3B(),new B.aA1(s))
u=2
x=6
break
case 4:u=3
m=t
s.a5z()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Gx,w)},
b5g(d){var x,w,v,u
try{x=C.a2.d0(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bWf(w))}catch(u){}},
a5z(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.amY[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.db(A.cq(0,0,0,x),new B.aA2(w))},
LP(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$LP=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$LP)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkm().av(0)
x=7
return A.b(y._.b(s)?s:A.cI(s,y.z),$async$LP)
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
return A.h($async$LP,w)}}
B.a9w.prototype={
tc(d){return this.bp5(d)},
bp5(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$tc=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.Nw():r).aQ(0),$async$tc)
case 6:x=7
return A.b(t.a.ade(d),$async$tc)
case 7:x=8
return A.b(t.a.iQ(C.Kv),$async$tc)
case 8:x=9
return A.b(t.a.ic(1),$async$tc)
case 9:x=10
return A.b(t.a.e4(0),$async$tc)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ad(p)
A.nV().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$tc,w)},
e1(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$e1=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aQ(0)
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$e1)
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
return A.h($async$e1,w)},
hf(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$hf=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$hf)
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
return A.h($async$hf,w)}}
B.aTn.prototype={
a8x(d,e){return this.bhT(d,e)},
bhT(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a8x=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Q(["mandatory",A.z(r,r),"optional",A.a([A.Q(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i6(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bG(t)))
t=J.o(s)
v=B.clF(C.ds.gp0().bo(new A.f0(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a8x,w)}}
B.oy.prototype={
Pk(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d4(w,A.a2(w).i("d4<1,ar>"))
J.fA(w,new B.aOC(x))
return x},
qS(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d4(w,A.a2(w).i("d4<1,ar>"))
J.fA(w,new B.aOD(x))
return x},
FE(d){var x=A.G(this.Pk(0),!0,y.G)
C.b.B(x,this.qS(0))
return x}}
B.aa3.prototype={
aHw(d){var x=this,w=x.d
w.addEventListener("ended",A.bE(new B.aOz(x)))
w.addEventListener("mute",A.bE(new B.aOA(x)))
w.addEventListener("unmute",A.bE(new B.aOB(x)))},
slg(d,e){this.d.enabled=e},
VF(d,e){return this.be0(0,e)},
be0(d,e){var x=0,w=A.i(y.H),v=this
var $async$VF=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dn(v.d.applyConstraints(y.m.a(A.bG(e))),y.X),$async$VF)
case 2:return A.f(null,w)}})
return A.h($async$VF,w)},
aQ(d){var x=0,w=A.i(y.H),v=this
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.Rh.prototype={
zP(d,e){return this.azh(0,e)},
azh(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zP=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cwV())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.io(e.h(0,"video"),"facingMode")
e.cf(0,"video",new B.aOo())
e.cf(0,"audio",new B.aOp())}catch(a0){A.pw("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fR(e.h(0,"audio"),i,i).am(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fA(s,new B.aOq(r))
J.io(e.h(0,"audio"),"optional")
J.nY(e.h(0,"audio"),r)}}catch(a0){q=A.ad(a0)
p=A.bc(a0)
A.pw("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bG(e)
x=10
return A.b(A.dn(o.getUserMedia(h.a(n)),h),$async$zP)
case 10:m=a2
v=new B.oy(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dn(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zP)
case 11:l=a2
v=new B.oy(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ad(f)
i=J.o(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zP,w)},
Fs(d){return this.ayE(d)},
ayE(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Fs=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bG(d)
n=y.m
x=10
return A.b(A.dn(s.getDisplayMedia(n.a(r)),n),$async$Fs)
case 10:q=f
v=new B.oy(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bG(A.Q(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dn(n.getUserMedia({video:m,audio:l}),y.m),$async$Fs)
case 11:p=f
v=new B.oy(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ad(j)
n=J.o(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fs,w)}}
B.ac8.prototype={
aHG(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bE(new B.aTp(x)))
w.addEventListener("icecandidate",A.bE(new B.aTq(x)))
w.addEventListener("iceconnectionstatechange",A.bE(new B.aTr(x)))
w.onicegatheringstatechange=A.bE(new B.aTs(x))
w.addEventListener("signalingstatechange",A.bE(new B.aTt(x)))
if(!$.bYI())w.addEventListener("connectionstatechange",A.bE(new B.aTu(x)))
w.addEventListener("negotiationneeded",A.bE(new B.aTv(x)))
w.addEventListener("track",A.bE(new B.aTw(x)))},
WI(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$WI=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dn(s.createOffer(y.m.a(A.bG(A.z(y.N,y.z)))),y.A),$async$WI)
case 3:t=f
v=new B.Cp(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$WI,w)},
WF(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$WF=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dn(s.createAnswer(y.m.a(A.bG(A.z(y.N,y.z)))),y.A),$async$WF)
case 3:t=f
v=new B.Cp(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$WF,w)},
FR(d,e){return this.aAj(0,e)},
aAj(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$FR=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dn(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$FR)
case 2:return A.f(null,w)}})
return A.h($async$FR,w)},
FU(d,e){return this.aAA(0,e)},
aAA(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$FU=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dn(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$FU)
case 2:return A.f(null,w)}})
return A.h($async$FU,w)},
Vo(d){return this.bdb(d)},
bdb(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$Vo=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dn(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Vo)
case 2:return A.f(null,w)}})
return A.h($async$Vo,w)},
Px(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$Px=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dn(r.getStats(),y.m),$async$Px)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a3l(new B.aTx(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Px,w)},
av(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$av=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.ds(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$av,w)},
Vu(d,e,f){return this.bdy(0,e,f)},
bdy(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$Vu=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.aca(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Vu,w)}}
B.aca.prototype={
a00(d){return this.bud(d)},
bud(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a00=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ad(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$a00,w)},
FT(d){return this.aAr(d)},
aAr(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$FT=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a2(o).i("af<1,an<m,@>>")
n=A.bG(A.G(new A.af(o,new B.aTC(),n),!0,n.i("ay.E")))
o=n==null?A.bG([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dn(p.setParameters(r),y.X),$async$FT)
case 7:x=8
return A.b(A.ds(!0,y.y),$async$FT)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ad(l)
if(y.L.b(p)){q=p
throw A.j("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$FT,w)}}
B.bW4.prototype={
aQ(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ad(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.Tb.prototype={
sav6(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DZ()
if(x!=null)x.style.objectFit=e},
ap7(){var x=this,w=x.DZ(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.as1(u,x.z!=null,0,t))},
sA2(d,e){var x,w,v,u,t=this
if(e==null){x=t.DZ()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qS(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a7(y.l.b(x)?x:new A.d4(x,A.a2(x).i("d4<1,ar>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.Pk(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a7(y.l.b(x)?x:new A.d4(x,A.a2(x).i("d4<1,ar>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aQc()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DZ()
if(u!=null){u.srcObject=t.x
x=t.DZ()
x.toString
t.afn(x)}t.sl(0,t.a.bgR(t.z!=null))},
aQc(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
DZ(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Z(0)
q=u.DZ()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eF()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
jq(d){var x=0,w=A.i(y.H),v=this
var $async$jq=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.MU()
$.rj().vS("RTCVideoRenderer-"+v.Q,new B.aTI(v),!0)
return A.f(null,w)}})
return A.h($async$jq,w)},
afn(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Td.prototype={
O(){return new B.Te()}}
B.Te.prototype={
U(){var x,w,v=this
v.X()
v.a.c.a9(0,v.gb_Y())
x=v.a
w=x.c
w.as=x.e
w.sav6(0,x.d===D.uZ?"contain":"cover")},
b_Z(){if(this.c!=null)this.p(new B.aTJ())},
m(){if(this.c!=null)this.a6()},
aV(d){var x,w
this.b7(d)
A.db(A.cq(0,0,10,0),new B.aTL(this))
x=this.a
w=x.c
w.sav6(0,x.d===D.uZ?"contain":"cover")},
u(d){return new A.m1(new B.aTK(this),null)}}
B.a8f.prototype={
aHe(d,e,f,g){var x=this,w=$.aC
x.a!==$&&A.aP()
x.a=new B.YF(d,x,new A.b8(new A.aw(w,y.c),y.u),e)
if(f.a.giJ())f.a=new B.UN(g.i("@<0>").aR(g).i("UN<1,2>")).hY(f.a)
w=A.hM(null,new B.aHH(f,x),null,!0,g)
x.b!==$&&A.aP()
x.b=w},
alj(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.c()
w.av(0)}}
B.YF.prototype={
D(d,e){if(this.e)throw A.j(A.ae("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dP(d,e){if(this.e)throw A.j(A.ae("Cannot add event after closing."))
if(this.d)return
this.aSS(d,e)},
h6(d){return this.dP(d,null)},
aSS(d,e){var x=this
if(x.w){x.a.a.dP(d,e)
return}x.c.jR(d,e)
x.alk()
x.b.alj()
x.a.a.av(0).fP(new B.beB())},
av(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.alj()
x.c.cY(0,x.a.a.av(0))}return x.c.a},
alk(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.de(0)
return},
$ieg:1}
B.aeG.prototype={}
B.aeH.prototype={}
B.z2.prototype={
agD(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.FL(d,e))
x.av(0)},
adc(d){var x
if((this.b.b&4)!==0)throw A.j(B.bWJ())
x=A.bG(d)
x.toString
this.a.send(x)},
yb(d,e,f){return this.bg0(0,e,f)},
bg0(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$yb=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bWJ())
u.av(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$yb,w)},
$ibWI:1}
B.up.prototype={}
B.JU.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.JU&&e.a===this.a},
gE(d){return C.c.gE(this.a)}}
B.Fk.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Fk&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gE(d){return A.h2(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.FL.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.FL&&e.a===this.a&&e.b===this.b},
gE(d){return A.h2([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Kp.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibB:1}
B.Ko.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.avj.prototype={
gkm(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aE()
v=w.w=new B.as9(w,x)}return v},
aGZ(d){d.ix(0,new B.avn(this),new B.avo(this),y.a)}}
B.as9.prototype={
av(d){var x=this.b
x.e=x.d=null
return this.aCo(0)}}
B.agc.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.xf.prototype={
K(){return"RTCSignalingState."+this.b}}
B.T7.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.xd.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.nm.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.acb.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.xe.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aTm.prototype={}
B.Ri.prototype={}
B.HF.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aOm.prototype={}
B.IF.prototype={}
B.T8.prototype={}
B.bW3.prototype={}
B.ac9.prototype={}
B.IG.prototype={}
B.IE.prototype={}
B.aTy.prototype={}
B.T9.prototype={}
B.aTD.prototype={}
B.Cp.prototype={}
B.Vb.prototype={}
B.Ta.prototype={}
B.Tc.prototype={
as1(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Tc(x,w,v)},
bgR(d){return this.as1(null,d,null,null)},
k(d){var x=this
return A.a_(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ao<~>()","~()","~(Jq)","bq(IF)","bq(Ta)","bq(nm)","~(@)","oy(@)","IE(ar)","an<m,@>(IG)","bq(bWI)","~(up)"])
B.aZJ.prototype={
$0(){return J.cdU(this.a.be())},
$S:1}
B.aZK.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ad(v)
if(y.i.b(u)){x=u
w=A.bc(v)
this.b.dP(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bR4.prototype={
$1(d){var x,w,v,u=$.aM().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a2.ff(A.Q(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:16}
B.bR3.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awO.prototype={
$1(d){if(d==null)return null
return A.bH(J.o(d))},
$S:151}
B.bbi.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bbh())},
$S:0}
B.bbh.prototype={
$0(){},
$S:0}
B.bb4.prototype={
$1(d){this.a.wT("candidat_ice",d,!1)},
$S:126}
B.bb5.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.bb3(x))},
$S:0}
B.bb3.prototype={
$0(){return this.a.go=!0},
$S:0}
B.bb6.prototype={
$0(){this.a.lX(A.w("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bb7.prototype={
$0(){},
$S:0}
B.bb8.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.bb2(x,w))},
$S:40}
B.bb2.prototype={
$0(){return this.a.CW=new A.aK(Date.now(),0,!1).eQ(this.b)},
$S:0}
B.bb9.prototype={
$1(d){},
$S:204}
B.bba.prototype={
$1(d){this.a.x_()},
$S:40}
B.baI.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wT("annule",C.aC,!1)
x.lX(A.w("Pas de r\xe9ponse"))}},
$S:0}
B.baL.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.w("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.w("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.baM.prototype={
$1(d){this.a.wT("candidat_ice",d,!1)},
$S:126}
B.baN.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.baK(x))},
$S:0}
B.baK.prototype={
$0(){return this.a.go=!0},
$S:0}
B.baO.prototype={
$0(){this.a.lX(A.w("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.baP.prototype={
$0(){return this.a.z=!0},
$S:0}
B.baQ.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.baJ(x,w))},
$S:40}
B.baJ.prototype={
$0(){return this.a.CW=new A.aK(Date.now(),0,!1).eQ(this.b)},
$S:0}
B.baR.prototype={
$1(d){},
$S:204}
B.baS.prototype={
$1(d){this.a.x_()},
$S:40}
B.bbc.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.TR()},
$S:34}
B.bbd.prototype={
$1(d){this.a.lX(A.w("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.bbe.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a3D("offre",d)},
$S:1102}
B.bbf.prototype={
$1(d){this.a.lX(A.w("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.bb1.prototype={
$0(){return this.a.at=!0},
$S:0}
B.baZ.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aK(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.bb_.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bb0.prototype={
$1(d){var x=this.a.c
if(x!=null)A.R(x,!1).c7()},
$S:6}
B.bbb.prototype={
$1(d){return A.z(y.N,y.z)},
$S:193}
B.baE.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.baC.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.baD.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.baH.prototype={
$0(){return this.a.at=!0},
$S:0}
B.baB.prototype={
$1(d){var x=null,w=A.k(A.w("Statistiques de l\u2019appel"),x,x,x,x,x,C.cU,x,x,x),v=this.a,u=A.e2(A.k(v,x,x,x,x,x,C.cU,x,x,x),x,C.q,x,x,x,C.z)
return A.cb(A.a([A.aT(!1,A.k(A.w("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.baz(d),x,x),A.aT(!1,A.k(A.w("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.baA(v,d),x,x)],y.p),D.qr,u,x,w)},
$S:7}
B.baz.prototype={
$0(){return A.R(this.a,!1).c7()},
$S:0}
B.baA.prototype={
$0(){var x,w,v=null
A.zd(new A.rB(this.a))
x=this.b
A.R(x,!1).c7()
w=A.w("Statistiques copi\xe9es.")
x.C(y.q).f.M(A.a5(v,v,v,v,v,C.i,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.baF.prototype={
$0(){},
$S:0}
B.baG.prototype={
$0(){},
$S:0}
B.baU.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).c7()
x.GE()},
$S:0}
B.baV.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).c7()
x.GH()},
$S:0}
B.baW.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).c7()
x.Gm()},
$S:0}
B.baX.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.R(w,!1).Zv().bd(0,new B.baT(x),y.H)},
$S:0}
B.baT.prototype={
$1(d){return this.a.amH()},
$S:10}
B.baY.prototype={
$1(d){return A.fF(!0,A.M(this.a,C.m,C.f,C.H),C.M,!0)},
$S:191}
B.bbg.prototype={
$2(d,e){if(!d)this.a.Jc()},
$S:230}
B.bEt.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c58(A.ah(u,u,C.k,u,u,new A.au(u,u,A.d9(C.t.bK(t*(1-s)),3),u,u,u,C.bz),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ah(u,u,C.k,u,u,new A.au(u,u,A.d9(C.t,2),u,u,u,C.bz),u,w,u,u,u,u,u,w)
e.toString
return A.eL(C.V,A.a([s,w,e],y.p),C.i,C.bl,u)},
$S:1103}
B.bRu.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1104}
B.aYz.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Q(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aYA.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aOq(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aYB.prototype={
$1(d){var x
if(d===D.Pf){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aYy.prototype={
$0(){var x=this.a
if(x.ay){x.CF()
x=x.ch
if(x!=null)x.$0()}},
$S:21}
B.aA1.prototype={
$1(d){return this.a.a5z()},
$S:20}
B.aA2.prototype={
$0(){var x=this.a
if(!x.e)x.Gx()},
$S:0}
B.bRX.prototype={
$1(d){return d.length!==0},
$S:12}
B.aOC.prototype={
$1(d){return this.a.push(B.bVu(d))},
$S:20}
B.aOD.prototype={
$1(d){return this.a.push(B.bVu(d))},
$S:20}
B.aOz.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:24}
B.aOA.prototype={
$1(d){},
$S:24}
B.aOB.prototype={
$1(d){},
$S:24}
B.aOo.prototype={
$0(){return!1},
$S:53}
B.aOp.prototype={
$0(){return!1},
$S:53}
B.aOq.prototype={
$1(d){J.fA(d,new B.aOn(this.a))},
$S:126}
B.aOn.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:44}
B.aTp.prototype={
$1(d){},
$S:24}
B.aTq.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.IF(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:24}
B.aTr.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.cwv(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bYI())switch(w.cx.a){case 0:w.cy=D.Pk
break
case 1:w.cy=D.Pl
break
case 3:w.cy=D.Pm
break
case 5:w.cy=D.Pi
break
case 6:w.cy=D.Pj
break
case 7:w.cy=D.uX
break
default:break}},
$S:30}
B.aTs.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.cww(w.iceGatheringState)},
$S:30}
B.aTt.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cyG(w.signalingState)},
$S:30}
B.aTu.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cye(w.connectionState)},
$S:30}
B.aTv.prototype={
$1(d){},
$S:30}
B.aTw.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bVu(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d4(w,A.a2(w).i("d4<1,ar>"))
v=J.cP(w,new B.aTo(v),y.h)
u.$1(new B.Ta(A.G(v,!0,v.$ti.i("ay.E")),x))}},
$S:24}
B.aTo.prototype={
$1(d){return new B.oy(d,this.a.as)},
$S:z+7}
B.aTx.prototype={
$2(d,e){var x,w,v=y.M.a(A.EJ(d)),u=A.z(y.N,y.z)
for(x=v.gee(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Vb(d.type,u))},
$S:1105}
B.aTB.prototype={
$1(d){var x="id",w=y.f.a(A.EJ(d)),v=J.dc(w)
if(v.am(w,x))v.j(w,x,C.e.v(A.iL(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.IE()},
$S:z+8}
B.aTA.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.EJ(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bb(j)
x=d.maxFramerate
x=x==null?o:A.bb(x)
w=d.minBitrate
w=w==null?o:A.bb(w)
v=d.numTemporalLayers
v=v==null?o:A.bb(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bb(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.Q(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c9J(p.h(0,"priority"))
l=k==null?D.uY:k
this.a.push(new B.IG(q,r,s,u,t,v,w,x,j,l,B.c9J(p.h(0,"networkPriority"))))},
$S:20}
B.aTz.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bb(v)
u=d.parameters
u=u==null?s:A.EJ(u)
t=y.z
t=A.Q(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ac9())},
$S:20}
B.aTC.prototype={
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
x=$.cdI()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bS4.prototype={
$1(d){return J.jB(self.window.navigator.userAgent,A.bV(d,!1,!1))},
$S:12}
B.aTI.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].Z(0)
C.b.ae(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.afn(t)
v=y.bU.c
w.push(A.hz(t,"canplay",new B.aTE(x),!1,v))
w.push(A.hz(t,"resize",new B.aTF(x),!1,v))
w.push(A.hz(t,"error",new B.aTG(t),!1,v))
w.push(A.hz(t,"ended",new B.aTH(),!1,v))
return t},
$S:145}
B.aTE.prototype={
$1(d){this.a.ap7()},
$S:20}
B.aTF.prototype={
$1(d){this.a.ap7()},
$S:20}
B.aTG.prototype={
$1(d){var x,w,v=this.a.error
A.pw("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.Kz.h(0,A.al(v,"code"))
x.toString
w=!J.p(A.al(v,"message"),"")?A.al(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.nf(x,C.Ky.h(0,A.al(v,"code")),w,null))},
$S:16}
B.aTH.prototype={
$1(d){},
$S:20}
B.aTJ.prototype={
$0(){},
$S:0}
B.aTL.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aTK.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aIv("RTCVideoRenderer-"+w.Q)
else w=A.ah(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.cy(A.ah(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1106}
B.aHH.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.i7(w.gla(w),new B.aHG(v),w.grC())},
$S:0}
B.aHG.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.alk()
x=x.b
x===$&&A.c()
x.av(0)},
$S:0}
B.beB.prototype={
$1(d){},
$S:19}
B.ayV.prototype={
$1(d){this.a.cY(0,this.b)},
$S:24}
B.ayW.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hN(new B.Kp("Failed to connect WebSocket"))
else this.b.agD(1006,"error")},
$S:24}
B.ayX.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cu("data")
if(typeof x==="string")w.b=new B.JU(A.bj(x))
else if(typeof x==="object"&&A.c2f(y.m.a(x),"ArrayBuffer"))w.b=new B.Fk(A.HP(y.R.a(x),0,null))
else throw A.j(A.ae("unexpected message type: "+J.aB(x).k(0)))
v.D(0,w.be())},
$S:16}
B.ayY.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cY(0,this.b)
this.b.agD(d.code,d.reason)},
$S:24}
B.avn.prototype={
$1(d){var x=d.b,w=this.a
new A.cN(x,A.u(x).i("cN<1>")).df(new B.avk(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cN(x,A.u(x).i("cN<1>")).bpq(new B.avl(d),new B.avm(w,d))
w.f.de(0)},
$S:z+10}
B.avk.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JU
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,w)
break $label0$0}x=d instanceof B.Fk
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,v)
break $label0$0}if(d instanceof B.FL){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.av(0)}}},
$S:z+11}
B.avl.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.av(B.bWJ())
s=A.bG(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.adc(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.adc(new Uint8Array(A.bx(u)))
break $label1$1}t=A.aY("Cannot send "+J.aB(d).k(0))
throw A.j(t)}}catch(r){if(!(A.ad(r) instanceof B.Ko))throw r}},
$S:14}
B.avm.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.yb(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ad(q) instanceof B.Ko))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.avo.prototype={
$1(d){var x,w=d instanceof A.VS?d:new B.agc(J.o(d)),v=this.a
v.f.hN(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.h6(w)
v=v.a
v===$&&A.c()
v.av(0)},
$S:30};(function aliases(){var x=B.Gn.prototype
x.aCo=x.av
x=B.a2Y.prototype
x.aGa=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.XZ.prototype,"gaoZ","ap_",2)
w(v,"gaml","Jc",0)
w(v,"gamG","amH",1)
w(v,"gafG","QU",0)
w(v,"gafF","QT",0)
w(v,"gafD","QR",0)
w(v,"gafE","GE",0)
w(v,"gafH","QV",0)
w(v,"galu","b1e",1)
x(v=B.a5L.prototype,"gb5f","b5g",6)
w(v,"gb3B","a5z",1)
w(B.Tb.prototype,"ge2","m",0)
w(B.Te.prototype,"gb_Y","b_Z",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Y,[B.Gn,B.awM,B.Jq,B.a63,B.aYx,B.a5L,B.a9w,B.aTm,B.Ri,B.HF,B.aOm,B.T8,B.T9,B.aTD,B.aeH,B.YF,B.aeG,B.z2,B.up,B.Kp,B.agc,B.IF,B.bW3,B.ac9,B.IG,B.IE,B.aTy,B.Cp,B.Vb,B.Ta,B.Tc])
v(B.UN,A.fG)
w(A.ze,[B.aZJ,B.bR3,B.bbi,B.bbh,B.bb5,B.bb3,B.bb6,B.bb7,B.bb2,B.baI,B.baL,B.baN,B.baK,B.baO,B.baP,B.baJ,B.bb1,B.baZ,B.bb_,B.baE,B.baC,B.baD,B.baH,B.baz,B.baA,B.baF,B.baG,B.baU,B.baV,B.baW,B.baX,B.aYy,B.aA2,B.aOo,B.aOp,B.aTJ,B.aTL,B.aHH,B.aHG,B.avm])
w(A.pO,[B.aZK,B.bR4,B.awO,B.bb4,B.bb8,B.bb9,B.bba,B.baM,B.baQ,B.baR,B.baS,B.bbc,B.bbd,B.bbe,B.bbf,B.bb0,B.bbb,B.baB,B.baT,B.baY,B.bRu,B.aYz,B.aYA,B.aYB,B.aA1,B.bRX,B.aOC,B.aOD,B.aOz,B.aOA,B.aOB,B.aOq,B.aTp,B.aTq,B.aTr,B.aTs,B.aTt,B.aTu,B.aTv,B.aTw,B.aTo,B.aTB,B.aTA,B.aTz,B.aTC,B.bS4,B.aTI,B.aTE,B.aTF,B.aTG,B.aTH,B.beB,B.ayV,B.ayW,B.ayX,B.ayY,B.avn,B.avk,B.avl,B.avo])
w(A.P,[B.vL,B.LI,B.Td])
w(A.T,[B.XZ,B.a2Y,B.Te])
w(A.Oo,[B.bbg,B.bEt,B.aOn,B.aTx,B.aTK])
w(A.a1,[B.aid,B.WY,B.y5])
v(B.amZ,B.a2Y)
v(B.aTn,B.aTm)
v(B.oy,B.Ri)
v(B.aa3,B.HF)
v(B.Rh,B.aOm)
v(B.ac8,B.T8)
v(B.aca,B.T9)
v(B.bW4,B.aTD)
v(B.Tb,A.dy)
w(B.aeH,[B.a8f,B.avj])
w(B.up,[B.JU,B.Fk,B.FL])
v(B.Ko,B.Kp)
v(B.as9,B.Gn)
w(A.ajQ,[B.xf,B.T7,B.xd,B.nm,B.acb,B.xe])
x(B.a2Y,A.eK)})()
A.arM(b.typeUniverse,JSON.parse('{"Gn":{"eg":["1"]},"UN":{"fG":["1","2"],"fG.S":"1","fG.T":"2"},"LI":{"P":[],"l":[]},"vL":{"P":[],"l":[]},"XZ":{"T":["vL"]},"aid":{"a1":[],"l":[]},"WY":{"a1":[],"l":[]},"y5":{"a1":[],"l":[]},"amZ":{"T":["LI"]},"oy":{"Ri":[]},"aa3":{"HF":[]},"ac8":{"T8":[]},"aca":{"T9":[]},"Tb":{"dy":["Tc"],"aR":[]},"Td":{"P":[],"l":[]},"Te":{"T":["Td"]},"YF":{"eg":["1"]},"z2":{"bWI":[]},"JU":{"up":[]},"Fk":{"up":[]},"FL":{"up":[]},"Kp":{"bB":[]},"Ko":{"bB":[]},"as9":{"eg":["@"]},"agc":{"bB":[]}}'))
A.c6r(b.typeUniverse,JSON.parse('{"Gn":1,"YF":1,"aeH":1}'))
var y=(function rtii(){var x=A.as
return{b:x("z2"),L:x("bB"),_:x("ao<@>"),x:x("ao<~>"),T:x("C<an<m,J>>"),t:x("C<an<m,@>>"),Q:x("C<HF>"),B:x("C<ac9>"),O:x("C<IG>"),o:x("C<Vb>"),d:x("C<jp<@>>"),s:x("C<m>"),p:x("C<l>"),r:x("C<Y?>"),m:x("ar"),M:x("QZ<Y?,Y?>"),l:x("E<ar>"),F:x("E<an<m,@>>"),J:x("E<Vb>"),j:x("E<@>"),I:x("E<v>"),P:x("an<m,@>"),f:x("an<@,@>"),E:x("Ri"),G:x("HF"),h:x("oy"),R:x("qf"),a:x("bq"),K:x("Y"),W:x("IE"),Y:x("T8"),e:x("T9"),v:x("Cp"),Z:x("aeG<Y?>"),N:x("m"),i:x("qR"),k:x("fz"),D:x("up"),U:x("ak<m>"),g:x("cW<Jq>"),n:x("cW<~>"),V:x("b8<z2>"),u:x("b8<@>"),w:x("b8<~>"),bU:x("Y5<ar>"),C:x("pi<ar>"),cF:x("aw<z2>"),c:x("aw<@>"),d4:x("aw<~>"),q:x("Ek"),y:x("J"),z:x("@"),S:x("v"),A:x("ar?"),cO:x("an<m,@>?"),X:x("Y?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qr=new A.N(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.a2N=new B.a63(C.bS)
D.a6U=new A.W(8,20,8,20)
D.a7e=new A.ek(1,C.aZ,C.vL,null)
D.BN=new A.a4(57639,"MaterialIcons",null,!1)
D.a8U=new A.a4(58337,"MaterialIcons",null,!1)
D.a8V=new A.a4(58341,"MaterialIcons",null,!1)
D.a91=new A.a4(58721,"MaterialIcons",null,!0)
D.a95=new A.a4(58888,"MaterialIcons",null,!1)
D.a98=new A.a4(59048,"MaterialIcons",null,!1)
D.a99=new A.a4(59049,"MaterialIcons",null,!1)
D.abK=new A.aa(C.n6,null,C.h,null,null)
D.abJ=new A.aa(C.n6,28,C.h,null,null)
D.a9c=new A.a4(61044,"MaterialIcons",null,!1)
D.abS=new A.aa(D.a9c,null,C.h,null,null)
D.C1=new A.a4(58923,"MaterialIcons",null,!1)
D.abV=new A.aa(D.C1,null,C.h,null,null)
D.abU=new A.aa(D.C1,20,C.h,null,null)
D.amY=A.a(x([1,2,4,8,16]),A.as("C<v>"))
D.F4=A.a(x([]),y.Q)
D.KO=new A.fv("FlutterWebRTC.Method",C.b6,null)
D.aDX=new B.nm(0,"RTCIceConnectionStateNew")
D.aDY=new B.nm(1,"RTCIceConnectionStateChecking")
D.aDZ=new B.nm(2,"RTCIceConnectionStateCompleted")
D.aE_=new B.nm(3,"RTCIceConnectionStateConnected")
D.aE0=new B.nm(4,"RTCIceConnectionStateCount")
D.Pf=new B.nm(5,"RTCIceConnectionStateFailed")
D.aE1=new B.nm(6,"RTCIceConnectionStateDisconnected")
D.Pg=new B.nm(7,"RTCIceConnectionStateClosed")
D.Ph=new B.T7(0,"RTCIceGatheringStateNew")
D.aE2=new B.T7(1,"RTCIceGatheringStateGathering")
D.aE3=new B.T7(2,"RTCIceGatheringStateComplete")
D.uX=new B.xd(0,"RTCPeerConnectionStateClosed")
D.Pi=new B.xd(1,"RTCPeerConnectionStateFailed")
D.Pj=new B.xd(2,"RTCPeerConnectionStateDisconnected")
D.Pk=new B.xd(3,"RTCPeerConnectionStateNew")
D.Pl=new B.xd(4,"RTCPeerConnectionStateConnecting")
D.Pm=new B.xd(5,"RTCPeerConnectionStateConnected")
D.Pn=new B.xe(0,"veryLow")
D.uY=new B.xe(1,"low")
D.Po=new B.xe(2,"medium")
D.Pp=new B.xe(3,"high")
D.aE4=new B.xf(0,"RTCSignalingStateStable")
D.aE5=new B.xf(1,"RTCSignalingStateHaveLocalOffer")
D.aE6=new B.xf(2,"RTCSignalingStateHaveRemoteOffer")
D.aE7=new B.xf(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aE8=new B.xf(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Pq=new B.xf(5,"RTCSignalingStateClosed")
D.aE9=new B.Tc(0,0,0)
D.uZ=new B.acb(0,"RTCVideoViewObjectFitContain")
D.Pr=new B.acb(1,"RTCVideoViewObjectFitCover")
D.wl=new A.B(!0,C.aA,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNY=new A.B(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bXC=null
$.c5B=!1
$.c3K=1
$.cz2=A.Q(["very-low",D.Pn,"low",D.uY,"medium",D.Po,"high",D.Pp],y.N,A.as("xe"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cCH","auH",()=>new B.aTn())
x($,"cAL","bYI",()=>C.c.q(A.al(A.al(A.al(A.bYo(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cHx","cdI",()=>A.Q([D.Pn,"very-low",D.uY,"low",D.Po,"medium",D.Pp,"high"],A.as("xe"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"/Lxx3EVVqlm3BWhYb1vhNNt7SVA=");