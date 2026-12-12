((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J1:function J1(){},YC:function YC(d){this.$ti=d},b7A:function b7A(d){this.a=d},b7B:function b7B(d,e){this.a=d
this.b=e},
cBM(d){var x
B.cfg()
if(d.length===0)return
x=A.ca(new B.cg7(d))
self.window.addEventListener("beforeunload",x)
$.cok=new B.cg6(x)},
cfg(){var x=$.cok
if(x!=null)x.$0()
$.cok=null},
cg7:function cg7(d){this.a=d},
cg6:function cg6(d){this.a=d},
aEu(d){var x,w,v=new B.aEv(),u=J.R(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.ae(u.h(d,"appele_id"))
A.ae(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEt(t,x,w)},
cms(d){var x,w,v,u=J.R(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.iB(t,y.N,y.z):C.aI
if(u.h(d,"cree_le")!=null)A.br(J.o(u.h(d,"cree_le")))
return new B.Md(s,x,w,v)},
cKi(d){var x,w,v,u,t,s,r=J.R(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahl
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.iB(s,u,t))}return new B.abt(x)},
cCL(d){var x=J.R(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o4(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.auU(w,v)},
d_s(d){var x,w,v=J.R(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.auZ(u,A.hr(w)?w:null,v)},
aEt:function aEt(d,e,f){this.a=d
this.c=e
this.w=f},
aEv:function aEv(){},
Md:function Md(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abt:function abt(d){this.a=d},
aBC(d){return B.d0x(d)},
d0x(d){var x=0,w=A.l(y.y),v
var $async$aBC=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBC,w)},
ctl(d,e,f,g,h,i,j,k,l,m){return new B.xX(f,m,h,l,i,d,j,k,e,g,null)},
cyt(d,e,f,g,h,i,j,k,l,m,n){return new B.aog(e,g,f,d,n,k,j,i,h,l,m,null)},
cAy(d,e){var x=null
return new A.J(C.ox,A.d(d.toUpperCase(),x,2,C.S,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
xX:function xX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1q:function a1q(d,e){var _=this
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
bme:function bme(d){this.a=d},
bmd:function bmd(){},
bm2:function bm2(d){this.a=d},
bm3:function bm3(d){this.a=d},
bm1:function bm1(d){this.a=d},
bm4:function bm4(d){this.a=d},
bm5:function bm5(){},
bm6:function bm6(d){this.a=d},
bm0:function bm0(d,e){this.a=d
this.b=e},
bm7:function bm7(){},
bm8:function bm8(d){this.a=d},
blF:function blF(d){this.a=d},
blI:function blI(d){this.a=d},
blJ:function blJ(d){this.a=d},
blK:function blK(d){this.a=d},
blH:function blH(d){this.a=d},
blL:function blL(d){this.a=d},
blM:function blM(d){this.a=d},
blN:function blN(d){this.a=d},
blG:function blG(d,e){this.a=d
this.b=e},
blO:function blO(){},
blP:function blP(d){this.a=d},
bma:function bma(d){this.a=d},
bmb:function bmb(d){this.a=d},
blE:function blE(d){this.a=d},
blZ:function blZ(d){this.a=d},
bm_:function bm_(d){this.a=d},
blW:function blW(d,e){this.a=d
this.b=e},
blX:function blX(d){this.a=d},
blY:function blY(d){this.a=d},
bm9:function bm9(){},
blA:function blA(d,e){this.a=d
this.b=e},
blx:function blx(d,e){this.a=d
this.b=e},
bly:function bly(d){this.a=d},
blz:function blz(d,e){this.a=d
this.b=e},
blD:function blD(d){this.a=d},
blw:function blw(d){this.a=d},
blu:function blu(d){this.a=d},
blv:function blv(d,e){this.a=d
this.b=e},
blB:function blB(){},
blC:function blC(){},
blR:function blR(d){this.a=d},
blS:function blS(d){this.a=d},
blT:function blT(d){this.a=d},
blU:function blU(d){this.a=d},
blQ:function blQ(d){this.a=d},
blV:function blV(d){this.a=d},
bmc:function bmc(d){this.a=d},
aog:function aog(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a07:function a07(d,e){this.c=d
this.a=e},
Av:function Av(d,e,f,g,h,i){var _=this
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
atx:function atx(d,e){var _=this
_.d=$
_.dk$=d
_.b1$=e
_.c=_.a=null},
c0c:function c0c(d,e){this.a=d
this.b=e},
a87:function a87(){},
d40(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.d.bk(j,"video/"))m=C.d.bF(j,6)}else if(l==="outbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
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
cBX(d){var x=new B.cgC(),w=J.R(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ak(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cgC:function cgC(){},
b6f:function b6f(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6h:function b6h(d){this.a=d},
b6i:function b6i(d){this.a=d},
b6j:function b6j(d){this.a=d},
b6g:function b6g(d){this.a=d},
ab9:function ab9(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aHY:function aHY(d){this.a=d},
aHZ:function aHZ(d){this.a=d},
cCc(d){var x=y.U,w=A.G(new A.a8(A.a(d.split(" "),y.s),new B.chm(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gR(w),0).toUpperCase()
return(J.q(C.c.gR(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
chm:function chm(){},
af6:function af6(){this.a=null},
b0M:function b0M(){},
qd:function qd(d,e,f){this.e=d
this.a=e
this.b=f},
aWW:function aWW(d){this.a=d},
aWX:function aWX(d){this.a=d},
clD(d){var x=new B.afB(d)
x.aSg(d)
return x},
afB:function afB(d){this.d=d
this.c=null},
aWT:function aWT(d){this.a=d},
aWU:function aWU(d){this.a=d},
aWV:function aWV(d){this.a=d},
Uz:function Uz(){},
aWI:function aWI(){},
aWJ:function aWJ(){},
aWK:function aWK(d){this.a=d},
aWH:function aWH(d){this.a=d},
cPR(d,e){var x=y.N
x=new B.ahD(d,e,A.z(x,y.E),A.z(x,y.z))
x.aSq(d,e)
return x},
ahD:function ahD(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b0O:function b0O(d){this.a=d},
b0P:function b0P(d){this.a=d},
b0Q:function b0Q(d){this.a=d},
b0R:function b0R(d){this.a=d},
b0S:function b0S(d){this.a=d},
b0T:function b0T(d){this.a=d},
b0U:function b0U(d){this.a=d},
b0V:function b0V(d){this.a=d},
b0N:function b0N(d){this.a=d},
b0W:function b0W(d){this.a=d},
cPU(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>"))
x=J.cG(x,new B.b1_(),y.W)
return A.G(x,!0,x.$ti.i("aF.E"))},
cPT(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b0Z(w))
return w},
cPS(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b0Y(w))
return w},
b1_:function b1_(){},
b0Z:function b0Z(d){this.a=d},
b0Y:function b0Y(d){this.a=d},
ahF:function ahF(d){this.a=d},
b10:function b10(){},
cmg:function cmg(d){this.a=d},
d23(){return C.c.ky(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.chw())!==-1},
chw:function chw(){},
cwf(){var x=A.a([],y.d),w=$.cwg
$.cwg=w+1
return new B.WO(w,x,D.bbu,$.ag())},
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
b16:function b16(d){this.a=d},
b12:function b12(d){this.a=d},
b13:function b13(d){this.a=d},
b14:function b14(d){this.a=d},
b15:function b15(){},
cmh(d,e,f){return new B.WQ(d,f,e,null)},
WQ:function WQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WR:function WR(){this.c=this.a=null},
b17:function b17(){},
b19:function b19(d){this.a=d},
b18:function b18(d){this.a=d},
cu1(d,e,f,g){var x,w={}
w.a=d
x=new B.adK(g.i("adK<0>"))
x.aRX(e,f,w,g)
return x},
adK:function adK(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aPV:function aPV(d,e){this.a=d
this.b=e},
aPU:function aPU(d){this.a=d},
a2a:function a2a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bq9:function bq9(){},
akb:function akb(d){this.b=this.a=$
this.$ti=d},
akc:function akc(){},
ckh(d,e){return B.cJi(d,e)},
cJi(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$ckh=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4r("ws")&&!d.a4r("wss"))throw A.m(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BB(r,A.is(null,null,null,!1,y.D))
u=new A.aM($.aP,y.cF)
p=new A.bt(u,y.V)
if(J.t(r.readyState,1))p.df(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i5(new B.Ne("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r2(r,"open",!1,y.C).gR(0).bm(0,new B.aGP(p,q),y.H)
t=y.C
s=y.H
new A.r2(r,"error",!1,t).gR(0).bm(0,new B.aGQ(p,q),s)
A.ia(r,"message",new B.aGR(q),!1,y.m)
new A.r2(r,"close",!1,t).gR(0).bm(0,new B.aGS(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ckh,w)},
BB:function BB(d,e){this.a=d
this.b=e},
aGP:function aGP(d,e){this.a=d
this.b=e},
aGQ:function aGQ(d,e){this.a=d
this.b=e},
aGR:function aGR(d){this.a=d},
aGS:function aGS(d,e){this.a=d
this.b=e},
cmZ(){return new B.Nd("Connection Closed")},
wo:function wo(){},
MF:function MF(d){this.a=d},
I1:function I1(d){this.a=d},
Iq:function Iq(d,e){this.a=d
this.b=e},
Ne:function Ne(d){this.a=d},
Nd:function Nd(d){this.a=d},
cIC(d){var x=null,w=$.aP,v=new B.akb(y.Z),u=y.X,t=A.is(x,x,x,!0,u),s=A.is(x,x,x,!0,u)
v.a=B.cu1(new A.dc(s,A.y(s).i("dc<1>")),new A.Pf(t),!0,u)
v.b=B.cu1(new A.dc(t,A.y(t).i("dc<1>")),new A.Pf(s),!1,u)
v=new B.aCT(new A.bt(new A.aM(w,y.d4),y.w),v)
v.aRH(d)
return v},
aCT:function aCT(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aCX:function aCX(d){this.a=d},
aCU:function aCU(d){this.a=d},
aCV:function aCV(d){this.a=d},
aCW:function aCW(d,e){this.a=d
this.b=e},
aCY:function aCY(d){this.a=d},
az0:function az0(d,e){this.b=d
this.a=e},
alL:function alL(d){this.a=d},
d1A(d){switch(d){case"new":return D.bbh
case"checking":return D.bbi
case"connected":return D.bbk
case"completed":return D.bbj
case"failed":return D.Sm
case"disconnected":return D.bbm
case"closed":return D.Sn
case"count":return D.bbl}return D.Sn},
d1B(d){switch(d){case"new":return D.So
case"gathering":return D.bbn
case"complete":return D.bbo}return D.So},
d4j(d){switch(d){case"stable":return D.bbp
case"have-local-offer":return D.bbq
case"have-local-pranswer":return D.bbs
case"have-remote-offer":return D.bbr
case"have-remote-pranswer":return D.bbt
case"closed":return D.Sx}return D.Sx},
d3D(d){switch(d){case"new":return D.Sr
case"connecting":return D.Ss
case"connected":return D.St
case"closed":return D.xG
case"disconnected":return D.Sq
case"failed":return D.Sp}return D.xG},
cDe(d){if(d==null)return null
return $.d4L.h(0,d)},
zv:function zv(d,e){this.a=d
this.b=e},
WK:function WK(d,e){this.a=d
this.b=e},
zt:function zt(d,e){this.a=d
this.b=e},
oX:function oX(d,e){this.a=d
this.b=e},
ahG:function ahG(d,e){this.a=d
this.b=e},
zu:function zu(d,e){this.a=d
this.b=e},
b0L:function b0L(){},
UA:function UA(){},
Kr:function Kr(){},
aWG:function aWG(){},
Lt:function Lt(d,e,f){this.a=d
this.b=e
this.c=f},
WL:function WL(){},
cmf:function cmf(){},
ahE:function ahE(){},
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
b0X:function b0X(d){this.d=d},
WM:function WM(){},
b11:function b11(){},
EZ:function EZ(d,e){this.a=d
this.b=e},
Z2:function Z2(d,e,f){this.a=d
this.b=e
this.d=f},
WN:function WN(d,e){this.b=d
this.c=e},
WP:function WP(d,e,f){this.a=d
this.b=e
this.c=f},
coJ(){var x=0,w=A.l(y.H),v
var $async$coJ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$coJ,w)},
clg(d){var x=0,w=A.l(y.y)
var $async$clg=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$clg,w)},
afW(d){var x=0,w=A.l(y.H),v
var $async$afW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bcg("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$afW)
case 2:return A.j(null,w)}})
return A.k($async$afW,w)},
aYP(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aYP=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.iB(y.f.a(A.Hn(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0g(0,u),$async$aYP)
case 5:case 4:v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aYP,w)},
bcg(d,e,f,g){return B.cTl(d,e,f,g,f.i("0?"))},
cTl(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcg=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcf(),$async$bcg)
case 3:v=D.NU.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcg,w)},
bcf(){var x=0,w=A.l(y.H),v,u
var $async$bcf=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cy2?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.NU.cj("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bcf)
case 4:$.cy2=!0
case 3:return A.j(null,w)}})
return A.k($async$bcf,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.J1.prototype={
F(d,e){this.a.F(0,e)},
eb(d,e){this.a.eb(d,e)},
an(d){return this.a.an(0)},
$ieL:1}
B.YC.prototype={
ih(d){var x=A.cC("subscription"),w=A.is(new B.b7A(x),null,null,!0,this.$ti.y[1])
x.b=d.iv(new B.b7B(this,w),w.gpI(w),w.gu4())
return new A.dc(w,A.y(w).i("dc<1>"))}}
B.aEt.prototype={}
B.Md.prototype={}
B.abt.prototype={}
B.xX.prototype={
O(){return new B.a1q(A.b2(y.N),C.a0)}}
B.a1q.prototype={
V(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b6f(B.cwf(),B.cwf())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.ab9(new A.dn(o,o,y.g),new A.dn(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bme(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.af6()
u=w.x
if(u!=null){t=$.jR()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jR()
t=p.r
s=w.e
q=w.d
u.bBq(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Vy()
return}if(x.f)p.WT()
p.tt()},
WT(){var x=0,w=A.l(y.H),v,u=this,t
var $async$WT=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.uJ("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$WT)
case 3:case 1:return A.j(v,w)}})
return A.k($async$WT,w)},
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
w=$.jR()
if(!(w.r&&w.a===x.r&&!x.y)){B.cfg()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.Q1()}x.a5()},
Vy(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Vy=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.gxd()
o=$.jR()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.ql(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aD(o,0,!1).ei(m)}B.cBM(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$Vy)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.cms(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mx(A.b("Appel termin\xe9"))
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
break}n.f=new B.bm2(s)
n.r=new B.bm3(s)
n.w=new B.bm4(s)
s.z=!0
if(o)s.k(new B.bm5())
s.dx=A.hM(C.cf,new B.bm6(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).dl(s.gays())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).dl(new B.bm7())
s.cy=A.hM(C.ec,new B.bm8(s))
s.yM()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Vy,w)},
b0U(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dj(C.ed,new B.blF(this))},
tt(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tt=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tt)
case 10:r=e
j=s.r=B.aEu(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.c(i.Gy(j.c),$async$tt)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jR()
i.bB3(j)
B.cBM(s.r)
if(s.a.f)i.a1U()
q=B.aEu(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mx(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.gxd()
g="ice"
s.a.toString
j=$.ao()
p=j.a2W()
o=s.M5()
x=12
return A.c(p,$async$tt)
case 12:n=e
m=B.cKi(n)
x=15
return A.c(o,$async$tt)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.blI(s))
x=16
return A.c(A.fm(C.oj,null,y.z),$async$tt)
case 16:if(s.c==null){x=1
break}s.mx(null)
x=1
break
case 14:s.b0U()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xm(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tt)
case 17:j.f=new B.blJ(s)
j.r=new B.blK(s)
j.w=new B.blL(s)
if(s.c==null){x=1
break}s.k(new B.blM(s))
i.bIE()
s.dx=A.hM(C.cf,new B.blN(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).dl(s.gays())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).dl(new B.blO())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ao()
j.a1h(C.d.ja("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hM(C.ec,new B.blP(s))
s.yM()
u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
if(s.c==null){x=1
break}A.rh().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aGW(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cN?k.a:s.bcX(g)
j.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
s.mx(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tt,w)},
bcX(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
M5(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$M5=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9l(),$async$M5)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HB(!1),$async$M5)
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
return A.k($async$M5,w)},
a9l(){var x=0,w=A.l(y.y),v,u=this
var $async$a9l=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBC(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9l,w)},
yM(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yM=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$yM)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.ayt(B.cms(q))}u=2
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
return A.k($async$yM,w)},
ayt(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Nb(d)
break
case"reponse":if(!t.a.f)return
v=B.cCL(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0f(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bm(0,new B.bma(t),y.a).h6(new B.bmb(t))
break
case"candidat_ice":u=B.d_s(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a06(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Ky()
break
case"refuse":t.mx(A.b("Appel refus\xe9"))
break
case"annule":t.mx(A.b("Appel annul\xe9"))
break
case"termine":t.mx(A.b("Appel termin\xe9"))
break}},
Ky(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Ky=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r3(),$async$Ky)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.blE(s))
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
return A.c(q.FW(),$async$Ky)
case 14:r=e
if(s.c!=null&&!s.y)s.Xb("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Ky,w)},
Nb(d){return this.bm9(d)},
bm9(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Nb=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cCL(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r3(),$async$Nb)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.blZ(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bm_(s))
$.jR().aEN("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.FX(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Nb)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Zm()
s.Xb("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nb,w)},
Zm(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Zm=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.de()
u.k(new B.blW(u,!1))
t=$.jR()
t.bL6()
s=u.Q
t.ai8(u.as,s)
B.coJ()
case 1:return A.j(v,w)}})
return A.k($async$Zm,w)},
yG(d,e,f){return this.b2W(d,e,f)},
Xb(d,e){return this.yG(d,e,!0)},
b2W(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yG=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.c(s.aCC(t.r,e,d),$async$yG)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yG,w)},
N_(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$N_=A.h(function(d,e){if(d===1){t=e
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
q=$.ao()
x=9
return A.c(q.QA(r,"termine"),$async$N_)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cfg()
$.jR().Tg()
r=s.c
if(r!=null)A.O(r,!1).bu()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$N_,w)},
avW(){var x=this
if(!x.x||x.y)return
$.jR().bMX()
x.k(new B.blX(x))
$.aU.aR$.push(new B.blY(x))},
mx(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.de()
x=v.r
if(x.length!==0){v.a.toString
w=$.ao()
w.QA(x,"termine").h6(new B.bm9())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.Q(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.r,u,u,u,u,u,u,u,u,u))
B.cfg()
$.jR().Tg()
x=v.c
if(x!=null)A.O(x,!1).bu()},
VI(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VI=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8n(u),$async$VI)
case 2:if(v.c!=null)v.k(new B.blA(v,u))
$.jR().ai8(v.as,u)
return A.j(null,w)}})
return A.k($async$VI,w)},
VH(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VH=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Vz(!v.as),$async$VH)
case 2:u=$.jR()
t=v.Q
u.ai8(v.as,t)
return A.j(null,w)}})
return A.k($async$VH,w)},
Vz(d){return this.aUw(d)},
aUw(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Vz=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.IT(d),$async$Vz)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ak(o)
A.rh().$1("Appel : haut-parleur impossible : "+A.aGW(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.blx(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$Vz,w)},
CC(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CC=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fb(),$async$CC)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Ut(!0),$async$CC)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bly(u))
$.jR().aEM(!0)
u.Xb("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Ut(q),$async$CC)
case 7:if(u.c!=null)u.k(new B.blz(u,q))
$.jR().aEM(q)
case 1:return A.j(v,w)}})
return A.k($async$CC,w)},
JP(){var x=0,w=A.l(y.H),v=this,u
var $async$JP=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0p(),$async$JP)
case 2:return A.j(null,w)}})
return A.k($async$JP,w)},
axB(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jR()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b4(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b4(C.e.l(C.e.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
VJ(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$VJ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fb(),$async$VJ)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.blD(u))
$.jR().aEN("video")
u.Xb("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$VJ,w)},
Jt(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$Jt=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.UQ(),$async$Jt)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c6(s)?A.b("Statistiques indisponibles pour cet appel."):B.cBX(s)
t=u.c
t.toString
x=4
return A.c(A.bF(null,null,!0,null,new B.blw(r),t,null,!0,y.H),$async$Jt)
case 4:case 1:return A.j(v,w)}})
return A.k($async$Jt,w)},
JS(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$JS=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fi(),$async$JS)
case 5:if(u.c!=null)u.k(new B.blB())
x=1
break
case 4:x=6
return A.c(t.B9(),$async$JS)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.blC())
case 1:return A.j(v,w)}})
return A.k($async$JS,w)},
bgn(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az9,u,u,new B.blR(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d_,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.awz:D.awu,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.blS(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d_,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az7,u,u,new B.blT(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d_,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayQ,u,u,new B.blU(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d_,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dL(D.ty,new B.blV(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.ql(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dZ(p,B.cmh(o.e,!1,D.Sy),C.u,!1,p,q.ganH(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b1)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bh(A.A(A.a([new B.OJ(x,v,u,56,p),C.W,B.cAy(x,22),C.v,A.d(q.axB(),p,p,p,p,p,D.yY,p,p,p)],y.p),C.n,C.j,C.I),p,p)}x=A.a([A.zo(0,x)],y.p)
if(q.ch)x.push(A.eR(p,A.iH(A.N(12),B.cmh(o.d,!0,D.Sy),C.aO),160,p,p,16,16,110))
if(q.ch)x.push(A.eR(p,new A.af(36,36,A.aE(!1,D.az8,C.l,p,C.q,p,p,p,p,q.ganH(),p,A.cq(C.ahi,p,p,p,p,C.T,C.cA,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eR(p,new B.a07(q.gavV(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eR(24,B.cyt(q.ay,!0,v,o,q.ganL(),q.ganG(),q.ganI(),q.ganJ(),q.gaup(),q.gavB(),!0),p,p,0,0,p,p))
x=A.eg(C.bm,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eR(p,A.ql(B.cmh(o.e,!1,D.xI),0),1,p,0,p,0,1))
if(q.x)v.push(A.eR(p,new B.a07(q.gavV(),p),p,p,16,p,16,p))
o=B.cAy(q.a.e,24)
u=A.d(q.axB(),p,p,p,p,p,D.yY,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.W(A.bh(new B.OJ(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.W,o,C.v,new A.J(C.ox,u,p),t,B.cyt(q.ay,!1,r,s,q.ganL(),q.ganG(),q.ganI(),q.ganJ(),q.gaup(),q.gavB(),q.x),C.W],x),C.n,C.j,C.k))
v=A.eg(C.bm,v,C.m,C.bk,p)
o=v}return A.EP(w,A.dB(p,C.i,A.ef(!0,o,C.T,!0),p,p,p),new B.bmc(q),y.K)}}
B.aog.prototype={
v(d){var x,w,v=this,u=null,t=A.N(28),s=A.W(new B.Av(C.vc,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awB:D.awC,q=A.b("Appel vid\xe9o")
r=A.W(new B.Av(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awk:D.awj
w=y.p
q=A.U(A.a([s,r,A.W(new B.Av(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.j,C.k,u,u)
x=A.b("Plus")
return A.T(u,A.A(A.a([q,C.W,A.U(A.a([A.W(new B.Av(C.El,!1,x,v.r?v.Q:u,u,u),1),A.W(new B.Av(D.Eg,!1,A.b("Terminer"),v.as,C.bR,u),1),D.at2],w),C.n,u,C.j,C.k,u,u)],w),C.n,C.j,C.I),C.l,u,u,new A.Z(D.ty,u,u,t,u,u,C.z),u,u,u,C.ov,D.an2,u,u,u)}}
B.a07.prototype={
v(d){var x=null
return A.A(A.a([new A.af(48,48,A.aE(!1,D.ayP,C.l,x,C.q,x,x,x,x,this.c,x,A.cq(C.i_,x,x,x,x,C.T,C.cA,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Ww,x,x,x)],y.p),C.n,C.j,C.I)}}
B.Av.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.i_
if(!r)x=C.f
else x=u.d?C.i:C.f
r=u.f
w=r==null?0.4:1
v=A.cq(s,t,t,t,t,C.T,C.cA,t,t)
return A.ql(A.A(A.a([new A.af(72,72,A.aE(!1,A.ax(u.c,x,t,t,30),C.l,t,C.q,t,t,t,t,r,t,v),t),C.v,A.d(u.e,t,t,t,t,t,D.bkh,C.a1,t,t)],y.p),C.n,C.j,C.I),w)}}
B.OJ.prototype={
O(){return new B.atx(null,null)}}
B.atx.prototype={
V(){var x,w=this
w.a_()
x=A.cy(null,A.cT(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.SX(0,!0)
w.d!==$&&A.aN()
w.d=x},
aT(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cT(0,0,x?1100:2400,0)
w.SX(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aQM()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iG(v,x,v,v,t):A.iG(C.p,v,A.d(B.cCc(u.c),v,v,v,v,v,A.r(v,v,C.i,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.af(r,r,A.hF(q,new B.c0c(w,s),u),v)}}
B.a87.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a5()},
bP(){this.cq()
this.cd()
this.en()}}
B.b6f.prototype={
HB(d){return this.bKO(!1)},
bKO(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HB=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iL(0),$async$HB)
case 3:$.aCe()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Uz().BH(0,A.X(["audio",r,"video",!1],s,y.z)),$async$HB)
case 4:q=f
u.b=q
t.sBV(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HB,w)},
xm(d,e){return this.bLF(d,!1)},
bLF(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xm=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iL(0),$async$xm)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HB(!1),$async$xm)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aCe().ag7(d,A.z(y.N,y.z)),$async$xm)
case 6:t=v.a=g
s=u.IG(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a03(0,p,u),$async$xm)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.E9(),$async$xm)
case 11:t.e=new B.b6h(v)
t.Q=new B.b6i(v)
t.d=new B.b6j(v)
return A.j(null,w)}})
return A.k($async$xm,w)},
b0F(d){var x,w,v,u=this
u.c=d
x=d.ql(0)
w=x.length!==0?C.c.gR(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBV(0,d)
u.JH()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBV(0,d)
v=u.r
if(v!=null)v.$0()}}},
JH(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$JH=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.TY(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aYP(n,s),$async$JH)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ak(l)
A.rh().$1("Appel : volume distant impossible : "+A.aGW(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$JH,w)},
E9(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$E9=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cPU(o)
m=B.cPT(o)
B.cPS(o)
r=new B.b0X(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.IX(r),$async$E9)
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
return A.k($async$E9,w)},
FW(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FW=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1x(0),$async$FW)
case 3:t=e
x=4
return A.c(s.IV(0,t),$async$FW)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FW,w)},
FX(d){return this.bAe(d)},
bAe(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FX=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.IY(0,new B.EZ(d.h(0,"sdp"),d.h(0,"type"))),$async$FX)
case 3:x=4
return A.c(s.a1t(0),$async$FX)
case 4:t=f
x=5
return A.c(s.IV(0,t),$async$FX)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FX,w)},
a0f(d){return this.bvH(d)},
bvH(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0f=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.IY(0,new B.EZ(d.h(0,"sdp"),d.h(0,"type"))),$async$a0f)
case 2:return A.j(null,w)}})
return A.k($async$a0f,w)},
a06(d){return this.bvm(d)},
bvm(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a06=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a_Y(new B.Lt(A.ae(d.h(0,"candidate")),A.ae(d.h(0,"sdpMid")),A.e6(d.h(0,"sdpMLineIndex")))),$async$a06)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a06,w)},
a8n(d){return this.aKG(d)},
aKG(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8n=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.TY(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8n,w)},
IT(d){return this.aKu(d)},
aKu(d){var x=0,w=A.l(y.H),v=this
var $async$IT=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.afW(d),$async$IT)
case 2:v.CW=d
x=3
return A.c(v.JH(),$async$IT)
case 3:return A.j(null,w)}})
return A.k($async$IT,w)},
Ut(d){return this.aKl(d)},
aKl(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$Ut=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.ql(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$Ut,w)},
a0p(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0p=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.ql(0)
if(s==null)s=D.HS
if(s.length===0){x=1
break}x=3
return A.c(B.clg(C.c.gR(s)),$async$a0p)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0p,w)},
r3(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r3=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.ql(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCe()
m=y.N
l=y.S
x=7
return A.c(new B.Uz().BH(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r3)
case 7:r=a2
q=J.cr9(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fs(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dS(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cJ(m,y.H),$async$r3)
case 8:s.d.sBV(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cHP(e,p,m),$async$r3)
case 9:o=a2
s.as=o
x=10
return A.c(s.E9(),$async$r3)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cr8(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9q(n)
if(!i.b(g)){f=new A.aM($.aP,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r3)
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
return A.k($async$r3,w)},
Fb(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fb=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r3(),$async$Fb)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.FW(),$async$Fb)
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
return A.k($async$Fb,w)},
B9(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$B9=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cn()===C.b9){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aCe()
x=7
return A.c(new B.Uz().It(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$B9)
case 7:q=a3
p=J.cr9(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fs(p)
l=s.b
k=l==null?null:l.ql(0)
n=k==null?D.HS:k
s.ax=J.az(n)!==0?J.fs(n):null
x=8
return A.c(r.a6B(o),$async$B9)
case 8:s.at=q
s.ay=!0
s.d.sBV(0,q)
x=9
return A.c(s.E9(),$async$B9)
case 9:o.c=new B.b6g(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cr8(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9q(m)
if(!g.b(e)){d=new A.aM($.aP,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$B9)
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
return A.k($async$B9,w)},
Fi(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fi=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6B(q),$async$Fi)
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
o=o==null?null:o.IG(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9q(p)
if(!k.b(i)){h=new A.aM($.aP,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fi)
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
s.d.sBV(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fi,w)},
UQ(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$UQ=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aI
x=1
break}u=4
x=7
return A.c(J.cId(o),$async$UQ)
case 7:r=e
q=B.d40(r,s.Q)
s.Q=q
A.rh().$1("Appel : statistiques : "+B.cBX(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aI
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$UQ,w)},
hz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hz=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.IG(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9q(r)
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
return A.c(B.afW(!1),$async$hz)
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
p=p==null?null:p.IG(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9q(q)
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
B.ab9.prototype={
gbyb(){return this.b!=null&&!this.e},
a1h(d,e){return this.byc(d,e)},
byc(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1h=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JG(),$async$a1h)
case 2:return A.j(null,w)}})
return A.k($async$a1h,w)},
JG(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JG=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cIC(B.ckh(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JG)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkM().a.F(0,C.aa.eB(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dc(o,A.y(o).i("dc<1>")).bz(s.gbld(),!0,s.gbjk(),new B.aHY(s))
u=2
x=6
break
case 4:u=3
m=t
s.acJ()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JG,w)},
ble(d){var x,w,v,u
try{x=C.aa.cP(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cms(w))}catch(u){}},
acJ(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNA[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dj(A.cT(0,0,0,x),new B.aHZ(w))},
Q1(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Q1=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$Q1)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkM().an(0)
x=7
return A.c(y._.b(s)?s:A.cJ(s,y.z),$async$Q1)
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
return A.k($async$Q1,w)}}
B.af6.prototype={
uJ(d){return this.bHK(d)},
bHK(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uJ=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QD():r).aV(0),$async$uJ)
case 6:r=t.a
r.toString
x=7
return A.c(r.vg(A.xo(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$uJ)
case 7:x=8
return A.c(t.a.jE(C.Nr),$async$uJ)
case 8:x=9
return A.c(t.a.iX(1),$async$uJ)
case 9:x=10
return A.c(t.a.eq(0),$async$uJ)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ak(p)
A.rh().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uJ,w)},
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
B.b0M.prototype={
ag7(d,e){return this.bzO(d,e)},
bzO(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$ag7=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i2(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.ce(t)))
t=J.o(s)
v=B.cPR(C.dd.gnx().bg(new A.fu(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ag7,w)}}
B.qd.prototype={
TY(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.fZ(w,new B.aWW(x))
return x},
ql(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.fZ(w,new B.aWX(x))
return x},
IG(d){var x=A.G(this.TY(0),!0,y.G)
C.c.t(x,this.ql(0))
return x}}
B.afB.prototype={
aSg(d){var x=this,w=x.d
w.addEventListener("ended",A.ca(new B.aWT(x)))
w.addEventListener("mute",A.ca(new B.aWU(x)))
w.addEventListener("unmute",A.ca(new B.aWV(x)))},
slN(d,e){this.d.enabled=e},
a0g(d,e){return this.bvK(0,e)},
bvK(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0g=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dO(v.d.applyConstraints(y.m.a(A.ce(e))),y.X),$async$a0g)
case 2:return A.j(null,w)}})
return A.k($async$a0g,w)},
aV(d){var x=0,w=A.l(y.H),v=this
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aV,w)}}
B.Uz.prototype={
BH(d,e){return this.aJu(0,e)},
aJu(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BH=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d23())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fQ(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aWI())
e.ce(0,"audio",new B.aWJ())}catch(a0){A.rg("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fI(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fZ(s,new B.aWK(r))
J.fQ(e.h(0,"audio"),"optional")
J.n2(e.h(0,"audio"),r)}}catch(a0){q=A.ak(a0)
p=A.bC(a0)
A.rg("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.ce(e)
x=10
return A.c(A.dO(o.getUserMedia(h.a(n)),h),$async$BH)
case 10:m=a2
i=m
h=i.id
v=new B.qd(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dO(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BH)
case 11:l=a2
h=l
g=h.id
v=new B.qd(h,g,"local")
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
return A.k($async$BH,w)},
It(d){return this.aIT(d)},
aIT(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$It=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.ce(d)
n=y.m
x=10
return A.c(A.dO(s.getDisplayMedia(n.a(r)),n),$async$It)
case 10:q=f
n=q
m=n.id
v=new B.qd(n,m,"local")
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
return A.c(A.dO(n.getUserMedia({video:m,audio:l}),y.m),$async$It)
case 11:p=f
l=p
m=l.id
v=new B.qd(l,m,"local")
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
return A.k($async$It,w)}}
B.ahD.prototype={
aSq(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.ca(new B.b0O(x)))
w.addEventListener("icecandidate",A.ca(new B.b0P(x)))
w.addEventListener("iceconnectionstatechange",A.ca(new B.b0Q(x)))
w.onicegatheringstatechange=A.ca(new B.b0R(x))
w.addEventListener("signalingstatechange",A.ca(new B.b0S(x)))
if(!$.cpI())w.addEventListener("connectionstatechange",A.ca(new B.b0T(x)))
w.addEventListener("negotiationneeded",A.ca(new B.b0U(x)))
w.addEventListener("track",A.ca(new B.b0V(x)))},
a1x(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1x=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createOffer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a1x)
case 3:t=f
v=new B.EZ(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1x,w)},
a1t(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1t=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createAnswer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a1t)
case 3:t=f
v=new B.EZ(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1t,w)},
IV(d,e){return this.aKA(0,e)},
aKA(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IV=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$IV)
case 2:return A.j(null,w)}})
return A.k($async$IV,w)},
IY(d,e){return this.aKQ(0,e)},
aKQ(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IY=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$IY)
case 2:return A.j(null,w)}})
return A.k($async$IY,w)},
a_Y(d){return this.buT(d)},
buT(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a_Y=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dO(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a_Y)
case 2:return A.j(null,w)}})
return A.k($async$a_Y,w)},
U9(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$U9=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dO(r.getStats(),y.m),$async$U9)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8x(new B.b0W(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$U9,w)},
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
a03(d,e,f){return this.bvg(0,e,f)},
bvg(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a03=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahF(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a03,w)}}
B.ahF.prototype={
a6B(d){return this.bNq(d)},
bNq(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6B=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ak(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6B,w)},
IX(d){return this.aKI(d)},
aKI(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$IX=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ad<1,at<p,@>>")
n=A.ce(A.G(new A.ad(o,new B.b10(),n),!0,n.i("aF.E")))
o=n==null?A.ce([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dO(p.setParameters(r),y.X),$async$IX)
case 7:x=8
return A.c(A.dS(!0,y.y),$async$IX)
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
return A.k($async$IX,w)}}
B.cmg.prototype={
aV(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ak(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aV,w)}}
B.WO.prototype={
saF0(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.GM()
if(x!=null)x.style.objectFit=e},
ayA(){var x=this,w=x.GM(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aBz(u,x.z!=null,0,t))},
sBV(d,e){var x,w,v,u,t=this
if(e==null){x=t.GM()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.ql(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.TY(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b2N()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.GM()
if(u!=null){u.srcObject=t.x
x=t.GM()
x.toString
t.ann(x)}t.sp(0,t.a.byG(t.z!=null))},
b2N(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
GM(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.GM()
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
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iL(d){var x=0,w=A.l(y.H),v=this
var $async$iL=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.HG()
$.rk().uU("RTCVideoRenderer-"+v.Q,new B.b16(v),!0)
return A.j(null,w)}})
return A.k($async$iL,w)},
ann(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.WQ.prototype={
O(){return new B.WR()}}
B.WR.prototype={
V(){var x,w,v=this
v.a_()
v.a.c.ad(0,v.gbeN())
x=v.a
w=x.c
w.as=x.e
w.saF0(0,x.d===D.xI?"contain":"cover")},
beO(){if(this.c!=null)this.k(new B.b17())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.ba(d)
A.dj(A.cT(0,0,10,0),new B.b19(this))
x=this.a
w=x.c
w.saF0(0,x.d===D.xI?"contain":"cover")},
v(d){return new A.hb(new B.b18(this),null)}}
B.adK.prototype={
aRX(d,e,f,g){var x=this,w=$.aP
x.a!==$&&A.aN()
x.a=new B.a2a(d,x,new A.bt(new A.aM(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.YC(g.i("@<0>").aY(g).i("YC<1,2>")).ih(f.a)
w=A.is(null,new B.aPV(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
auf(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.an(0)}}
B.a2a.prototype={
F(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
eb(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.b5T(d,e)},
hp(d){return this.eb(d,null)},
b5T(d,e){var x=this
if(x.w){x.a.a.eb(d,e)
return}x.c.ks(d,e)
x.aug()
x.b.auf()
x.a.a.an(0).h6(new B.bq9())},
an(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auf()
x.c.df(0,x.a.a.an(0))}return x.c.a},
aug(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieL:1}
B.akb.prototype={}
B.akc.prototype={}
B.BB.prototype={
aoW(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Iq(d,e))
x.an(0)},
akY(d){var x
if((this.b.b&4)!==0)throw A.m(B.cmZ())
x=A.ce(d)
x.toString
this.a.send(x)},
A2(d,e,f){return this.bxP(0,e,f)},
bxP(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A2=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cmZ())
u.an(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A2,w)},
$icmY:1}
B.wo.prototype={}
B.MF.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MF&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I1.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I1&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hA(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Iq.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Iq&&e.a===this.a&&e.b===this.b},
gH(d){return A.hA([this.a,this.b])},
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
B.aCT.prototype={
gkM(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aQ()
v=w.w=new B.az0(w,x)}return v},
aRH(d){d.iR(0,new B.aCX(this),new B.aCY(this),y.a)}}
B.az0.prototype={
an(d){var x=this.b
x.e=x.d=null
return this.aMQ(0)}}
B.alL.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibJ:1}
B.zv.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WK.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zt.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oX.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahG.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zu.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b0L.prototype={}
B.UA.prototype={}
B.Kr.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWG.prototype={}
B.Lt.prototype={}
B.WL.prototype={}
B.cmf.prototype={}
B.ahE.prototype={}
B.Lu.prototype={}
B.Ls.prototype={}
B.b0X.prototype={}
B.WM.prototype={}
B.b11.prototype={}
B.EZ.prototype={}
B.Z2.prototype={}
B.WN.prototype={}
B.WP.prototype={
aBz(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WP(x,w,v)},
byG(d){return this.aBz(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["av<~>()","~()","~(Md)","bW(Lt)","bW(WN)","bW(oX)","~(@)","qd(@)","Ls(aJ)","at<p,@>(Lu)","bW(cmY)","~(wo)"])
B.b7A.prototype={
$0(){return J.cHS(this.a.bp())},
$S:1}
B.b7B.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ak(v)
if(y.i.b(u)){x=u
w=A.bC(v)
this.b.eb(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cg7.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.eB(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cg6.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEv.prototype={
$1(d){if(d==null)return null
return A.br(J.o(d))},
$S:114}
B.bme.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmd())},
$S:0}
B.bmd.prototype={
$0(){},
$S:0}
B.bm2.prototype={
$1(d){this.a.yG("candidat_ice",d,!1)},
$S:164}
B.bm3.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bm1(x))},
$S:0}
B.bm1.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bm4.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bm5.prototype={
$0(){},
$S:0}
B.bm6.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bm0(x,w))},
$S:32}
B.bm0.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bm7.prototype={
$1(d){},
$S:243}
B.bm8.prototype={
$1(d){this.a.yM()},
$S:32}
B.blF.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yG("annule",C.aI,!1)
x.mx(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.blI.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.blJ.prototype={
$1(d){this.a.yG("candidat_ice",d,!1)},
$S:164}
B.blK.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blH(x))},
$S:0}
B.blH.prototype={
$0(){return this.a.id=!0},
$S:0}
B.blL.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.blM.prototype={
$0(){return this.a.z=!0},
$S:0}
B.blN.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blG(x,w))},
$S:32}
B.blG.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.blO.prototype={
$1(d){},
$S:243}
B.blP.prototype={
$1(d){this.a.yM()},
$S:32}
B.bma.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Zm()},
$S:35}
B.bmb.prototype={
$1(d){this.a.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.blE.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.blZ.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bm_.prototype={
$0(){return this.a.at=!0},
$S:0}
B.blW.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aD(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.blX.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.blY.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).bu()},
$S:7}
B.bm9.prototype={
$1(d){return A.z(y.N,y.z)},
$S:245}
B.blA.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.blx.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bly.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.blz.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.blD.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.blw.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d_,x,x,x),v=this.a,u=A.cP(A.d(v,x,x,x,x,x,C.d_,x,x,x),x,C.u,x,x,x,C.H)
return A.bP(A.a([A.aI(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blu(d),x,x),A.aI(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blv(v,d),x,x)],y.p),D.ty,u,x,w)},
$S:9}
B.blu.prototype={
$0(){return A.O(this.a,!1).bu()},
$S:0}
B.blv.prototype={
$0(){var x,w,v=null
A.rz(new A.oh(this.a))
x=this.b
A.O(x,!1).bu()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.Q(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.r,v,v,v,v,v,v,v,v,v))},
$S:0}
B.blB.prototype={
$0(){},
$S:0}
B.blC.prototype={
$0(){},
$S:0}
B.blR.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JP()},
$S:0}
B.blS.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JS()},
$S:0}
B.blT.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.Jt()},
$S:0}
B.blU.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).RQ().bm(0,new B.blQ(x),y.H)},
$S:0}
B.blQ.prototype={
$1(d){return this.a.avW()},
$S:5}
B.blV.prototype={
$1(d){return A.ef(!0,A.A(this.a,C.n,C.j,C.I),C.T,!0)},
$S:75}
B.bmc.prototype={
$2(d,e){if(!d)this.a.N_()},
$S:259}
B.c0c.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cxA(A.T(u,u,C.l,u,u,new A.Z(u,u,A.b1(C.p.aO(t*(1-s)),C.x,3),u,u,u,C.aU),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.Z(u,u,A.b1(C.p,C.x,2),u,u,u,C.aU),u,w,u,u,u,u,u,w)
e.toString
return A.eg(C.a3,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1251}
B.cgC.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1252}
B.b6h.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6i.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gR(x):null
if(w!=null)this.a.b0F(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6j.prototype={
$1(d){var x
if(d===D.Sm){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6g.prototype={
$0(){var x=this.a
if(x.ay){x.Fi()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.aHY.prototype={
$1(d){return this.a.acJ()},
$S:24}
B.aHZ.prototype={
$0(){var x=this.a
if(!x.e)x.JG()},
$S:0}
B.chm.prototype={
$1(d){return d.length!==0},
$S:6}
B.aWW.prototype={
$1(d){return this.a.push(B.clD(d))},
$S:24}
B.aWX.prototype={
$1(d){return this.a.push(B.clD(d))},
$S:24}
B.aWT.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aWU.prototype={
$1(d){},
$S:28}
B.aWV.prototype={
$1(d){},
$S:28}
B.aWI.prototype={
$0(){return!1},
$S:38}
B.aWJ.prototype={
$0(){return!1},
$S:38}
B.aWK.prototype={
$1(d){J.fZ(d,new B.aWH(this.a))},
$S:164}
B.aWH.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:46}
B.b0O.prototype={
$1(d){},
$S:28}
B.b0P.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lt(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b0Q.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d1A(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cpI())switch(w.cx.a){case 0:w.cy=D.Sr
break
case 1:w.cy=D.Ss
break
case 3:w.cy=D.St
break
case 5:w.cy=D.Sp
break
case 6:w.cy=D.Sq
break
case 7:w.cy=D.xG
break
default:break}},
$S:34}
B.b0R.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d1B(w.iceGatheringState)},
$S:34}
B.b0S.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d4j(w.signalingState)},
$S:34}
B.b0T.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d3D(w.connectionState)},
$S:34}
B.b0U.prototype={
$1(d){},
$S:34}
B.b0V.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.clD(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
v=J.cG(w,new B.b0N(v),y.h)
u.$1(new B.WN(A.G(v,!0,v.$ti.i("aF.E")),x))}},
$S:28}
B.b0N.prototype={
$1(d){return new B.qd(d,d.id,this.a.as)},
$S:z+7}
B.b0W.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hn(d)),u=A.z(y.N,y.z)
for(x=v.ge3(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Z2(d.id,d.type,u))},
$S:1253}
B.b1_.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hn(d)),u=J.du(v)
if(u.ag(v,w))u.j(v,w,C.h.D(A.ic(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Ls(x)},
$S:z+8}
B.b0Z.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hn(d.rid),k=d.active,j=d.maxBitrate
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
k=B.cDe(p.h(0,"priority"))
l=k==null?D.xH:k
this.a.push(new B.Lu(q,r,s,u,t,v,w,x,j,l,B.cDe(p.h(0,"networkPriority"))))},
$S:24}
B.b0Y.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bx(v)
u=d.parameters
u=u==null?s:A.Hn(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahE())},
$S:24}
B.b10.prototype={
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
x=$.cHw()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.chw.prototype={
$1(d){return J.hV(self.window.navigator.userAgent,A.bs(d,!1,!1))},
$S:6}
B.b16.prototype={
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
x.ann(t)
v=y.bU.c
w.push(A.ia(t,"canplay",new B.b12(x),!1,v))
w.push(A.ia(t,"resize",new B.b13(x),!1,v))
w.push(A.ia(t,"error",new B.b14(t),!1,v))
w.push(A.ia(t,"ended",new B.b15(),!1,v))
return t},
$S:153}
B.b12.prototype={
$1(d){this.a.ayA()},
$S:24}
B.b13.prototype={
$1(d){this.a.ayA()},
$S:24}
B.b14.prototype={
$1(d){var x,w,v=this.a.error
A.rg("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.Nv.h(0,A.aC(v,"code"))
x.toString
w=!J.t(A.aC(v,"message"),"")?A.aC(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oQ(x,C.Nu.h(0,A.aC(v,"code")),w,null))},
$S:23}
B.b15.prototype={
$1(d){},
$S:24}
B.b17.prototype={
$0(){},
$S:0}
B.b19.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b18.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.adY("RTCVideoRenderer-"+w.Q)
else w=A.T(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bh(A.T(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:457}
B.aPV.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iv(w.glD(w),new B.aPU(v),w.gu4())},
$S:0}
B.aPU.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aug()
x=x.b
x===$&&A.e()
x.an(0)},
$S:0}
B.bq9.prototype={
$1(d){},
$S:26}
B.aGP.prototype={
$1(d){this.a.df(0,this.b)},
$S:28}
B.aGQ.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i5(new B.Ne("Failed to connect WebSocket"))
else this.b.aoW(1006,"error")},
$S:28}
B.aGR.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cC("data")
if(typeof x==="string")w.b=new B.MF(A.bE(x))
else if(typeof x==="object"&&A.cuC(y.m.a(x),"ArrayBuffer"))w.b=new B.I1(A.KB(y.R.a(x),0,null))
else throw A.m(A.aq("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bp())},
$S:23}
B.aGS.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.df(0,this.b)
this.b.aoW(d.code,d.reason)},
$S:28}
B.aCX.prototype={
$1(d){var x=d.b,w=this.a
new A.dc(x,A.y(x).i("dc<1>")).dl(new B.aCU(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dc(x,A.y(x).i("dc<1>")).bI5(new B.aCV(d),new B.aCW(w,d))
w.f.dz(0)},
$S:z+10}
B.aCU.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MF
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.I1
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.Iq){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.an(0)}}},
$S:z+11}
B.aCV.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cmZ())
s=A.ce(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.akY(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.akY(new Uint8Array(A.bH(u)))
break $label1$1}t=A.b6("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.ak(r) instanceof B.Nd))throw r}},
$S:18}
B.aCW.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A2(0,s.d,s.e),$async$$0)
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
B.aCY.prototype={
$1(d){var x,w=d instanceof A.ZR?d:new B.alL(J.o(d)),v=this.a
v.f.i5(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hp(w)
v=v.a
v===$&&A.e()
v.an(0)},
$S:34};(function aliases(){var x=B.J1.prototype
x.aMQ=x.an
x=B.a87.prototype
x.aQM=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1q.prototype,"gays","ayt",2)
w(v,"gavB","N_",0)
w(v,"gavV","avW",1)
w(v,"ganJ","VI",0)
w(v,"ganI","VH",0)
w(v,"ganG","CC",0)
w(v,"ganH","JP",0)
w(v,"ganL","VJ",0)
w(v,"gaup","bgn",1)
x(v=B.ab9.prototype,"gbld","ble",6)
w(v,"gbjk","acJ",1)
w(B.WO.prototype,"gdG","m",0)
w(B.WR.prototype,"gbeN","beO",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J1,B.aEt,B.Md,B.abt,B.b6f,B.ab9,B.af6,B.b0L,B.UA,B.Kr,B.aWG,B.WL,B.WM,B.b11,B.akc,B.a2a,B.akb,B.BB,B.wo,B.Ne,B.alL,B.Lt,B.cmf,B.ahE,B.Lu,B.Ls,B.b0X,B.EZ,B.Z2,B.WN,B.WP])
v(B.YC,A.he)
w(A.BO,[B.b7A,B.cg6,B.bme,B.bmd,B.bm3,B.bm1,B.bm4,B.bm5,B.bm0,B.blF,B.blI,B.blK,B.blH,B.blL,B.blM,B.blG,B.blE,B.blZ,B.bm_,B.blW,B.blX,B.blA,B.blx,B.bly,B.blz,B.blD,B.blu,B.blv,B.blB,B.blC,B.blR,B.blS,B.blT,B.blU,B.b6g,B.aHZ,B.aWI,B.aWJ,B.b17,B.b19,B.aPV,B.aPU,B.aCW])
w(A.rA,[B.b7B,B.cg7,B.aEv,B.bm2,B.bm6,B.bm7,B.bm8,B.blJ,B.blN,B.blO,B.blP,B.bma,B.bmb,B.blY,B.bm9,B.blw,B.blQ,B.blV,B.cgC,B.b6h,B.b6i,B.b6j,B.aHY,B.chm,B.aWW,B.aWX,B.aWT,B.aWU,B.aWV,B.aWK,B.b0O,B.b0P,B.b0Q,B.b0R,B.b0S,B.b0T,B.b0U,B.b0V,B.b0N,B.b1_,B.b0Z,B.b0Y,B.b10,B.chw,B.b16,B.b12,B.b13,B.b14,B.b15,B.bq9,B.aGP,B.aGQ,B.aGR,B.aGS,B.aCX,B.aCU,B.aCV,B.aCY])
w(A.a1,[B.xX,B.OJ,B.WQ])
w(A.a3,[B.a1q,B.a87,B.WR])
w(A.Rx,[B.bmc,B.c0c,B.aWH,B.b0W,B.b18])
w(A.a0,[B.aog,B.a07,B.Av])
v(B.atx,B.a87)
v(B.b0M,B.b0L)
v(B.qd,B.UA)
v(B.afB,B.Kr)
v(B.Uz,B.aWG)
v(B.ahD,B.WL)
v(B.ahF,B.WM)
v(B.cmg,B.b11)
v(B.WO,A.dN)
w(B.akc,[B.adK,B.aCT])
w(B.wo,[B.MF,B.I1,B.Iq])
v(B.Nd,B.Ne)
v(B.az0,B.J1)
w(A.aq0,[B.zv,B.WK,B.zt,B.oX,B.ahG,B.zu])
x(B.a87,A.ev)})()
A.ayA(b.typeUniverse,JSON.parse('{"J1":{"eL":["1"]},"YC":{"he":["1","2"],"he.S":"1","he.T":"2"},"OJ":{"a1":[],"n":[]},"xX":{"a1":[],"n":[]},"a1q":{"a3":["xX"]},"aog":{"a0":[],"n":[]},"a07":{"a0":[],"n":[]},"Av":{"a0":[],"n":[]},"atx":{"a3":["OJ"]},"qd":{"UA":[]},"afB":{"Kr":[]},"ahD":{"WL":[]},"ahF":{"WM":[]},"WO":{"dN":["WP"],"b_":[]},"WQ":{"a1":[],"n":[]},"WR":{"a3":["WQ"]},"a2a":{"eL":["1"]},"BB":{"cmY":[]},"MF":{"wo":[]},"I1":{"wo":[]},"Iq":{"wo":[]},"Ne":{"bJ":[]},"Nd":{"bJ":[]},"az0":{"eL":["@"]},"alL":{"bJ":[]}}'))
A.czf(b.typeUniverse,JSON.parse('{"J1":1,"a2a":1,"akc":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("BB"),L:x("bJ"),_:x("av<@>"),x:x("av<~>"),T:x("B<at<p,K>>"),t:x("B<at<p,@>>"),Q:x("B<Kr>"),B:x("B<ahE>"),O:x("B<Lu>"),o:x("B<Z2>"),d:x("B<kf<@>>"),s:x("B<p>"),p:x("B<n>"),r:x("B<ah?>"),m:x("aJ"),M:x("Ug<ah?,ah?>"),l:x("I<aJ>"),F:x("I<at<p,@>>"),J:x("I<Z2>"),j:x("I<@>"),I:x("I<x>"),P:x("at<p,@>"),f:x("at<@,@>"),E:x("UA"),G:x("Kr"),h:x("qd"),R:x("t_"),a:x("bW"),K:x("ah"),W:x("Ls"),Y:x("WL"),e:x("WM"),v:x("EZ"),Z:x("akb<ah?>"),N:x("p"),i:x("tI"),k:x("fY"),D:x("wo"),U:x("a8<p>"),g:x("dn<Md>"),n:x("dn<~>"),V:x("bt<BB>"),u:x("bt<@>"),w:x("bt<~>"),bU:x("a1x<aJ>"),C:x("r2<aJ>"),cF:x("aM<BB>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GY"),y:x("K"),z:x("@"),S:x("x"),A:x("aJ?"),cO:x("at<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ty=new A.Y(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.C)
D.ahl=new B.abt(C.bi)
D.an2=new A.S(8,20,8,20)
D.at2=new A.dr(1,C.aQ,C.yv,null)
D.Eg=new A.a9(57639,"MaterialIcons",null,!1)
D.awj=new A.a9(58337,"MaterialIcons",null,!1)
D.awk=new A.a9(58341,"MaterialIcons",null,!1)
D.awu=new A.a9(58721,"MaterialIcons",null,!0)
D.awz=new A.a9(58888,"MaterialIcons",null,!1)
D.awB=new A.a9(59048,"MaterialIcons",null,!1)
D.awC=new A.a9(59049,"MaterialIcons",null,!1)
D.ayQ=new A.aw(C.v8,null,C.f,null,null)
D.ayP=new A.aw(C.v8,28,C.f,null,null)
D.awK=new A.a9(61044,"MaterialIcons",null,!1)
D.az7=new A.aw(D.awK,null,C.f,null,null)
D.Ev=new A.a9(58923,"MaterialIcons",null,!1)
D.az9=new A.aw(D.Ev,null,C.f,null,null)
D.az8=new A.aw(D.Ev,20,C.f,null,null)
D.aNA=A.a(x([1,2,4,8,16]),A.aB("B<x>"))
D.HS=A.a(x([]),y.Q)
D.NU=new A.fW("FlutterWebRTC.Method",C.bA,null)
D.bbh=new B.oX(0,"RTCIceConnectionStateNew")
D.bbi=new B.oX(1,"RTCIceConnectionStateChecking")
D.bbj=new B.oX(2,"RTCIceConnectionStateCompleted")
D.bbk=new B.oX(3,"RTCIceConnectionStateConnected")
D.bbl=new B.oX(4,"RTCIceConnectionStateCount")
D.Sm=new B.oX(5,"RTCIceConnectionStateFailed")
D.bbm=new B.oX(6,"RTCIceConnectionStateDisconnected")
D.Sn=new B.oX(7,"RTCIceConnectionStateClosed")
D.So=new B.WK(0,"RTCIceGatheringStateNew")
D.bbn=new B.WK(1,"RTCIceGatheringStateGathering")
D.bbo=new B.WK(2,"RTCIceGatheringStateComplete")
D.xG=new B.zt(0,"RTCPeerConnectionStateClosed")
D.Sp=new B.zt(1,"RTCPeerConnectionStateFailed")
D.Sq=new B.zt(2,"RTCPeerConnectionStateDisconnected")
D.Sr=new B.zt(3,"RTCPeerConnectionStateNew")
D.Ss=new B.zt(4,"RTCPeerConnectionStateConnecting")
D.St=new B.zt(5,"RTCPeerConnectionStateConnected")
D.Su=new B.zu(0,"veryLow")
D.xH=new B.zu(1,"low")
D.Sv=new B.zu(2,"medium")
D.Sw=new B.zu(3,"high")
D.bbp=new B.zv(0,"RTCSignalingStateStable")
D.bbq=new B.zv(1,"RTCSignalingStateHaveLocalOffer")
D.bbr=new B.zv(2,"RTCSignalingStateHaveRemoteOffer")
D.bbs=new B.zv(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbt=new B.zv(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Sx=new B.zv(5,"RTCSignalingStateClosed")
D.bbu=new B.WP(0,0,0)
D.xI=new B.ahG(0,"RTCVideoViewObjectFitContain")
D.Sy=new B.ahG(1,"RTCVideoViewObjectFitCover")
D.yY=new A.C(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkh=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cok=null
$.cy2=!1
$.cwg=1
$.d4L=A.X(["very-low",D.Su,"low",D.xH,"medium",D.Sv,"high",D.Sw],y.N,A.aB("zu"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d8G","aCe",()=>new B.b0M())
x($,"d6I","cpI",()=>C.d.q(A.aC(A.aC(A.aC(A.cpl(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"de3","cHw",()=>A.X([D.Su,"very-low",D.xH,"low",D.Sv,"medium",D.Sw,"high"],A.aB("zu"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"Ilw0Ed/Vg0X0ZZMfRSoaBpKQAHk=");