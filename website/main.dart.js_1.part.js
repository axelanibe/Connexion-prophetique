((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J0:function J0(){},YC:function YC(d){this.$ti=d},b7E:function b7E(d){this.a=d},b7F:function b7F(d,e){this.a=d
this.b=e},
cBU(d){var x
B.cfl()
if(d.length===0)return
x=A.c9(new B.cgc(d))
self.window.addEventListener("beforeunload",x)
$.cos=new B.cgb(x)},
cfl(){var x=$.cos
if(x!=null)x.$0()
$.cos=null},
cgc:function cgc(d){this.a=d},
cgb:function cgb(d){this.a=d},
aEv(d){var x,w,v=new B.aEw(),u=J.S(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.ad(u.h(d,"appele_id"))
A.ad(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEu(t,x,w)},
cmA(d){var x,w,v,u=J.S(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.iC(t,y.N,y.z):C.aJ
if(u.h(d,"cree_le")!=null)A.bq(J.o(u.h(d,"cree_le")))
return new B.Md(s,x,w,v)},
cKp(d){var x,w,v,u,t,s,r=J.S(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahk
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.iC(s,u,t))}return new B.abs(x)},
cCS(d){var x=J.S(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o7(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.auT(w,v)},
d_u(d){var x,w,v=J.S(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.auY(u,A.hr(w)?w:null,v)},
aEu:function aEu(d,e,f){this.a=d
this.c=e
this.w=f},
aEw:function aEw(){},
Md:function Md(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abs:function abs(d){this.a=d},
aBC(d){return B.d0z(d)},
d0z(d){var x=0,w=A.l(y.y),v
var $async$aBC=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBC,w)},
ctv(d,e,f,g,h,i,j,k,l,m){return new B.xZ(f,m,h,l,i,d,j,k,e,g,null)},
cyC(d,e,f,g,h,i,j,k,l,m,n){return new B.aof(e,g,f,d,n,k,j,i,h,l,m,null)},
cAH(d,e){var x=null
return new A.J(C.ox,A.d(d.toUpperCase(),x,2,C.S,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
xZ:function xZ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1n:function a1n(d,e){var _=this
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
bmf:function bmf(d){this.a=d},
bme:function bme(){},
bm3:function bm3(d){this.a=d},
bm4:function bm4(d){this.a=d},
bm2:function bm2(d){this.a=d},
bm5:function bm5(d){this.a=d},
bm6:function bm6(){},
bm7:function bm7(d){this.a=d},
bm1:function bm1(d,e){this.a=d
this.b=e},
bm8:function bm8(){},
bm9:function bm9(d){this.a=d},
blG:function blG(d){this.a=d},
blJ:function blJ(d){this.a=d},
blK:function blK(d){this.a=d},
blL:function blL(d){this.a=d},
blI:function blI(d){this.a=d},
blM:function blM(d){this.a=d},
blN:function blN(d){this.a=d},
blO:function blO(d){this.a=d},
blH:function blH(d,e){this.a=d
this.b=e},
blP:function blP(){},
blQ:function blQ(d){this.a=d},
bmb:function bmb(d){this.a=d},
bmc:function bmc(d){this.a=d},
blF:function blF(d){this.a=d},
bm_:function bm_(d){this.a=d},
bm0:function bm0(d){this.a=d},
blX:function blX(d,e){this.a=d
this.b=e},
blY:function blY(d){this.a=d},
blZ:function blZ(d){this.a=d},
bma:function bma(){},
blB:function blB(d,e){this.a=d
this.b=e},
bly:function bly(d,e){this.a=d
this.b=e},
blz:function blz(d){this.a=d},
blA:function blA(d,e){this.a=d
this.b=e},
blE:function blE(d){this.a=d},
blx:function blx(d){this.a=d},
blv:function blv(d){this.a=d},
blw:function blw(d,e){this.a=d
this.b=e},
blC:function blC(){},
blD:function blD(){},
blS:function blS(d){this.a=d},
blT:function blT(d){this.a=d},
blU:function blU(d){this.a=d},
blV:function blV(d){this.a=d},
blR:function blR(d){this.a=d},
blW:function blW(d){this.a=d},
bmd:function bmd(d){this.a=d},
aof:function aof(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a05:function a05(d,e){this.c=d
this.a=e},
Aw:function Aw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OJ:function OJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
atw:function atw(d,e){var _=this
_.d=$
_.dk$=d
_.b1$=e
_.c=_.a=null},
c0d:function c0d(d,e){this.a=d
this.b=e},
a84:function a84(){},
d4_(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.d.bj(j,"video/"))m=C.d.bF(j,6)}else if(l==="outbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
n=l==null?d:C.h.D(l)
l=A.bd(k.h(0,"packetsSent"))
o=l==null?d:C.h.D(l)
u=A.bd(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bd(k.h(0,"frameWidth"))
v=l==null?d:C.h.D(l)
l=A.bd(k.h(0,"frameHeight"))
w=l==null?d:C.h.D(l)}else if(l==="remote-inbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
p=l==null?d:C.h.D(l)
r=A.bd(k.h(0,"jitter"))
if(r==null)r=d
i=A.bd(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
q=l==null?d:C.h.D(l)
s=A.bd(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.t(k.h(0,"state"),"succeeded")){i=A.bd(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bd(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.h.D(l)
l=A.bd(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.h.D(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cC4(d){var x=new B.cgH(),w=J.S(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ak(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cgH:function cgH(){},
b6j:function b6j(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6l:function b6l(d){this.a=d},
b6m:function b6m(d){this.a=d},
b6n:function b6n(d){this.a=d},
b6k:function b6k(d){this.a=d},
ab8:function ab8(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aHZ:function aHZ(d){this.a=d},
aI_:function aI_(d){this.a=d},
cCk(d){var x=y.U,w=A.G(new A.a7(A.a(d.split(" "),y.s),new B.chr(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gP(w),0).toUpperCase()
return(J.q(C.c.gP(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
chr:function chr(){},
af4:function af4(){this.a=null},
b0Q:function b0Q(){},
qe:function qe(d,e,f){this.e=d
this.a=e
this.b=f},
aWY:function aWY(d){this.a=d},
aWZ:function aWZ(d){this.a=d},
clL(d){var x=new B.afz(d)
x.aSi(d)
return x},
afz:function afz(d){this.d=d
this.c=null},
aWV:function aWV(d){this.a=d},
aWW:function aWW(d){this.a=d},
aWX:function aWX(d){this.a=d},
Uy:function Uy(){},
aWK:function aWK(){},
aWL:function aWL(){},
aWM:function aWM(d){this.a=d},
aWJ:function aWJ(d){this.a=d},
cPW(d,e){var x=y.N
x=new B.ahB(d,e,A.z(x,y.E),A.z(x,y.z))
x.aSs(d,e)
return x},
ahB:function ahB(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b0S:function b0S(d){this.a=d},
b0T:function b0T(d){this.a=d},
b0U:function b0U(d){this.a=d},
b0V:function b0V(d){this.a=d},
b0W:function b0W(d){this.a=d},
b0X:function b0X(d){this.a=d},
b0Y:function b0Y(d){this.a=d},
b0Z:function b0Z(d){this.a=d},
b0R:function b0R(d){this.a=d},
b1_:function b1_(d){this.a=d},
cPZ(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>"))
x=J.cG(x,new B.b13(),y.W)
return A.G(x,!0,x.$ti.i("aF.E"))},
cPY(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b12(w))
return w},
cPX(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b11(w))
return w},
b13:function b13(){},
b12:function b12(d){this.a=d},
b11:function b11(d){this.a=d},
ahD:function ahD(d){this.a=d},
b14:function b14(){},
cmo:function cmo(d){this.a=d},
d21(){return C.c.nB(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.chB())!==-1},
chB:function chB(){},
cwp(){var x=A.a([],y.d),w=$.cwq
$.cwq=w+1
return new B.WO(w,x,D.bbt,$.af())},
WO:function WO(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b1a:function b1a(d){this.a=d},
b16:function b16(d){this.a=d},
b17:function b17(d){this.a=d},
b18:function b18(d){this.a=d},
b19:function b19(){},
cmp(d,e,f){return new B.WQ(d,f,e,null)},
WQ:function WQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WR:function WR(){this.c=this.a=null},
b1b:function b1b(){},
b1d:function b1d(d){this.a=d},
b1c:function b1c(d){this.a=d},
cub(d,e,f,g){var x,w={}
w.a=d
x=new B.adJ(g.i("adJ<0>"))
x.aRZ(e,f,w,g)
return x},
adJ:function adJ(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aPW:function aPW(d,e){this.a=d
this.b=e},
aPV:function aPV(d){this.a=d},
a27:function a27(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bqa:function bqa(){},
ak9:function ak9(d){this.b=this.a=$
this.$ti=d},
aka:function aka(){},
ckp(d,e){return B.cJp(d,e)},
cJp(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$ckp=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4v("ws")&&!d.a4v("wss"))throw A.m(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BB(r,A.iu(null,null,null,!1,y.D))
u=new A.aM($.aP,y.cF)
p=new A.bt(u,y.V)
if(J.t(r.readyState,1))p.df(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i5(new B.Ne("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r4(r,"open",!1,y.C).gP(0).bm(0,new B.aGQ(p,q),y.H)
t=y.C
s=y.H
new A.r4(r,"error",!1,t).gP(0).bm(0,new B.aGR(p,q),s)
A.ic(r,"message",new B.aGS(q),!1,y.m)
new A.r4(r,"close",!1,t).gP(0).bm(0,new B.aGT(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ckp,w)},
BB:function BB(d,e){this.a=d
this.b=e},
aGQ:function aGQ(d,e){this.a=d
this.b=e},
aGR:function aGR(d,e){this.a=d
this.b=e},
aGS:function aGS(d){this.a=d},
aGT:function aGT(d,e){this.a=d
this.b=e},
cn6(){return new B.Nd("Connection Closed")},
wq:function wq(){},
MF:function MF(d){this.a=d},
I0:function I0(d){this.a=d},
Ip:function Ip(d,e){this.a=d
this.b=e},
Ne:function Ne(d){this.a=d},
Nd:function Nd(d){this.a=d},
cIJ(d){var x=null,w=$.aP,v=new B.ak9(y.Z),u=y.X,t=A.iu(x,x,x,!0,u),s=A.iu(x,x,x,!0,u)
v.a=B.cub(new A.dc(s,A.y(s).i("dc<1>")),new A.Pf(t),!0,u)
v.b=B.cub(new A.dc(t,A.y(t).i("dc<1>")),new A.Pf(s),!1,u)
v=new B.aCU(new A.bt(new A.aM(w,y.d4),y.w),v)
v.aRJ(d)
return v},
aCU:function aCU(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aCY:function aCY(d){this.a=d},
aCV:function aCV(d){this.a=d},
aCW:function aCW(d){this.a=d},
aCX:function aCX(d,e){this.a=d
this.b=e},
aCZ:function aCZ(d){this.a=d},
az_:function az_(d,e){this.b=d
this.a=e},
alK:function alK(d){this.a=d},
d1z(d){switch(d){case"new":return D.bbg
case"checking":return D.bbh
case"connected":return D.bbj
case"completed":return D.bbi
case"failed":return D.So
case"disconnected":return D.bbl
case"closed":return D.Sp
case"count":return D.bbk}return D.Sp},
d1A(d){switch(d){case"new":return D.Sq
case"gathering":return D.bbm
case"complete":return D.bbn}return D.Sq},
d4i(d){switch(d){case"stable":return D.bbo
case"have-local-offer":return D.bbp
case"have-local-pranswer":return D.bbr
case"have-remote-offer":return D.bbq
case"have-remote-pranswer":return D.bbs
case"closed":return D.Sz}return D.Sz},
d3B(d){switch(d){case"new":return D.St
case"connecting":return D.Su
case"connected":return D.Sv
case"closed":return D.xG
case"disconnected":return D.Ss
case"failed":return D.Sr}return D.xG},
cDl(d){if(d==null)return null
return $.d4K.h(0,d)},
zx:function zx(d,e){this.a=d
this.b=e},
WK:function WK(d,e){this.a=d
this.b=e},
zv:function zv(d,e){this.a=d
this.b=e},
p_:function p_(d,e){this.a=d
this.b=e},
ahE:function ahE(d,e){this.a=d
this.b=e},
zw:function zw(d,e){this.a=d
this.b=e},
b0P:function b0P(){},
Uz:function Uz(){},
Kq:function Kq(){},
aWI:function aWI(){},
Lt:function Lt(d,e,f){this.a=d
this.b=e
this.c=f},
WL:function WL(){},
cmn:function cmn(){},
ahC:function ahC(){},
Lu:function Lu(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ls:function Ls(d){this.b=d},
b10:function b10(d){this.d=d},
WM:function WM(){},
b15:function b15(){},
EX:function EX(d,e){this.a=d
this.b=e},
Z2:function Z2(d,e,f){this.a=d
this.b=e
this.d=f},
WN:function WN(d,e){this.b=d
this.c=e},
WP:function WP(d,e,f){this.a=d
this.b=e
this.c=f},
coT(){var x=0,w=A.l(y.H),v
var $async$coT=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$coT,w)},
clo(d){var x=0,w=A.l(y.y)
var $async$clo=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$clo,w)},
afU(d){var x=0,w=A.l(y.H),v
var $async$afU=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bck("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$afU)
case 2:return A.j(null,w)}})
return A.k($async$afU,w)},
aYR(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aYR=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.iC(y.f.a(A.Hm(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0j(0,u),$async$aYR)
case 5:case 4:v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aYR,w)},
bck(d,e,f,g){return B.cTq(d,e,f,g,f.i("0?"))},
cTq(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bck=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcj(),$async$bck)
case 3:v=D.NX.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bck,w)},
bcj(){var x=0,w=A.l(y.H),v,u
var $async$bcj=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cyb?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.NX.cj("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bcj)
case 4:$.cyb=!0
case 3:return A.j(null,w)}})
return A.k($async$bcj,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.J0.prototype={
F(d,e){this.a.F(0,e)},
eb(d,e){this.a.eb(d,e)},
an(d){return this.a.an(0)},
$ieL:1}
B.YC.prototype={
ih(d){var x=A.cC("subscription"),w=A.iu(new B.b7E(x),null,null,!0,this.$ti.y[1])
x.b=d.iv(new B.b7F(this,w),w.gpK(w),w.gu6())
return new A.dc(w,A.y(w).i("dc<1>"))}}
B.aEu.prototype={}
B.Md.prototype={}
B.abs.prototype={}
B.xZ.prototype={
O(){return new B.a1n(A.b2(y.N),C.a0)}}
B.a1n.prototype={
V(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b6j(B.cwp(),B.cwp())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.ab8(new A.dp(o,o,y.g),new A.dp(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bmf(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.af4()
u=w.x
if(u!=null){t=$.jS()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jS()
t=p.r
s=w.e
q=w.d
u.bBu(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.VA()
return}if(x.f)p.WW()
p.tv()},
WW(){var x=0,w=A.l(y.H),v,u=this,t
var $async$WW=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.uK("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$WW)
case 3:case 1:return A.j(v,w)}})
return A.k($async$WW,w)},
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
w.de()
if(x.fy)w.hz()
w=$.jS()
if(!(w.r&&w.a===x.r&&!x.y)){B.cfl()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.Q3()}x.a6()},
VA(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VA=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ap()
s.w=o.gxe()
o=$.jS()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qm(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aD(o,0,!1).ei(m)}B.cBU(s.r)
u=4
s.a.toString
o=$.ap()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$VA)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.cmA(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mw(A.b("Appel termin\xe9"))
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
break}n.f=new B.bm3(s)
n.r=new B.bm4(s)
n.w=new B.bm5(s)
s.z=!0
if(o)s.k(new B.bm6())
s.dx=A.hN(C.cg,new B.bm7(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).dl(s.gayy())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).dl(new B.bm8())
s.cy=A.hN(C.ee,new B.bm9(s))
s.yP()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VA,w)},
b0W(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dj(C.ef,new B.blG(this))},
tv(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tv=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tv)
case 10:r=e
j=s.r=B.aEv(r).a
x=8
break
case 9:i=$.ap()
x=11
return A.c(i.GA(j.c),$async$tv)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jS()
i.bB7(j)
B.cBU(s.r)
if(s.a.f)i.a1Y()
q=B.aEv(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mw(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ap()
s.w=j.gxe()
g="ice"
s.a.toString
j=$.ap()
p=j.a3_()
o=s.M7()
x=12
return A.c(p,$async$tv)
case 12:n=e
m=B.cKp(n)
x=15
return A.c(o,$async$tv)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.blJ(s))
x=16
return A.c(A.fm(C.ok,null,y.z),$async$tv)
case 16:if(s.c==null){x=1
break}s.mw(null)
x=1
break
case 14:s.b0W()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xn(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tv)
case 17:j.f=new B.blK(s)
j.r=new B.blL(s)
j.w=new B.blM(s)
if(s.c==null){x=1
break}s.k(new B.blN(s))
i.bII()
s.dx=A.hN(C.cg,new B.blO(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).dl(s.gayy())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).dl(new B.blP())
s.a.toString
i=$.ap()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ap()
j.a1k(C.d.ja("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hN(C.ee,new B.blQ(s))
s.yP()
u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
if(s.c==null){x=1
break}A.rj().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aGX(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cN?k.a:s.bd2(g)
j.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
s.mw(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tv,w)},
bd2(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
M7(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$M7=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9o(),$async$M7)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HD(!1),$async$M7)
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
return A.k($async$M7,w)},
a9o(){var x=0,w=A.l(y.y),v,u=this
var $async$a9o=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBC(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9o,w)},
yP(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yP=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ap()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$yP)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.ayz(B.cmA(q))}u=2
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
return A.k($async$yP,w)},
ayz(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Nd(d)
break
case"reponse":if(!t.a.f)return
v=B.cCS(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0i(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bm(0,new B.bmb(t),y.a).h6(new B.bmc(t))
break
case"candidat_ice":u=B.d_u(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a09(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KA()
break
case"refuse":t.mw(A.b("Appel refus\xe9"))
break
case"annule":t.mw(A.b("Appel annul\xe9"))
break
case"termine":t.mw(A.b("Appel termin\xe9"))
break}},
KA(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KA=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r4(),$async$KA)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.blF(s))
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
return A.c(q.FY(),$async$KA)
case 14:r=e
if(s.c!=null&&!s.y)s.Xe("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$KA,w)},
Nd(d){return this.bmg(d)},
bmg(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Nd=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cCS(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r4(),$async$Nd)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bm_(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bm0(s))
$.jS().aEQ("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.FZ(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Nd)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Zp()
s.Xe("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nd,w)},
Zp(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Zp=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.de()
u.k(new B.blX(u,!1))
t=$.jS()
t.bL9()
s=u.Q
t.aib(u.as,s)
B.coT()
case 1:return A.j(v,w)}})
return A.k($async$Zp,w)},
yI(d,e,f){return this.b2Z(d,e,f)},
Xe(d,e){return this.yI(d,e,!0)},
b2Z(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yI=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ap()
x=6
return A.c(s.aCF(t.r,e,d),$async$yI)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yI,w)},
N1(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$N1=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.de()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ap()
x=9
return A.c(q.QC(r,"termine"),$async$N1)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cfl()
$.jS().Ti()
r=s.c
if(r!=null)A.O(r,!1).bu()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$N1,w)},
aw_(){var x=this
if(!x.x||x.y)return
$.jS().bN_()
x.k(new B.blY(x))
$.aU.aR$.push(new B.blZ(x))},
mw(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.de()
x=v.r
if(x.length!==0){v.a.toString
w=$.ap()
w.QC(x,"termine").h6(new B.bma())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.P(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.r,u,u,u,u,u,u,u,u,u))
B.cfl()
$.jS().Ti()
x=v.c
if(x!=null)A.O(x,!1).bu()},
VK(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8q(u),$async$VK)
case 2:if(v.c!=null)v.k(new B.blB(v,u))
$.jS().aib(v.as,u)
return A.j(null,w)}})
return A.k($async$VK,w)},
VJ(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VJ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.VB(!v.as),$async$VJ)
case 2:u=$.jS()
t=v.Q
u.aib(v.as,t)
return A.j(null,w)}})
return A.k($async$VJ,w)},
VB(d){return this.aUy(d)},
aUy(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VB=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.IV(d),$async$VB)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ak(o)
A.rj().$1("Appel : haut-parleur impossible : "+A.aGX(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bly(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VB,w)},
CF(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CF=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fd(),$async$CF)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Uv(!0),$async$CF)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.blz(u))
$.jS().aEP(!0)
u.Xe("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Uv(q),$async$CF)
case 7:if(u.c!=null)u.k(new B.blA(u,q))
$.jS().aEP(q)
case 1:return A.j(v,w)}})
return A.k($async$CF,w)},
JR(){var x=0,w=A.l(y.H),v=this,u
var $async$JR=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0s(),$async$JR)
case 2:return A.j(null,w)}})
return A.k($async$JR,w)},
axG(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jS()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b4(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b4(C.e.l(C.e.a1(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
VL(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$VL=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fd(),$async$VL)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.blE(u))
$.jS().aEQ("video")
u.Xe("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$VL,w)},
Jv(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$Jv=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.US(),$async$Jv)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c6(s)?A.b("Statistiques indisponibles pour cet appel."):B.cC4(s)
t=u.c
t.toString
x=4
return A.c(A.bE(null,null,!0,null,new B.blx(r),t,null,!0,y.H),$async$Jv)
case 4:case 1:return A.j(v,w)}})
return A.k($async$Jv,w)},
JU(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$JU=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fk(),$async$JU)
case 5:if(u.c!=null)u.k(new B.blC())
x=1
break
case 4:x=6
return A.c(t.Bb(),$async$JU)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.blD())
case 1:return A.j(v,w)}})
return A.k($async$JU,w)},
bgu(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az9,u,u,new B.blS(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d0,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.av(x?D.awz:D.awu,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.blT(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d0,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az7,u,u,new B.blU(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d0,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayQ,u,u,new B.blV(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d0,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dG(D.ty,new B.blW(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qm(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dZ(p,B.cmp(o.e,!1,D.SA),C.u,!1,p,q.ganJ(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bf(A.A(A.a([new B.OJ(x,v,u,56,p),C.W,B.cAH(x,22),C.v,A.d(q.axG(),p,p,p,p,p,D.z_,p,p,p)],y.p),C.n,C.j,C.H),p,p)}x=A.a([A.zq(0,x)],y.p)
if(q.ch)x.push(A.eS(p,A.iI(A.Q(12),B.cmp(o.d,!0,D.SA),C.aQ),160,p,p,16,16,110))
if(q.ch)x.push(A.eS(p,new A.ae(36,36,A.aE(!1,D.az8,C.l,p,C.q,p,p,p,p,q.ganJ(),p,A.cj(C.ahh,p,p,p,p,C.T,C.cA,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eS(p,new B.a05(q.gavZ(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eS(24,B.cyC(q.ay,!0,v,o,q.ganN(),q.ganI(),q.ganK(),q.ganL(),q.gaus(),q.gavF(),!0),p,p,0,0,p,p))
x=A.eg(C.bm,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eS(p,A.qm(B.cmp(o.e,!1,D.xI),0),1,p,0,p,0,1))
if(q.x)v.push(A.eS(p,new B.a05(q.gavZ(),p),p,p,16,p,16,p))
o=B.cAH(q.a.e,24)
u=A.d(q.axG(),p,p,p,p,p,D.z_,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.W(A.bf(new B.OJ(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.W,o,C.v,new A.J(C.ox,u,p),t,B.cyC(q.ay,!1,r,s,q.ganN(),q.ganI(),q.ganK(),q.ganL(),q.gaus(),q.gavF(),q.x),C.W],x),C.n,C.j,C.k))
v=A.eg(C.bm,v,C.m,C.bk,p)
o=v}return A.EN(w,A.dB(p,C.i,A.ea(!0,o,C.T,!0),p,p,p),new B.bmd(q),y.K)}}
B.aof.prototype={
v(d){var x,w,v=this,u=null,t=A.Q(28),s=A.W(new B.Aw(C.vd,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awB:D.awC,q=A.b("Appel vid\xe9o")
r=A.W(new B.Aw(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awk:D.awj
w=y.p
q=A.U(A.a([s,r,A.W(new B.Aw(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.j,C.k,u,u)
x=A.b("Plus")
return A.T(u,A.A(A.a([q,C.W,A.U(A.a([A.W(new B.Aw(C.Eo,!1,x,v.r?v.Q:u,u,u),1),A.W(new B.Aw(D.Ej,!1,A.b("Terminer"),v.as,C.bM,u),1),D.at1],w),C.n,u,C.j,C.k,u,u)],w),C.n,C.j,C.H),C.l,u,u,new A.Z(D.ty,u,u,t,u,u,C.z),u,u,u,C.ov,D.an1,u,u,u)}}
B.a05.prototype={
v(d){var x=null
return A.A(A.a([new A.ae(48,48,A.aE(!1,D.ayP,C.l,x,C.q,x,x,x,x,this.c,x,A.cj(C.i2,x,x,x,x,C.T,C.cA,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Wy,x,x,x)],y.p),C.n,C.j,C.H)}}
B.Aw.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.i2
if(!r)x=C.f
else x=u.d?C.i:C.f
r=u.f
w=r==null?0.4:1
v=A.cj(s,t,t,t,t,C.T,C.cA,t,t)
return A.qm(A.A(A.a([new A.ae(72,72,A.aE(!1,A.av(u.c,x,t,t,30),C.l,t,C.q,t,t,t,t,r,t,v),t),C.v,A.d(u.e,t,t,t,t,t,D.bkf,C.a1,t,t)],y.p),C.n,C.j,C.H),w)}}
B.OJ.prototype={
O(){return new B.atw(null,null)}}
B.atw.prototype={
V(){var x,w=this
w.a_()
x=A.cy(null,A.cT(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.SZ(0,!0)
w.d!==$&&A.aN()
w.d=x},
aT(d){var x,w
this.bb(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cT(0,0,x?1100:2400,0)
w.SZ(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aQO()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iH(v,x,v,v,t):A.iH(C.p,v,A.d(B.cCk(u.c),v,v,v,v,v,A.r(v,v,C.i,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ae(r,r,A.hG(q,new B.c0d(w,s),u),v)}}
B.a84.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a6()},
bQ(){this.cq()
this.cd()
this.en()}}
B.b6j.prototype={
HD(d){return this.bKR(!1)},
bKR(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HD=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iM(0),$async$HD)
case 3:$.aCf()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Uy().BJ(0,A.X(["audio",r,"video",!1],s,y.z)),$async$HD)
case 4:q=f
u.b=q
t.sBY(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HD,w)},
xn(d,e){return this.bLI(d,!1)},
bLI(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xn=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iM(0),$async$xn)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HD(!1),$async$xn)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aCf().agb(d,A.z(y.N,y.z)),$async$xn)
case 6:t=v.a=g
s=u.II(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a06(0,p,u),$async$xn)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.Eb(),$async$xn)
case 11:t.e=new B.b6l(v)
t.Q=new B.b6m(v)
t.d=new B.b6n(v)
return A.j(null,w)}})
return A.k($async$xn,w)},
b0H(d){var x,w,v,u=this
u.c=d
x=d.qm(0)
w=x.length!==0?C.c.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBY(0,d)
u.JJ()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBY(0,d)
v=u.r
if(v!=null)v.$0()}}},
JJ(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$JJ=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.U_(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aYR(n,s),$async$JJ)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ak(l)
A.rj().$1("Appel : volume distant impossible : "+A.aGX(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$JJ,w)},
Eb(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Eb=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cPZ(o)
m=B.cPY(o)
B.cPX(o)
r=new B.b10(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.IZ(r),$async$Eb)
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
return A.k($async$Eb,w)},
FY(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FY=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1A(0),$async$FY)
case 3:t=e
x=4
return A.c(s.IX(0,t),$async$FY)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FY,w)},
FZ(d){return this.bAi(d)},
bAi(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FZ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.J_(0,new B.EX(d.h(0,"sdp"),d.h(0,"type"))),$async$FZ)
case 3:x=4
return A.c(s.a1w(0),$async$FZ)
case 4:t=f
x=5
return A.c(s.IX(0,t),$async$FZ)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FZ,w)},
a0i(d){return this.bvJ(d)},
bvJ(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0i=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.J_(0,new B.EX(d.h(0,"sdp"),d.h(0,"type"))),$async$a0i)
case 2:return A.j(null,w)}})
return A.k($async$a0i,w)},
a09(d){return this.bvp(d)},
bvp(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a09=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a00(new B.Lt(A.ad(d.h(0,"candidate")),A.ad(d.h(0,"sdpMid")),A.e6(d.h(0,"sdpMLineIndex")))),$async$a09)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a09,w)},
a8q(d){return this.aKI(d)},
aKI(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8q=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.U_(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8q,w)},
IV(d){return this.aKw(d)},
aKw(d){var x=0,w=A.l(y.H),v=this
var $async$IV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.afU(d),$async$IV)
case 2:v.CW=d
x=3
return A.c(v.JJ(),$async$IV)
case 3:return A.j(null,w)}})
return A.k($async$IV,w)},
Uv(d){return this.aKn(d)},
aKn(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$Uv=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qm(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$Uv,w)},
a0s(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0s=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qm(0)
if(s==null)s=D.HV
if(s.length===0){x=1
break}x=3
return A.c(B.clo(C.c.gP(s)),$async$a0s)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0s,w)},
r4(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r4=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qm(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCf()
m=y.N
l=y.S
x=7
return A.c(new B.Uy().BJ(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r4)
case 7:r=a2
q=J.crj(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fs(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dS(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cJ(m,y.H),$async$r4)
case 8:s.d.sBY(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cHW(e,p,m),$async$r4)
case 9:o=a2
s.as=o
x=10
return A.c(s.Eb(),$async$r4)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cri(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9n(n)
if(!i.b(g)){f=new A.aM($.aP,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r4)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.D)(m),++h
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
return A.k($async$r4,w)},
Fd(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fd=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r4(),$async$Fd)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.FY(),$async$Fd)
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
return A.k($async$Fd,w)},
Bb(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Bb=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cl()===C.b8){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aCf()
x=7
return A.c(new B.Uy().Iv(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$Bb)
case 7:q=a3
p=J.crj(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fs(p)
l=s.b
k=l==null?null:l.qm(0)
n=k==null?D.HV:k
s.ax=J.az(n)!==0?J.fs(n):null
x=8
return A.c(r.a6F(o),$async$Bb)
case 8:s.at=q
s.ay=!0
s.d.sBY(0,q)
x=9
return A.c(s.Eb(),$async$Bb)
case 9:o.c=new B.b6k(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cri(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9n(m)
if(!g.b(e)){d=new A.aM($.aP,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Bb)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.D)(l),++f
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
return A.k($async$Bb,w)},
Fk(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fk=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6F(q),$async$Fk)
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
o=o==null?null:o.II(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9n(p)
if(!k.b(i)){h=new A.aM($.aP,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fk)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.D)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBY(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fk,w)},
US(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$US=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aJ
x=1
break}u=4
x=7
return A.c(J.cIk(o),$async$US)
case 7:r=e
q=B.d4_(r,s.Q)
s.Q=q
A.rj().$1("Appel : statistiques : "+B.cC4(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aJ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$US,w)},
hz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hz=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.II(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9n(r)
if(!m.b(k)){j=new A.aM($.aP,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hz)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.D)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.afU(!1),$async$hz)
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
p=p==null?null:p.an(0)
x=20
return A.c(y.x.b(p)?p:A.cJ(p,y.H),$async$hz)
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
p=p==null?null:p.II(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9n(q)
if(!m.b(k)){j=new A.aM($.aP,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hz)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.D)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.m(),$async$hz)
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
return A.c(s.e.m(),$async$hz)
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
return A.k($async$hz,w)}}
B.ab8.prototype={
gbyd(){return this.b!=null&&!this.e},
a1k(d,e){return this.bye(d,e)},
bye(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1k=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JI(),$async$a1k)
case 2:return A.j(null,w)}})
return A.k($async$a1k,w)},
JI(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JI=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cIJ(B.ckp(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JI)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkL().a.F(0,C.aa.eB(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dc(o,A.y(o).i("dc<1>")).bz(s.gblk(),!0,s.gbjr(),new B.aHZ(s))
u=2
x=6
break
case 4:u=3
m=t
s.acM()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JI,w)},
bll(d){var x,w,v,u
try{x=C.aa.cP(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cmA(w))}catch(u){}},
acM(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNB[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dj(A.cT(0,0,0,x),new B.aI_(w))},
Q3(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Q3=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$Q3)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkL().an(0)
x=7
return A.c(y._.b(s)?s:A.cJ(s,y.z),$async$Q3)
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
return A.k($async$Q3,w)}}
B.af4.prototype={
uK(d){return this.bHO(d)},
bHO(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uK=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QD():r).aV(0),$async$uK)
case 6:r=t.a
r.toString
x=7
return A.c(r.vh(A.xp(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$uK)
case 7:x=8
return A.c(t.a.jE(C.Nu),$async$uK)
case 8:x=9
return A.c(t.a.iX(1),$async$uK)
case 9:x=10
return A.c(t.a.eq(0),$async$uK)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ak(p)
A.rj().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uK,w)},
de(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$de=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aV(0)
x=6
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$de)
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
return A.k($async$de,w)},
hz(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hz=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$hz)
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
return A.k($async$hz,w)}}
B.b0Q.prototype={
agb(d,e){return this.bzS(d,e)},
bzS(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$agb=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i3(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.ce(t)))
t=J.o(s)
v=B.cPW(C.de.gnx().bg(new A.fu(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$agb,w)}}
B.qe.prototype={
U_(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.h_(w,new B.aWY(x))
return x},
qm(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.h_(w,new B.aWZ(x))
return x},
II(d){var x=A.G(this.U_(0),!0,y.G)
C.c.t(x,this.qm(0))
return x}}
B.afz.prototype={
aSi(d){var x=this,w=x.d
w.addEventListener("ended",A.c9(new B.aWV(x)))
w.addEventListener("mute",A.c9(new B.aWW(x)))
w.addEventListener("unmute",A.c9(new B.aWX(x)))},
slN(d,e){this.d.enabled=e},
a0j(d,e){return this.bvM(0,e)},
bvM(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0j=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dO(v.d.applyConstraints(y.m.a(A.ce(e))),y.X),$async$a0j)
case 2:return A.j(null,w)}})
return A.k($async$a0j,w)},
aV(d){var x=0,w=A.l(y.H),v=this
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aV,w)}}
B.Uy.prototype={
BJ(d,e){return this.aJw(0,e)},
aJw(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BJ=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d21())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fQ(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aWK())
e.ce(0,"audio",new B.aWL())}catch(a0){A.ri("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fI(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.h_(s,new B.aWM(r))
J.fQ(e.h(0,"audio"),"optional")
J.n4(e.h(0,"audio"),r)}}catch(a0){q=A.ak(a0)
p=A.bD(a0)
A.ri("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.ce(e)
x=10
return A.c(A.dO(o.getUserMedia(h.a(n)),h),$async$BJ)
case 10:m=a2
i=m
h=i.id
v=new B.qe(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dO(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BJ)
case 11:l=a2
h=l
g=h.id
v=new B.qe(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
i=J.o(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$BJ,w)},
Iv(d){return this.aIV(d)},
aIV(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Iv=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.ce(d)
n=y.m
x=10
return A.c(A.dO(s.getDisplayMedia(n.a(r)),n),$async$Iv)
case 10:q=f
n=q
m=n.id
v=new B.qe(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.ce(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dO(n.getUserMedia({video:m,audio:l}),y.m),$async$Iv)
case 11:p=f
l=p
m=l.id
v=new B.qe(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ak(j)
n=J.o(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Iv,w)}}
B.ahB.prototype={
aSs(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c9(new B.b0S(x)))
w.addEventListener("icecandidate",A.c9(new B.b0T(x)))
w.addEventListener("iceconnectionstatechange",A.c9(new B.b0U(x)))
w.onicegatheringstatechange=A.c9(new B.b0V(x))
w.addEventListener("signalingstatechange",A.c9(new B.b0W(x)))
if(!$.cpS())w.addEventListener("connectionstatechange",A.c9(new B.b0X(x)))
w.addEventListener("negotiationneeded",A.c9(new B.b0Y(x)))
w.addEventListener("track",A.c9(new B.b0Z(x)))},
a1A(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1A=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createOffer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a1A)
case 3:t=f
v=new B.EX(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1A,w)},
a1w(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1w=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createAnswer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a1w)
case 3:t=f
v=new B.EX(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1w,w)},
IX(d,e){return this.aKC(0,e)},
aKC(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IX=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$IX)
case 2:return A.j(null,w)}})
return A.k($async$IX,w)},
J_(d,e){return this.aKS(0,e)},
aKS(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$J_=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$J_)
case 2:return A.j(null,w)}})
return A.k($async$J_,w)},
a00(d){return this.buW(d)},
buW(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a00=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dO(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a00)
case 2:return A.j(null,w)}})
return A.k($async$a00,w)},
Ub(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Ub=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dO(r.getStats(),y.m),$async$Ub)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8u(new B.b1_(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ub,w)},
an(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$an=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$an,w)},
a06(d,e,f){return this.bvj(0,e,f)},
bvj(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a06=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahD(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a06,w)}}
B.ahD.prototype={
a6F(d){return this.bNt(d)},
bNt(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6F=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ak(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6F,w)},
IZ(d){return this.aKK(d)},
aKK(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$IZ=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ac<1,at<p,@>>")
n=A.ce(A.G(new A.ac(o,new B.b14(),n),!0,n.i("aF.E")))
o=n==null?A.ce([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dO(p.setParameters(r),y.X),$async$IZ)
case 7:x=8
return A.c(A.dS(!0,y.y),$async$IZ)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ak(l)
if(y.L.b(p)){q=p
throw A.m("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IZ,w)}}
B.cmo.prototype={
aV(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ak(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aV,w)}}
B.WO.prototype={
saF3(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.GO()
if(x!=null)x.style.objectFit=e},
ayG(){var x=this,w=x.GO(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aBD(u,x.z!=null,0,t))},
sBY(d,e){var x,w,v,u,t=this
if(e==null){x=t.GO()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qm(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.U_(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b2Q()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.GO()
if(u!=null){u.srcObject=t.x
x=t.GO()
x.toString
t.anp(x)}t.sp(0,t.a.byI(t.z!=null))},
b2Q(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
GO(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.GO()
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
iM(d){var x=0,w=A.l(y.H),v=this
var $async$iM=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.HF()
$.rm().uV("RTCVideoRenderer-"+v.Q,new B.b1a(v),!0)
return A.j(null,w)}})
return A.k($async$iM,w)},
anp(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.WQ.prototype={
O(){return new B.WR()}}
B.WR.prototype={
V(){var x,w,v=this
v.a_()
v.a.c.ad(0,v.gbeT())
x=v.a
w=x.c
w.as=x.e
w.saF3(0,x.d===D.xI?"contain":"cover")},
beU(){if(this.c!=null)this.k(new B.b1b())},
m(){if(this.c!=null)this.a6()},
aT(d){var x,w
this.bb(d)
A.dj(A.cT(0,0,10,0),new B.b1d(this))
x=this.a
w=x.c
w.saF3(0,x.d===D.xI?"contain":"cover")},
v(d){return new A.hc(new B.b1c(this),null)}}
B.adJ.prototype={
aRZ(d,e,f,g){var x=this,w=$.aP
x.a!==$&&A.aN()
x.a=new B.a27(d,x,new A.bt(new A.aM(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.YC(g.i("@<0>").aY(g).i("YC<1,2>")).ih(f.a)
w=A.iu(null,new B.aPW(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
auh(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.an(0)}}
B.a27.prototype={
F(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
eb(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.b5W(d,e)},
hp(d){return this.eb(d,null)},
b5W(d,e){var x=this
if(x.w){x.a.a.eb(d,e)
return}x.c.ks(d,e)
x.aui()
x.b.auh()
x.a.a.an(0).h6(new B.bqa())},
an(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auh()
x.c.df(0,x.a.a.an(0))}return x.c.a},
aui(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieL:1}
B.ak9.prototype={}
B.aka.prototype={}
B.BB.prototype={
aoZ(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Ip(d,e))
x.an(0)},
al0(d){var x
if((this.b.b&4)!==0)throw A.m(B.cn6())
x=A.ce(d)
x.toString
this.a.send(x)},
A4(d,e,f){return this.bxR(0,e,f)},
bxR(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A4=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cn6())
u.an(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A4,w)},
$icn5:1}
B.wq.prototype={}
B.MF.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MF&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I0.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I0&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hB(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Ip.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Ip&&e.a===this.a&&e.b===this.b},
gH(d){return A.hB([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Ne.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibJ:1}
B.Nd.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aCU.prototype={
gkL(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aQ()
v=w.w=new B.az_(w,x)}return v},
aRJ(d){d.iR(0,new B.aCY(this),new B.aCZ(this),y.a)}}
B.az_.prototype={
an(d){var x=this.b
x.e=x.d=null
return this.aMS(0)}}
B.alK.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibJ:1}
B.zx.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WK.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zv.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p_.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahE.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zw.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b0P.prototype={}
B.Uz.prototype={}
B.Kq.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWI.prototype={}
B.Lt.prototype={}
B.WL.prototype={}
B.cmn.prototype={}
B.ahC.prototype={}
B.Lu.prototype={}
B.Ls.prototype={}
B.b10.prototype={}
B.WM.prototype={}
B.b15.prototype={}
B.EX.prototype={}
B.Z2.prototype={}
B.WN.prototype={}
B.WP.prototype={
aBD(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WP(x,w,v)},
byI(d){return this.aBD(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Md)","bW(Lt)","bW(WN)","bW(p_)","~(@)","qe(@)","Ls(aJ)","at<p,@>(Lu)","bW(cn5)","~(wq)"])
B.b7E.prototype={
$0(){return J.cHZ(this.a.bp())},
$S:1}
B.b7F.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ak(v)
if(y.i.b(u)){x=u
w=A.bD(v)
this.b.eb(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cgc.prototype={
$1(d){var x,w,v,u=$.ap().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.eB(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cgb.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEw.prototype={
$1(d){if(d==null)return null
return A.bq(J.o(d))},
$S:103}
B.bmf.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bme())},
$S:0}
B.bme.prototype={
$0(){},
$S:0}
B.bm3.prototype={
$1(d){this.a.yI("candidat_ice",d,!1)},
$S:159}
B.bm4.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bm2(x))},
$S:0}
B.bm2.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bm5.prototype={
$0(){this.a.mw(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bm6.prototype={
$0(){},
$S:0}
B.bm7.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bm1(x,w))},
$S:32}
B.bm1.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bm8.prototype={
$1(d){},
$S:243}
B.bm9.prototype={
$1(d){this.a.yP()},
$S:32}
B.blG.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yI("annule",C.aJ,!1)
x.mw(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.blJ.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.blK.prototype={
$1(d){this.a.yI("candidat_ice",d,!1)},
$S:159}
B.blL.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blI(x))},
$S:0}
B.blI.prototype={
$0(){return this.a.id=!0},
$S:0}
B.blM.prototype={
$0(){this.a.mw(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.blN.prototype={
$0(){return this.a.z=!0},
$S:0}
B.blO.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blH(x,w))},
$S:32}
B.blH.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.blP.prototype={
$1(d){},
$S:243}
B.blQ.prototype={
$1(d){this.a.yP()},
$S:32}
B.bmb.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Zp()},
$S:36}
B.bmc.prototype={
$1(d){this.a.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.blF.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bm_.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bm0.prototype={
$0(){return this.a.at=!0},
$S:0}
B.blX.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aD(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.blY.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.blZ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).bu()},
$S:7}
B.bma.prototype={
$1(d){return A.z(y.N,y.z)},
$S:179}
B.blB.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bly.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.blz.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.blA.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.blE.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.blx.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d0,x,x,x),v=this.a,u=A.cP(A.d(v,x,x,x,x,x,C.d0,x,x,x),x,C.u,x,x,x,C.I)
return A.bP(A.a([A.aG(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blv(d),x,x),A.aG(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blw(v,d),x,x)],y.p),D.ty,u,x,w)},
$S:9}
B.blv.prototype={
$0(){return A.O(this.a,!1).bu()},
$S:0}
B.blw.prototype={
$0(){var x,w,v=null
A.rB(new A.ok(this.a))
x=this.b
A.O(x,!1).bu()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.P(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.r,v,v,v,v,v,v,v,v,v))},
$S:0}
B.blC.prototype={
$0(){},
$S:0}
B.blD.prototype={
$0(){},
$S:0}
B.blS.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JR()},
$S:0}
B.blT.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JU()},
$S:0}
B.blU.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.Jv()},
$S:0}
B.blV.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).RS().bm(0,new B.blR(x),y.H)},
$S:0}
B.blR.prototype={
$1(d){return this.a.aw_()},
$S:5}
B.blW.prototype={
$1(d){return A.ea(!0,A.A(this.a,C.n,C.j,C.H),C.T,!0)},
$S:74}
B.bmd.prototype={
$2(d,e){if(!d)this.a.N1()},
$S:202}
B.c0d.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cxK(A.T(u,u,C.l,u,u,new A.Z(u,u,A.b1(C.p.aO(t*(1-s)),C.x,3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.Z(u,u,A.b1(C.p,C.x,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.eg(C.a2,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1250}
B.cgH.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1251}
B.b6l.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6m.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gP(x):null
if(w!=null)this.a.b0H(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6n.prototype={
$1(d){var x
if(d===D.So){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6k.prototype={
$0(){var x=this.a
if(x.ay){x.Fk()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aHZ.prototype={
$1(d){return this.a.acM()},
$S:24}
B.aI_.prototype={
$0(){var x=this.a
if(!x.e)x.JI()},
$S:0}
B.chr.prototype={
$1(d){return d.length!==0},
$S:6}
B.aWY.prototype={
$1(d){return this.a.push(B.clL(d))},
$S:24}
B.aWZ.prototype={
$1(d){return this.a.push(B.clL(d))},
$S:24}
B.aWV.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aWW.prototype={
$1(d){},
$S:27}
B.aWX.prototype={
$1(d){},
$S:27}
B.aWK.prototype={
$0(){return!1},
$S:39}
B.aWL.prototype={
$0(){return!1},
$S:39}
B.aWM.prototype={
$1(d){J.h_(d,new B.aWJ(this.a))},
$S:159}
B.aWJ.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.b0S.prototype={
$1(d){},
$S:27}
B.b0T.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lt(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.b0U.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d1z(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cpS())switch(w.cx.a){case 0:w.cy=D.St
break
case 1:w.cy=D.Su
break
case 3:w.cy=D.Sv
break
case 5:w.cy=D.Sr
break
case 6:w.cy=D.Ss
break
case 7:w.cy=D.xG
break
default:break}},
$S:34}
B.b0V.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d1A(w.iceGatheringState)},
$S:34}
B.b0W.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d4i(w.signalingState)},
$S:34}
B.b0X.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d3B(w.connectionState)},
$S:34}
B.b0Y.prototype={
$1(d){},
$S:34}
B.b0Z.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.clL(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
v=J.cG(w,new B.b0R(v),y.h)
u.$1(new B.WN(A.G(v,!0,v.$ti.i("aF.E")),x))}},
$S:27}
B.b0R.prototype={
$1(d){return new B.qe(d,d.id,this.a.as)},
$S:z+7}
B.b1_.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hm(d)),u=A.z(y.N,y.z)
for(x=v.ge3(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Z2(d.id,d.type,u))},
$S:1252}
B.b13.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hm(d)),u=J.dv(v)
if(u.ag(v,w))u.j(v,w,C.h.D(A.ie(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Ls(x)},
$S:z+8}
B.b12.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hm(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bx(j)
x=d.maxFramerate
x=x==null?o:A.bx(x)
w=d.minBitrate
w=w==null?o:A.bx(w)
v=d.numTemporalLayers
v=v==null?o:A.bx(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bx(t)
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
k=B.cDl(p.h(0,"priority"))
l=k==null?D.xH:k
this.a.push(new B.Lu(q,r,s,u,t,v,w,x,j,l,B.cDl(p.h(0,"networkPriority"))))},
$S:24}
B.b11.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bx(v)
u=d.parameters
u=u==null?s:A.Hm(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahC())},
$S:24}
B.b14.prototype={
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
x=$.cHD()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.chB.prototype={
$1(d){return J.hW(self.window.navigator.userAgent,A.bs(d,!1,!1))},
$S:6}
B.b1a.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.D)(w),++u)w[u].Y(0)
C.c.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.anp(t)
v=y.bU.c
w.push(A.ic(t,"canplay",new B.b16(x),!1,v))
w.push(A.ic(t,"resize",new B.b17(x),!1,v))
w.push(A.ic(t,"error",new B.b18(t),!1,v))
w.push(A.ic(t,"ended",new B.b19(),!1,v))
return t},
$S:174}
B.b16.prototype={
$1(d){this.a.ayG()},
$S:24}
B.b17.prototype={
$1(d){this.a.ayG()},
$S:24}
B.b18.prototype={
$1(d){var x,w,v=this.a.error
A.ri("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.Ny.h(0,A.aC(v,"code"))
x.toString
w=!J.t(A.aC(v,"message"),"")?A.aC(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oT(x,C.Nx.h(0,A.aC(v,"code")),w,null))},
$S:23}
B.b19.prototype={
$1(d){},
$S:24}
B.b1b.prototype={
$0(){},
$S:0}
B.b1d.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b1c.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.adX("RTCVideoRenderer-"+w.Q)
else w=A.T(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bf(A.T(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:454}
B.aPW.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iv(w.glD(w),new B.aPV(v),w.gu6())},
$S:0}
B.aPV.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aui()
x=x.b
x===$&&A.e()
x.an(0)},
$S:0}
B.bqa.prototype={
$1(d){},
$S:25}
B.aGQ.prototype={
$1(d){this.a.df(0,this.b)},
$S:27}
B.aGR.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i5(new B.Ne("Failed to connect WebSocket"))
else this.b.aoZ(1006,"error")},
$S:27}
B.aGS.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cC("data")
if(typeof x==="string")w.b=new B.MF(A.bH(x))
else if(typeof x==="object"&&A.cuM(y.m.a(x),"ArrayBuffer"))w.b=new B.I0(A.KA(y.R.a(x),0,null))
else throw A.m(A.aq("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bp())},
$S:23}
B.aGT.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.df(0,this.b)
this.b.aoZ(d.code,d.reason)},
$S:27}
B.aCY.prototype={
$1(d){var x=d.b,w=this.a
new A.dc(x,A.y(x).i("dc<1>")).dl(new B.aCV(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dc(x,A.y(x).i("dc<1>")).bI9(new B.aCW(d),new B.aCX(w,d))
w.f.dz(0)},
$S:z+10}
B.aCV.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MF
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.I0
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.Ip){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.an(0)}}},
$S:z+11}
B.aCW.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cn6())
s=A.ce(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.al0(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.al0(new Uint8Array(A.bI(u)))
break $label1$1}t=A.b7("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.ak(r) instanceof B.Nd))throw r}},
$S:18}
B.aCX.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A4(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ak(q) instanceof B.Nd))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aCZ.prototype={
$1(d){var x,w=d instanceof A.ZR?d:new B.alK(J.o(d)),v=this.a
v.f.i5(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hp(w)
v=v.a
v===$&&A.e()
v.an(0)},
$S:34};(function aliases(){var x=B.J0.prototype
x.aMS=x.an
x=B.a84.prototype
x.aQO=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1n.prototype,"gayy","ayz",2)
w(v,"gavF","N1",0)
w(v,"gavZ","aw_",1)
w(v,"ganL","VK",0)
w(v,"ganK","VJ",0)
w(v,"ganI","CF",0)
w(v,"ganJ","JR",0)
w(v,"ganN","VL",0)
w(v,"gaus","bgu",1)
x(v=B.ab8.prototype,"gblk","bll",6)
w(v,"gbjr","acM",1)
w(B.WO.prototype,"gdG","m",0)
w(B.WR.prototype,"gbeT","beU",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J0,B.aEu,B.Md,B.abs,B.b6j,B.ab8,B.af4,B.b0P,B.Uz,B.Kq,B.aWI,B.WL,B.WM,B.b15,B.aka,B.a27,B.ak9,B.BB,B.wq,B.Ne,B.alK,B.Lt,B.cmn,B.ahC,B.Lu,B.Ls,B.b10,B.EX,B.Z2,B.WN,B.WP])
v(B.YC,A.hf)
w(A.BO,[B.b7E,B.cgb,B.bmf,B.bme,B.bm4,B.bm2,B.bm5,B.bm6,B.bm1,B.blG,B.blJ,B.blL,B.blI,B.blM,B.blN,B.blH,B.blF,B.bm_,B.bm0,B.blX,B.blY,B.blB,B.bly,B.blz,B.blA,B.blE,B.blv,B.blw,B.blC,B.blD,B.blS,B.blT,B.blU,B.blV,B.b6k,B.aI_,B.aWK,B.aWL,B.b1b,B.b1d,B.aPW,B.aPV,B.aCX])
w(A.rC,[B.b7F,B.cgc,B.aEw,B.bm3,B.bm7,B.bm8,B.bm9,B.blK,B.blO,B.blP,B.blQ,B.bmb,B.bmc,B.blZ,B.bma,B.blx,B.blR,B.blW,B.cgH,B.b6l,B.b6m,B.b6n,B.aHZ,B.chr,B.aWY,B.aWZ,B.aWV,B.aWW,B.aWX,B.aWM,B.b0S,B.b0T,B.b0U,B.b0V,B.b0W,B.b0X,B.b0Y,B.b0Z,B.b0R,B.b13,B.b12,B.b11,B.b14,B.chB,B.b1a,B.b16,B.b17,B.b18,B.b19,B.bqa,B.aGQ,B.aGR,B.aGS,B.aGT,B.aCY,B.aCV,B.aCW,B.aCZ])
w(A.a1,[B.xZ,B.OJ,B.WQ])
w(A.a3,[B.a1n,B.a84,B.WR])
w(A.Rw,[B.bmd,B.c0d,B.aWJ,B.b1_,B.b1c])
w(A.a0,[B.aof,B.a05,B.Aw])
v(B.atw,B.a84)
v(B.b0Q,B.b0P)
v(B.qe,B.Uz)
v(B.afz,B.Kq)
v(B.Uy,B.aWI)
v(B.ahB,B.WL)
v(B.ahD,B.WM)
v(B.cmo,B.b15)
v(B.WO,A.dN)
w(B.aka,[B.adJ,B.aCU])
w(B.wq,[B.MF,B.I0,B.Ip])
v(B.Nd,B.Ne)
v(B.az_,B.J0)
w(A.aq_,[B.zx,B.WK,B.zv,B.p_,B.ahE,B.zw])
x(B.a84,A.ev)})()
A.ayz(b.typeUniverse,JSON.parse('{"J0":{"eL":["1"]},"YC":{"hf":["1","2"],"hf.S":"1","hf.T":"2"},"OJ":{"a1":[],"n":[]},"xZ":{"a1":[],"n":[]},"a1n":{"a3":["xZ"]},"aof":{"a0":[],"n":[]},"a05":{"a0":[],"n":[]},"Aw":{"a0":[],"n":[]},"atw":{"a3":["OJ"]},"qe":{"Uz":[]},"afz":{"Kq":[]},"ahB":{"WL":[]},"ahD":{"WM":[]},"WO":{"dN":["WP"],"b_":[]},"WQ":{"a1":[],"n":[]},"WR":{"a3":["WQ"]},"a27":{"eL":["1"]},"BB":{"cn5":[]},"MF":{"wq":[]},"I0":{"wq":[]},"Ip":{"wq":[]},"Ne":{"bJ":[]},"Nd":{"bJ":[]},"az_":{"eL":["@"]},"alK":{"bJ":[]}}'))
A.czo(b.typeUniverse,JSON.parse('{"J0":1,"a27":1,"aka":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("BB"),L:x("bJ"),_:x("aw<@>"),x:x("aw<~>"),T:x("B<at<p,K>>"),t:x("B<at<p,@>>"),Q:x("B<Kq>"),B:x("B<ahC>"),O:x("B<Lu>"),o:x("B<Z2>"),d:x("B<kg<@>>"),s:x("B<p>"),p:x("B<n>"),r:x("B<ah?>"),m:x("aJ"),M:x("Uf<ah?,ah?>"),l:x("I<aJ>"),F:x("I<at<p,@>>"),J:x("I<Z2>"),j:x("I<@>"),I:x("I<x>"),P:x("at<p,@>"),f:x("at<@,@>"),E:x("Uz"),G:x("Kq"),h:x("qe"),R:x("t1"),a:x("bW"),K:x("ah"),W:x("Ls"),Y:x("WL"),e:x("WM"),v:x("EX"),Z:x("ak9<ah?>"),N:x("p"),i:x("tJ"),k:x("fZ"),D:x("wq"),U:x("a7<p>"),g:x("dp<Md>"),n:x("dp<~>"),V:x("bt<BB>"),u:x("bt<@>"),w:x("bt<~>"),bU:x("a1u<aJ>"),C:x("r4<aJ>"),cF:x("aM<BB>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GX"),y:x("K"),z:x("@"),S:x("x"),A:x("aJ?"),cO:x("at<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ty=new A.Y(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.C)
D.ahk=new B.abs(C.bi)
D.an1=new A.R(8,20,8,20)
D.at1=new A.ds(1,C.aS,C.yw,null)
D.Ej=new A.a9(57639,"MaterialIcons",null,!1)
D.awj=new A.a9(58337,"MaterialIcons",null,!1)
D.awk=new A.a9(58341,"MaterialIcons",null,!1)
D.awu=new A.a9(58721,"MaterialIcons",null,!0)
D.awz=new A.a9(58888,"MaterialIcons",null,!1)
D.awB=new A.a9(59048,"MaterialIcons",null,!1)
D.awC=new A.a9(59049,"MaterialIcons",null,!1)
D.ayQ=new A.ax(C.v9,null,C.f,null,null)
D.ayP=new A.ax(C.v9,28,C.f,null,null)
D.awK=new A.a9(61044,"MaterialIcons",null,!1)
D.az7=new A.ax(D.awK,null,C.f,null,null)
D.Ey=new A.a9(58923,"MaterialIcons",null,!1)
D.az9=new A.ax(D.Ey,null,C.f,null,null)
D.az8=new A.ax(D.Ey,20,C.f,null,null)
D.aNB=A.a(x([1,2,4,8,16]),A.aB("B<x>"))
D.HV=A.a(x([]),y.Q)
D.NX=new A.fX("FlutterWebRTC.Method",C.bB,null)
D.bbg=new B.p_(0,"RTCIceConnectionStateNew")
D.bbh=new B.p_(1,"RTCIceConnectionStateChecking")
D.bbi=new B.p_(2,"RTCIceConnectionStateCompleted")
D.bbj=new B.p_(3,"RTCIceConnectionStateConnected")
D.bbk=new B.p_(4,"RTCIceConnectionStateCount")
D.So=new B.p_(5,"RTCIceConnectionStateFailed")
D.bbl=new B.p_(6,"RTCIceConnectionStateDisconnected")
D.Sp=new B.p_(7,"RTCIceConnectionStateClosed")
D.Sq=new B.WK(0,"RTCIceGatheringStateNew")
D.bbm=new B.WK(1,"RTCIceGatheringStateGathering")
D.bbn=new B.WK(2,"RTCIceGatheringStateComplete")
D.xG=new B.zv(0,"RTCPeerConnectionStateClosed")
D.Sr=new B.zv(1,"RTCPeerConnectionStateFailed")
D.Ss=new B.zv(2,"RTCPeerConnectionStateDisconnected")
D.St=new B.zv(3,"RTCPeerConnectionStateNew")
D.Su=new B.zv(4,"RTCPeerConnectionStateConnecting")
D.Sv=new B.zv(5,"RTCPeerConnectionStateConnected")
D.Sw=new B.zw(0,"veryLow")
D.xH=new B.zw(1,"low")
D.Sx=new B.zw(2,"medium")
D.Sy=new B.zw(3,"high")
D.bbo=new B.zx(0,"RTCSignalingStateStable")
D.bbp=new B.zx(1,"RTCSignalingStateHaveLocalOffer")
D.bbq=new B.zx(2,"RTCSignalingStateHaveRemoteOffer")
D.bbr=new B.zx(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbs=new B.zx(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Sz=new B.zx(5,"RTCSignalingStateClosed")
D.bbt=new B.WP(0,0,0)
D.xI=new B.ahE(0,"RTCVideoViewObjectFitContain")
D.SA=new B.ahE(1,"RTCVideoViewObjectFitCover")
D.z_=new A.C(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkf=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cos=null
$.cyb=!1
$.cwq=1
$.d4K=A.X(["very-low",D.Sw,"low",D.xH,"medium",D.Sx,"high",D.Sy],y.N,A.aB("zw"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d8G","aCf",()=>new B.b0Q())
x($,"d6I","cpS",()=>C.d.q(A.aC(A.aC(A.aC(A.cpv(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"de3","cHD",()=>A.X([D.Sw,"very-low",D.xH,"low",D.Sx,"medium",D.Sy,"high"],A.aB("zw"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"bPXRpMx9427r8nf2i++kLulwdKY=");