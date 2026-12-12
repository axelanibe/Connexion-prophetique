((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J1:function J1(){},YJ:function YJ(d){this.$ti=d},b7L:function b7L(d){this.a=d},b7M:function b7M(d,e){this.a=d
this.b=e},
cDf(d){var x
B.cgG()
if(d.length===0)return
x=A.cb(new B.chy(d))
self.window.addEventListener("beforeunload",x)
$.cpO=new B.chx(x)},
cgG(){var x=$.cpO
if(x!=null)x.$0()
$.cpO=null},
chy:function chy(d){this.a=d},
chx:function chx(d){this.a=d},
aEA(d){var x,w,v=new B.aEB(),u=J.R(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.af(u.h(d,"appele_id"))
A.af(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEz(t,x,w)},
cnW(d){var x,w,v,u=J.R(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hw(t,y.N,y.z):C.aG
if(u.h(d,"cree_le")!=null)A.br(J.o(u.h(d,"cree_le")))
return new B.Me(s,x,w,v)},
cLN(d){var x,w,v,u,t,s,r=J.R(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahn
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hw(s,u,t))}return new B.abx(x)},
cEf(d){var x=J.R(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o8(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.av1(w,v)},
d0T(d){var x,w,v=J.R(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.av6(u,A.hs(w)?w:null,v)},
aEz:function aEz(d,e,f){this.a=d
this.c=e
this.w=f},
aEB:function aEB(){},
Me:function Me(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abx:function abx(d){this.a=d},
aBM(d){return B.d1Y(d)},
d1Y(d){var x=0,w=A.l(y.y),v
var $async$aBM=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBM,w)},
cuP(d,e,f,g,h,i,j,k,l,m){return new B.xX(f,m,h,l,i,d,j,k,e,g,null)},
czZ(d,e,f,g,h,i,j,k,l,m,n){return new B.aom(e,g,f,d,n,k,j,i,h,l,m,null)},
cC3(d,e){var x=null
return new A.I(C.oC,A.d(d.toUpperCase(),x,2,C.S,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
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
a1t:function a1t(d,e){var _=this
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
bmw:function bmw(d){this.a=d},
bmv:function bmv(){},
bmk:function bmk(d){this.a=d},
bml:function bml(d){this.a=d},
bmj:function bmj(d){this.a=d},
bmm:function bmm(d){this.a=d},
bmn:function bmn(){},
bmo:function bmo(d){this.a=d},
bmi:function bmi(d,e){this.a=d
this.b=e},
bmp:function bmp(){},
bmq:function bmq(d){this.a=d},
blX:function blX(d){this.a=d},
bm_:function bm_(d){this.a=d},
bm0:function bm0(d){this.a=d},
bm1:function bm1(d){this.a=d},
blZ:function blZ(d){this.a=d},
bm2:function bm2(d){this.a=d},
bm3:function bm3(d){this.a=d},
bm4:function bm4(d){this.a=d},
blY:function blY(d,e){this.a=d
this.b=e},
bm5:function bm5(){},
bm6:function bm6(d){this.a=d},
bms:function bms(d){this.a=d},
bmt:function bmt(d){this.a=d},
blW:function blW(d){this.a=d},
bmg:function bmg(d){this.a=d},
bmh:function bmh(d){this.a=d},
bmd:function bmd(d,e){this.a=d
this.b=e},
bme:function bme(d){this.a=d},
bmf:function bmf(d){this.a=d},
bmr:function bmr(){},
blS:function blS(d,e){this.a=d
this.b=e},
blP:function blP(d,e){this.a=d
this.b=e},
blQ:function blQ(d){this.a=d},
blR:function blR(d,e){this.a=d
this.b=e},
blV:function blV(d){this.a=d},
blO:function blO(d){this.a=d},
blM:function blM(d){this.a=d},
blN:function blN(d,e){this.a=d
this.b=e},
blT:function blT(){},
blU:function blU(){},
bm8:function bm8(d){this.a=d},
bm9:function bm9(d){this.a=d},
bma:function bma(d){this.a=d},
bmb:function bmb(d){this.a=d},
bm7:function bm7(d){this.a=d},
bmc:function bmc(d){this.a=d},
bmu:function bmu(d){this.a=d},
aom:function aom(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a0a:function a0a(d,e){this.c=d
this.a=e},
Ay:function Ay(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OK:function OK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
atF:function atF(d,e){var _=this
_.d=$
_.dl$=d
_.b1$=e
_.c=_.a=null},
c1w:function c1w(d,e){this.a=d
this.b=e},
a8c:function a8c(){},
d5q(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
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
return A.W(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cDq(d){var x=new B.ci2(),w=J.R(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ai(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
ci2:function ci2(){},
b6p:function b6p(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6r:function b6r(d){this.a=d},
b6s:function b6s(d){this.a=d},
b6t:function b6t(d){this.a=d},
b6q:function b6q(d){this.a=d},
abd:function abd(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aI3:function aI3(d){this.a=d},
aI4:function aI4(d){this.a=d},
cDI(d){var x=y.U,w=A.G(new A.a7(A.a(d.split(" "),y.s),new B.ciN(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gP(w),0).toUpperCase()
return(J.q(C.c.gP(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
ciN:function ciN(){},
afa:function afa(){this.a=null},
b0W:function b0W(){},
qe:function qe(d,e,f){this.e=d
this.a=e
this.b=f},
aX3:function aX3(d){this.a=d},
aX4:function aX4(d){this.a=d},
cn6(d){var x=new B.afF(d)
x.aSA(d)
return x},
afF:function afF(d){this.d=d
this.c=null},
aX0:function aX0(d){this.a=d},
aX1:function aX1(d){this.a=d},
aX2:function aX2(d){this.a=d},
UD:function UD(){},
aWQ:function aWQ(){},
aWR:function aWR(){},
aWS:function aWS(d){this.a=d},
aWP:function aWP(d){this.a=d},
cRj(d,e){var x=y.N
x=new B.ahH(d,e,A.A(x,y.E),A.A(x,y.z))
x.aSK(d,e)
return x},
ahH:function ahH(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b0Y:function b0Y(d){this.a=d},
b0Z:function b0Z(d){this.a=d},
b1_:function b1_(d){this.a=d},
b10:function b10(d){this.a=d},
b11:function b11(d){this.a=d},
b12:function b12(d){this.a=d},
b13:function b13(d){this.a=d},
b14:function b14(d){this.a=d},
b0X:function b0X(d){this.a=d},
b15:function b15(d){this.a=d},
cRm(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dm(x,A.a_(x).i("dm<1,aL>"))
x=J.cI(x,new B.b19(),y.W)
return A.G(x,!0,x.$ti.i("aE.E"))},
cRl(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b18(w))
return w},
cRk(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b17(w))
return w},
b19:function b19(){},
b18:function b18(d){this.a=d},
b17:function b17(d){this.a=d},
ahJ:function ahJ(d){this.a=d},
b1a:function b1a(){},
cnK:function cnK(d){this.a=d},
d3o(){return C.c.nC(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.ciX())!==-1},
ciX:function ciX(){},
cxL(){var x=A.a([],y.d),w=$.cxM
$.cxM=w+1
return new B.WU(w,x,D.bbG,$.ad())},
WU:function WU(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b1g:function b1g(d){this.a=d},
b1c:function b1c(d){this.a=d},
b1d:function b1d(d){this.a=d},
b1e:function b1e(d){this.a=d},
b1f:function b1f(){},
cnL(d,e,f){return new B.WW(d,f,e,null)},
WW:function WW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WX:function WX(){this.c=this.a=null},
b1h:function b1h(){},
b1j:function b1j(d){this.a=d},
b1i:function b1i(d){this.a=d},
cvw(d,e,f,g){var x,w={}
w.a=d
x=new B.adO(g.i("adO<0>"))
x.aSg(e,f,w,g)
return x},
adO:function adO(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aQ1:function aQ1(d,e){this.a=d
this.b=e},
aQ0:function aQ0(d){this.a=d},
a2d:function a2d(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bqr:function bqr(){},
akf:function akf(d){this.b=this.a=$
this.$ti=d},
akg:function akg(){},
clM(d,e){return B.cKN(d,e)},
cKN(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$clM=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4E("ws")&&!d.a4E("wss"))throw A.m(A.fu(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BC(r,A.iz(null,null,null,!1,y.D))
u=new A.aM($.aQ,y.cF)
p=new A.bu(u,y.V)
if(J.t(r.readyState,1))p.dg(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i6(new B.Ne("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r3(r,"open",!1,y.C).gP(0).bm(0,new B.aGV(p,q),y.H)
t=y.C
s=y.H
new A.r3(r,"error",!1,t).gP(0).bm(0,new B.aGW(p,q),s)
A.id(r,"message",new B.aGX(q),!1,y.m)
new A.r3(r,"close",!1,t).gP(0).bm(0,new B.aGY(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$clM,w)},
BC:function BC(d,e){this.a=d
this.b=e},
aGV:function aGV(d,e){this.a=d
this.b=e},
aGW:function aGW(d,e){this.a=d
this.b=e},
aGX:function aGX(d){this.a=d},
aGY:function aGY(d,e){this.a=d
this.b=e},
cos(){return new B.Nd("Connection Closed")},
wr:function wr(){},
MG:function MG(d){this.a=d},
I0:function I0(d){this.a=d},
Iq:function Iq(d,e){this.a=d
this.b=e},
Ne:function Ne(d){this.a=d},
Nd:function Nd(d){this.a=d},
cK6(d){var x=null,w=$.aQ,v=new B.akf(y.Z),u=y.X,t=A.iz(x,x,x,!0,u),s=A.iz(x,x,x,!0,u)
v.a=B.cvw(new A.de(s,A.y(s).i("de<1>")),new A.Pg(t),!0,u)
v.b=B.cvw(new A.de(t,A.y(t).i("de<1>")),new A.Pg(s),!1,u)
v=new B.aD2(new A.bu(new A.aM(w,y.d4),y.w),v)
v.aS0(d)
return v},
aD2:function aD2(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aD6:function aD6(d){this.a=d},
aD3:function aD3(d){this.a=d},
aD4:function aD4(d){this.a=d},
aD5:function aD5(d,e){this.a=d
this.b=e},
aD7:function aD7(d){this.a=d},
az8:function az8(d,e){this.b=d
this.a=e},
alQ:function alQ(d){this.a=d},
d2Y(d){switch(d){case"new":return D.bbt
case"checking":return D.bbu
case"connected":return D.bbw
case"completed":return D.bbv
case"failed":return D.Sw
case"disconnected":return D.bby
case"closed":return D.Sx
case"count":return D.bbx}return D.Sx},
d2Z(d){switch(d){case"new":return D.Sy
case"gathering":return D.bbz
case"complete":return D.bbA}return D.Sy},
d5J(d){switch(d){case"stable":return D.bbB
case"have-local-offer":return D.bbC
case"have-local-pranswer":return D.bbE
case"have-remote-offer":return D.bbD
case"have-remote-pranswer":return D.bbF
case"closed":return D.SH}return D.SH},
d51(d){switch(d){case"new":return D.SB
case"connecting":return D.SC
case"connected":return D.SD
case"closed":return D.xO
case"disconnected":return D.SA
case"failed":return D.Sz}return D.xO},
cEJ(d){if(d==null)return null
return $.d6a.h(0,d)},
zx:function zx(d,e){this.a=d
this.b=e},
WQ:function WQ(d,e){this.a=d
this.b=e},
zv:function zv(d,e){this.a=d
this.b=e},
p1:function p1(d,e){this.a=d
this.b=e},
ahK:function ahK(d,e){this.a=d
this.b=e},
zw:function zw(d,e){this.a=d
this.b=e},
b0V:function b0V(){},
UE:function UE(){},
Kr:function Kr(){},
aWO:function aWO(){},
Lt:function Lt(d,e,f){this.a=d
this.b=e
this.c=f},
WR:function WR(){},
cnJ:function cnJ(){},
ahI:function ahI(){},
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
b16:function b16(d){this.d=d},
WS:function WS(){},
b1b:function b1b(){},
EZ:function EZ(d,e){this.a=d
this.b=e},
Z9:function Z9(d,e,f){this.a=d
this.b=e
this.d=f},
WT:function WT(d,e){this.b=d
this.c=e},
WV:function WV(d,e,f){this.a=d
this.b=e
this.c=f},
cqe(){var x=0,w=A.l(y.H),v
var $async$cqe=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cqe,w)},
cmK(d){var x=0,w=A.l(y.y)
var $async$cmK=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$cmK,w)},
ag_(d){var x=0,w=A.l(y.H),v
var $async$ag_=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bcr("enableSpeakerphone",A.W(["enable",d],y.N,v),v,v),$async$ag_)
case 2:return A.j(null,w)}})
return A.k($async$ag_,w)},
aYX(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aYX=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hw(y.f.a(A.Hm(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0q(0,u),$async$aYX)
case 5:case 4:v=A.dR(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aYX,w)},
bcr(d,e,f,g){return B.cUO(d,e,f,g,f.i("0?"))},
cUO(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcr=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcq(),$async$bcr)
case 3:v=D.O4.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcr,w)},
bcq(){var x=0,w=A.l(y.H),v,u
var $async$bcq=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.czy?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.O4.cj("initialize",A.W(["options",A.A(v,u)],v,u),!1,y.H),$async$bcq)
case 4:$.czy=!0
case 3:return A.j(null,w)}})
return A.k($async$bcq,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.J1.prototype={
F(d,e){this.a.F(0,e)},
ec(d,e){this.a.ec(d,e)},
am(d){return this.a.am(0)},
$ieN:1}
B.YJ.prototype={
ii(d){var x=A.cD("subscription"),w=A.iz(new B.b7L(x),null,null,!0,this.$ti.y[1])
x.b=d.iv(new B.b7M(this,w),w.gpN(w),w.gua())
return new A.de(w,A.y(w).i("de<1>"))}}
B.aEz.prototype={}
B.Me.prototype={}
B.abx.prototype={}
B.xX.prototype={
O(){return new B.a1t(A.b2(y.N),C.a0)}}
B.a1t.prototype={
V(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b6p(B.cxL(),B.cxL())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.abd(new A.dp(o,o,y.g),new A.dp(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bmw(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.afa()
u=w.x
if(u!=null){t=$.jT()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jT()
t=p.r
s=w.e
q=w.d
u.bC1(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.VF()
return}if(x.f)p.X0()
p.tz()},
X0(){var x=0,w=A.l(y.H),v,u=this,t
var $async$X0=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.uP("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$X0)
case 3:case 1:return A.j(v,w)}})
return A.k($async$X0,w)},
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
w.df()
if(x.fy)w.hz()
w=$.jT()
if(!(w.r&&w.a===x.r&&!x.y)){B.cgG()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.Q9()}x.a4()},
VF(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VF=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.al()
s.w=o.grL()
o=$.jT()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qo(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aF(o,0,!1).ei(m)}B.cDf(s.r)
u=4
s.a.toString
o=$.al()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$VF)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.cnW(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mz(A.b("Appel termin\xe9"))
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
break}n.f=new B.bmk(s)
n.r=new B.bml(s)
n.w=new B.bmm(s)
s.z=!0
if(o)s.k(new B.bmn())
s.dx=A.hO(C.ch,new B.bmo(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).dm(s.gayN())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).dm(new B.bmp())
s.cy=A.hO(C.eg,new B.bmq(s))
s.yT()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VF,w)},
b1h(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dh(C.eh,new B.blX(this))},
tz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tz=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tz)
case 10:r=e
j=s.r=B.aEA(r).a
x=8
break
case 9:i=$.al()
x=11
return A.c(i.GG(j.c),$async$tz)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jT()
i.bBF(j)
B.cDf(s.r)
if(s.a.f)i.a25()
q=B.aEA(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mz(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.al()
s.w=j.grL()
g="ice"
s.a.toString
j=$.al()
p=j.a37()
o=s.Mc()
x=12
return A.c(p,$async$tz)
case 12:n=e
m=B.cLN(n)
x=15
return A.c(o,$async$tz)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bm_(s))
x=16
return A.c(A.fm(C.op,null,y.z),$async$tz)
case 16:if(s.c==null){x=1
break}s.mz(null)
x=1
break
case 14:s.b1h()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xq(A.W(["iceServers",m.a],y.N,y.z),!1),$async$tz)
case 17:j.f=new B.bm0(s)
j.r=new B.bm1(s)
j.w=new B.bm2(s)
if(s.c==null){x=1
break}s.k(new B.bm3(s))
i.bJg()
s.dx=A.hO(C.ch,new B.bm4(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).dm(s.gayN())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).dm(new B.bm5())
s.a.toString
i=$.al()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.al()
j.a1s(C.d.ja("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hO(C.eg,new B.bm6(s))
s.yT()
u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
if(s.c==null){x=1
break}A.rh().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aH1(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cG?k.a:s.bdt(g)
j.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
s.mz(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tz,w)},
bdt(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Mc(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Mc=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9y(),$async$Mc)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HJ(!1),$async$Mc)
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
return A.k($async$Mc,w)},
a9y(){var x=0,w=A.l(y.y),v,u=this
var $async$a9y=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBM(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9y,w)},
yT(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yT=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.al()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$yT)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.ayO(B.cnW(q))}u=2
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
return A.k($async$yT,w)},
ayO(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Nk(d)
break
case"reponse":if(!t.a.f)return
v=B.cEf(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0p(A.W(["sdp",v.a,"type",v.b],y.N,y.z)).bm(0,new B.bms(t),y.a).h6(new B.bmt(t))
break
case"candidat_ice":u=B.d0T(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a0g(A.W(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KG()
break
case"refuse":t.mz(A.b("Appel refus\xe9"))
break
case"annule":t.mz(A.b("Appel annul\xe9"))
break
case"termine":t.mz(A.b("Appel termin\xe9"))
break}},
KG(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KG=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r6(),$async$KG)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.blW(s))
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
return A.c(q.G3(),$async$KG)
case 14:r=e
if(s.c!=null&&!s.y)s.Xj("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$KG,w)},
Nk(d){return this.bmK(d)},
bmK(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Nk=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cEf(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r6(),$async$Nk)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bmg(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bmh(s))
$.jT().aF9("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.G4(A.W(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Nk)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Zy()
s.Xj("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nk,w)},
Zy(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Zy=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.df()
u.k(new B.bmd(u,!1))
t=$.jT()
t.bLJ()
s=u.Q
t.aim(u.as,s)
B.cqe()
case 1:return A.j(v,w)}})
return A.k($async$Zy,w)},
yM(d,e,f){return this.b3k(d,e,f)},
Xj(d,e){return this.yM(d,e,!0)},
b3k(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yM=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.al()
x=6
return A.c(s.aCX(t.r,e,d),$async$yM)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yM,w)},
N8(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$N8=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
r=s.fx
r===$&&A.e()
r.df()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.al()
x=9
return A.c(q.QJ(r,"termine"),$async$N8)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cgG()
$.jT().Tq()
r=s.c
if(r!=null)A.N(r,!1).bs()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$N8,w)},
awd(){var x=this
if(!x.x||x.y)return
$.jT().bNA()
x.k(new B.bme(x))
$.aT.aR$.push(new B.bmf(x))},
mz(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.df()
x=v.r
if(x.length!==0){v.a.toString
w=$.al()
w.QJ(x,"termine").h6(new B.bmr())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.Q(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.r,u,u,u,u,u,u,u,u,u))
B.cgG()
$.jT().Tq()
x=v.c
if(x!=null)A.N(x,!1).bs()},
VP(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VP=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8A(u),$async$VP)
case 2:if(v.c!=null)v.k(new B.blS(v,u))
$.jT().aim(v.as,u)
return A.j(null,w)}})
return A.k($async$VP,w)},
VO(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VO=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.VG(!v.as),$async$VO)
case 2:u=$.jT()
t=v.Q
u.aim(v.as,t)
return A.j(null,w)}})
return A.k($async$VO,w)},
VG(d){return this.aUS(d)},
aUS(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VG=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.J0(d),$async$VG)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ak(o)
A.rh().$1("Appel : haut-parleur impossible : "+A.aH1(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.blP(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VG,w)},
CI(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CI=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fi(),$async$CI)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.UA(!0),$async$CI)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.blQ(u))
$.jT().aF8(!0)
u.Xj("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.UA(q),$async$CI)
case 7:if(u.c!=null)u.k(new B.blR(u,q))
$.jT().aF8(q)
case 1:return A.j(v,w)}})
return A.k($async$CI,w)},
JX(){var x=0,w=A.l(y.H),v=this,u
var $async$JX=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0z(),$async$JX)
case 2:return A.j(null,w)}})
return A.k($async$JX,w)},
axU(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jT()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b9(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b9(C.e.l(C.e.a1(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
VQ(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$VQ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fi(),$async$VQ)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.blV(u))
$.jT().aF9("video")
u.Xj("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$VQ,w)},
JB(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$JB=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.UX(),$async$JB)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c5(s)?A.b("Statistiques indisponibles pour cet appel."):B.cDq(s)
t=u.c
t.toString
x=4
return A.c(A.bC(null,null,!0,null,new B.blO(r),t,null,!0,y.H),$async$JB)
case 4:case 1:return A.j(v,w)}})
return A.k($async$JB,w)},
K_(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$K_=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fp(),$async$K_)
case 5:if(u.c!=null)u.k(new B.blT())
x=1
break
case 4:x=6
return A.c(t.Bf(),$async$K_)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.blU())
case 1:return A.j(v,w)}})
return A.k($async$K_,w)},
bgW(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azg,u,u,new B.bm8(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d1,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.awB:D.aww,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bm9(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.aze,u,u,new B.bma(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d1,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayX,u,u,new B.bmb(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dG(D.tD,new B.bmc(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qo(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dZ(p,B.cnL(o.e,!1,D.SI),C.v,!1,p,q.ganW(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bf(A.z(A.a([new B.OK(x,v,u,56,p),C.W,B.cC3(x,22),C.u,A.d(q.axU(),p,p,p,p,p,D.za,p,p,p)],y.p),C.n,C.j,C.I),p,p)}x=A.a([A.zq(0,x)],y.p)
if(q.ch)x.push(A.eU(p,A.im(A.P(12),B.cnL(o.d,!0,D.SI),C.aQ,p),160,p,p,16,16,110))
if(q.ch)x.push(A.eU(p,new A.ac(36,36,A.aC(!1,D.azf,C.l,p,C.q,p,p,p,p,q.ganW(),p,A.cg(C.ahk,p,p,p,p,C.T,C.ct,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eU(p,new B.a0a(q.gawc(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eU(24,B.czZ(q.ay,!0,v,o,q.gao_(),q.ganV(),q.ganX(),q.ganY(),q.gauF(),q.gavT(),!0),p,p,0,0,p,p))
x=A.eg(C.bm,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eU(p,A.ql(B.cnL(o.e,!1,D.xQ),0),1,p,0,p,0,1))
if(q.x)v.push(A.eU(p,new B.a0a(q.gawc(),p),p,p,16,p,16,p))
o=B.cC3(q.a.e,24)
u=A.d(q.axU(),p,p,p,p,p,D.za,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.X(A.bf(new B.OK(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.z(A.a([C.W,o,C.u,new A.I(C.oC,u,p),t,B.czZ(q.ay,!1,r,s,q.gao_(),q.ganV(),q.ganX(),q.ganY(),q.gauF(),q.gavT(),q.x),C.W],x),C.n,C.j,C.k))
v=A.eg(C.bm,v,C.m,C.bk,p)
o=v}return A.EO(w,A.dw(p,C.i,A.ea(!0,o,C.T,!0),p,p,p),new B.bmu(q),y.K)}}
B.aom.prototype={
v(d){var x,w,v=this,u=null,t=A.P(28),s=A.X(new B.Ay(C.vi,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awD:D.awE,q=A.b("Appel vid\xe9o")
r=A.X(new B.Ay(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awm:D.awl
w=y.p
q=A.U(A.a([s,r,A.X(new B.Ay(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.j,C.k,u,u)
x=A.b("Plus")
return A.T(u,A.z(A.a([q,C.W,A.U(A.a([A.X(new B.Ay(C.Ey,!1,x,v.r?v.Q:u,u,u),1),A.X(new B.Ay(D.Et,!1,A.b("Terminer"),v.as,C.bM,u),1),D.at2],w),C.n,u,C.j,C.k,u,u)],w),C.n,C.j,C.I),C.l,u,u,new A.Y(D.tD,u,u,t,u,u,C.z),u,u,u,C.oA,D.an2,u,u,u)}}
B.a0a.prototype={
v(d){var x=null
return A.z(A.a([new A.ac(48,48,A.aC(!1,D.ayW,C.l,x,C.q,x,x,x,x,this.c,x,A.cg(C.i9,x,x,x,x,C.T,C.ct,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.WA,x,x,x)],y.p),C.n,C.j,C.I)}}
B.Ay.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.i9
if(!r)x=C.f
else x=u.d?C.i:C.f
r=u.f
w=r==null?0.4:1
v=A.cg(s,t,t,t,t,C.T,C.ct,t,t)
return A.ql(A.z(A.a([new A.ac(72,72,A.aC(!1,A.ax(u.c,x,t,t,30),C.l,t,C.q,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bkt,C.a1,t,t)],y.p),C.n,C.j,C.I),w)}}
B.OK.prototype={
O(){return new B.atF(null,null)}}
B.atF.prototype={
V(){var x,w=this
w.a_()
x=A.cy(null,A.cV(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.T6(0,!0)
w.d!==$&&A.aN()
w.d=x},
aS(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cV(0,0,x?1100:2400,0)
w.T6(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aR5()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jx(v,x,v,v,t):A.jx(C.p,v,A.d(B.cDI(u.c),v,v,v,v,v,A.r(v,v,C.i,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ac(r,r,A.hG(q,new B.c1w(w,s),u),v)}}
B.a8c.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a4()},
bQ(){this.cq()
this.cd()
this.en()}}
B.b6p.prototype={
HJ(d){return this.bLq(!1)},
bLq(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HJ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iM(0),$async$HJ)
case 3:$.aCp()
s=y.N
r=A.W(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.UD().BN(0,A.W(["audio",r,"video",!1],s,y.z)),$async$HJ)
case 4:q=f
u.b=q
t.sC_(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HJ,w)},
xq(d,e){return this.bMi(d,!1)},
bMi(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xq=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iM(0),$async$xq)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HJ(!1),$async$xq)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aCp().agn(d,A.A(y.N,y.z)),$async$xq)
case 6:t=v.a=g
s=u.IO(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a0d(0,p,u),$async$xq)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.Eg(),$async$xq)
case 11:t.e=new B.b6r(v)
t.Q=new B.b6s(v)
t.d=new B.b6t(v)
return A.j(null,w)}})
return A.k($async$xq,w)},
b12(d){var x,w,v,u=this
u.c=d
x=d.qo(0)
w=x.length!==0?C.c.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sC_(0,d)
u.JP()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sC_(0,d)
v=u.r
if(v!=null)v.$0()}}},
JP(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$JP=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.U4(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aYX(n,s),$async$JP)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ak(l)
A.rh().$1("Appel : volume distant impossible : "+A.aH1(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$JP,w)},
Eg(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Eg=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.W(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cRm(o)
m=B.cRl(o)
B.cRk(o)
r=new B.b16(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.J4(r),$async$Eg)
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
return A.k($async$Eg,w)},
G3(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$G3=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1I(0),$async$G3)
case 3:t=e
x=4
return A.c(s.J2(0,t),$async$G3)
case 4:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$G3,w)},
G4(d){return this.bAQ(d)},
bAQ(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$G4=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.J5(0,new B.EZ(d.h(0,"sdp"),d.h(0,"type"))),$async$G4)
case 3:x=4
return A.c(s.a1E(0),$async$G4)
case 4:t=f
x=5
return A.c(s.J2(0,t),$async$G4)
case 5:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$G4,w)},
a0p(d){return this.bwf(d)},
bwf(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0p=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.J5(0,new B.EZ(d.h(0,"sdp"),d.h(0,"type"))),$async$a0p)
case 2:return A.j(null,w)}})
return A.k($async$a0p,w)},
a0g(d){return this.bvW(d)},
bvW(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a0g=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a07(new B.Lt(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e6(d.h(0,"sdpMLineIndex")))),$async$a0g)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0g,w)},
a8A(d){return this.aL_(d)},
aL_(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8A=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.U4(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8A,w)},
J0(d){return this.aKO(d)},
aKO(d){var x=0,w=A.l(y.H),v=this
var $async$J0=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.ag_(d),$async$J0)
case 2:v.CW=d
x=3
return A.c(v.JP(),$async$J0)
case 3:return A.j(null,w)}})
return A.k($async$J0,w)},
UA(d){return this.aKF(d)},
aKF(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$UA=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qo(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$UA,w)},
a0z(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0z=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qo(0)
if(s==null)s=D.I2
if(s.length===0){x=1
break}x=3
return A.c(B.cmK(C.c.gP(s)),$async$a0z)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0z,w)},
r6(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r6=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qo(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCp()
m=y.N
l=y.S
x=7
return A.c(new B.UD().BN(0,A.W(["audio",!1,"video",A.W(["facingMode","user","width",A.W(["ideal",640],m,l),"height",A.W(["ideal",480],m,l),"frameRate",A.W(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r6)
case 7:r=a2
q=J.csF(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.ft(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dR(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cL(m,y.H),$async$r6)
case 8:s.d.sC_(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cJj(e,p,m),$async$r6)
case 9:o=a2
s.as=o
x=10
return A.c(s.Eg(),$async$r6)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.csE(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9u(n)
if(!i.b(g)){f=new A.aM($.aQ,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r6)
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
return A.k($async$r6,w)},
Fi(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fi=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r6(),$async$Fi)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.G3(),$async$Fi)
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
return A.k($async$Fi,w)},
Bf(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Bf=A.h(function(a2,a3){if(a2===1){t=a3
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
$.aCp()
x=7
return A.c(new B.UD().IB(A.W(["video",!0,"audio",!1],y.N,y.z)),$async$Bf)
case 7:q=a3
p=J.csF(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.ft(p)
l=s.b
k=l==null?null:l.qo(0)
n=k==null?D.I2:k
s.ax=J.az(n)!==0?J.ft(n):null
x=8
return A.c(r.a6O(o),$async$Bf)
case 8:s.at=q
s.ay=!0
s.d.sC_(0,q)
x=9
return A.c(s.Eg(),$async$Bf)
case 9:o.c=new B.b6q(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.csE(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9u(m)
if(!g.b(e)){d=new A.aM($.aQ,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Bf)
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
return A.k($async$Bf,w)},
Fp(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fp=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6O(q),$async$Fp)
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
o=o==null?null:o.IO(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9u(p)
if(!k.b(i)){h=new A.aM($.aQ,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fp)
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
s.d.sC_(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fp,w)},
UX(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$UX=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aG
x=1
break}u=4
x=7
return A.c(J.cJI(o),$async$UX)
case 7:r=e
q=B.d5q(r,s.Q)
s.Q=q
A.rh().$1("Appel : statistiques : "+B.cDq(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aG
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$UX,w)},
hz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hz=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.IO(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9u(r)
if(!m.b(k)){j=new A.aM($.aQ,n)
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
return A.c(B.ag_(!1),$async$hz)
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
return A.c(y.x.b(p)?p:A.cL(p,y.H),$async$hz)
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
p=p==null?null:p.IO(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9u(q)
if(!m.b(k)){j=new A.aM($.aQ,n)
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
B.abd.prototype={
gbyL(){return this.b!=null&&!this.e},
a1s(d,e){return this.byM(d,e)},
byM(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1s=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JO(),$async$a1s)
case 2:return A.j(null,w)}})
return A.k($async$a1s,w)},
JO(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JO=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cK6(B.clM(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JO)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkJ().a.F(0,C.aa.eD(A.W(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.de(o,A.y(o).i("de<1>")).bx(s.gblN(),!0,s.gbjW(),new B.aI3(s))
u=2
x=6
break
case 4:u=3
m=t
s.acY()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JO,w)},
blO(d){var x,w,v,u
try{x=C.aa.cP(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cnW(w))}catch(u){}},
acY(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNL[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dh(A.cV(0,0,0,x),new B.aI4(w))},
Q9(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Q9=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$Q9)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkJ().am(0)
x=7
return A.c(y._.b(s)?s:A.cL(s,y.z),$async$Q9)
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
return A.k($async$Q9,w)}}
B.afa.prototype={
uP(d){return this.bIm(d)},
bIm(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uP=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QG():r).aW(0),$async$uP)
case 6:r=t.a
r.toString
x=7
return A.c(r.vm(A.xp(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$uP)
case 7:x=8
return A.c(t.a.jE(C.NC),$async$uP)
case 8:x=9
return A.c(t.a.iX(1),$async$uP)
case 9:x=10
return A.c(t.a.eq(0),$async$uP)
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
return A.k($async$uP,w)},
df(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$df=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aW(0)
x=6
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$df)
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
return A.k($async$df,w)},
hz(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hz=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$hz)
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
B.b0W.prototype={
agn(d,e){return this.bAp(d,e)},
bAp(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$agn=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.W(["mandatory",A.A(r,r),"optional",A.a([A.W(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i4(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.ce(t)))
t=J.o(s)
v=B.cRj(C.dy.goD().bg(new A.fv(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$agn,w)}}
B.qe.prototype={
U4(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dm(w,A.a_(w).i("dm<1,aL>"))
J.fZ(w,new B.aX3(x))
return x},
qo(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dm(w,A.a_(w).i("dm<1,aL>"))
J.fZ(w,new B.aX4(x))
return x},
IO(d){var x=A.G(this.U4(0),!0,y.G)
C.c.t(x,this.qo(0))
return x}}
B.afF.prototype={
aSA(d){var x=this,w=x.d
w.addEventListener("ended",A.cb(new B.aX0(x)))
w.addEventListener("mute",A.cb(new B.aX1(x)))
w.addEventListener("unmute",A.cb(new B.aX2(x)))},
slN(d,e){this.d.enabled=e},
a0q(d,e){return this.bwi(0,e)},
bwi(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0q=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dO(v.d.applyConstraints(y.m.a(A.ce(e))),y.X),$async$a0q)
case 2:return A.j(null,w)}})
return A.k($async$a0q,w)},
aW(d){var x=0,w=A.l(y.H),v=this
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aW,w)}}
B.UD.prototype={
BN(d,e){return this.aJO(0,e)},
aJO(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BN=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d3o())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fQ(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aWQ())
e.ce(0,"audio",new B.aWR())}catch(a0){A.rg("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fn(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.fZ(s,new B.aWS(r))
J.fQ(e.h(0,"audio"),"optional")
J.n4(e.h(0,"audio"),r)}}catch(a0){q=A.ak(a0)
p=A.bE(a0)
A.rg("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.ce(e)
x=10
return A.c(A.dO(o.getUserMedia(h.a(n)),h),$async$BN)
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
return A.c(A.dO(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BN)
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
return A.k($async$BN,w)},
IB(d){return this.aJc(d)},
aJc(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$IB=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.ce(d)
n=y.m
x=10
return A.c(A.dO(s.getDisplayMedia(n.a(r)),n),$async$IB)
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
m=A.ce(A.W(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dO(n.getUserMedia({video:m,audio:l}),y.m),$async$IB)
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
return A.k($async$IB,w)}}
B.ahH.prototype={
aSK(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cb(new B.b0Y(x)))
w.addEventListener("icecandidate",A.cb(new B.b0Z(x)))
w.addEventListener("iceconnectionstatechange",A.cb(new B.b1_(x)))
w.onicegatheringstatechange=A.cb(new B.b10(x))
w.addEventListener("signalingstatechange",A.cb(new B.b11(x)))
if(!$.crd())w.addEventListener("connectionstatechange",A.cb(new B.b12(x)))
w.addEventListener("negotiationneeded",A.cb(new B.b13(x)))
w.addEventListener("track",A.cb(new B.b14(x)))},
a1I(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1I=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createOffer(y.m.a(A.ce(A.A(y.N,y.z)))),y.A),$async$a1I)
case 3:t=f
v=new B.EZ(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1I,w)},
a1E(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1E=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createAnswer(y.m.a(A.ce(A.A(y.N,y.z)))),y.A),$async$a1E)
case 3:t=f
v=new B.EZ(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1E,w)},
J2(d,e){return this.aKU(0,e)},
aKU(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$J2=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$J2)
case 2:return A.j(null,w)}})
return A.k($async$J2,w)},
J5(d,e){return this.aL9(0,e)},
aL9(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$J5=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$J5)
case 2:return A.j(null,w)}})
return A.k($async$J5,w)},
a07(d){return this.bvs(d)},
bvs(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a07=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dO(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a07)
case 2:return A.j(null,w)}})
return A.k($async$a07,w)},
Ug(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Ug=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dO(r.getStats(),y.m),$async$Ug)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8C(new B.b15(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ug,w)},
am(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$am=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dR(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$am,w)},
a0d(d,e,f){return this.bvQ(0,e,f)},
bvQ(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a0d=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahJ(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0d,w)}}
B.ahJ.prototype={
a6O(d){return this.bO3(d)},
bO3(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6O=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ak(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6O,w)},
J4(d){return this.aL1(d)},
aL1(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$J4=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ae<1,at<p,@>>")
n=A.ce(A.G(new A.ae(o,new B.b1a(),n),!0,n.i("aE.E")))
o=n==null?A.ce([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dO(p.setParameters(r),y.X),$async$J4)
case 7:x=8
return A.c(A.dR(!0,y.y),$async$J4)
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
return A.k($async$J4,w)}}
B.cnK.prototype={
aW(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ak(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aW,w)}}
B.WU.prototype={
saFn(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.GU()
if(x!=null)x.style.objectFit=e},
ayV(){var x=this,w=x.GU(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aBT(u,x.z!=null,0,t))},
sC_(d,e){var x,w,v,u,t=this
if(e==null){x=t.GU()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qo(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dm(x,A.a_(x).i("dm<1,aL>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.U4(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dm(x,A.a_(x).i("dm<1,aL>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b3b()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.GU()
if(u!=null){u.srcObject=t.x
x=t.GU()
x.toString
t.anC(x)}t.sp(0,t.a.bzf(t.z!=null))},
b3b(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
GU(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.GU()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eW()
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iM(d){var x=0,w=A.l(y.H),v=this
var $async$iM=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.HF()
$.rk().v_("RTCVideoRenderer-"+v.Q,new B.b1g(v),!0)
return A.j(null,w)}})
return A.k($async$iM,w)},
anC(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.WW.prototype={
O(){return new B.WX()}}
B.WX.prototype={
V(){var x,w,v=this
v.a_()
v.a.c.ad(0,v.gbfk())
x=v.a
w=x.c
w.as=x.e
w.saFn(0,x.d===D.xQ?"contain":"cover")},
bfl(){if(this.c!=null)this.k(new B.b1h())},
m(){if(this.c!=null)this.a4()},
aS(d){var x,w
this.ba(d)
A.dh(A.cV(0,0,10,0),new B.b1j(this))
x=this.a
w=x.c
w.saFn(0,x.d===D.xQ?"contain":"cover")},
v(d){return new A.hb(new B.b1i(this),null)}}
B.adO.prototype={
aSg(d,e,f,g){var x=this,w=$.aQ
x.a!==$&&A.aN()
x.a=new B.a2d(d,x,new A.bu(new A.aM(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.YJ(g.i("@<0>").aY(g).i("YJ<1,2>")).ii(f.a)
w=A.iz(null,new B.aQ1(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
auu(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a2d.prototype={
F(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
ec(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.b6l(d,e)},
hp(d){return this.ec(d,null)},
b6l(d,e){var x=this
if(x.w){x.a.a.ec(d,e)
return}x.c.kq(d,e)
x.auv()
x.b.auu()
x.a.a.am(0).h6(new B.bqr())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auu()
x.c.dg(0,x.a.a.am(0))}return x.c.a},
auv(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieN:1}
B.akf.prototype={}
B.akg.prototype={}
B.BC.prototype={
apa(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Iq(d,e))
x.am(0)},
ald(d){var x
if((this.b.b&4)!==0)throw A.m(B.cos())
x=A.ce(d)
x.toString
this.a.send(x)},
A8(d,e,f){return this.byn(0,e,f)},
byn(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A8=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cos())
u.am(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A8,w)},
$icor:1}
B.wr.prototype={}
B.MG.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MG&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I0.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I0&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hB(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Iq.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Iq&&e.a===this.a&&e.b===this.b},
gH(d){return A.hB([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Ne.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibK:1}
B.Nd.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aD2.prototype={
gkJ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.az8(w,x)}return v},
aS0(d){d.iR(0,new B.aD6(this),new B.aD7(this),y.a)}}
B.az8.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aN9(0)}}
B.alQ.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibK:1}
B.zx.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WQ.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zv.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p1.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahK.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zw.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b0V.prototype={}
B.UE.prototype={}
B.Kr.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWO.prototype={}
B.Lt.prototype={}
B.WR.prototype={}
B.cnJ.prototype={}
B.ahI.prototype={}
B.Lu.prototype={}
B.Ls.prototype={}
B.b16.prototype={}
B.WS.prototype={}
B.b1b.prototype={}
B.EZ.prototype={}
B.Z9.prototype={}
B.WT.prototype={}
B.WV.prototype={
aBT(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WV(x,w,v)},
bzf(d){return this.aBT(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Me)","bW(Lt)","bW(WT)","bW(p1)","~(@)","qe(@)","Ls(aL)","at<p,@>(Lu)","bW(cor)","~(wr)"])
B.b7L.prototype={
$0(){return J.cJm(this.a.bp())},
$S:1}
B.b7M.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ak(v)
if(y.i.b(u)){x=u
w=A.bE(v)
this.b.ec(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.chy.prototype={
$1(d){var x,w,v,u=$.al().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.eD(A.W(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.chx.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEB.prototype={
$1(d){if(d==null)return null
return A.br(J.o(d))},
$S:120}
B.bmw.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmv())},
$S:0}
B.bmv.prototype={
$0(){},
$S:0}
B.bmk.prototype={
$1(d){this.a.yM("candidat_ice",d,!1)},
$S:176}
B.bml.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmj(x))},
$S:0}
B.bmj.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmm.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmn.prototype={
$0(){},
$S:0}
B.bmo.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bmi(x,w))},
$S:32}
B.bmi.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bmp.prototype={
$1(d){},
$S:183}
B.bmq.prototype={
$1(d){this.a.yT()},
$S:32}
B.blX.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yM("annule",C.aG,!1)
x.mz(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bm_.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bm0.prototype={
$1(d){this.a.yM("candidat_ice",d,!1)},
$S:176}
B.bm1.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blZ(x))},
$S:0}
B.blZ.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bm2.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bm3.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bm4.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blY(x,w))},
$S:32}
B.blY.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bm5.prototype={
$1(d){},
$S:183}
B.bm6.prototype={
$1(d){this.a.yT()},
$S:32}
B.bms.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Zy()},
$S:35}
B.bmt.prototype={
$1(d){this.a.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.blW.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmg.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmh.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bmd.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aF(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.bme.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bmf.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bs()},
$S:7}
B.bmr.prototype={
$1(d){return A.A(y.N,y.z)},
$S:256}
B.blS.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.blP.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.blQ.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.blR.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.blV.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.blO.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d1,x,x,x),v=this.a,u=A.cK(A.d(v,x,x,x,x,x,C.d1,x,x,x),x,C.v,x,x,x,C.H)
return A.bN(A.a([A.aG(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blM(d),x,x),A.aG(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blN(v,d),x,x)],y.p),D.tD,u,x,w)},
$S:9}
B.blM.prototype={
$0(){return A.N(this.a,!1).bs()},
$S:0}
B.blN.prototype={
$0(){var x,w,v=null
A.rA(new A.om(this.a))
x=this.b
A.N(x,!1).bs()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.Q(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.r,v,v,v,v,v,v,v,v,v))},
$S:0}
B.blT.prototype={
$0(){},
$S:0}
B.blU.prototype={
$0(){},
$S:0}
B.bm8.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bs()
x.JX()},
$S:0}
B.bm9.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bs()
x.K_()},
$S:0}
B.bma.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bs()
x.JB()},
$S:0}
B.bmb.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).S_().bm(0,new B.bm7(x),y.H)},
$S:0}
B.bm7.prototype={
$1(d){return this.a.awd()},
$S:5}
B.bmc.prototype={
$1(d){return A.ea(!0,A.z(this.a,C.n,C.j,C.I),C.T,!0)},
$S:70}
B.bmu.prototype={
$2(d,e){if(!d)this.a.N8()},
$S:255}
B.c1w.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cz5(A.T(u,u,C.l,u,u,new A.Y(u,u,A.b1(C.p.aO(t*(1-s)),C.y,3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.Y(u,u,A.b1(C.p,C.y,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.eg(C.a2,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1254}
B.ci2.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1255}
B.b6r.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.W(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6s.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gP(x):null
if(w!=null)this.a.b12(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6t.prototype={
$1(d){var x
if(d===D.Sw){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6q.prototype={
$0(){var x=this.a
if(x.ay){x.Fp()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.aI3.prototype={
$1(d){return this.a.acY()},
$S:24}
B.aI4.prototype={
$0(){var x=this.a
if(!x.e)x.JO()},
$S:0}
B.ciN.prototype={
$1(d){return d.length!==0},
$S:6}
B.aX3.prototype={
$1(d){return this.a.push(B.cn6(d))},
$S:24}
B.aX4.prototype={
$1(d){return this.a.push(B.cn6(d))},
$S:24}
B.aX0.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aX1.prototype={
$1(d){},
$S:28}
B.aX2.prototype={
$1(d){},
$S:28}
B.aWQ.prototype={
$0(){return!1},
$S:38}
B.aWR.prototype={
$0(){return!1},
$S:38}
B.aWS.prototype={
$1(d){J.fZ(d,new B.aWP(this.a))},
$S:176}
B.aWP.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:46}
B.b0Y.prototype={
$1(d){},
$S:28}
B.b0Z.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lt(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b1_.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d2Y(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.crd())switch(w.cx.a){case 0:w.cy=D.SB
break
case 1:w.cy=D.SC
break
case 3:w.cy=D.SD
break
case 5:w.cy=D.Sz
break
case 6:w.cy=D.SA
break
case 7:w.cy=D.xO
break
default:break}},
$S:34}
B.b10.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d2Z(w.iceGatheringState)},
$S:34}
B.b11.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d5J(w.signalingState)},
$S:34}
B.b12.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d51(w.connectionState)},
$S:34}
B.b13.prototype={
$1(d){},
$S:34}
B.b14.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cn6(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dm(w,A.a_(w).i("dm<1,aL>"))
v=J.cI(w,new B.b0X(v),y.h)
u.$1(new B.WT(A.G(v,!0,v.$ti.i("aE.E")),x))}},
$S:28}
B.b0X.prototype={
$1(d){return new B.qe(d,d.id,this.a.as)},
$S:z+7}
B.b15.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hm(d)),u=A.A(y.N,y.z)
for(x=v.ge4(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Z9(d.id,d.type,u))},
$S:1256}
B.b19.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hm(d)),u=J.dv(v)
if(u.ag(v,w))u.j(v,w,C.h.D(A.ig(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Ls(x)},
$S:z+8}
B.b18.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hm(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.by(j)
x=d.maxFramerate
x=x==null?o:A.by(x)
w=d.minBitrate
w=w==null?o:A.by(w)
v=d.numTemporalLayers
v=v==null?o:A.by(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.by(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.W(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cEJ(p.h(0,"priority"))
l=k==null?D.xP:k
this.a.push(new B.Lu(q,r,s,u,t,v,w,x,j,l,B.cEJ(p.h(0,"networkPriority"))))},
$S:24}
B.b17.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.by(v)
u=d.parameters
u=u==null?s:A.Hm(u)
t=y.z
t=A.W(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahI())},
$S:24}
B.b1a.prototype={
$1(d){var x,w,v=A.A(y.N,y.z)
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
x=$.cJ0()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.ciX.prototype={
$1(d){return J.il(self.window.navigator.userAgent,A.bt(d,!1,!1))},
$S:6}
B.b1g.prototype={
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
x.anC(t)
v=y.bU.c
w.push(A.id(t,"canplay",new B.b1c(x),!1,v))
w.push(A.id(t,"resize",new B.b1d(x),!1,v))
w.push(A.id(t,"error",new B.b1e(t),!1,v))
w.push(A.id(t,"ended",new B.b1f(),!1,v))
return t},
$S:148}
B.b1c.prototype={
$1(d){this.a.ayV()},
$S:24}
B.b1d.prototype={
$1(d){this.a.ayV()},
$S:24}
B.b1e.prototype={
$1(d){var x,w,v=this.a.error
A.rg("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.NG.h(0,A.aD(v,"code"))
x.toString
w=!J.t(A.aD(v,"message"),"")?A.aD(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oV(x,C.NF.h(0,A.aD(v,"code")),w,null))},
$S:23}
B.b1f.prototype={
$1(d){},
$S:24}
B.b1h.prototype={
$0(){},
$S:0}
B.b1j.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b1i.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.ae1("RTCVideoRenderer-"+w.Q)
else w=A.T(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bf(A.T(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:271}
B.aQ1.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iv(w.glD(w),new B.aQ0(v),w.gua())},
$S:0}
B.aQ0.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.auv()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bqr.prototype={
$1(d){},
$S:26}
B.aGV.prototype={
$1(d){this.a.dg(0,this.b)},
$S:28}
B.aGW.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i6(new B.Ne("Failed to connect WebSocket"))
else this.b.apa(1006,"error")},
$S:28}
B.aGX.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cD("data")
if(typeof x==="string")w.b=new B.MG(A.bD(x))
else if(typeof x==="object"&&A.cw7(y.m.a(x),"ArrayBuffer"))w.b=new B.I0(A.KC(y.R.a(x),0,null))
else throw A.m(A.ar("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bp())},
$S:23}
B.aGY.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dg(0,this.b)
this.b.apa(d.code,d.reason)},
$S:28}
B.aD6.prototype={
$1(d){var x=d.b,w=this.a
new A.de(x,A.y(x).i("de<1>")).dm(new B.aD3(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.de(x,A.y(x).i("de<1>")).bII(new B.aD4(d),new B.aD5(w,d))
w.f.dz(0)},
$S:z+10}
B.aD3.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MG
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
break $label0$0}if(d instanceof B.Iq){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.aD4.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ao(B.cos())
s=A.ce(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ald(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ald(new Uint8Array(A.bI(u)))
break $label1$1}t=A.b8("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.ak(r) instanceof B.Nd))throw r}},
$S:18}
B.aD5.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A8(0,s.d,s.e),$async$$0)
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
B.aD7.prototype={
$1(d){var x,w=d instanceof A.ZV?d:new B.alQ(J.o(d)),v=this.a
v.f.i6(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hp(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:34};(function aliases(){var x=B.J1.prototype
x.aN9=x.am
x=B.a8c.prototype
x.aR5=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1t.prototype,"gayN","ayO",2)
w(v,"gavT","N8",0)
w(v,"gawc","awd",1)
w(v,"ganY","VP",0)
w(v,"ganX","VO",0)
w(v,"ganV","CI",0)
w(v,"ganW","JX",0)
w(v,"gao_","VQ",0)
w(v,"gauF","bgW",1)
x(v=B.abd.prototype,"gblN","blO",6)
w(v,"gbjW","acY",1)
w(B.WU.prototype,"gdG","m",0)
w(B.WX.prototype,"gbfk","bfl",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J1,B.aEz,B.Me,B.abx,B.b6p,B.abd,B.afa,B.b0V,B.UE,B.Kr,B.aWO,B.WR,B.WS,B.b1b,B.akg,B.a2d,B.akf,B.BC,B.wr,B.Ne,B.alQ,B.Lt,B.cnJ,B.ahI,B.Lu,B.Ls,B.b16,B.EZ,B.Z9,B.WT,B.WV])
v(B.YJ,A.he)
w(A.BO,[B.b7L,B.chx,B.bmw,B.bmv,B.bml,B.bmj,B.bmm,B.bmn,B.bmi,B.blX,B.bm_,B.bm1,B.blZ,B.bm2,B.bm3,B.blY,B.blW,B.bmg,B.bmh,B.bmd,B.bme,B.blS,B.blP,B.blQ,B.blR,B.blV,B.blM,B.blN,B.blT,B.blU,B.bm8,B.bm9,B.bma,B.bmb,B.b6q,B.aI4,B.aWQ,B.aWR,B.b1h,B.b1j,B.aQ1,B.aQ0,B.aD5])
w(A.rB,[B.b7M,B.chy,B.aEB,B.bmk,B.bmo,B.bmp,B.bmq,B.bm0,B.bm4,B.bm5,B.bm6,B.bms,B.bmt,B.bmf,B.bmr,B.blO,B.bm7,B.bmc,B.ci2,B.b6r,B.b6s,B.b6t,B.aI3,B.ciN,B.aX3,B.aX4,B.aX0,B.aX1,B.aX2,B.aWS,B.b0Y,B.b0Z,B.b1_,B.b10,B.b11,B.b12,B.b13,B.b14,B.b0X,B.b19,B.b18,B.b17,B.b1a,B.ciX,B.b1g,B.b1c,B.b1d,B.b1e,B.b1f,B.bqr,B.aGV,B.aGW,B.aGX,B.aGY,B.aD6,B.aD3,B.aD4,B.aD7])
w(A.a1,[B.xX,B.OK,B.WW])
w(A.a2,[B.a1t,B.a8c,B.WX])
w(A.RB,[B.bmu,B.c1w,B.aWP,B.b15,B.b1i])
w(A.a0,[B.aom,B.a0a,B.Ay])
v(B.atF,B.a8c)
v(B.b0W,B.b0V)
v(B.qe,B.UE)
v(B.afF,B.Kr)
v(B.UD,B.aWO)
v(B.ahH,B.WR)
v(B.ahJ,B.WS)
v(B.cnK,B.b1b)
v(B.WU,A.dN)
w(B.akg,[B.adO,B.aD2])
w(B.wr,[B.MG,B.I0,B.Iq])
v(B.Nd,B.Ne)
v(B.az8,B.J1)
w(A.aq6,[B.zx,B.WQ,B.zv,B.p1,B.ahK,B.zw])
x(B.a8c,A.ex)})()
A.ayI(b.typeUniverse,JSON.parse('{"J1":{"eN":["1"]},"YJ":{"he":["1","2"],"he.S":"1","he.T":"2"},"OK":{"a1":[],"n":[]},"xX":{"a1":[],"n":[]},"a1t":{"a2":["xX"]},"aom":{"a0":[],"n":[]},"a0a":{"a0":[],"n":[]},"Ay":{"a0":[],"n":[]},"atF":{"a2":["OK"]},"qe":{"UE":[]},"afF":{"Kr":[]},"ahH":{"WR":[]},"ahJ":{"WS":[]},"WU":{"dN":["WV"],"b_":[]},"WW":{"a1":[],"n":[]},"WX":{"a2":["WW"]},"a2d":{"eN":["1"]},"BC":{"cor":[]},"MG":{"wr":[]},"I0":{"wr":[]},"Iq":{"wr":[]},"Ne":{"bK":[]},"Nd":{"bK":[]},"az8":{"eN":["@"]},"alQ":{"bK":[]}}'))
A.cAL(b.typeUniverse,JSON.parse('{"J1":1,"a2d":1,"akg":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("BC"),L:x("bK"),_:x("aw<@>"),x:x("aw<~>"),T:x("B<at<p,K>>"),t:x("B<at<p,@>>"),Q:x("B<Kr>"),B:x("B<ahI>"),O:x("B<Lu>"),o:x("B<Z9>"),d:x("B<kg<@>>"),s:x("B<p>"),p:x("B<n>"),r:x("B<ah?>"),m:x("aL"),M:x("Uk<ah?,ah?>"),l:x("J<aL>"),F:x("J<at<p,@>>"),J:x("J<Z9>"),j:x("J<@>"),I:x("J<x>"),P:x("at<p,@>"),f:x("at<@,@>"),E:x("UE"),G:x("Kr"),h:x("qe"),R:x("t1"),a:x("bW"),K:x("ah"),W:x("Ls"),Y:x("WR"),e:x("WS"),v:x("EZ"),Z:x("akf<ah?>"),N:x("p"),i:x("tI"),k:x("fY"),D:x("wr"),U:x("a7<p>"),g:x("dp<Me>"),n:x("dp<~>"),V:x("bu<BC>"),u:x("bu<@>"),w:x("bu<~>"),bU:x("a1A<aL>"),C:x("r3<aL>"),cF:x("aM<BC>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GX"),y:x("K"),z:x("@"),S:x("x"),A:x("aL?"),cO:x("at<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tD=new A.Z(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.C)
D.ahn=new B.abx(C.bb)
D.an2=new A.S(8,20,8,20)
D.at2=new A.ds(1,C.aT,C.yH,null)
D.Et=new A.a6(57639,"MaterialIcons",null,!1)
D.awl=new A.a6(58337,"MaterialIcons",null,!1)
D.awm=new A.a6(58341,"MaterialIcons",null,!1)
D.aww=new A.a6(58721,"MaterialIcons",null,!0)
D.awB=new A.a6(58888,"MaterialIcons",null,!1)
D.awD=new A.a6(59048,"MaterialIcons",null,!1)
D.awE=new A.a6(59049,"MaterialIcons",null,!1)
D.ayX=new A.av(C.ve,null,C.f,null,null)
D.ayW=new A.av(C.ve,28,C.f,null,null)
D.awN=new A.a6(61044,"MaterialIcons",null,!1)
D.aze=new A.av(D.awN,null,C.f,null,null)
D.EI=new A.a6(58923,"MaterialIcons",null,!1)
D.azg=new A.av(D.EI,null,C.f,null,null)
D.azf=new A.av(D.EI,20,C.f,null,null)
D.aNL=A.a(x([1,2,4,8,16]),A.aA("B<x>"))
D.I2=A.a(x([]),y.Q)
D.O4=new A.fW("FlutterWebRTC.Method",C.bC,null)
D.bbt=new B.p1(0,"RTCIceConnectionStateNew")
D.bbu=new B.p1(1,"RTCIceConnectionStateChecking")
D.bbv=new B.p1(2,"RTCIceConnectionStateCompleted")
D.bbw=new B.p1(3,"RTCIceConnectionStateConnected")
D.bbx=new B.p1(4,"RTCIceConnectionStateCount")
D.Sw=new B.p1(5,"RTCIceConnectionStateFailed")
D.bby=new B.p1(6,"RTCIceConnectionStateDisconnected")
D.Sx=new B.p1(7,"RTCIceConnectionStateClosed")
D.Sy=new B.WQ(0,"RTCIceGatheringStateNew")
D.bbz=new B.WQ(1,"RTCIceGatheringStateGathering")
D.bbA=new B.WQ(2,"RTCIceGatheringStateComplete")
D.xO=new B.zv(0,"RTCPeerConnectionStateClosed")
D.Sz=new B.zv(1,"RTCPeerConnectionStateFailed")
D.SA=new B.zv(2,"RTCPeerConnectionStateDisconnected")
D.SB=new B.zv(3,"RTCPeerConnectionStateNew")
D.SC=new B.zv(4,"RTCPeerConnectionStateConnecting")
D.SD=new B.zv(5,"RTCPeerConnectionStateConnected")
D.SE=new B.zw(0,"veryLow")
D.xP=new B.zw(1,"low")
D.SF=new B.zw(2,"medium")
D.SG=new B.zw(3,"high")
D.bbB=new B.zx(0,"RTCSignalingStateStable")
D.bbC=new B.zx(1,"RTCSignalingStateHaveLocalOffer")
D.bbD=new B.zx(2,"RTCSignalingStateHaveRemoteOffer")
D.bbE=new B.zx(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbF=new B.zx(4,"RTCSignalingStateHaveRemotePrAnswer")
D.SH=new B.zx(5,"RTCSignalingStateClosed")
D.bbG=new B.WV(0,0,0)
D.xQ=new B.ahK(0,"RTCVideoViewObjectFitContain")
D.SI=new B.ahK(1,"RTCVideoViewObjectFitCover")
D.za=new A.C(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkt=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cpO=null
$.czy=!1
$.cxM=1
$.d6a=A.W(["very-low",D.SE,"low",D.xP,"medium",D.SF,"high",D.SG],y.N,A.aA("zw"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"da6","aCp",()=>new B.b0W())
x($,"d88","crd",()=>C.d.q(A.aD(A.aD(A.aD(A.cqR(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"dfu","cJ0",()=>A.W([D.SE,"very-low",D.xP,"low",D.SF,"medium",D.SG,"high"],A.aA("zw"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"EfypoJmbjqlx+6ZG+lCOZ6ZT+Ys=");