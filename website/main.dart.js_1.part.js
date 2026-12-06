((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={Hj:function Hj(){},Wd:function Wd(d){this.$ti=d},b2s:function b2s(d){this.a=d},b2t:function b2t(d,e){this.a=d
this.b=e},
cng(d){var x
B.c2u()
if(d.length===0)return
x=A.bX(new B.c3c(d))
self.window.addEventListener("beforeunload",x)
$.caw=new B.c3b(x)},
c2u(){var x=$.caw
if(x!=null)x.$0()
$.caw=null},
c3c:function c3c(d){this.a=d},
c3b:function c3b(d){this.a=d},
aA9(d){var x,w,v=new B.aAa(),u=J.L(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ad(u.h(d,"appele_id"))
A.ad(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aA8(t,x,w)},
c8T(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kr(t,y.N,y.z):C.aT
if(u.h(d,"cree_le")!=null)A.c2(J.m(u.h(d,"cree_le")))
return new B.Kq(s,x,w,v)},
cvA(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.acO
x=A.a([],y.t)
for(r=J.ae(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kr(s,u,t))}return new B.a80(x)},
co9(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oz(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.aqX(w,v)},
cLg(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ar1(u,A.jR(w)?w:null,v)},
aA8:function aA8(d,e,f){this.a=d
this.c=e
this.w=f},
aAa:function aAa(){},
Kq:function Kq(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a80:function a80(d){this.a=d},
axp(d){return B.cMe(d)},
cMe(d){var x=0,w=A.k(y.y),v
var $async$axp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$axp,w)},
cfh(d,e,f,g,h,i,j,k,l,m){return new B.wM(f,m,h,l,i,d,j,k,e,g,null)},
ckk(d,e,f,g,h,i,j,k,l,m,n){return new B.akF(e,g,f,d,n,k,j,i,h,l,m,null)},
cmc(d,e){var x=null
return new A.K(C.nz,A.d(d.toUpperCase(),x,2,C.W,x,x,A.P(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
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
ZJ:function ZJ(d,e){var _=this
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
bfA:function bfA(d){this.a=d},
bfz:function bfz(){},
bfo:function bfo(d){this.a=d},
bfp:function bfp(d){this.a=d},
bfn:function bfn(d){this.a=d},
bfq:function bfq(d){this.a=d},
bfr:function bfr(){},
bfs:function bfs(d){this.a=d},
bfm:function bfm(d,e){this.a=d
this.b=e},
bft:function bft(){},
bfu:function bfu(d){this.a=d},
bf0:function bf0(d){this.a=d},
bf3:function bf3(d){this.a=d},
bf4:function bf4(d){this.a=d},
bf5:function bf5(d){this.a=d},
bf2:function bf2(d){this.a=d},
bf6:function bf6(d){this.a=d},
bf7:function bf7(d){this.a=d},
bf8:function bf8(d){this.a=d},
bf1:function bf1(d,e){this.a=d
this.b=e},
bf9:function bf9(){},
bfa:function bfa(d){this.a=d},
bfw:function bfw(d){this.a=d},
bfx:function bfx(d){this.a=d},
bf_:function bf_(d){this.a=d},
bfk:function bfk(d){this.a=d},
bfl:function bfl(d){this.a=d},
bfh:function bfh(d,e){this.a=d
this.b=e},
bfi:function bfi(d){this.a=d},
bfj:function bfj(d){this.a=d},
bfv:function bfv(){},
beW:function beW(d,e){this.a=d
this.b=e},
beT:function beT(d,e){this.a=d
this.b=e},
beU:function beU(d){this.a=d},
beV:function beV(d,e){this.a=d
this.b=e},
beZ:function beZ(d){this.a=d},
beS:function beS(d){this.a=d},
beQ:function beQ(d){this.a=d},
beR:function beR(d,e){this.a=d
this.b=e},
beX:function beX(){},
beY:function beY(){},
bfc:function bfc(d){this.a=d},
bfd:function bfd(d){this.a=d},
bfe:function bfe(d){this.a=d},
bff:function bff(d){this.a=d},
bfb:function bfb(d){this.a=d},
bfg:function bfg(d){this.a=d},
bfy:function bfy(d){this.a=d},
akF:function akF(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
YD:function YD(d,e){this.c=d
this.a=e},
zi:function zi(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
MS:function MS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
apF:function apF(d,e){var _=this
_.d=$
_.e_$=d
_.bb$=e
_.c=_.a=null},
bQL:function bQL(d,e){this.a=d
this.b=e},
a4V:function a4V(){},
cPi(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ae(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.c.br(j,"video/"))m=C.c.c_(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bj(k.h(0,"bytesSent"))
n=l==null?d:C.e.C(l)
l=A.bj(k.h(0,"packetsSent"))
o=l==null?d:C.e.C(l)
u=A.bj(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bj(k.h(0,"frameWidth"))
v=l==null?d:C.e.C(l)
l=A.bj(k.h(0,"frameHeight"))
w=l==null?d:C.e.C(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
p=l==null?d:C.e.C(l)
r=A.bj(k.h(0,"jitter"))
if(r==null)r=d
i=A.bj(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bj(k.h(0,a2))
q=l==null?d:C.e.C(l)
s=A.bj(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bj(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bj(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.C(l)
l=A.bj(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.C(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.V(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cnq(d){var x=new B.c3F(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aA(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c3F:function c3F(){},
b1f:function b1f(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b1h:function b1h(d){this.a=d},
b1i:function b1i(d){this.a=d},
b1j:function b1j(d){this.a=d},
b1g:function b1g(d){this.a=d},
a7H:function a7H(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aDt:function aDt(d){this.a=d},
aDu:function aDu(d){this.a=d},
cnF(d){var x=y.U,w=A.E(new A.af(A.a(d.split(" "),y.s),new B.c4k(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gT(w),0).toUpperCase()
return(J.p(C.b.gT(w),0)+J.p(C.b.gaB(w),0)).toUpperCase()},
c4k:function c4k(){},
abB:function abB(){this.a=null},
aX4:function aX4(){},
pb:function pb(d,e,f){this.e=d
this.a=e
this.b=f},
aSg:function aSg(d){this.a=d},
aSh:function aSh(d){this.a=d},
c88(d){var x=new B.ac9(d)
x.aLg(d)
return x},
ac9:function ac9(d){this.d=d
this.c=null},
aSd:function aSd(d){this.a=d},
aSe:function aSe(d){this.a=d},
aSf:function aSf(d){this.a=d},
Sp:function Sp(){},
aS2:function aS2(){},
aS3:function aS3(){},
aS4:function aS4(d){this.a=d},
aS1:function aS1(d){this.a=d},
cB0(d,e){var x=y.N
x=new B.ae9(d,e,A.y(x,y.E),A.y(x,y.z))
x.aLq(d,e)
return x},
ae9:function ae9(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aX6:function aX6(d){this.a=d},
aX7:function aX7(d){this.a=d},
aX8:function aX8(d){this.a=d},
aX9:function aX9(d){this.a=d},
aXa:function aXa(d){this.a=d},
aXb:function aXb(d){this.a=d},
aXc:function aXc(d){this.a=d},
aXd:function aXd(d){this.a=d},
aX5:function aX5(d){this.a=d},
aXe:function aXe(d){this.a=d},
cB3(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d9(x,A.Y(x).i("d9<1,aE>"))
x=J.cr(x,new B.aXi(),y.W)
return A.E(x,!0,x.$ti.i("aC.E"))},
cB2(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aXh(w))
return w},
cB1(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aXg(w))
return w},
aXi:function aXi(){},
aXh:function aXh(d){this.a=d},
aXg:function aXg(d){this.a=d},
aeb:function aeb(d){this.a=d},
aXj:function aXj(){},
c8I:function c8I(d){this.a=d},
cNE(){return C.b.no(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.c4s())!==-1},
c4s:function c4s(){},
ci5(){var x=A.a([],y.d),w=$.ci6
$.ci6=w+1
return new B.UA(w,x,D.b0J,$.ag())},
UA:function UA(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aXp:function aXp(d){this.a=d},
aXl:function aXl(d){this.a=d},
aXm:function aXm(d){this.a=d},
aXn:function aXn(d){this.a=d},
aXo:function aXo(){},
c8J(d,e,f){return new B.UC(d,f,e,null)},
UC:function UC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UD:function UD(){this.c=this.a=null},
aXq:function aXq(){},
aXs:function aXs(d){this.a=d},
aXr:function aXr(d){this.a=d},
cfY(d,e,f,g){var x,w={}
w.a=d
x=new B.aaf(g.i("aaf<0>"))
x.aKX(e,f,w,g)
return x},
aaf:function aaf(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aLi:function aLi(d,e){this.a=d
this.b=e},
aLh:function aLh(d){this.a=d},
a_r:function a_r(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bj9:function bj9(){},
agH:function agH(d){this.b=this.a=$
this.$ti=d},
agI:function agI(){},
c6R(d,e){return B.cuA(d,e)},
cuA(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$c6R=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a06("ws")&&!d.a06("wss"))throw A.l(A.fm(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Ak(r,A.i7(null,null,null,!1,y.D))
u=new A.aF($.aL,y.cF)
p=new A.bk(u,y.V)
if(J.q(r.readyState,1))p.d7(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hZ(new B.Lo("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pU(r,"open",!1,y.C).gT(0).bi(0,new B.aCn(p,q),y.H)
t=y.C
s=y.H
new A.pU(r,"error",!1,t).gT(0).bi(0,new B.aCo(p,q),s)
A.hR(r,"message",new B.aCp(q),!1,y.m)
new A.pU(r,"close",!1,t).gT(0).bi(0,new B.aCq(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c6R,w)},
Ak:function Ak(d,e){this.a=d
this.b=e},
aCn:function aCn(d,e){this.a=d
this.b=e},
aCo:function aCo(d,e){this.a=d
this.b=e},
aCp:function aCp(d){this.a=d},
aCq:function aCq(d,e){this.a=d
this.b=e},
c9n(){return new B.Ln("Connection Closed")},
vf:function vf(){},
KT:function KT(d){this.a=d},
Gh:function Gh(d){this.a=d},
GH:function GH(d,e){this.a=d
this.b=e},
Lo:function Lo(d){this.a=d},
Ln:function Ln(d){this.a=d},
ctT(d){var x=null,w=$.aL,v=new B.agH(y.Z),u=y.X,t=A.i7(x,x,x,!0,u),s=A.i7(x,x,x,!0,u)
v.a=B.cfY(new A.d2(s,A.x(s).i("d2<1>")),new A.Nm(t),!0,u)
v.b=B.cfY(new A.d2(t,A.x(t).i("d2<1>")),new A.Nm(s),!1,u)
v=new B.ayF(new A.bk(new A.aF(w,y.d4),y.w),v)
v.aKH(d)
return v},
ayF:function ayF(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
ayJ:function ayJ(d){this.a=d},
ayG:function ayG(d){this.a=d},
ayH:function ayH(d){this.a=d},
ayI:function ayI(d,e){this.a=d
this.b=e},
ayK:function ayK(d){this.a=d},
auX:function auX(d,e){this.b=d
this.a=e},
aif:function aif(d){this.a=d},
cNb(d){switch(d){case"new":return D.b0w
case"checking":return D.b0x
case"connected":return D.b0z
case"completed":return D.b0y
case"failed":return D.Q6
case"disconnected":return D.b0B
case"closed":return D.Q7
case"count":return D.b0A}return D.Q7},
cNc(d){switch(d){case"new":return D.Q8
case"gathering":return D.b0C
case"complete":return D.b0D}return D.Q8},
cPB(d){switch(d){case"stable":return D.b0E
case"have-local-offer":return D.b0F
case"have-local-pranswer":return D.b0H
case"have-remote-offer":return D.b0G
case"have-remote-pranswer":return D.b0I
case"closed":return D.Qh}return D.Qh},
cP3(d){switch(d){case"new":return D.Qb
case"connecting":return D.Qc
case"connected":return D.Qd
case"closed":return D.vR
case"disconnected":return D.Qa
case"failed":return D.Q9}return D.vR},
coA(d){if(d==null)return null
return $.cQ_.h(0,d)},
yl:function yl(d,e){this.a=d
this.b=e},
Uw:function Uw(d,e){this.a=d
this.b=e},
yj:function yj(d,e){this.a=d
this.b=e},
o4:function o4(d,e){this.a=d
this.b=e},
aec:function aec(d,e){this.a=d
this.b=e},
yk:function yk(d,e){this.a=d
this.b=e},
aX3:function aX3(){},
Sq:function Sq(){},
IG:function IG(){},
aS0:function aS0(){},
JG:function JG(d,e,f){this.a=d
this.b=e
this.c=f},
Ux:function Ux(){},
c8H:function c8H(){},
aea:function aea(){},
JH:function JH(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
JF:function JF(d){this.b=d},
aXf:function aXf(d){this.d=d},
Uy:function Uy(){},
aXk:function aXk(){},
Dk:function Dk(d,e){this.a=d
this.b=e},
WC:function WC(d,e,f){this.a=d
this.b=e
this.d=f},
Uz:function Uz(d,e){this.b=d
this.c=e},
UB:function UB(d,e,f){this.a=d
this.b=e
this.c=f},
caR(){var x=0,w=A.k(y.H),v
var $async$caR=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$caR,w)},
c7M(d){var x=0,w=A.k(y.y)
var $async$c7M=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$c7M,w)},
act(d){var x=0,w=A.k(y.H),v
var $async$act=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b6Z("enableSpeakerphone",A.V(["enable",d],y.N,v),v,v),$async$act)
case 2:return A.i(null,w)}})
return A.j($async$act,w)},
aU8(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aU8=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kr(y.f.a(A.FC(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Xw(0,u),$async$aU8)
case 5:case 4:v=A.dG(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aU8,w)},
b6Z(d,e,f,g){return B.cEu(d,e,f,g,f.i("0?"))},
cEu(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b6Z=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b6Y(),$async$b6Z)
case 3:v=D.LF.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6Z,w)},
b6Y(){var x=0,w=A.k(y.H),v,u
var $async$b6Y=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.ck_?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.LF.cf("initialize",A.V(["options",A.y(v,u)],v,u),!1,y.H),$async$b6Y)
case 4:$.ck_=!0
case 3:return A.i(null,w)}})
return A.j($async$b6Y,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.Hj.prototype={
E(d,e){this.a.E(0,e)},
dY(d,e){this.a.dY(d,e)},
ai(d){return this.a.ai(0)},
$iet:1}
B.Wd.prototype={
i6(d){var x=A.cJ("subscription"),w=A.i7(new B.b2s(x),null,null,!0,this.$ti.y[1])
x.b=d.ik(new B.b2t(this,w),w.gpk(w),w.gtk())
return new A.d2(w,A.x(w).i("d2<1>"))}}
B.aA8.prototype={}
B.Kq.prototype={}
B.a80.prototype={}
B.wM.prototype={
P(){return new B.ZJ(A.ba(y.N),C.X)}}
B.ZJ.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a0()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b1f(B.ci5(),B.ci5())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a7H(new A.dd(o,o,y.g),new A.dd(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bfA(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.abB()
u=w.x
if(u!=null){t=$.jn()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jn()
t=p.r
s=w.e
q=w.d
u.bpO(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Wb()
return}if(x.f)p.Tv()
p.rS()},
Tv(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Tv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.tV("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Tv)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Tv,w)},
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
w.da()
if(x.fy)w.hv()
w=$.jn()
if(!(w.r&&w.a===x.r&&!x.y)){B.c2u()
w=x.d
w===$&&A.e()
w.hv()
w=x.e
w===$&&A.e()
w.No()}x.a7()},
Wb(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Wb=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ap()
s.w=o.gtZ()
o=$.jn()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pU(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aM(o,0,!1).eA(m)}B.cng(s.r)
u=4
s.a.toString
o=$.ap()
x=7
return A.c(o.be("/messagerie/appels/"+s.r+"/signaux"),$async$Wb)
case 7:r=e
for(o=J.ae(r),m=s.f;o.t();){q=o.gG(o)
p=B.c8T(q)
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
break}n.f=new B.bfo(s)
n.r=new B.bfp(s)
n.w=new B.bfq(s)
s.z=!0
if(o)s.m(new B.bfr())
s.dx=A.jg(C.cB,new B.bfs(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c5(n,A.x(n).i("c5<1>")).di(s.gasi())
o=o.w
s.fr=new A.c5(o,A.x(o).i("c5<1>")).di(new B.bft())
s.cy=A.jg(C.ey,new B.bfu(s))
s.xS()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Wb,w)},
aTy(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dp(C.e2,new B.bf0(this))},
rS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$rS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$rS)
case 10:r=e
j=s.r=B.aA9(r).a
x=8
break
case 9:i=$.ap()
x=11
return A.c(i.F3(j.c),$async$rS)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jn()
i.bpw(j)
B.cng(s.r)
if(s.a.f)i.YY()
q=B.aA9(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mh(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ap()
s.w=j.gtZ()
g="ice"
s.a.toString
j=$.ap()
p=j.ZQ()
o=s.JV()
x=12
return A.c(p,$async$rS)
case 12:n=e
m=B.cvA(n)
x=15
return A.c(o,$async$rS)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.m(new B.bf3(s))
x=16
return A.c(A.i1(C.no,null,y.z),$async$rS)
case 16:if(s.c==null){x=1
break}s.mh(null)
x=1
break
case 14:s.aTy()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.wA(A.V(["iceServers",m.a],y.N,y.z),!1),$async$rS)
case 17:j.f=new B.bf4(s)
j.r=new B.bf5(s)
j.w=new B.bf6(s)
if(s.c==null){x=1
break}s.m(new B.bf7(s))
i.bwE()
s.dx=A.jg(C.cB,new B.bf8(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c5(i,A.x(i).i("c5<1>")).di(s.gasi())
i=j.w
s.fr=new A.c5(i,A.x(i).i("c5<1>")).di(new B.bf9())
s.a.toString
i=$.ap()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.ap()
j.Ys(C.c.pQ("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.jg(C.ey,new B.bfa(s))
s.xS()
u=2
x=6
break
case 4:u=3
f=t
k=A.a9(f)
if(s.c==null){x=1
break}A.q6().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aCu(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cn?k.a:s.b3R(g)
j.B(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mh(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$rS,w)},
b3R(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
JV(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$JV=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a4D(),$async$JV)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.FW(!1),$async$JV)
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
return A.j($async$JV,w)},
a4D(){var x=0,w=A.k(y.y),v,u=this
var $async$a4D=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.axp(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a4D,w)},
xS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$xS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ap()
x=7
return A.c(p.be("/messagerie/appels/"+s.r+"/signaux"),$async$xS)
case 7:r=e
for(p=J.ae(r);p.t();){q=p.gG(p)
s.asj(B.c8T(q))}u=2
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
return A.j($async$xS,w)},
asj(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.KP(d)
break
case"reponse":if(!t.a.f)return
v=B.co9(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Xv(A.V(["sdp",v.a,"type",v.b],y.N,y.z)).bi(0,new B.bfw(t),y.a).hl(new B.bfx(t))
break
case"candidat_ice":u=B.cLg(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Xp(A.V(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.IA()
break
case"refuse":t.mh(A.b("Appel refus\xe9"))
break
case"annule":t.mh(A.b("Appel annul\xe9"))
break
case"termine":t.mh(A.b("Appel termin\xe9"))
break}},
IA(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IA=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qz(),$async$IA)
case 9:if(e)if(s.c!=null&&!s.y)s.m(new B.bf_(s))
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
return A.c(q.Eu(),$async$IA)
case 14:r=e
if(s.c!=null&&!s.y)s.TN("offre",r)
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
return A.j($async$IA,w)},
KP(d){return this.bc1(d)},
bc1(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$KP=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.co9(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.qz(),$async$KP)
case 9:if(f)if(s.c!=null&&!s.y)s.m(new B.bfk(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.m(new B.bfl(s))
$.jn().ays("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Ev(A.V(["sdp",n.a,"type",n.b],y.N,y.z)),$async$KP)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.VF()
s.TN("reponse",r)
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
return A.j($async$KP,w)},
VF(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$VF=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.da()
u.m(new B.bfh(u,!1))
t=$.jn()
t.byP()
s=u.Q
t.ad2(u.as,s)
B.caR()
case 1:return A.i(v,w)}})
return A.j($async$VF,w)},
xM(d,e,f){return this.aVj(d,e,f)},
TN(d,e){return this.xM(d,e,!0)},
aVj(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$xM=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ap()
x=6
return A.c(s.awn(t.r,e,d),$async$xM)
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
return A.j($async$xM,w)},
KE(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$KE=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.da()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ap()
x=9
return A.c(q.NR(r,"termine"),$async$KE)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c2u()
$.jn().Qe()
r=s.c
if(r!=null)A.O(r,!1).c3()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$KE,w)},
apX(){var x=this
if(!x.x||x.y)return
$.jn().bAr()
x.m(new B.bfi(x))
$.aX.aW$.push(new B.bfj(x))},
mh(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.da()
x=v.r
if(x.length!==0){v.a.toString
w=$.ap()
w.NR(x,"termine").hl(new B.bfv())}if(d!=null&&v.c!=null)v.c.B(y.q).f.I(A.M(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c2u()
$.jn().Qe()
x=v.c
if(x!=null)A.O(x,!1).c3()},
Su(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Su=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a3D(u),$async$Su)
case 2:if(v.c!=null)v.m(new B.beW(v,u))
$.jn().ad2(v.as,u)
return A.i(null,w)}})
return A.j($async$Su,w)},
St(){var x=0,w=A.k(y.H),v=this,u,t
var $async$St=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.So(!v.as),$async$St)
case 2:u=$.jn()
t=v.Q
u.ad2(v.as,t)
return A.i(null,w)}})
return A.j($async$St,w)},
So(d){return this.aNg(d)},
aNg(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$So=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.H9(d),$async$So)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a9(o)
A.q6().$1("Appel : haut-parleur impossible : "+A.aCu(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.m(new B.beT(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$So,w)},
BB(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BB=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.DO(),$async$BB)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Rr(!0),$async$BB)
case 6:if(u.c==null||u.y){x=1
break}u.m(new B.beU(u))
$.jn().ayr(!0)
u.TN("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Rr(q),$async$BB)
case 7:if(u.c!=null)u.m(new B.beV(u,q))
$.jn().ayr(q)
case 1:return A.i(v,w)}})
return A.j($async$BB,w)},
HZ(){var x=0,w=A.k(y.H),v=this,u
var $async$HZ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.XE(),$async$HZ)
case 2:return A.i(null,w)}})
return A.j($async$HZ,w)},
ary(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jn()
if(w.x){u=A.b(v)
x=C.d.au(w.cx.a,1e6)
return u+" "+(C.c.by(C.d.k(C.d.au(x,60)),2,"0")+":"+C.c.by(C.d.k(C.d.ac(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Sv(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Sv=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.B(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.DO(),$async$Sv)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.B(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.m(new B.beZ(u))
$.jn().ays("video")
u.TN("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Sv,w)},
HE(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$HE=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.RP(),$async$HE)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bY(s)?A.b("Statistiques indisponibles pour cet appel."):B.cnq(s)
t=u.c
t.toString
x=4
return A.c(A.bp(null,null,!0,null,new B.beS(r),t,null,!0,y.H),$async$HE)
case 4:case 1:return A.i(v,w)}})
return A.j($async$HE,w)},
I1(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$I1=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.DV(),$async$I1)
case 5:if(u.c!=null)u.m(new B.beX())
x=1
break
case 4:x=6
return A.c(t.Ad(),$async$I1)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.B(y.q).f.I(A.M(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.m(new B.beY())
case 1:return A.i(v,w)}})
return A.j($async$I1,w)},
b6R(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,D.arG,u,new B.bfc(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.ej,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aW(x?D.aoW:D.aoR,C.h,u,u)
t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.bfd(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.ej,u,u,u),u,u))}if(v.x){t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,D.arD,u,new B.bfe(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.ej,u,u,u),u,u))
t.push(A.b1(!1,u,u,u,!0,u,u,!0,!1,D.ars,u,new B.bff(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.ej,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e9(D.rf,new B.bfg(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pU(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eq(p,B.c8J(o.e,!1,D.Qi),C.q,!1,p,q.gair(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b1)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bE(A.F(A.a([new B.MS(x,v,u,56,p),C.R,B.cmc(x,22),C.r,A.d(q.ary(),p,p,p,p,p,D.xc,p,p,p)],y.p),C.n,C.f,C.H),p,p)}x=A.a([A.adz(0,x)],y.p)
if(q.ch)x.push(A.hb(p,A.nq(A.T(12),B.c8J(o.d,!0,D.Qi),C.b_),160,p,p,16,16,110))
if(q.ch)x.push(A.hb(p,new A.ax(36,36,A.aI(!1,D.arF,C.k,p,C.o,p,p,p,p,q.gair(),p,A.cv(C.acL,p,p,p,p,C.O,C.d1,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.hb(p,new B.YD(q.gapW(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.hb(24,B.ckk(q.ay,!0,v,o,q.gaiu(),q.gaiq(),q.gais(),q.gait(),q.gaoF(),q.gapA(),!0),p,p,0,0,p,p))
x=A.eW(C.bF,x,C.i,C.bx,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.hb(p,A.ph(B.c8J(o.e,!1,D.vT),0),1,p,0,p,0,1))
if(q.x)v.push(A.hb(p,new B.YD(q.gapW(),p),p,p,16,p,16,p))
o=B.cmc(q.a.e,24)
u=A.d(q.ary(),p,p,p,p,p,D.xc,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ah(A.bE(new B.MS(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.F(A.a([C.R,o,C.r,new A.K(C.nz,u,p),t,B.ckk(q.ay,!1,r,s,q.gaiu(),q.gaiq(),q.gais(),q.gait(),q.gaoF(),q.gapA(),q.x),C.R],x),C.n,C.f,C.j))
v=A.eW(C.bF,v,C.i,C.bx,p)
o=v}return A.adx(w,A.dO(p,C.m,A.f5(!0,o,C.O,!0),p,p,p),new B.bfy(q),y.K)}}
B.akF.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.ah(new B.zi(C.tC,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aoY:D.aoZ,q=A.b("Appel vid\xe9o")
r=A.ah(new B.zi(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.aoK:D.aoJ
w=y.p
q=A.a6(A.a([s,r,A.ah(new B.zi(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.j,u)
x=A.b("Plus")
return A.a3(u,A.F(A.a([q,C.R,A.a6(A.a([A.ah(new B.zi(C.CO,!1,x,v.r?v.Q:u,u,u),1),A.ah(new B.zi(D.CI,!1,A.b("Terminer"),v.as,C.eq,u),1),D.alL],w),C.n,C.f,C.j,u)],w),C.n,C.f,C.H),C.k,u,u,new A.aj(D.rf,u,u,t,u,u,C.y),u,u,u,C.BU,D.ag9,u,u,u)}}
B.YD.prototype={
v(d){var x=null
return A.F(A.a([new A.ax(48,48,A.aI(!1,D.arr,C.k,x,C.o,x,x,x,x,this.c,x,A.cv(C.kG,x,x,x,x,C.O,C.d1,x,x)),x),C.a8,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.U1,x,x,x)],y.p),C.n,C.f,C.H)}}
B.zi.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.kG
if(!r)x=C.h
else x=u.d?C.m:C.h
r=u.f
w=r==null?0.4:1
v=A.cv(s,t,t,t,t,C.O,C.d1,t,t)
return A.ph(A.F(A.a([new A.ax(72,72,A.aI(!1,A.aW(u.c,x,t,30),C.k,t,C.o,t,t,t,t,r,t,v),t),C.r,A.d(u.e,t,t,t,t,t,D.b8E,C.a9,t,t)],y.p),C.n,C.f,C.H),w)}}
B.MS.prototype={
P(){return new B.apF(null,null)}}
B.apF.prototype={
X(){var x,w=this
w.a0()
x=A.ch(null,A.cO(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.PW(0,!0)
w.d!==$&&A.aN()
w.d=x},
aV(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cO(0,0,x?1100:2400,0)
w.PW(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aJT()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.lq(v,x,v,v,t):A.lq(C.v,v,A.d(B.cnF(u.c),v,v,v,v,v,A.P(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ax(r,r,A.ij(q,new B.bQL(w,s),u),v)}}
B.a4V.prototype={
l(){var x=this,w=x.bb$
if(w!=null)w.R(0,x.geS())
x.bb$=null
x.a7()},
bP(){this.cE()
this.cp()
this.eT()}}
B.b1f.prototype={
FW(d){return this.byw(!1)},
byw(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$FW=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iA(0),$async$FW)
case 3:$.ay0()
s=y.N
r=A.V(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Sp().AM(0,A.V(["audio",r,"video",!1],s,y.z)),$async$FW)
case 4:q=f
u.b=q
t.sB_(0,q)
case 1:return A.i(v,w)}})
return A.j($async$FW,w)},
wA(d,e){return this.bzl(d,!1)},
bzl(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wA=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iA(0),$async$wA)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.FW(!1),$async$wA)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.ay0().ab_(d,A.y(y.N,y.z)),$async$wA)
case 6:t=v.a=g
s=u.GY(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.Xm(0,p,u),$async$wA)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.c(v.CX(),$async$wA)
case 11:t.e=new B.b1h(v)
t.Q=new B.b1i(v)
t.d=new B.b1j(v)
return A.i(null,w)}})
return A.j($async$wA,w)},
aTn(d){var x,w,v,u=this
u.c=d
x=d.pU(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sB_(0,d)
u.HS()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sB_(0,d)
v=u.r
if(v!=null)v.$0()}}},
HS(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$HS=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.QT(0)
if(m==null)m=C.a2
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aU8(n,s),$async$HS)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a9(l)
A.q6().$1("Appel : volume distant impossible : "+A.aCu(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$HS,w)},
CX(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$CX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.V(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cB3(o)
m=B.cB2(o)
B.cB1(o)
r=new B.aXf(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Hd(r),$async$CX)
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
return A.j($async$CX,w)},
Eu(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Eu=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.YE(0),$async$Eu)
case 3:t=e
x=4
return A.c(s.Hb(0,t),$async$Eu)
case 4:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Eu,w)},
Ev(d){return this.boJ(d)},
boJ(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Ev=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.He(0,new B.Dk(d.h(0,"sdp"),d.h(0,"type"))),$async$Ev)
case 3:x=4
return A.c(s.YB(0),$async$Ev)
case 4:t=f
x=5
return A.c(s.Hb(0,t),$async$Ev)
case 5:v=A.V(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ev,w)},
Xv(d){return this.bkp(d)},
bkp(d){var x=0,w=A.k(y.H),v=this,u
var $async$Xv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ao("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.He(0,new B.Dk(d.h(0,"sdp"),d.h(0,"type"))),$async$Xv)
case 2:return A.i(null,w)}})
return A.j($async$Xv,w)},
Xp(d){return this.bk7(d)},
bk7(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Xp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.Xg(new B.JG(A.ad(d.h(0,"candidate")),A.ad(d.h(0,"sdpMid")),A.e0(d.h(0,"sdpMLineIndex")))),$async$Xp)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Xp,w)},
a3D(d){return this.aE2(d)},
aE2(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3D=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.QT(0)
if(r==null)r=C.a2
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].slB(0,t)
return A.i(null,w)}})
return A.j($async$a3D,w)},
H9(d){return this.aDS(d)},
aDS(d){var x=0,w=A.k(y.H),v=this
var $async$H9=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.act(d),$async$H9)
case 2:v.CW=d
x=3
return A.c(v.HS(),$async$H9)
case 3:return A.i(null,w)}})
return A.j($async$H9,w)},
Rr(d){return this.aDK(d)},
aDK(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Rr=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pU(0)
if(s==null)s=C.a2
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].slB(0,d)
return A.i(null,w)}})
return A.j($async$Rr,w)},
XE(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$XE=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pU(0)
if(s==null)s=D.FM
if(s.length===0){x=1
break}x=3
return A.c(B.c7M(C.b.gT(s)),$async$XE)
case 3:case 1:return A.i(v,w)}})
return A.j($async$XE,w)},
qz(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qz=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pU(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.ay0()
m=y.N
l=y.S
x=7
return A.c(new B.Sp().AM(0,A.V(["audio",!1,"video",A.V(["facingMode","user","width",A.V(["ideal",640],m,l),"height",A.V(["ideal",480],m,l),"frameRate",A.V(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qz)
case 7:r=a2
q=J.cda(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.f_(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dG(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cZ(m,y.H),$async$qz)
case 8:s.d.sB_(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.ct2(e,p,m),$async$qz)
case 9:o=a2
s.as=o
x=10
return A.c(s.CX(),$async$qz)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cd9(m)
if(m==null)m=C.a2
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a62(n)
if(!i.b(g)){f=new A.aF($.aL,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$qz)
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
return A.j($async$qz,w)},
DO(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$DO=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.qz(),$async$DO)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Eu(),$async$DO)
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
return A.j($async$DO,w)},
Ad(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Ad=A.f(function(a2,a3){if(a2===1){t=a3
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
$.ay0()
x=7
return A.c(new B.Sp().GM(A.V(["video",!0,"audio",!1],y.N,y.z)),$async$Ad)
case 7:q=a3
p=J.cda(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.f_(p)
l=s.b
k=l==null?null:l.pU(0)
n=k==null?D.FM:k
s.ax=J.av(n)!==0?J.f_(n):null
x=8
return A.c(r.a1Z(o),$async$Ad)
case 8:s.at=q
s.ay=!0
s.d.sB_(0,q)
x=9
return A.c(s.CX(),$async$Ad)
case 9:o.c=new B.b1g(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cd9(l)
if(l==null)l=C.a2
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a62(m)
if(!g.b(e)){d=new A.aF($.aL,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Ad)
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
return A.j($async$Ad,w)},
DV(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$DV=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a1Z(q),$async$DV)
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
o=o==null?null:o.GY(0)
if(o==null)o=C.a2
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a62(p)
if(!k.b(i)){h=new A.aF($.aL,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$DV)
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
s.d.sB_(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$DV,w)},
RP(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$RP=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aT
x=1
break}u=4
x=7
return A.c(J.cts(o),$async$RP)
case 7:r=e
q=B.cPi(r,s.Q)
s.Q=q
A.q6().$1("Appel : statistiques : "+B.cnq(q))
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
return A.j($async$RP,w)},
hv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hv=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.GY(0)
if(p==null)p=C.a2
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a62(r)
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
return A.c(B.act(!1),$async$hv)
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
return A.c(y.x.b(p)?p:A.cZ(p,y.H),$async$hv)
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
p=p==null?null:p.GY(0)
if(p==null)p=C.a2
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a62(q)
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
B.a7H.prototype={
gbmM(){return this.b!=null&&!this.e},
Ys(d,e){return this.bmN(d,e)},
bmN(d,e){var x=0,w=A.k(y.H),v=this
var $async$Ys=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.HR(),$async$Ys)
case 2:return A.i(null,w)}})
return A.j($async$Ys,w)},
HR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$HR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.ctT(B.c6R(A.cq(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$HR)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkF().a.E(0,C.aa.fl(A.V(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d2(o,A.x(o).i("d2<1>")).bn(s.gbb7(),!0,s.gb9h(),new B.aDt(s))
u=2
x=6
break
case 4:u=3
m=t
s.a7J()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HR,w)},
bb8(d){var x,w,v,u
try{x=C.aa.d8(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.c8T(w))}catch(u){}},
a7J(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aFE[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dp(A.cO(0,0,0,x),new B.aDu(w))},
No(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$No=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.c(y.x.b(s)?s:A.cZ(s,y.H),$async$No)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkF().ai(0)
x=7
return A.c(y._.b(s)?s:A.cZ(s,y.z),$async$No)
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
return A.j($async$No,w)}}
B.abB.prototype={
tV(d){return this.bvL(d)},
bvL(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$tV=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.OF():r).aS(0),$async$tV)
case 6:r=t.a
r.toString
x=7
return A.c(r.x7(A.wc(A.cq("asset:///"+d,0,null),null,null),null,!0),$async$tV)
case 7:x=8
return A.c(t.a.jt(C.Lj),$async$tV)
case 8:x=9
return A.c(t.a.iN(1),$async$tV)
case 9:x=10
return A.c(t.a.ed(0),$async$tV)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a9(p)
A.q6().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$tV,w)},
da(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$da=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.cZ(s,y.H),$async$da)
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
return A.j($async$da,w)},
hv(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hv=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cZ(s,y.H),$async$hv)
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
B.aX4.prototype={
ab_(d,e){return this.bol(d,e)},
bol(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$ab_=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.V(["mandatory",A.y(r,r),"optional",A.a([A.V(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hL(u,y.N,y.z)
t.u(0,d)
s=new r(y.m.a(A.c1(t)))
t=J.m(s)
v=B.cB0(C.da.gnj().bp(new A.fn(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ab_,w)}}
B.pb.prototype={
QT(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d9(w,A.Y(w).i("d9<1,aE>"))
J.fO(w,new B.aSg(x))
return x},
pU(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d9(w,A.Y(w).i("d9<1,aE>"))
J.fO(w,new B.aSh(x))
return x},
GY(d){var x=A.E(this.QT(0),!0,y.G)
C.b.u(x,this.pU(0))
return x}}
B.ac9.prototype={
aLg(d){var x=this,w=x.d
w.addEventListener("ended",A.bX(new B.aSd(x)))
w.addEventListener("mute",A.bX(new B.aSe(x)))
w.addEventListener("unmute",A.bX(new B.aSf(x)))},
slB(d,e){this.d.enabled=e},
Xw(d,e){return this.bks(0,e)},
bks(d,e){var x=0,w=A.k(y.H),v=this
var $async$Xw=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dB(v.d.applyConstraints(y.m.a(A.c1(e))),y.X),$async$Xw)
case 2:return A.i(null,w)}})
return A.j($async$Xw,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.Sp.prototype={
AM(d,e){return this.aCV(0,e)},
aCV(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$AM=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cNE())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fP(e.h(0,"video"),"facingMode")
e.cj(0,"video",new B.aS2())
e.cj(0,"audio",new B.aS3())}catch(a0){A.q5("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f2(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.y(y.N,y.z)
J.fO(s,new B.aS4(r))
J.fP(e.h(0,"audio"),"optional")
J.ne(e.h(0,"audio"),r)}}catch(a0){q=A.a9(a0)
p=A.bo(a0)
A.q5("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c1(e)
x=10
return A.c(A.dB(o.getUserMedia(h.a(n)),h),$async$AM)
case 10:m=a2
i=m
h=i.id
v=new B.pb(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dB(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$AM)
case 11:l=a2
h=l
g=h.id
v=new B.pb(h,g,"local")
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
return A.j($async$AM,w)},
GM(d){return this.aCh(d)},
aCh(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$GM=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c1(d)
n=y.m
x=10
return A.c(A.dB(s.getDisplayMedia(n.a(r)),n),$async$GM)
case 10:q=f
n=q
m=n.id
v=new B.pb(n,m,"local")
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
return A.c(A.dB(n.getUserMedia({video:m,audio:l}),y.m),$async$GM)
case 11:p=f
l=p
m=l.id
v=new B.pb(l,m,"local")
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
return A.j($async$GM,w)}}
B.ae9.prototype={
aLq(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bX(new B.aX6(x)))
w.addEventListener("icecandidate",A.bX(new B.aX7(x)))
w.addEventListener("iceconnectionstatechange",A.bX(new B.aX8(x)))
w.onicegatheringstatechange=A.bX(new B.aX9(x))
w.addEventListener("signalingstatechange",A.bX(new B.aXa(x)))
if(!$.cbH())w.addEventListener("connectionstatechange",A.bX(new B.aXb(x)))
w.addEventListener("negotiationneeded",A.bX(new B.aXc(x)))
w.addEventListener("track",A.bX(new B.aXd(x)))},
YE(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$YE=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dB(s.createOffer(y.m.a(A.c1(A.y(y.N,y.z)))),y.A),$async$YE)
case 3:t=f
v=new B.Dk(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YE,w)},
YB(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$YB=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dB(s.createAnswer(y.m.a(A.c1(A.y(y.N,y.z)))),y.A),$async$YB)
case 3:t=f
v=new B.Dk(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$YB,w)},
Hb(d,e){return this.aDX(0,e)},
aDX(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Hb=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dB(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Hb)
case 2:return A.i(null,w)}})
return A.j($async$Hb,w)},
He(d,e){return this.aEc(0,e)},
aEc(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$He=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dB(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$He)
case 2:return A.i(null,w)}})
return A.j($async$He,w)},
Xg(d){return this.bjG(d)},
bjG(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Xg=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dB(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Xg)
case 2:return A.i(null,w)}})
return A.j($async$Xg,w)},
R5(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$R5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dB(r.getStats(),y.m),$async$R5)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a5i(new B.aXe(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$R5,w)},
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
Xm(d,e,f){return this.bk2(0,e,f)},
bk2(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Xm=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aeb(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Xm,w)}}
B.aeb.prototype={
a1Z(d){return this.bAV(d)},
bAV(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a1Z=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a9(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.i(null,w)}})
return A.j($async$a1Z,w)},
Hd(d){return this.aE4(d)},
aE4(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Hd=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("a8<1,aq<n,@>>")
n=A.c1(A.E(new A.a8(o,new B.aXj(),n),!0,n.i("aC.E")))
o=n==null?A.c1([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dB(p.setParameters(r),y.X),$async$Hd)
case 7:x=8
return A.c(A.dG(!0,y.y),$async$Hd)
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
return A.j($async$Hd,w)}}
B.c8I.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a9(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.UA.prototype={
sayF(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Fh()
if(x!=null)x.style.objectFit=e},
asq(){var x=this,w=x.Fh(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.avl(u,x.z!=null,0,t))},
sB_(d,e){var x,w,v,u,t=this
if(e==null){x=t.Fh()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pU(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ae(y.l.b(x)?x:new A.d9(x,A.Y(x).i("d9<1,aE>")))
for(;x.t();){w=x.gG(x)
t.x.addTrack(w)}}if(e.QT(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ae(y.l.b(x)?x:new A.d9(x,A.Y(x).i("d9<1,aE>")))
for(;x.t();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aVd()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Fh()
if(u!=null){u.srcObject=t.x
x=t.Fh()
x.toString
t.ai6(x)}t.sp(0,t.a.bni(t.z!=null))},
aVd(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Fh(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].Z(0)
q=u.Fh()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eR()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
iA(d){var x=0,w=A.k(y.H),v=this
var $async$iA=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.O3()
$.t5().wG("RTCVideoRenderer-"+v.Q,new B.aXp(v),!0)
return A.i(null,w)}})
return A.j($async$iA,w)},
ai6(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.UC.prototype={
P(){return new B.UD()}}
B.UD.prototype={
X(){var x,w,v=this
v.a0()
v.a.c.a9(0,v.gb5w())
x=v.a
w=x.c
w.as=x.e
w.sayF(0,x.d===D.vT?"contain":"cover")},
b5x(){if(this.c!=null)this.m(new B.aXq())},
l(){if(this.c!=null)this.a7()},
aV(d){var x,w
this.ba(d)
A.dp(A.cO(0,0,10,0),new B.aXs(this))
x=this.a
w=x.c
w.sayF(0,x.d===D.vT?"contain":"cover")},
v(d){return new A.nK(new B.aXr(this),null)}}
B.aaf.prototype={
aKX(d,e,f,g){var x=this,w=$.aL
x.a!==$&&A.aN()
x.a=new B.a_r(d,x,new A.bk(new A.aF(w,y.c),y.u),e)
if(f.a.giW())f.a=new B.Wd(g.i("@<0>").aQ(g).i("Wd<1,2>")).i6(f.a)
w=A.i7(null,new B.aLi(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
aov(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.ai(0)}}
B.a_r.prototype={
E(d,e){if(this.e)throw A.l(A.ao("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dY(d,e){if(this.e)throw A.l(A.ao("Cannot add event after closing."))
if(this.d)return
this.aXZ(d,e)},
hj(d){return this.dY(d,null)},
aXZ(d,e){var x=this
if(x.w){x.a.a.dY(d,e)
return}x.c.kg(d,e)
x.aow()
x.b.aov()
x.a.a.ai(0).hl(new B.bj9())},
ai(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aov()
x.c.d7(0,x.a.a.ai(0))}return x.c.a},
aow(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dl(0)
return},
$iet:1}
B.agH.prototype={}
B.agI.prototype={}
B.Ak.prototype={
aju(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.GH(d,e))
x.ai(0)},
afT(d){var x
if((this.b.b&4)!==0)throw A.l(B.c9n())
x=A.c1(d)
x.toString
this.a.send(x)},
z6(d,e,f){return this.bmr(0,e,f)},
bmr(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$z6=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.c9n())
u.ai(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$z6,w)},
$ic9m:1}
B.vf.prototype={}
B.KT.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.KT&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.Gh.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.Gh&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.hl(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.GH.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.GH&&e.a===this.a&&e.b===this.b},
gF(d){return A.hl([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Lo.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibu:1}
B.Ln.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.ayF.prototype={
gkF(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.auX(w,x)}return v},
aKH(d){d.iG(0,new B.ayJ(this),new B.ayK(this),y.a)}}
B.auX.prototype={
ai(d){var x=this.b
x.e=x.d=null
return this.aG5(0)}}
B.aif.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibu:1}
B.yl.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Uw.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yj.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.o4.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aec.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yk.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aX3.prototype={}
B.Sq.prototype={}
B.IG.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aS0.prototype={}
B.JG.prototype={}
B.Ux.prototype={}
B.c8H.prototype={}
B.aea.prototype={}
B.JH.prototype={}
B.JF.prototype={}
B.aXf.prototype={}
B.Uy.prototype={}
B.aXk.prototype={}
B.Dk.prototype={}
B.WC.prototype={}
B.Uz.prototype={}
B.UB.prototype={
avl(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.UB(x,w,v)},
bni(d){return this.avl(null,d,null,null)},
k(d){var x=this
return A.ab(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aA<~>()","~()","~(Kq)","bL(JG)","bL(Uz)","bL(o4)","~(@)","pb(@)","JF(aE)","aq<n,@>(JH)","bL(c9m)","~(vf)"])
B.b2s.prototype={
$0(){return J.ct5(this.a.bf())},
$S:1}
B.b2t.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a9(v)
if(y.i.b(u)){x=u
w=A.bo(v)
this.b.dY(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c3c.prototype={
$1(d){var x,w,v,u=$.ap().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.fl(A.V(["type","termine","contenu",A.y(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c3b.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aAa.prototype={
$1(d){if(d==null)return null
return A.c2(J.m(d))},
$S:118}
B.bfA.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfz())},
$S:0}
B.bfz.prototype={
$0(){},
$S:0}
B.bfo.prototype={
$1(d){this.a.xM("candidat_ice",d,!1)},
$S:157}
B.bfp.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bfn(x))},
$S:0}
B.bfn.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bfq.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bfr.prototype={
$0(){},
$S:0}
B.bfs.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bfm(x,w))},
$S:38}
B.bfm.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).eA(this.b)},
$S:0}
B.bft.prototype={
$1(d){},
$S:169}
B.bfu.prototype={
$1(d){this.a.xS()},
$S:38}
B.bf0.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.xM("annule",C.aT,!1)
x.mh(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bf3.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bf4.prototype={
$1(d){this.a.xM("candidat_ice",d,!1)},
$S:157}
B.bf5.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.bf2(x))},
$S:0}
B.bf2.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bf6.prototype={
$0(){this.a.mh(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bf7.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bf8.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.m(new B.bf1(x,w))},
$S:38}
B.bf1.prototype={
$0(){return this.a.cx=new A.aM(Date.now(),0,!1).eA(this.b)},
$S:0}
B.bf9.prototype={
$1(d){},
$S:169}
B.bfa.prototype={
$1(d){this.a.xS()},
$S:38}
B.bfw.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.VF()},
$S:37}
B.bfx.prototype={
$1(d){this.a.mh(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bf_.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfk.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bfl.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bfh.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aM(Date.now(),0,!1)
x.cx=C.X},
$S:0}
B.bfi.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bfj.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).c3()},
$S:7}
B.bfv.prototype={
$1(d){return A.y(y.N,y.z)},
$S:188}
B.beW.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.beT.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.beU.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.beV.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.beZ.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.beS.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.ej,x,x,x),v=this.a,u=A.ds(A.d(v,x,x,x,x,x,C.ej,x,x,x),x,C.q,x,x,x,C.D)
return A.bw(A.a([A.aJ(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.beQ(d),x,x),A.aJ(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.beR(v,d),x,x)],y.p),D.rf,u,x,w)},
$S:6}
B.beQ.prototype={
$0(){return A.O(this.a,!1).c3()},
$S:0}
B.beR.prototype={
$0(){var x,w,v=null
A.wy(new A.qo(this.a))
x=this.b
A.O(x,!1).c3()
w=A.b("Statistiques copi\xe9es.")
x.B(y.q).f.I(A.M(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.beX.prototype={
$0(){},
$S:0}
B.beY.prototype={
$0(){},
$S:0}
B.bfc.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c3()
x.HZ()},
$S:0}
B.bfd.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c3()
x.I1()},
$S:0}
B.bfe.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).c3()
x.HE()},
$S:0}
B.bff.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).OZ().bi(0,new B.bfb(x),y.H)},
$S:0}
B.bfb.prototype={
$1(d){return this.a.apX()},
$S:10}
B.bfg.prototype={
$1(d){return A.f5(!0,A.F(this.a,C.n,C.f,C.H),C.O,!0)},
$S:95}
B.bfy.prototype={
$2(d,e){if(!d)this.a.KE()},
$S:178}
B.bQL.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cjw(A.a3(u,u,C.k,u,u,new A.aj(u,u,A.c0(C.v.b7(t*(1-s)),3),u,u,u,C.b4),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a3(u,u,C.k,u,u,new A.aj(u,u,A.c0(C.v,2),u,u,u,C.b4),u,w,u,u,u,u,u,w)
e.toString
return A.eW(C.a0,A.a([s,w,e],y.p),C.i,C.bx,u)},
$S:1150}
B.c3F.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aM(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1151}
B.b1h.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.V(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b1i.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aTn(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b1j.prototype={
$1(d){var x
if(d===D.Q6){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b1g.prototype={
$0(){var x=this.a
if(x.ay){x.DV()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aDt.prototype={
$1(d){return this.a.a7J()},
$S:23}
B.aDu.prototype={
$0(){var x=this.a
if(!x.e)x.HR()},
$S:0}
B.c4k.prototype={
$1(d){return d.length!==0},
$S:8}
B.aSg.prototype={
$1(d){return this.a.push(B.c88(d))},
$S:23}
B.aSh.prototype={
$1(d){return this.a.push(B.c88(d))},
$S:23}
B.aSd.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:25}
B.aSe.prototype={
$1(d){},
$S:25}
B.aSf.prototype={
$1(d){},
$S:25}
B.aS2.prototype={
$0(){return!1},
$S:34}
B.aS3.prototype={
$0(){return!1},
$S:34}
B.aS4.prototype={
$1(d){J.fO(d,new B.aS1(this.a))},
$S:157}
B.aS1.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aX6.prototype={
$1(d){},
$S:25}
B.aX7.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.JG(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:25}
B.aX8.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cNb(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cbH())switch(w.cx.a){case 0:w.cy=D.Qb
break
case 1:w.cy=D.Qc
break
case 3:w.cy=D.Qd
break
case 5:w.cy=D.Q9
break
case 6:w.cy=D.Qa
break
case 7:w.cy=D.vR
break
default:break}},
$S:33}
B.aX9.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cNc(w.iceGatheringState)},
$S:33}
B.aXa.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cPB(w.signalingState)},
$S:33}
B.aXb.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cP3(w.connectionState)},
$S:33}
B.aXc.prototype={
$1(d){},
$S:33}
B.aXd.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.c88(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d9(w,A.Y(w).i("d9<1,aE>"))
v=J.cr(w,new B.aX5(v),y.h)
u.$1(new B.Uz(A.E(v,!0,v.$ti.i("aC.E")),x))}},
$S:25}
B.aX5.prototype={
$1(d){return new B.pb(d,d.id,this.a.as)},
$S:z+7}
B.aXe.prototype={
$2(d,e){var x,w,v=y.M.a(A.FC(d)),u=A.y(y.N,y.z)
for(x=v.gdZ(v),x=x.ga2(x);x.t();){w=x.gG(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.WC(d.id,d.type,u))},
$S:1152}
B.aXi.prototype={
$1(d){var x,w="id",v=y.f.a(A.FC(d)),u=J.dg(v)
if(u.ah(v,w))u.j(v,w,C.e.C(A.iC(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.JF(x)},
$S:z+8}
B.aXh.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.FC(d.rid),k=d.active,j=d.maxBitrate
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
k=B.coA(p.h(0,"priority"))
l=k==null?D.vS:k
this.a.push(new B.JH(q,r,s,u,t,v,w,x,j,l,B.coA(p.h(0,"networkPriority"))))},
$S:23}
B.aXg.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bn(v)
u=d.parameters
u=u==null?s:A.FC(u)
t=y.z
t=A.V(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aea())},
$S:23}
B.aXj.prototype={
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
x=$.csK()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.c4s.prototype={
$1(d){return J.ih(self.window.navigator.userAgent,A.bW(d,!1,!1))},
$S:8}
B.aXp.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].Z(0)
C.b.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ai6(t)
v=y.bU.c
w.push(A.hR(t,"canplay",new B.aXl(x),!1,v))
w.push(A.hR(t,"resize",new B.aXm(x),!1,v))
w.push(A.hR(t,"error",new B.aXn(t),!1,v))
w.push(A.hR(t,"ended",new B.aXo(),!1,v))
return t},
$S:154}
B.aXl.prototype={
$1(d){this.a.asq()},
$S:23}
B.aXm.prototype={
$1(d){this.a.asq()},
$S:23}
B.aXn.prototype={
$1(d){var x,w,v=this.a.error
A.q5("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.Ln.h(0,A.az(v,"code"))
x.toString
w=!J.q(A.az(v,"message"),"")?A.az(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.nY(x,C.Lm.h(0,A.az(v,"code")),w,null))},
$S:22}
B.aXo.prototype={
$1(d){},
$S:23}
B.aXq.prototype={
$0(){},
$S:0}
B.aXs.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aXr.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aM9("RTCVideoRenderer-"+w.Q)
else w=A.a3(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bE(A.a3(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1153}
B.aLi.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.ik(w.glv(w),new B.aLh(v),w.gtk())},
$S:0}
B.aLh.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aow()
x=x.b
x===$&&A.e()
x.ai(0)},
$S:0}
B.bj9.prototype={
$1(d){},
$S:24}
B.aCn.prototype={
$1(d){this.a.d7(0,this.b)},
$S:25}
B.aCo.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hZ(new B.Lo("Failed to connect WebSocket"))
else this.b.aju(1006,"error")},
$S:25}
B.aCp.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cJ("data")
if(typeof x==="string")w.b=new B.KT(A.by(x))
else if(typeof x==="object"&&A.cgy(y.m.a(x),"ArrayBuffer"))w.b=new B.Gh(A.IQ(y.R.a(x),0,null))
else throw A.l(A.ao("unexpected message type: "+J.aK(x).k(0)))
v.E(0,w.bf())},
$S:22}
B.aCq.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d7(0,this.b)
this.b.aju(d.code,d.reason)},
$S:25}
B.ayJ.prototype={
$1(d){var x=d.b,w=this.a
new A.d2(x,A.x(x).i("d2<1>")).di(new B.ayG(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d2(x,A.x(x).i("d2<1>")).bw5(new B.ayH(d),new B.ayI(w,d))
w.f.dl(0)},
$S:z+10}
B.ayG.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.KT
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.Gh
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.GH){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ai(0)}}},
$S:z+11}
B.ayH.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.am(B.c9n())
s=A.c1(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.afT(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.afT(new Uint8Array(A.bt(u)))
break $label1$1}t=A.b2("Cannot send "+J.aK(d).k(0))
throw A.l(t)}}catch(r){if(!(A.a9(r) instanceof B.Ln))throw r}},
$S:17}
B.ayI.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.z6(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a9(q) instanceof B.Ln))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.ayK.prototype={
$1(d){var x,w=d instanceof A.Xn?d:new B.aif(J.m(d)),v=this.a
v.f.hZ(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hj(w)
v=v.a
v===$&&A.e()
v.ai(0)},
$S:33};(function aliases(){var x=B.Hj.prototype
x.aG5=x.ai
x=B.a4V.prototype
x.aJT=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ZJ.prototype,"gasi","asj",2)
w(v,"gapA","KE",0)
w(v,"gapW","apX",1)
w(v,"gait","Su",0)
w(v,"gais","St",0)
w(v,"gaiq","BB",0)
w(v,"gair","HZ",0)
w(v,"gaiu","Sv",0)
w(v,"gaoF","b6R",1)
x(v=B.a7H.prototype,"gbb7","bb8",6)
w(v,"gb9h","a7J",1)
w(B.UA.prototype,"gea","l",0)
w(B.UD.prototype,"gb5w","b5x",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a7,[B.Hj,B.aA8,B.Kq,B.a80,B.b1f,B.a7H,B.abB,B.aX3,B.Sq,B.IG,B.aS0,B.Ux,B.Uy,B.aXk,B.agI,B.a_r,B.agH,B.Ak,B.vf,B.Lo,B.aif,B.JG,B.c8H,B.aea,B.JH,B.JF,B.aXf,B.Dk,B.WC,B.Uz,B.UB])
v(B.Wd,A.h1)
w(A.Av,[B.b2s,B.c3b,B.bfA,B.bfz,B.bfp,B.bfn,B.bfq,B.bfr,B.bfm,B.bf0,B.bf3,B.bf5,B.bf2,B.bf6,B.bf7,B.bf1,B.bf_,B.bfk,B.bfl,B.bfh,B.bfi,B.beW,B.beT,B.beU,B.beV,B.beZ,B.beQ,B.beR,B.beX,B.beY,B.bfc,B.bfd,B.bfe,B.bff,B.b1g,B.aDu,B.aS2,B.aS3,B.aXq,B.aXs,B.aLi,B.aLh,B.ayI])
w(A.qp,[B.b2t,B.c3c,B.aAa,B.bfo,B.bfs,B.bft,B.bfu,B.bf4,B.bf8,B.bf9,B.bfa,B.bfw,B.bfx,B.bfj,B.bfv,B.beS,B.bfb,B.bfg,B.c3F,B.b1h,B.b1i,B.b1j,B.aDt,B.c4k,B.aSg,B.aSh,B.aSd,B.aSe,B.aSf,B.aS4,B.aX6,B.aX7,B.aX8,B.aX9,B.aXa,B.aXb,B.aXc,B.aXd,B.aX5,B.aXi,B.aXh,B.aXg,B.aXj,B.c4s,B.aXp,B.aXl,B.aXm,B.aXn,B.aXo,B.bj9,B.aCn,B.aCo,B.aCp,B.aCq,B.ayJ,B.ayG,B.ayH,B.ayK])
w(A.a_,[B.wM,B.MS,B.UC])
w(A.a4,[B.ZJ,B.a4V,B.UD])
w(A.Pv,[B.bfy,B.bQL,B.aS1,B.aXe,B.aXr])
w(A.Z,[B.akF,B.YD,B.zi])
v(B.apF,B.a4V)
v(B.aX4,B.aX3)
v(B.pb,B.Sq)
v(B.ac9,B.IG)
v(B.Sp,B.aS0)
v(B.ae9,B.Ux)
v(B.aeb,B.Uy)
v(B.c8I,B.aXk)
v(B.UA,A.dL)
w(B.agI,[B.aaf,B.ayF])
w(B.vf,[B.KT,B.Gh,B.GH])
v(B.Ln,B.Lo)
v(B.auX,B.Hj)
w(A.amk,[B.yl,B.Uw,B.yj,B.o4,B.aec,B.yk])
x(B.a4V,A.eV)})()
A.auz(b.typeUniverse,JSON.parse('{"Hj":{"et":["1"]},"Wd":{"h1":["1","2"],"h1.S":"1","h1.T":"2"},"MS":{"a_":[],"o":[]},"wM":{"a_":[],"o":[]},"ZJ":{"a4":["wM"]},"akF":{"Z":[],"o":[]},"YD":{"Z":[],"o":[]},"zi":{"Z":[],"o":[]},"apF":{"a4":["MS"]},"pb":{"Sq":[]},"ac9":{"IG":[]},"ae9":{"Ux":[]},"aeb":{"Uy":[]},"UA":{"dL":["UB"],"b0":[]},"UC":{"a_":[],"o":[]},"UD":{"a4":["UC"]},"a_r":{"et":["1"]},"Ak":{"c9m":[]},"KT":{"vf":[]},"Gh":{"vf":[]},"GH":{"vf":[]},"Lo":{"bu":[]},"Ln":{"bu":[]},"auX":{"et":["@"]},"aif":{"bu":[]}}'))
A.cl1(b.typeUniverse,JSON.parse('{"Hj":1,"a_r":1,"agI":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("Ak"),L:x("bu"),_:x("aA<@>"),x:x("aA<~>"),T:x("B<aq<n,N>>"),t:x("B<aq<n,@>>"),Q:x("B<IG>"),B:x("B<aea>"),O:x("B<JH>"),o:x("B<WC>"),d:x("B<jG<@>>"),s:x("B<n>"),p:x("B<o>"),r:x("B<a7?>"),m:x("aE"),M:x("S7<a7?,a7?>"),l:x("G<aE>"),F:x("G<aq<n,@>>"),J:x("G<WC>"),j:x("G<@>"),I:x("G<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Sq"),G:x("IG"),h:x("pb"),R:x("qX"),a:x("bL"),K:x("a7"),W:x("JF"),Y:x("Ux"),e:x("Uy"),v:x("Dk"),Z:x("agH<a7?>"),N:x("n"),i:x("rz"),k:x("fN"),D:x("vf"),U:x("af<n>"),g:x("dd<Kq>"),n:x("dd<~>"),V:x("bk<Ak>"),u:x("bk<@>"),w:x("bk<~>"),bU:x("ZQ<aE>"),C:x("pU<aE>"),cF:x("aF<Ak>"),c:x("aF<@>"),d4:x("aF<~>"),q:x("Fd"),y:x("N"),z:x("@"),S:x("w"),A:x("aE?"),cO:x("aq<n,@>?"),X:x("a7?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rf=new A.R(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.u)
D.acO=new B.a80(C.c1)
D.ag9=new A.S(8,20,8,20)
D.alL=new A.eu(1,C.be,C.wJ,null)
D.CI=new A.ac(57639,"MaterialIcons",null,!1)
D.aoJ=new A.ac(58337,"MaterialIcons",null,!1)
D.aoK=new A.ac(58341,"MaterialIcons",null,!1)
D.aoR=new A.ac(58721,"MaterialIcons",null,!0)
D.aoW=new A.ac(58888,"MaterialIcons",null,!1)
D.aoY=new A.ac(59048,"MaterialIcons",null,!1)
D.aoZ=new A.ac(59049,"MaterialIcons",null,!1)
D.ars=new A.as(C.nZ,null,C.h,null,null)
D.arr=new A.as(C.nZ,28,C.h,null,null)
D.ap2=new A.ac(61044,"MaterialIcons",null,!1)
D.arD=new A.as(D.ap2,null,C.h,null,null)
D.CW=new A.ac(58923,"MaterialIcons",null,!1)
D.arG=new A.as(D.CW,null,C.h,null,null)
D.arF=new A.as(D.CW,20,C.h,null,null)
D.aFE=A.a(x([1,2,4,8,16]),A.aB("B<w>"))
D.FM=A.a(x([]),y.Q)
D.LF=new A.fL("FlutterWebRTC.Method",C.bm,null)
D.b0w=new B.o4(0,"RTCIceConnectionStateNew")
D.b0x=new B.o4(1,"RTCIceConnectionStateChecking")
D.b0y=new B.o4(2,"RTCIceConnectionStateCompleted")
D.b0z=new B.o4(3,"RTCIceConnectionStateConnected")
D.b0A=new B.o4(4,"RTCIceConnectionStateCount")
D.Q6=new B.o4(5,"RTCIceConnectionStateFailed")
D.b0B=new B.o4(6,"RTCIceConnectionStateDisconnected")
D.Q7=new B.o4(7,"RTCIceConnectionStateClosed")
D.Q8=new B.Uw(0,"RTCIceGatheringStateNew")
D.b0C=new B.Uw(1,"RTCIceGatheringStateGathering")
D.b0D=new B.Uw(2,"RTCIceGatheringStateComplete")
D.vR=new B.yj(0,"RTCPeerConnectionStateClosed")
D.Q9=new B.yj(1,"RTCPeerConnectionStateFailed")
D.Qa=new B.yj(2,"RTCPeerConnectionStateDisconnected")
D.Qb=new B.yj(3,"RTCPeerConnectionStateNew")
D.Qc=new B.yj(4,"RTCPeerConnectionStateConnecting")
D.Qd=new B.yj(5,"RTCPeerConnectionStateConnected")
D.Qe=new B.yk(0,"veryLow")
D.vS=new B.yk(1,"low")
D.Qf=new B.yk(2,"medium")
D.Qg=new B.yk(3,"high")
D.b0E=new B.yl(0,"RTCSignalingStateStable")
D.b0F=new B.yl(1,"RTCSignalingStateHaveLocalOffer")
D.b0G=new B.yl(2,"RTCSignalingStateHaveRemoteOffer")
D.b0H=new B.yl(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b0I=new B.yl(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Qh=new B.yl(5,"RTCSignalingStateClosed")
D.b0J=new B.UB(0,0,0)
D.vT=new B.aec(0,"RTCVideoViewObjectFitContain")
D.Qi=new B.aec(1,"RTCVideoViewObjectFitCover")
D.xc=new A.A(!0,C.aG,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b8E=new A.A(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.caw=null
$.ck_=!1
$.ci6=1
$.cQ_=A.V(["very-low",D.Qe,"low",D.vS,"medium",D.Qf,"high",D.Qg],y.N,A.aB("yk"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cTO","ay0",()=>new B.aX4())
x($,"cRR","cbH",()=>C.c.q(A.az(A.az(A.az(A.cbl(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cYX","csK",()=>A.V([D.Qe,"very-low",D.vS,"low",D.Qf,"medium",D.Qg,"high"],A.aB("yk"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"7uv8BiYjyJ/kZPXA5+i/PgvbKbw=");