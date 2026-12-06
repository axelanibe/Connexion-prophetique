((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Hh:function Hh(){},W9:function W9(d){this.$ti=d},b2j:function b2j(d){this.a=d},b2k:function b2k(d,e){this.a=d
this.b=e},
cmQ(d){var x
B.c24()
if(d.length===0)return
x=A.bX(new B.c2N(d))
self.window.addEventListener("beforeunload",x)
$.ca7=new B.c2M(x)},
c24(){var x=$.ca7
if(x!=null)x.$0()
$.ca7=null},
c2N:function c2N(d){this.a=d},
c2M:function c2M(d){this.a=d},
aA3(d){var x,w,v=new B.aA4(),u=J.K(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ac(u.h(d,"appele_id"))
A.ac(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aA2(t,x,w)},
c8u(d){var x,w,v,u=J.K(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kq(t,y.N,y.z):C.aT
if(u.h(d,"cree_le")!=null)A.c2(J.m(u.h(d,"cree_le")))
return new B.Ko(s,x,w,v)},
cv9(d){var x,w,v,u,t,s,r=J.K(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ack
x=A.a([],y.t)
for(r=J.ae(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kq(s,u,t))}return new B.a7X(x)},
cnK(d){var x=J.K(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.ox(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.aqS(w,v)},
cKP(d){var x,w,v=J.K(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.aqX(u,A.jQ(w)?w:null,v)},
aA2:function aA2(d,e,f){this.a=d
this.c=e
this.w=f},
aA4:function aA4(){},
Ko:function Ko(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a7X:function a7X(d){this.a=d},
axk(d){return B.cLN(d)},
cLN(d){var x=0,w=A.k(y.y),v
var $async$axk=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$axk,w)},
ceS(d,e,f,g,h,i,j,k,l,m){return new B.wL(f,m,h,l,i,d,j,k,e,g,null)},
cjU(d,e,f,g,h,i,j,k,l,m,n){return new B.akA(e,g,f,d,n,k,j,i,h,l,m,null)},
clM(d,e){var x=null
return new A.M(C.nw,A.d(d.toUpperCase(),x,2,C.W,x,x,A.Q(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
wL:function wL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bfs:function bfs(d){this.a=d},
bfr:function bfr(){},
bfg:function bfg(d){this.a=d},
bfh:function bfh(d){this.a=d},
bff:function bff(d){this.a=d},
bfi:function bfi(d){this.a=d},
bfj:function bfj(){},
bfk:function bfk(d){this.a=d},
bfe:function bfe(d,e){this.a=d
this.b=e},
bfl:function bfl(){},
bfm:function bfm(d){this.a=d},
beT:function beT(d){this.a=d},
beW:function beW(d){this.a=d},
beX:function beX(d){this.a=d},
beY:function beY(d){this.a=d},
beV:function beV(d){this.a=d},
beZ:function beZ(d){this.a=d},
bf_:function bf_(d){this.a=d},
bf0:function bf0(d){this.a=d},
beU:function beU(d,e){this.a=d
this.b=e},
bf1:function bf1(){},
bf2:function bf2(d){this.a=d},
bfo:function bfo(d){this.a=d},
bfp:function bfp(d){this.a=d},
beS:function beS(d){this.a=d},
bfc:function bfc(d){this.a=d},
bfd:function bfd(d){this.a=d},
bf9:function bf9(d,e){this.a=d
this.b=e},
bfa:function bfa(d){this.a=d},
bfb:function bfb(d){this.a=d},
bfn:function bfn(){},
beO:function beO(d,e){this.a=d
this.b=e},
beL:function beL(d,e){this.a=d
this.b=e},
beM:function beM(d){this.a=d},
beN:function beN(d,e){this.a=d
this.b=e},
beR:function beR(d){this.a=d},
beK:function beK(d){this.a=d},
beI:function beI(d){this.a=d},
beJ:function beJ(d,e){this.a=d
this.b=e},
beP:function beP(){},
beQ:function beQ(){},
bf4:function bf4(d){this.a=d},
bf5:function bf5(d){this.a=d},
bf6:function bf6(d){this.a=d},
bf7:function bf7(d){this.a=d},
bf3:function bf3(d){this.a=d},
bf8:function bf8(d){this.a=d},
bfq:function bfq(d){this.a=d},
akA:function akA(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
zg:function zg(d,e,f,g,h,i){var _=this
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
apA:function apA(d,e){var _=this
_.d=$
_.dY$=d
_.bb$=e
_.c=_.a=null},
bQl:function bQl(d,e){this.a=d
this.b=e},
a4Q:function a4Q(){},
cOS(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ae(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.br(j,"video/"))m=C.c.c_(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bj(k.h(0,"bytesSent"))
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
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cn_(d){var x=new B.c3f(),w=J.K(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aA(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c3f:function c3f(){},
b16:function b16(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b18:function b18(d){this.a=d},
b19:function b19(d){this.a=d},
b1a:function b1a(d){this.a=d},
b17:function b17(d){this.a=d},
a7D:function a7D(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aDn:function aDn(d){this.a=d},
aDo:function aDo(d){this.a=d},
cnf(d){var x=y.U,w=A.E(new A.af(A.a(d.split(" "),y.s),new B.c3V(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gT(w),0).toUpperCase()
return(J.p(C.b.gT(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c3V:function c3V(){},
abw:function abw(){this.a=null},
aWW:function aWW(){},
pa:function pa(d,e,f){this.e=d
this.a=e
this.b=f},
aS8:function aS8(d){this.a=d},
aS9:function aS9(d){this.a=d},
c7K(d){var x=new B.ac4(d)
x.aL_(d)
return x},
ac4:function ac4(d){this.d=d
this.c=null},
aS5:function aS5(d){this.a=d},
aS6:function aS6(d){this.a=d},
aS7:function aS7(d){this.a=d},
Sl:function Sl(){},
aRV:function aRV(){},
aRW:function aRW(){},
aRX:function aRX(d){this.a=d},
aRU:function aRU(d){this.a=d},
cAz(d,e){var x=y.N
x=new B.ae4(d,e,A.y(x,y.E),A.y(x,y.z))
x.aL9(d,e)
return x},
ae4:function ae4(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aWY:function aWY(d){this.a=d},
aWZ:function aWZ(d){this.a=d},
aX_:function aX_(d){this.a=d},
aX0:function aX0(d){this.a=d},
aX1:function aX1(d){this.a=d},
aX2:function aX2(d){this.a=d},
aX3:function aX3(d){this.a=d},
aX4:function aX4(d){this.a=d},
aWX:function aWX(d){this.a=d},
aX5:function aX5(d){this.a=d},
cAC(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d8(x,A.Y(x).i("d8<1,aE>"))
x=J.cq(x,new B.aX9(),y.W)
return A.E(x,!0,x.$ti.i("aC.E"))},
cAB(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aX8(w))
return w},
cAA(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aX7(w))
return w},
aX9:function aX9(){},
aX8:function aX8(d){this.a=d},
aX7:function aX7(d){this.a=d},
ae6:function ae6(d){this.a=d},
aXa:function aXa(){},
c8j:function c8j(d){this.a=d},
cNc(){return C.b.nn(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c42())!==-1},
c42:function c42(){},
chF(){var x=A.a([],y.d),w=$.chG
$.chG=w+1
return new B.Uw(w,x,D.b_I,$.ag())},
Uw:function Uw(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aXg:function aXg(d){this.a=d},
aXc:function aXc(d){this.a=d},
aXd:function aXd(d){this.a=d},
aXe:function aXe(d){this.a=d},
aXf:function aXf(){},
c8k(d,e,f){return new B.Uy(d,f,e,null)},
Uy:function Uy(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Uz:function Uz(){this.c=this.a=null},
aXh:function aXh(){},
aXj:function aXj(d){this.a=d},
aXi:function aXi(d){this.a=d},
cfy(d,e,f,g){var x,w={}
w.a=d
x=new B.aaa(g.i("aaa<0>"))
x.aKG(e,f,w,g)
return x},
aaa:function aaa(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aLc:function aLc(d,e){this.a=d
this.b=e},
aLb:function aLb(d){this.a=d},
a_m:function a_m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bj1:function bj1(){},
agC:function agC(d){this.b=this.a=$
this.$ti=d},
agD:function agD(){},
c6s(d,e){return B.cu9(d,e)},
cu9(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c6s=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a_R("ws")&&!d.a_R("wss"))throw A.l(A.fm(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Ai(r,A.i6(null,null,null,!1,y.D))
u=new A.aF($.aL,y.cF)
p=new A.bk(u,y.V)
if(J.q(r.readyState,1))p.d7(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hZ(new B.Ll("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pT(r,"open",!1,y.C).gT(0).bj(0,new B.aCh(p,q),y.H)
t=y.C
s=y.H
new A.pT(r,"error",!1,t).gT(0).bj(0,new B.aCi(p,q),s)
A.hQ(r,"message",new B.aCj(q),!1,y.m)
new A.pT(r,"close",!1,t).gT(0).bj(0,new B.aCk(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c6s,w)},
Ai:function Ai(d,e){this.a=d
this.b=e},
aCh:function aCh(d,e){this.a=d
this.b=e},
aCi:function aCi(d,e){this.a=d
this.b=e},
aCj:function aCj(d){this.a=d},
aCk:function aCk(d,e){this.a=d
this.b=e},
c8Z(){return new B.Lk("Connection Closed")},
ve:function ve(){},
KQ:function KQ(d){this.a=d},
Gf:function Gf(d){this.a=d},
GF:function GF(d,e){this.a=d
this.b=e},
Ll:function Ll(d){this.a=d},
Lk:function Lk(d){this.a=d},
cts(d){var x=null,w=$.aL,v=new B.agC(y.Z),u=y.X,t=A.i6(x,x,x,!0,u),s=A.i6(x,x,x,!0,u)
v.a=B.cfy(new A.d0(s,A.x(s).i("d0<1>")),new A.Nj(t),!0,u)
v.b=B.cfy(new A.d0(t,A.x(t).i("d0<1>")),new A.Nj(s),!1,u)
v=new B.ayz(new A.bk(new A.aF(w,y.d4),y.w),v)
v.aKq(d)
return v},
ayz:function ayz(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
ayD:function ayD(d){this.a=d},
ayA:function ayA(d){this.a=d},
ayB:function ayB(d){this.a=d},
ayC:function ayC(d,e){this.a=d
this.b=e},
ayE:function ayE(d){this.a=d},
auS:function auS(d,e){this.b=d
this.a=e},
aia:function aia(d){this.a=d},
cMK(d){switch(d){case"new":return D.b_v
case"checking":return D.b_w
case"connected":return D.b_y
case"completed":return D.b_x
case"failed":return D.Q1
case"disconnected":return D.b_A
case"closed":return D.Q2
case"count":return D.b_z}return D.Q2},
cML(d){switch(d){case"new":return D.Q3
case"gathering":return D.b_B
case"complete":return D.b_C}return D.Q3},
cPa(d){switch(d){case"stable":return D.b_D
case"have-local-offer":return D.b_E
case"have-local-pranswer":return D.b_G
case"have-remote-offer":return D.b_F
case"have-remote-pranswer":return D.b_H
case"closed":return D.Qc}return D.Qc},
cOD(d){switch(d){case"new":return D.Q6
case"connecting":return D.Q7
case"connected":return D.Q8
case"closed":return D.vO
case"disconnected":return D.Q5
case"failed":return D.Q4}return D.vO},
co9(d){if(d==null)return null
return $.cPz.h(0,d)},
yj:function yj(d,e){this.a=d
this.b=e},
Us:function Us(d,e){this.a=d
this.b=e},
yh:function yh(d,e){this.a=d
this.b=e},
o1:function o1(d,e){this.a=d
this.b=e},
ae7:function ae7(d,e){this.a=d
this.b=e},
yi:function yi(d,e){this.a=d
this.b=e},
aWV:function aWV(){},
Sm:function Sm(){},
IE:function IE(){},
aRT:function aRT(){},
JE:function JE(d,e,f){this.a=d
this.b=e
this.c=f},
Ut:function Ut(){},
c8i:function c8i(){},
ae5:function ae5(){},
JF:function JF(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
JD:function JD(d){this.b=d},
aX6:function aX6(d){this.d=d},
Uu:function Uu(){},
aXb:function aXb(){},
Di:function Di(d,e){this.a=d
this.b=e},
Wy:function Wy(d,e,f){this.a=d
this.b=e
this.d=f},
Uv:function Uv(d,e){this.b=d
this.c=e},
Ux:function Ux(d,e,f){this.a=d
this.b=e
this.c=f},
cas(){var x=0,w=A.k(y.H),v
var $async$cas=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cas,w)},
c7n(d){var x=0,w=A.k(y.y)
var $async$c7n=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$c7n,w)},
aco(d){var x=0,w=A.k(y.H),v
var $async$aco=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b6R("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$aco)
case 2:return A.i(null,w)}})
return A.j($async$aco,w)},
aU_(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aU_=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kq(y.f.a(A.FA(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Xk(0,u),$async$aU_)
case 5:case 4:v=A.dG(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aU_,w)},
b6R(d,e,f,g){return B.cE2(d,e,f,g,f.i("0?"))},
cE2(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b6R=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b6Q(),$async$b6R)
case 3:v=D.LA.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6R,w)},
b6Q(){var x=0,w=A.k(y.H),v,u
var $async$b6Q=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cjz?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.LA.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b6Q)
case 4:$.cjz=!0
case 3:return A.i(null,w)}})
return A.j($async$b6Q,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Hh.prototype={
E(d,e){this.a.E(0,e)},
dW(d,e){this.a.dW(d,e)},
ai(d){return this.a.ai(0)},
$iet:1}
B.W9.prototype={
i6(d){var x=A.cJ("subscription"),w=A.i6(new B.b2j(x),null,null,!0,this.$ti.y[1])
x.b=d.ik(new B.b2k(this,w),w.gpi(w),w.gti())
return new A.d0(w,A.x(w).i("d0<1>"))}}
B.aA2.prototype={}
B.Ko.prototype={}
B.a7X.prototype={}
B.wL.prototype={
P(){return new B.ZE(A.ba(y.N),C.X)}}
B.ZE.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b16(B.chF(),B.chF())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a7D(new A.dc(o,o,y.g),new A.dc(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bfs(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.abw()
u=w.x
if(u!=null){t=$.jm()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jm()
t=p.r
s=w.e
q=w.d
u.bpp(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.W_()
return}if(x.f)p.Ti()
p.rP()},
Ti(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Ti=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.tT("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Ti)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Ti,w)},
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
if(x.fy)w.hv()
w=$.jm()
if(!(w.r&&w.a===x.r&&!x.y)){B.c24()
w=x.d
w===$&&A.e()
w.hv()
w=x.e
w===$&&A.e()
w.Nf()}x.a7()},
W_(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$W_=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ap()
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
s.cx=new A.aM(o,0,!1).ez(m)}B.cmQ(s.r)
u=4
s.a.toString
o=$.ap()
x=7
return A.c(o.be("/messagerie/appels/"+s.r+"/signaux"),$async$W_)
case 7:r=e
for(o=J.ae(r),m=s.f;o.t();){q=o.gG(o)
p=B.c8u(q)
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
break}n.f=new B.bfg(s)
n.r=new B.bfh(s)
n.w=new B.bfi(s)
s.z=!0
if(o)s.m(new B.bfj())
s.dx=A.jf(C.cB,new B.bfk(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c5(n,A.x(n).i("c5<1>")).dk(s.gas1())
o=o.w
s.fr=new A.c5(o,A.x(o).i("c5<1>")).dk(new B.bfl())
s.cy=A.jf(C.ex,new B.bfm(s))
s.xO()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$W_,w)},
aTe(){var x=this.db
if(x!=null)x.a_(0)
this.db=A.dp(C.e2,new B.beT(this))},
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
j=s.r=B.aA3(r).a
x=8
break
case 9:i=$.ap()
x=11
return A.c(i.EW(j.c),$async$rP)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jm()
i.bp7(j)
B.cmQ(s.r)
if(s.a.f)i.YJ()
q=B.aA3(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mh(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ap()
s.w=j.gtX()
g="ice"
s.a.toString
j=$.ap()
p=j.ZB()
o=s.JL()
x=12
return A.c(p,$async$rP)
case 12:n=e
m=B.cv9(n)
x=15
return A.c(o,$async$rP)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.m(new B.beW(s))
x=16
return A.c(A.i0(C.nl,null,y.z),$async$rP)
case 16:if(s.c==null){x=1
break}s.mh(null)
x=1
break
case 14:s.aTe()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wv(A.V(["iceServers",m.a],y.N,y.z),!1),$async$rP)
case 17:j.f=new B.beX(s)
j.r=new B.beY(s)
j.w=new B.beZ(s)
if(s.c==null){x=1
break}s.m(new B.bf_(s))
i.bwa()
s.dx=A.jf(C.cB,new B.bf0(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c5(i,A.x(i).i("c5<1>")).dk(s.gas1())
i=j.w
s.fr=new A.c5(i,A.x(i).i("c5<1>")).dk(new B.bf1())
s.a.toString
i=$.ap()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.ap()
j.Yd(C.c.pO("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.jf(C.ex,new B.bf2(s))
s.xO()
u=2
x=6
break
case 4:u=3
f=t
k=A.a9(f)
if(s.c==null){x=1
break}A.q5().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aCo(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cn?k.a:s.b3v(g)
j.C(y.q).f.I(A.N(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mh(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rP,w)},
b3v(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
JL(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$JL=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a4m(),$async$JL)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.FO(!1),$async$JL)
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
return A.j($async$JL,w)},
a4m(){var x=0,w=A.k(y.y),v,u=this
var $async$a4m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.axk(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a4m,w)},
xO(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$xO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ap()
x=7
return A.c(p.be("/messagerie/appels/"+s.r+"/signaux"),$async$xO)
case 7:r=e
for(p=J.ae(r);p.t();){q=p.gG(p)
s.as2(B.c8u(q))}u=2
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
return A.j($async$xO,w)},
as2(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.KF(d)
break
case"reponse":if(!t.a.f)return
v=B.cnK(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Xj(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bj(0,new B.bfo(t),y.a).hl(new B.bfp(t))
break
case"candidat_ice":u=B.cKP(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Xd(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Iq()
break
case"refuse":t.mh(A.b("Appel refus\xe9"))
break
case"annule":t.mh(A.b("Appel annul\xe9"))
break
case"termine":t.mh(A.b("Appel termin\xe9"))
break}},
Iq(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Iq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qx(),$async$Iq)
case 9:if(e)if(s.c!=null&&!s.y)s.m(new B.beS(s))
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
return A.c(q.Eo(),$async$Iq)
case 14:r=e
if(s.c!=null&&!s.y)s.TA("offre",r)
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
return A.j($async$Iq,w)},
KF(d){return this.bbF(d)},
bbF(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$KF=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cnK(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qx(),$async$KF)
case 9:if(f)if(s.c!=null&&!s.y)s.m(new B.bfc(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.m(new B.bfd(s))
$.jm().ayc("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Ep(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$KF)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Vt()
s.TA("reponse",r)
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
return A.j($async$KF,w)},
Vt(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Vt=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.a_(0)
t=u.fx
t===$&&A.e()
t.e9()
u.m(new B.bf9(u,!1))
t=$.jm()
t.byl()
s=u.Q
t.acM(u.as,s)
B.cas()
case 1:return A.i(v,w)}})
return A.j($async$Vt,w)},
xI(d,e,f){return this.aUZ(d,e,f)},
TA(d,e){return this.xI(d,e,!0)},
aUZ(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xI=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ap()
x=6
return A.c(s.aw7(t.r,e,d),$async$xI)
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
return A.j($async$xI,w)},
Ku(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Ku=A.f(function(d,e){if(d===1){t=e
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
q=$.ap()
x=9
return A.c(q.NH(r,"termine"),$async$Ku)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c24()
$.jm().Q3()
r=s.c
if(r!=null)A.O(r,!1).c3()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ku,w)},
apG(){var x=this
if(!x.x||x.y)return
$.jm().bzY()
x.m(new B.bfa(x))
$.aW.aW$.push(new B.bfb(x))},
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
w=$.ap()
w.NH(x,"termine").hl(new B.bfn())}if(d!=null&&v.c!=null)v.c.C(y.q).f.I(A.N(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c24()
$.jm().Q3()
x=v.c
if(x!=null)A.O(x,!1).c3()},
Si(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Si=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a3o(u),$async$Si)
case 2:if(v.c!=null)v.m(new B.beO(v,u))
$.jm().acM(v.as,u)
return A.i(null,w)}})
return A.j($async$Si,w)},
Sh(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Sh=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Sc(!v.as),$async$Sh)
case 2:u=$.jm()
t=v.Q
u.acM(v.as,t)
return A.i(null,w)}})
return A.j($async$Sh,w)},
Sc(d){return this.aN_(d)},
aN_(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Sc=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.H1(d),$async$Sc)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a9(o)
A.q5().$1("Appel : haut-parleur impossible : "+A.aCo(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.m(new B.beL(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Sc,w)},
Bx(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Bx=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.DI(),$async$Bx)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.I(A.N(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Rg(!0),$async$Bx)
case 6:if(u.c==null||u.y){x=1
break}u.m(new B.beM(u))
$.jm().ayb(!0)
u.TA("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Rg(q),$async$Bx)
case 7:if(u.c!=null)u.m(new B.beN(u,q))
$.jm().ayb(q)
case 1:return A.i(v,w)}})
return A.j($async$Bx,w)},
HQ(){var x=0,w=A.k(y.H),v=this,u
var $async$HQ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Xs(),$async$HQ)
case 2:return A.i(null,w)}})
return A.j($async$HQ,w)},
arh(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jm()
if(w.x){u=A.b(v)
x=C.d.au(w.cx.a,1e6)
return u+" "+(C.c.by(C.d.k(C.d.au(x,60)),2,"0")+":"+C.c.by(C.d.k(C.d.ac(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Sj(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Sj=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.I(A.N(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.DI(),$async$Sj)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.I(A.N(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.m(new B.beR(u))
$.jm().ayc("video")
u.TA("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Sj,w)},
Hw(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Hw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.RD(),$async$Hw)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c_(s)?A.b("Statistiques indisponibles pour cet appel."):B.cn_(s)
t=u.c
t.toString
x=4
return A.c(A.bp(null,null,!0,null,new B.beK(r),t,null,!0,y.H),$async$Hw)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Hw,w)},
HT(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$HT=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.DP(),$async$HT)
case 5:if(u.c!=null)u.m(new B.beP())
x=1
break
case 4:x=6
return A.c(t.Aa(),$async$HT)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.I(A.N(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.m(new B.beQ())
case 1:return A.i(v,w)}})
return A.j($async$HT,w)},
b6u(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.are,u,new B.bf4(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.ei,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.b_(x?D.aou:D.aop,C.h,u,u)
t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bf5(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.ei,u,u,u),u,u))}if(v.x){t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.arb,u,new B.bf6(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.ei,u,u,u),u,u))
t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.ar0,u,new B.bf7(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.ei,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e9(D.rc,new B.bf8(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pS(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eq(p,B.c8k(o.e,!1,D.Qd),C.q,!1,p,q.gai9(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b1)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bE(A.F(A.a([new B.MP(x,v,u,56,p),C.R,B.clM(x,22),C.r,A.d(q.arh(),p,p,p,p,p,D.x9,p,p,p)],y.p),C.n,C.f,C.H),p,p)}x=A.a([A.adu(0,x)],y.p)
if(q.ch)x.push(A.ha(p,A.no(A.T(12),B.c8k(o.d,!0,D.Qd),C.b_),160,p,p,16,16,110))
if(q.ch)x.push(A.ha(p,new A.ax(36,36,A.aI(!1,D.ard,C.k,p,C.o,p,p,p,p,q.gai9(),p,A.cv(C.ach,p,p,p,p,C.O,C.d1,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.ha(p,new B.Yy(q.gapF(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.ha(24,B.cjU(q.ay,!0,v,o,q.gaic(),q.gai8(),q.gaia(),q.gaib(),q.gaoo(),q.gapj(),!0),p,p,0,0,p,p))
x=A.eW(C.bF,x,C.i,C.bx,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.ha(p,A.pg(B.c8k(o.e,!1,D.vQ),0),1,p,0,p,0,1))
if(q.x)v.push(A.ha(p,new B.Yy(q.gapF(),p),p,p,16,p,16,p))
o=B.clM(q.a.e,24)
u=A.d(q.arh(),p,p,p,p,p,D.x9,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ah(A.bE(new B.MP(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.F(A.a([C.R,o,C.r,new A.M(C.nw,u,p),t,B.cjU(q.ay,!1,r,s,q.gaic(),q.gai8(),q.gaia(),q.gaib(),q.gaoo(),q.gapj(),q.x),C.R],x),C.n,C.f,C.j))
v=A.eW(C.bF,v,C.i,C.bx,p)
o=v}return A.ads(w,A.dO(p,C.m,A.f5(!0,o,C.O,!0),p,p,p),new B.bfq(q),y.K)}}
B.akA.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.ah(new B.zg(C.tz,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aow:D.aox,q=A.b("Appel vid\xe9o")
r=A.ah(new B.zg(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aoi:D.aoh
w=y.p
q=A.a6(A.a([s,r,A.ah(new B.zg(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.j,u)
x=A.b("Plus")
return A.a3(u,A.F(A.a([q,C.R,A.a6(A.a([A.ah(new B.zg(C.CK,!1,x,v.r?v.Q:u,u,u),1),A.ah(new B.zg(D.CE,!1,A.b("Terminer"),v.as,C.ep,u),1),D.alj],w),C.n,C.f,C.j,u)],w),C.n,C.f,C.H),C.k,u,u,new A.aj(D.rc,u,u,t,u,u,C.y),u,u,u,C.BQ,D.afI,u,u,u)}}
B.Yy.prototype={
v(d){var x=null
return A.F(A.a([new A.ax(48,48,A.aI(!1,D.ar_,C.k,x,C.o,x,x,x,x,this.c,x,A.cv(C.kD,x,x,x,x,C.O,C.d1,x,x)),x),C.a8,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.TX,x,x,x)],y.p),C.n,C.f,C.H)}}
B.zg.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.kD
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cv(s,t,t,t,t,C.O,C.d1,t,t)
return A.pg(A.F(A.a([new A.ax(72,72,A.aI(!1,A.b_(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.r,A.d(u.e,t,t,t,t,t,D.b7D,C.a9,t,t)],y.p),C.n,C.f,C.H),w)}}
B.MP.prototype={
P(){return new B.apA(null,null)}}
B.apA.prototype={
X(){var x,w=this
w.a0()
x=A.ch(null,A.cO(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.PM(0,!0)
w.d!==$&&A.aN()
w.d=x},
aV(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cO(0,0,x?1100:2400,0)
w.PM(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aJD()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.lp(v,x,v,v,t):A.lp(C.v,v,A.d(B.cnf(u.c),v,v,v,v,v,A.Q(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ax(r,r,A.ih(q,new B.bQl(w,s),u),v)}}
B.a4Q.prototype={
l(){var x=this,w=x.bb$
if(w!=null)w.R(0,x.geR())
x.bb$=null
x.a7()},
bP(){this.cE()
this.cp()
this.eS()}}
B.b16.prototype={
FO(d){return this.by2(!1)},
by2(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$FO=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iA(0),$async$FO)
case 3:$.axV()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Sl().AJ(0,A.V(["audio",r,"video",!1],s,y.z)),$async$FO)
case 4:q=f
u.b=q
t.sAX(0,q)
case 1:return A.i(v,w)}})
return A.j($async$FO,w)},
wv(d,e){return this.byS(d,!1)},
byS(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wv=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iA(0),$async$wv)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.FO(!1),$async$wv)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.axV().aaJ(d,A.y(y.N,y.z)),$async$wv)
case 6:t=v.a=g
s=u.GQ(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Xa(0,p,u),$async$wv)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.c(v.CQ(),$async$wv)
case 11:t.e=new B.b18(v)
t.Q=new B.b19(v)
t.d=new B.b1a(v)
return A.i(null,w)}})
return A.j($async$wv,w)},
aT3(d){var x,w,v,u=this
u.c=d
x=d.pS(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sAX(0,d)
u.HK()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sAX(0,d)
v=u.r
if(v!=null)v.$0()}}},
HK(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$HK=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.QI(0)
if(m==null)m=C.a2
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aU_(n,s),$async$HK)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a9(l)
A.q5().$1("Appel : volume distant impossible : "+A.aCo(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$HK,w)},
CQ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$CQ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cAC(o)
m=B.cAB(o)
B.cAA(o)
r=new B.aX6(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.H5(r),$async$CQ)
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
return A.j($async$CQ,w)},
Eo(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Eo=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Yp(0),$async$Eo)
case 3:t=e
x=4
return A.c(s.H3(0,t),$async$Eo)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Eo,w)},
Ep(d){return this.bok(d)},
bok(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Ep=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.H6(0,new B.Di(d.h(0,"sdp"),d.h(0,"type"))),$async$Ep)
case 3:x=4
return A.c(s.Ym(0),$async$Ep)
case 4:t=f
x=5
return A.c(s.H3(0,t),$async$Ep)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ep,w)},
Xj(d){return this.bk1(d)},
bk1(d){var x=0,w=A.k(y.H),v=this,u
var $async$Xj=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.H6(0,new B.Di(d.h(0,"sdp"),d.h(0,"type"))),$async$Xj)
case 2:return A.i(null,w)}})
return A.j($async$Xj,w)},
Xd(d){return this.bjK(d)},
bjK(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Xd=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.X4(new B.JE(A.ac(d.h(0,"candidate")),A.ac(d.h(0,"sdpMid")),A.e0(d.h(0,"sdpMLineIndex")))),$async$Xd)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Xd,w)},
a3o(d){return this.aDN(d)},
aDN(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3o=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.QI(0)
if(r==null)r=C.a2
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].slB(0,t)
return A.i(null,w)}})
return A.j($async$a3o,w)},
H1(d){return this.aDC(d)},
aDC(d){var x=0,w=A.k(y.H),v=this
var $async$H1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aco(d),$async$H1)
case 2:v.CW=d
x=3
return A.c(v.HK(),$async$H1)
case 3:return A.i(null,w)}})
return A.j($async$H1,w)},
Rg(d){return this.aDu(d)},
aDu(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Rg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pS(0)
if(s==null)s=C.a2
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].slB(0,d)
return A.i(null,w)}})
return A.j($async$Rg,w)},
Xs(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Xs=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pS(0)
if(s==null)s=D.FH
if(s.length===0){x=1
break}x=3
return A.c(B.c7n(C.b.gT(s)),$async$Xs)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Xs,w)},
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
$.axV()
m=y.N
l=y.S
x=7
return A.c(new B.Sl().AJ(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qx)
case 7:r=a2
q=J.ccK(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.f_(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dG(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.d1(m,y.H),$async$qx)
case 8:s.d.sAX(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.csC(e,p,m),$async$qx)
case 9:o=a2
s.as=o
x=10
return A.c(s.CQ(),$async$qx)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.ccJ(m)
if(m==null)m=C.a2
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a5Y(n)
if(!i.b(g)){f=new A.aF($.aL,j)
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
case 17:case 12:m.length===l||(0,A.I)(m),++h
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
DI(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$DI=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qx(),$async$DI)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Eo(),$async$DI)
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
return A.j($async$DI,w)},
Aa(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Aa=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cc()===C.aZ){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.axV()
x=7
return A.c(new B.Sl().GE(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$Aa)
case 7:q=a3
p=J.ccK(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.f_(p)
l=s.b
k=l==null?null:l.pS(0)
n=k==null?D.FH:k
s.ax=J.av(n)!==0?J.f_(n):null
x=8
return A.c(r.a1J(o),$async$Aa)
case 8:s.at=q
s.ay=!0
s.d.sAX(0,q)
x=9
return A.c(s.CQ(),$async$Aa)
case 9:o.c=new B.b17(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.ccJ(l)
if(l==null)l=C.a2
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a5Y(m)
if(!g.b(e)){d=new A.aF($.aL,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Aa)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.I)(l),++f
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
return A.j($async$Aa,w)},
DP(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$DP=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a1J(q),$async$DP)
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
o=o==null?null:o.GQ(0)
if(o==null)o=C.a2
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a5Y(p)
if(!k.b(i)){h=new A.aF($.aL,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$DP)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.I)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sAX(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$DP,w)},
RD(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$RD=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.ct1(o),$async$RD)
case 7:r=e
q=B.cOS(r,s.Q)
s.Q=q
A.q5().$1("Appel : statistiques : "+B.cn_(q))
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
return A.j($async$RD,w)},
hv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hv=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.GQ(0)
if(p==null)p=C.a2
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a5Y(r)
if(!m.b(k)){j=new A.aF($.aL,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hv)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.I)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.aco(!1),$async$hv)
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
return A.c(y.x.b(p)?p:A.d1(p,y.H),$async$hv)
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
p=p==null?null:p.GQ(0)
if(p==null)p=C.a2
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a5Y(q)
if(!m.b(k)){j=new A.aF($.aL,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hv)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.I)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.l(),$async$hv)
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
return A.c(s.e.l(),$async$hv)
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
return A.j($async$hv,w)}}
B.a7D.prototype={
gbmn(){return this.b!=null&&!this.e},
Yd(d,e){return this.bmo(d,e)},
bmo(d,e){var x=0,w=A.k(y.H),v=this
var $async$Yd=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.HJ(),$async$Yd)
case 2:return A.i(null,w)}})
return A.j($async$Yd,w)},
HJ(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$HJ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cts(B.c6s(A.cu(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$HJ)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkF().a.E(0,C.aa.fl(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d0(o,A.x(o).i("d0<1>")).bn(s.gbaL(),!0,s.gb8V(),new B.aDn(s))
u=2
x=6
break
case 4:u=3
m=t
s.a7s()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HJ,w)},
baM(d){var x,w,v,u
try{x=C.aa.d8(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.c8u(w))}catch(u){}},
a7s(){var x,w=this,v=w.c
if(v!=null)v.a_(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aF7[v]
w.f=v+1
v=w.d
if(v!=null)v.a_(0)
w.d=A.dp(A.cO(0,0,0,x),new B.aDo(w))},
Nf(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Nf=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.a_(0)
s=t.c
s=s==null?null:s.a_(0)
x=2
return A.c(y.x.b(s)?s:A.d1(s,y.H),$async$Nf)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkF().ai(0)
x=7
return A.c(y._.b(s)?s:A.d1(s,y.z),$async$Nf)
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
return A.j($async$Nf,w)}}
B.abw.prototype={
tT(d){return this.bvh(d)},
bvh(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$tT=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a6x():r).aU(0),$async$tT)
case 6:r=t.a
r.toString
x=7
return A.c(r.x0(A.wb(A.cu("asset:///"+d,0,null),null,null),null,!0),$async$tT)
case 7:x=8
return A.c(t.a.jt(C.Le),$async$tT)
case 8:x=9
return A.c(t.a.iN(1),$async$tT)
case 9:x=10
return A.c(t.a.ei(0),$async$tT)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a9(p)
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
return A.c(y.x.b(s)?s:A.d1(s,y.H),$async$e9)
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
hv(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hv=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.d1(s,y.H),$async$hv)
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
return A.j($async$hv,w)}}
B.aWW.prototype={
aaJ(d,e){return this.bnX(d,e)},
bnX(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$aaJ=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hK(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c1(t)))
t=J.m(s)
v=B.cAz(C.da.gni().bp(new A.fn(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aaJ,w)}}
B.pa.prototype={
QI(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d8(w,A.Y(w).i("d8<1,aE>"))
J.fL(w,new B.aS8(x))
return x},
pS(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d8(w,A.Y(w).i("d8<1,aE>"))
J.fL(w,new B.aS9(x))
return x},
GQ(d){var x=A.E(this.QI(0),!0,y.G)
C.b.u(x,this.pS(0))
return x}}
B.ac4.prototype={
aL_(d){var x=this,w=x.d
w.addEventListener("ended",A.bX(new B.aS5(x)))
w.addEventListener("mute",A.bX(new B.aS6(x)))
w.addEventListener("unmute",A.bX(new B.aS7(x)))},
slB(d,e){this.d.enabled=e},
Xk(d,e){return this.bk4(0,e)},
bk4(d,e){var x=0,w=A.k(y.H),v=this
var $async$Xk=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dB(v.d.applyConstraints(y.m.a(A.c1(e))),y.X),$async$Xk)
case 2:return A.i(null,w)}})
return A.j($async$Xk,w)},
aU(d){var x=0,w=A.k(y.H),v=this
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aU,w)}}
B.Sl.prototype={
AJ(d,e){return this.aCF(0,e)},
aCF(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$AJ=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cNc())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fM(e.h(0,"video"),"facingMode")
e.cj(0,"video",new B.aRV())
e.cj(0,"audio",new B.aRW())}catch(a0){A.q4("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f2(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fL(s,new B.aRX(r))
J.fM(e.h(0,"audio"),"optional")
J.nc(e.h(0,"audio"),r)}}catch(a0){q=A.a9(a0)
p=A.bo(a0)
A.q4("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c1(e)
x=10
return A.c(A.dB(o.getUserMedia(h.a(n)),h),$async$AJ)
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
return A.c(A.dB(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$AJ)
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
k=A.a9(f)
i=J.m(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$AJ,w)},
GE(d){return this.aC1(d)},
aC1(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$GE=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c1(d)
n=y.m
x=10
return A.c(A.dB(s.getDisplayMedia(n.a(r)),n),$async$GE)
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
m=A.c1(A.V(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dB(n.getUserMedia({video:m,audio:l}),y.m),$async$GE)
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
o=A.a9(j)
n=J.m(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$GE,w)}}
B.ae4.prototype={
aL9(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bX(new B.aWY(x)))
w.addEventListener("icecandidate",A.bX(new B.aWZ(x)))
w.addEventListener("iceconnectionstatechange",A.bX(new B.aX_(x)))
w.onicegatheringstatechange=A.bX(new B.aX0(x))
w.addEventListener("signalingstatechange",A.bX(new B.aX1(x)))
if(!$.cbg())w.addEventListener("connectionstatechange",A.bX(new B.aX2(x)))
w.addEventListener("negotiationneeded",A.bX(new B.aX3(x)))
w.addEventListener("track",A.bX(new B.aX4(x)))},
Yp(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Yp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dB(s.createOffer(y.m.a(A.c1(A.y(y.N,y.z)))),y.A),$async$Yp)
case 3:t=f
v=new B.Di(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Yp,w)},
Ym(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Ym=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dB(s.createAnswer(y.m.a(A.c1(A.y(y.N,y.z)))),y.A),$async$Ym)
case 3:t=f
v=new B.Di(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ym,w)},
H3(d,e){return this.aDH(0,e)},
aDH(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$H3=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dB(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$H3)
case 2:return A.i(null,w)}})
return A.j($async$H3,w)},
H6(d,e){return this.aDX(0,e)},
aDX(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$H6=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dB(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$H6)
case 2:return A.i(null,w)}})
return A.j($async$H6,w)},
X4(d){return this.bji(d)},
bji(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$X4=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dB(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$X4)
case 2:return A.i(null,w)}})
return A.j($async$X4,w)},
QV(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$QV=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dB(r.getStats(),y.m),$async$QV)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5d(new B.aX5(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$QV,w)},
ai(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$ai=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dG(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ai,w)},
Xa(d,e,f){return this.bjF(0,e,f)},
bjF(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Xa=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ae6(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Xa,w)}}
B.ae6.prototype={
a1J(d){return this.bAr(d)},
bAr(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a1J=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a9(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a1J,w)},
H5(d){return this.aDP(d)},
aDP(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$H5=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("a8<1,aq<n,@>>")
n=A.c1(A.E(new A.a8(o,new B.aXa(),n),!0,n.i("aC.E")))
o=n==null?A.c1([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dB(p.setParameters(r),y.X),$async$H5)
case 7:x=8
return A.c(A.dG(!0,y.y),$async$H5)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a9(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$H5,w)}}
B.c8j.prototype={
aU(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a9(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aU,w)}}
B.Uw.prototype={
sayp(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.F9()
if(x!=null)x.style.objectFit=e},
as9(){var x=this,w=x.F9(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.av4(u,x.z!=null,0,t))},
sAX(d,e){var x,w,v,u,t=this
if(e==null){x=t.F9()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pS(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ae(y.l.b(x)?x:new A.d8(x,A.Y(x).i("d8<1,aE>")))
for(;x.t();){w=x.gG(x)
t.x.addTrack(w)}}if(e.QI(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ae(y.l.b(x)?x:new A.d8(x,A.Y(x).i("d8<1,aE>")))
for(;x.t();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aUT()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.F9()
if(u!=null){u.srcObject=t.x
x=t.F9()
x.toString
t.ahR(x)}t.sp(0,t.a.bmU(t.z!=null))},
aUT(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
F9(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].a_(0)
q=u.F9()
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
$.t4().wB("RTCVideoRenderer-"+v.Q,new B.aXg(v),!0)
return A.i(null,w)}})
return A.j($async$iA,w)},
ahR(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Uy.prototype={
P(){return new B.Uz()}}
B.Uz.prototype={
X(){var x,w,v=this
v.a0()
v.a.c.a9(0,v.gb5a())
x=v.a
w=x.c
w.as=x.e
w.sayp(0,x.d===D.vQ?"contain":"cover")},
b5b(){if(this.c!=null)this.m(new B.aXh())},
l(){if(this.c!=null)this.a7()},
aV(d){var x,w
this.ba(d)
A.dp(A.cO(0,0,10,0),new B.aXj(this))
x=this.a
w=x.c
w.sayp(0,x.d===D.vQ?"contain":"cover")},
v(d){return new A.nI(new B.aXi(this),null)}}
B.aaa.prototype={
aKG(d,e,f,g){var x=this,w=$.aL
x.a!==$&&A.aN()
x.a=new B.a_m(d,x,new A.bk(new A.aF(w,y.c),y.u),e)
if(f.a.giW())f.a=new B.W9(g.i("@<0>").aQ(g).i("W9<1,2>")).i6(f.a)
w=A.i6(null,new B.aLc(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
aoe(){var x,w
this.d=!0
x=this.c
if(x!=null)x.a_(0)
w=this.b
w===$&&A.e()
w.ai(0)}}
B.a_m.prototype={
E(d,e){if(this.e)throw A.l(A.ao("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dW(d,e){if(this.e)throw A.l(A.ao("Cannot add event after closing."))
if(this.d)return
this.aXE(d,e)},
hj(d){return this.dW(d,null)},
aXE(d,e){var x=this
if(x.w){x.a.a.dW(d,e)
return}x.c.kg(d,e)
x.aof()
x.b.aoe()
x.a.a.ai(0).hl(new B.bj1())},
ai(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aoe()
x.c.d7(0,x.a.a.ai(0))}return x.c.a},
aof(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dj(0)
return},
$iet:1}
B.agC.prototype={}
B.agD.prototype={}
B.Ai.prototype={
ajd(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.GF(d,e))
x.ai(0)},
afC(d){var x
if((this.b.b&4)!==0)throw A.l(B.c8Z())
x=A.c1(d)
x.toString
this.a.send(x)},
z2(d,e,f){return this.bm2(0,e,f)},
bm2(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$z2=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c8Z())
u.ai(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$z2,w)},
$ic8Y:1}
B.ve.prototype={}
B.KQ.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.KQ&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.Gf.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Gf&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.hk(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.GF.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.GF&&e.a===this.a&&e.b===this.b},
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
B.ayz.prototype={
gkF(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.auS(w,x)}return v},
aKq(d){d.iG(0,new B.ayD(this),new B.ayE(this),y.a)}}
B.auS.prototype={
ai(d){var x=this.b
x.e=x.d=null
return this.aFQ(0)}}
B.aia.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibt:1}
B.yj.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Us.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yh.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.o1.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ae7.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yi.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aWV.prototype={}
B.Sm.prototype={}
B.IE.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aRT.prototype={}
B.JE.prototype={}
B.Ut.prototype={}
B.c8i.prototype={}
B.ae5.prototype={}
B.JF.prototype={}
B.JD.prototype={}
B.aX6.prototype={}
B.Uu.prototype={}
B.aXb.prototype={}
B.Di.prototype={}
B.Wy.prototype={}
B.Uv.prototype={}
B.Ux.prototype={
av4(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Ux(x,w,v)},
bmU(d){return this.av4(null,d,null,null)},
k(d){var x=this
return A.ab(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aA<~>()","~()","~(Ko)","bL(JE)","bL(Uv)","bL(o1)","~(@)","pa(@)","JD(aE)","aq<n,@>(JF)","bL(c8Y)","~(ve)"])
B.b2j.prototype={
$0(){return J.csF(this.a.bf())},
$S:1}
B.b2k.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a9(v)
if(y.i.b(u)){x=u
w=A.bo(v)
this.b.dW(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c2N.prototype={
$1(d){var x,w,v,u=$.ap().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.fl(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:21}
B.c2M.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aA4.prototype={
$1(d){if(d==null)return null
return A.c2(J.m(d))},
$S:126}
B.bfs.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfr())},
$S:0}
B.bfr.prototype={
$0(){},
$S:0}
B.bfg.prototype={
$1(d){this.a.xI("candidat_ice",d,!1)},
$S:157}
B.bfh.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bff(x))},
$S:0}
B.bff.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bfi.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bfj.prototype={
$0(){},
$S:0}
B.bfk.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bfe(x,w))},
$S:38}
B.bfe.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).ez(this.b)},
$S:0}
B.bfl.prototype={
$1(d){},
$S:215}
B.bfm.prototype={
$1(d){this.a.xO()},
$S:38}
B.beT.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xI("annule",C.aT,!1)
x.mh(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.beW.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.beX.prototype={
$1(d){this.a.xI("candidat_ice",d,!1)},
$S:157}
B.beY.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.beV(x))},
$S:0}
B.beV.prototype={
$0(){return this.a.id=!0},
$S:0}
B.beZ.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bf_.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bf0.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.beU(x,w))},
$S:38}
B.beU.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).ez(this.b)},
$S:0}
B.bf1.prototype={
$1(d){},
$S:215}
B.bf2.prototype={
$1(d){this.a.xO()},
$S:38}
B.bfo.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Vt()},
$S:37}
B.bfp.prototype={
$1(d){this.a.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.beS.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfc.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfd.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bf9.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aM(Date.now(),0,!1)
x.cx=C.X},
$S:0}
B.bfa.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bfb.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).c3()},
$S:7}
B.bfn.prototype={
$1(d){return A.y(y.N,y.z)},
$S:224}
B.beO.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.beL.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.beM.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.beN.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.beR.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.beK.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.ei,x,x,x),v=this.a,u=A.ds(A.d(v,x,x,x,x,x,C.ei,x,x,x),x,C.q,x,x,x,C.D)
return A.bw(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.beI(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.beJ(v,d),x,x)],y.p),D.rc,u,x,w)},
$S:6}
B.beI.prototype={
$0(){return A.O(this.a,!1).c3()},
$S:0}
B.beJ.prototype={
$0(){var x,w,v=null
A.wx(new A.qn(this.a))
x=this.b
A.O(x,!1).c3()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.I(A.N(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.beP.prototype={
$0(){},
$S:0}
B.beQ.prototype={
$0(){},
$S:0}
B.bf4.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c3()
x.HQ()},
$S:0}
B.bf5.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c3()
x.HT()},
$S:0}
B.bf6.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c3()
x.Hw()},
$S:0}
B.bf7.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).OP().bj(0,new B.bf3(x),y.H)},
$S:0}
B.bf3.prototype={
$1(d){return this.a.apG()},
$S:10}
B.bf8.prototype={
$1(d){return A.f5(!0,A.F(this.a,C.n,C.f,C.H),C.O,!0)},
$S:92}
B.bfq.prototype={
$2(d,e){if(!d)this.a.Ku()},
$S:233}
B.bQl.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cj5(A.a3(u,u,C.k,u,u,new A.aj(u,u,A.c0(C.v.b7(t*(1-s)),3),u,u,u,C.b4),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a3(u,u,C.k,u,u,new A.aj(u,u,A.c0(C.v,2),u,u,u,C.b4),u,w,u,u,u,u,u,w)
e.toString
return A.eW(C.a0,A.a([s,w,e],y.p),C.i,C.bx,u)},
$S:1149}
B.c3f.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aM(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1150}
B.b18.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b19.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aT3(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b1a.prototype={
$1(d){var x
if(d===D.Q1){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b17.prototype={
$0(){var x=this.a
if(x.ay){x.DP()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aDn.prototype={
$1(d){return this.a.a7s()},
$S:23}
B.aDo.prototype={
$0(){var x=this.a
if(!x.e)x.HJ()},
$S:0}
B.c3V.prototype={
$1(d){return d.length!==0},
$S:8}
B.aS8.prototype={
$1(d){return this.a.push(B.c7K(d))},
$S:23}
B.aS9.prototype={
$1(d){return this.a.push(B.c7K(d))},
$S:23}
B.aS5.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:25}
B.aS6.prototype={
$1(d){},
$S:25}
B.aS7.prototype={
$1(d){},
$S:25}
B.aRV.prototype={
$0(){return!1},
$S:36}
B.aRW.prototype={
$0(){return!1},
$S:36}
B.aRX.prototype={
$1(d){J.fL(d,new B.aRU(this.a))},
$S:157}
B.aRU.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aWY.prototype={
$1(d){},
$S:25}
B.aWZ.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.JE(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:25}
B.aX_.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cMK(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cbg())switch(w.cx.a){case 0:w.cy=D.Q6
break
case 1:w.cy=D.Q7
break
case 3:w.cy=D.Q8
break
case 5:w.cy=D.Q4
break
case 6:w.cy=D.Q5
break
case 7:w.cy=D.vO
break
default:break}},
$S:33}
B.aX0.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cML(w.iceGatheringState)},
$S:33}
B.aX1.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cPa(w.signalingState)},
$S:33}
B.aX2.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cOD(w.connectionState)},
$S:33}
B.aX3.prototype={
$1(d){},
$S:33}
B.aX4.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.c7K(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d8(w,A.Y(w).i("d8<1,aE>"))
v=J.cq(w,new B.aWX(v),y.h)
u.$1(new B.Uv(A.E(v,!0,v.$ti.i("aC.E")),x))}},
$S:25}
B.aWX.prototype={
$1(d){return new B.pa(d,d.id,this.a.as)},
$S:z+7}
B.aX5.prototype={
$2(d,e){var x,w,v=y.M.a(A.FA(d)),u=A.y(y.N,y.z)
for(x=v.gdX(v),x=x.ga2(x);x.t();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Wy(d.id,d.type,u))},
$S:1151}
B.aX9.prototype={
$1(d){var x,w="id",v=y.f.a(A.FA(d)),u=J.dg(v)
if(u.ah(v,w))u.j(v,w,C.e.B(A.iA(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.JD(x)},
$S:z+8}
B.aX8.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.FA(d.rid),k=d.active,j=d.maxBitrate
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
k=B.co9(p.h(0,"priority"))
l=k==null?D.vP:k
this.a.push(new B.JF(q,r,s,u,t,v,w,x,j,l,B.co9(p.h(0,"networkPriority"))))},
$S:23}
B.aX7.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bn(v)
u=d.parameters
u=u==null?s:A.FA(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ae5())},
$S:23}
B.aXa.prototype={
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
x=$.csj()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c42.prototype={
$1(d){return J.iF(self.window.navigator.userAgent,A.bW(d,!1,!1))},
$S:8}
B.aXg.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].a_(0)
C.b.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ahR(t)
v=y.bU.c
w.push(A.hQ(t,"canplay",new B.aXc(x),!1,v))
w.push(A.hQ(t,"resize",new B.aXd(x),!1,v))
w.push(A.hQ(t,"error",new B.aXe(t),!1,v))
w.push(A.hQ(t,"ended",new B.aXf(),!1,v))
return t},
$S:142}
B.aXc.prototype={
$1(d){this.a.as9()},
$S:23}
B.aXd.prototype={
$1(d){this.a.as9()},
$S:23}
B.aXe.prototype={
$1(d){var x,w,v=this.a.error
A.q4("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Li.h(0,A.az(v,"code"))
x.toString
w=!J.q(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.nV(x,C.Lh.h(0,A.az(v,"code")),w,null))},
$S:21}
B.aXf.prototype={
$1(d){},
$S:23}
B.aXh.prototype={
$0(){},
$S:0}
B.aXj.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aXi.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aM3("RTCVideoRenderer-"+w.Q)
else w=A.a3(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bE(A.a3(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1152}
B.aLc.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.ik(w.glv(w),new B.aLb(v),w.gti())},
$S:0}
B.aLb.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aof()
x=x.b
x===$&&A.e()
x.ai(0)},
$S:0}
B.bj1.prototype={
$1(d){},
$S:24}
B.aCh.prototype={
$1(d){this.a.d7(0,this.b)},
$S:25}
B.aCi.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hZ(new B.Ll("Failed to connect WebSocket"))
else this.b.ajd(1006,"error")},
$S:25}
B.aCj.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cJ("data")
if(typeof x==="string")w.b=new B.KQ(A.by(x))
else if(typeof x==="object"&&A.cg8(y.m.a(x),"ArrayBuffer"))w.b=new B.Gf(A.IO(y.R.a(x),0,null))
else throw A.l(A.ao("unexpected message type: "+J.aK(x).k(0)))
v.E(0,w.bf())},
$S:21}
B.aCk.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d7(0,this.b)
this.b.ajd(d.code,d.reason)},
$S:25}
B.ayD.prototype={
$1(d){var x=d.b,w=this.a
new A.d0(x,A.x(x).i("d0<1>")).dk(new B.ayA(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d0(x,A.x(x).i("d0<1>")).bvC(new B.ayB(d),new B.ayC(w,d))
w.f.dj(0)},
$S:z+10}
B.ayA.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.KQ
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Gf
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.GF){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ai(0)}}},
$S:z+11}
B.ayB.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.am(B.c8Z())
s=A.c1(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.afC(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.afC(new Uint8Array(A.bv(u)))
break $label1$1}t=A.b1("Cannot send "+J.aK(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a9(r) instanceof B.Lk))throw r}},
$S:17}
B.ayC.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.z2(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a9(q) instanceof B.Lk))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.ayE.prototype={
$1(d){var x,w=d instanceof A.Xi?d:new B.aia(J.m(d)),v=this.a
v.f.hZ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hj(w)
v=v.a
v===$&&A.e()
v.ai(0)},
$S:33};(function aliases(){var x=B.Hh.prototype
x.aFQ=x.ai
x=B.a4Q.prototype
x.aJD=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ZE.prototype,"gas1","as2",2)
w(v,"gapj","Ku",0)
w(v,"gapF","apG",1)
w(v,"gaib","Si",0)
w(v,"gaia","Sh",0)
w(v,"gai8","Bx",0)
w(v,"gai9","HQ",0)
w(v,"gaic","Sj",0)
w(v,"gaoo","b6u",1)
x(v=B.a7D.prototype,"gbaL","baM",6)
w(v,"gb8V","a7s",1)
w(B.Uw.prototype,"gea","l",0)
w(B.Uz.prototype,"gb5a","b5b",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a7,[B.Hh,B.aA2,B.Ko,B.a7X,B.b16,B.a7D,B.abw,B.aWV,B.Sm,B.IE,B.aRT,B.Ut,B.Uu,B.aXb,B.agD,B.a_m,B.agC,B.Ai,B.ve,B.Ll,B.aia,B.JE,B.c8i,B.ae5,B.JF,B.JD,B.aX6,B.Di,B.Wy,B.Uv,B.Ux])
v(B.W9,A.h0)
w(A.At,[B.b2j,B.c2M,B.bfs,B.bfr,B.bfh,B.bff,B.bfi,B.bfj,B.bfe,B.beT,B.beW,B.beY,B.beV,B.beZ,B.bf_,B.beU,B.beS,B.bfc,B.bfd,B.bf9,B.bfa,B.beO,B.beL,B.beM,B.beN,B.beR,B.beI,B.beJ,B.beP,B.beQ,B.bf4,B.bf5,B.bf6,B.bf7,B.b17,B.aDo,B.aRV,B.aRW,B.aXh,B.aXj,B.aLc,B.aLb,B.ayC])
w(A.qo,[B.b2k,B.c2N,B.aA4,B.bfg,B.bfk,B.bfl,B.bfm,B.beX,B.bf0,B.bf1,B.bf2,B.bfo,B.bfp,B.bfb,B.bfn,B.beK,B.bf3,B.bf8,B.c3f,B.b18,B.b19,B.b1a,B.aDn,B.c3V,B.aS8,B.aS9,B.aS5,B.aS6,B.aS7,B.aRX,B.aWY,B.aWZ,B.aX_,B.aX0,B.aX1,B.aX2,B.aX3,B.aX4,B.aWX,B.aX9,B.aX8,B.aX7,B.aXa,B.c42,B.aXg,B.aXc,B.aXd,B.aXe,B.aXf,B.bj1,B.aCh,B.aCi,B.aCj,B.aCk,B.ayD,B.ayA,B.ayB,B.ayE])
w(A.a_,[B.wL,B.MP,B.Uy])
w(A.a4,[B.ZE,B.a4Q,B.Uz])
w(A.Pr,[B.bfq,B.bQl,B.aRU,B.aX5,B.aXi])
w(A.Z,[B.akA,B.Yy,B.zg])
v(B.apA,B.a4Q)
v(B.aWW,B.aWV)
v(B.pa,B.Sm)
v(B.ac4,B.IE)
v(B.Sl,B.aRT)
v(B.ae4,B.Ut)
v(B.ae6,B.Uu)
v(B.c8j,B.aXb)
v(B.Uw,A.dL)
w(B.agD,[B.aaa,B.ayz])
w(B.ve,[B.KQ,B.Gf,B.GF])
v(B.Lk,B.Ll)
v(B.auS,B.Hh)
w(A.amf,[B.yj,B.Us,B.yh,B.o1,B.ae7,B.yi])
x(B.a4Q,A.eV)})()
A.auu(b.typeUniverse,JSON.parse('{"Hh":{"et":["1"]},"W9":{"h0":["1","2"],"h0.S":"1","h0.T":"2"},"MP":{"a_":[],"o":[]},"wL":{"a_":[],"o":[]},"ZE":{"a4":["wL"]},"akA":{"Z":[],"o":[]},"Yy":{"Z":[],"o":[]},"zg":{"Z":[],"o":[]},"apA":{"a4":["MP"]},"pa":{"Sm":[]},"ac4":{"IE":[]},"ae4":{"Ut":[]},"ae6":{"Uu":[]},"Uw":{"dL":["Ux"],"b0":[]},"Uy":{"a_":[],"o":[]},"Uz":{"a4":["Uy"]},"a_m":{"et":["1"]},"Ai":{"c8Y":[]},"KQ":{"ve":[]},"Gf":{"ve":[]},"GF":{"ve":[]},"Ll":{"bt":[]},"Lk":{"bt":[]},"auS":{"et":["@"]},"aia":{"bt":[]}}'))
A.ckB(b.typeUniverse,JSON.parse('{"Hh":1,"a_m":1,"agD":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("Ai"),L:x("bt"),_:x("aA<@>"),x:x("aA<~>"),T:x("B<aq<n,L>>"),t:x("B<aq<n,@>>"),Q:x("B<IE>"),B:x("B<ae5>"),O:x("B<JF>"),o:x("B<Wy>"),d:x("B<jF<@>>"),s:x("B<n>"),p:x("B<o>"),r:x("B<a7?>"),m:x("aE"),M:x("S3<a7?,a7?>"),l:x("G<aE>"),F:x("G<aq<n,@>>"),J:x("G<Wy>"),j:x("G<@>"),I:x("G<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Sm"),G:x("IE"),h:x("pa"),R:x("qW"),a:x("bL"),K:x("a7"),W:x("JD"),Y:x("Ut"),e:x("Uu"),v:x("Di"),Z:x("agC<a7?>"),N:x("n"),i:x("ry"),k:x("fJ"),D:x("ve"),U:x("af<n>"),g:x("dc<Ko>"),n:x("dc<~>"),V:x("bk<Ai>"),u:x("bk<@>"),w:x("bk<~>"),bU:x("ZL<aE>"),C:x("pT<aE>"),cF:x("aF<Ai>"),c:x("aF<@>"),d4:x("aF<~>"),q:x("Fb"),y:x("L"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("aq<n,@>?"),X:x("a7?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rc=new A.R(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.ack=new B.a7X(C.c1)
D.afI=new A.S(8,20,8,20)
D.alj=new A.eu(1,C.be,C.wG,null)
D.CE=new A.ad(57639,"MaterialIcons",null,!1)
D.aoh=new A.ad(58337,"MaterialIcons",null,!1)
D.aoi=new A.ad(58341,"MaterialIcons",null,!1)
D.aop=new A.ad(58721,"MaterialIcons",null,!0)
D.aou=new A.ad(58888,"MaterialIcons",null,!1)
D.aow=new A.ad(59048,"MaterialIcons",null,!1)
D.aox=new A.ad(59049,"MaterialIcons",null,!1)
D.ar0=new A.as(C.nW,null,C.h,null,null)
D.ar_=new A.as(C.nW,28,C.h,null,null)
D.aoB=new A.ad(61044,"MaterialIcons",null,!1)
D.arb=new A.as(D.aoB,null,C.h,null,null)
D.CS=new A.ad(58923,"MaterialIcons",null,!1)
D.are=new A.as(D.CS,null,C.h,null,null)
D.ard=new A.as(D.CS,20,C.h,null,null)
D.aF7=A.a(x([1,2,4,8,16]),A.aB("B<w>"))
D.FH=A.a(x([]),y.Q)
D.LA=new A.fS("FlutterWebRTC.Method",C.bs,null)
D.b_v=new B.o1(0,"RTCIceConnectionStateNew")
D.b_w=new B.o1(1,"RTCIceConnectionStateChecking")
D.b_x=new B.o1(2,"RTCIceConnectionStateCompleted")
D.b_y=new B.o1(3,"RTCIceConnectionStateConnected")
D.b_z=new B.o1(4,"RTCIceConnectionStateCount")
D.Q1=new B.o1(5,"RTCIceConnectionStateFailed")
D.b_A=new B.o1(6,"RTCIceConnectionStateDisconnected")
D.Q2=new B.o1(7,"RTCIceConnectionStateClosed")
D.Q3=new B.Us(0,"RTCIceGatheringStateNew")
D.b_B=new B.Us(1,"RTCIceGatheringStateGathering")
D.b_C=new B.Us(2,"RTCIceGatheringStateComplete")
D.vO=new B.yh(0,"RTCPeerConnectionStateClosed")
D.Q4=new B.yh(1,"RTCPeerConnectionStateFailed")
D.Q5=new B.yh(2,"RTCPeerConnectionStateDisconnected")
D.Q6=new B.yh(3,"RTCPeerConnectionStateNew")
D.Q7=new B.yh(4,"RTCPeerConnectionStateConnecting")
D.Q8=new B.yh(5,"RTCPeerConnectionStateConnected")
D.Q9=new B.yi(0,"veryLow")
D.vP=new B.yi(1,"low")
D.Qa=new B.yi(2,"medium")
D.Qb=new B.yi(3,"high")
D.b_D=new B.yj(0,"RTCSignalingStateStable")
D.b_E=new B.yj(1,"RTCSignalingStateHaveLocalOffer")
D.b_F=new B.yj(2,"RTCSignalingStateHaveRemoteOffer")
D.b_G=new B.yj(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b_H=new B.yj(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Qc=new B.yj(5,"RTCSignalingStateClosed")
D.b_I=new B.Ux(0,0,0)
D.vQ=new B.ae7(0,"RTCVideoViewObjectFitContain")
D.Qd=new B.ae7(1,"RTCVideoViewObjectFitCover")
D.x9=new A.A(!0,C.aG,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b7D=new A.A(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.ca7=null
$.cjz=!1
$.chG=1
$.cPz=A.V(["very-low",D.Q9,"low",D.vP,"medium",D.Qa,"high",D.Qb],y.N,A.aB("yi"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cTn","axV",()=>new B.aWW())
x($,"cRq","cbg",()=>C.c.q(A.az(A.az(A.az(A.caW(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cYw","csj",()=>A.V([D.Q9,"very-low",D.vP,"low",D.Qa,"medium",D.Qb,"high"],A.aB("yi"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"J5TbbGeml3jIZUYfimVEjj/YF+Q=");