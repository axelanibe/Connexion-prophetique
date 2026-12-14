((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J5:function J5(){},YK:function YK(d){this.$ti=d},b8_:function b8_(d){this.a=d},b80:function b80(d,e){this.a=d
this.b=e},
cDW(d){var x
A.aBP()
if(d.length===0)return
x=A.cc(new B.cif(d))
self.window.addEventListener("beforeunload",x)
$.cqw=new B.cie(x)},
cif:function cif(d){this.a=d},
cie:function cie(d){this.a=d},
aEJ(d){var x,w,v=new B.aEK(),u=J.P(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.af(u.h(d,"appele_id"))
A.af(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEI(t,x,w)},
coE(d){var x,w,v,u=J.P(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hz(t,y.N,y.z):C.aG
if(u.h(d,"cree_le")!=null)A.br(J.n(u.h(d,"cree_le")))
return new B.Mi(s,x,w,v)},
cMw(d){var x,w,v,u,t,s,r=J.P(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahp
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hz(s,u,t))}return new B.abA(x)},
cEY(d){var x=J.P(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oa(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.avb(w,v)},
d1C(d){var x,w,v=J.P(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.avg(u,A.hu(w)?w:null,v)},
aEI:function aEI(d,e,f){this.a=d
this.c=e
this.w=f},
aEK:function aEK(){},
Mi:function Mi(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abA:function abA(d){this.a=d},
aBX(d){return B.d2H(d)},
d2H(d){var x=0,w=A.l(y.y),v
var $async$aBX=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBX,w)},
cn4(d,e,f,g,h,i,j,k,l,m){return new B.rK(f,m,h,l,i,d,j,k,e,g,null)},
cAF(d,e,f,g,h,i,j,k,l,m,n){return new B.aou(e,g,f,d,n,k,j,i,h,l,m,null)},
cCK(d,e){var x=null
return new A.I(C.oI,A.d(d.toUpperCase(),x,2,C.T,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
rK:function rK(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1v:function a1v(d,e){var _=this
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
bmP:function bmP(d){this.a=d},
bmO:function bmO(){},
bmD:function bmD(d){this.a=d},
bmE:function bmE(d){this.a=d},
bmC:function bmC(d){this.a=d},
bmF:function bmF(d){this.a=d},
bmG:function bmG(){},
bmH:function bmH(d){this.a=d},
bmB:function bmB(d,e){this.a=d
this.b=e},
bmI:function bmI(){},
bmJ:function bmJ(d){this.a=d},
bmf:function bmf(d){this.a=d},
bmi:function bmi(d){this.a=d},
bmj:function bmj(d){this.a=d},
bmk:function bmk(d){this.a=d},
bmh:function bmh(d){this.a=d},
bml:function bml(d){this.a=d},
bmm:function bmm(d){this.a=d},
bmn:function bmn(d){this.a=d},
bmg:function bmg(d,e){this.a=d
this.b=e},
bmo:function bmo(){},
bmp:function bmp(d){this.a=d},
bmL:function bmL(d){this.a=d},
bmM:function bmM(d){this.a=d},
bme:function bme(d){this.a=d},
bmz:function bmz(d){this.a=d},
bmA:function bmA(d){this.a=d},
bmw:function bmw(d,e){this.a=d
this.b=e},
bmx:function bmx(d){this.a=d},
bmy:function bmy(d){this.a=d},
bmK:function bmK(){},
bma:function bma(d,e){this.a=d
this.b=e},
bm7:function bm7(d,e){this.a=d
this.b=e},
bm8:function bm8(d){this.a=d},
bm9:function bm9(d,e){this.a=d
this.b=e},
bmd:function bmd(d){this.a=d},
bm6:function bm6(d){this.a=d},
bm4:function bm4(d){this.a=d},
bm5:function bm5(d,e){this.a=d
this.b=e},
bmb:function bmb(){},
bmc:function bmc(){},
bmr:function bmr(d){this.a=d},
bms:function bms(d){this.a=d},
bmt:function bmt(d){this.a=d},
bmu:function bmu(d){this.a=d},
bmq:function bmq(d){this.a=d},
bmv:function bmv(d){this.a=d},
bmN:function bmN(d){this.a=d},
aou:function aou(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a0b:function a0b(d,e){this.c=d
this.a=e},
Ay:function Ay(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OP:function OP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
atP:function atP(d,e){var _=this
_.d=$
_.dm$=d
_.b1$=e
_.c=_.a=null},
c2a:function c2a(d,e){this.a=d
this.b=e},
a8e:function a8e(){},
d69(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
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
return A.W(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cE6(d){var x=new B.ciK(),w=J.P(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ai(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
ciK:function ciK(){},
b6E:function b6E(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6G:function b6G(d){this.a=d},
b6H:function b6H(d){this.a=d},
b6I:function b6I(d){this.a=d},
b6F:function b6F(d){this.a=d},
abg:function abg(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aIc:function aIc(d){this.a=d},
aId:function aId(d){this.a=d},
cEp(d){var x=y.U,w=A.G(new A.a6(A.a(d.split(" "),y.s),new B.cju(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gP(w),0).toUpperCase()
return(J.q(C.c.gP(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
cju:function cju(){},
afd:function afd(){this.a=null},
aTM:function aTM(d){this.a=d},
b1a:function b1a(){},
qh:function qh(d,e,f){this.e=d
this.a=e
this.b=f},
aXg:function aXg(d){this.a=d},
aXh:function aXh(d){this.a=d},
cnR(d){var x=new B.afI(d)
x.aSU(d)
return x},
afI:function afI(d){this.d=d
this.c=null},
aXd:function aXd(d){this.a=d},
aXe:function aXe(d){this.a=d},
aXf:function aXf(d){this.a=d},
UE:function UE(){},
aX2:function aX2(){},
aX3:function aX3(){},
aX4:function aX4(d){this.a=d},
aX1:function aX1(d){this.a=d},
cS3(d,e){var x=y.N
x=new B.ahL(d,e,A.A(x,y.E),A.A(x,y.z))
x.aT3(d,e)
return x},
ahL:function ahL(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b1c:function b1c(d){this.a=d},
b1d:function b1d(d){this.a=d},
b1e:function b1e(d){this.a=d},
b1f:function b1f(d){this.a=d},
b1g:function b1g(d){this.a=d},
b1h:function b1h(d){this.a=d},
b1i:function b1i(d){this.a=d},
b1j:function b1j(d){this.a=d},
b1b:function b1b(d){this.a=d},
b1k:function b1k(d){this.a=d},
cS6(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dn(x,A.a_(x).i("dn<1,aL>"))
x=J.cH(x,new B.b1o(),y.W)
return A.G(x,!0,x.$ti.i("aE.E"))},
cS5(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b1n(w))
return w},
cS4(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b1m(w))
return w},
b1o:function b1o(){},
b1n:function b1n(d){this.a=d},
b1m:function b1m(d){this.a=d},
ahN:function ahN(d){this.a=d},
b1p:function b1p(){},
cot:function cot(d){this.a=d},
d45(){return C.c.nC(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cjE())!==-1},
cjE:function cjE(){},
cyr(){var x=A.a([],y.d),w=$.cys
$.cys=w+1
return new B.WV(w,x,D.bbN,$.ae())},
WV:function WV(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.db$=0
_.dx$=g
_.fr$=_.dy$=0},
b1v:function b1v(d){this.a=d},
b1r:function b1r(d){this.a=d},
b1s:function b1s(d){this.a=d},
b1t:function b1t(d){this.a=d},
b1u:function b1u(){},
cwc(d,e,f,g){var x,w={}
w.a=d
x=new B.adR(g.i("adR<0>"))
x.aSA(e,f,w,g)
return x},
adR:function adR(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aQd:function aQd(d,e){this.a=d
this.b=e},
aQc:function aQc(d){this.a=d},
a2f:function a2f(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bqV:function bqV(){},
akl:function akl(d){this.b=this.a=$
this.$ti=d},
akm:function akm(){},
cmv(d,e){return B.cLw(d,e)},
cLw(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$cmv=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4P("ws")&&!d.a4P("wss"))throw A.m(A.fw(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BE(r,A.iD(null,null,null,!1,y.D))
u=new A.aM($.aQ,y.cF)
p=new A.bu(u,y.V)
if(J.t(r.readyState,1))p.dh(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i7(new B.Nj("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r4(r,"open",!1,y.C).gP(0).bl(0,new B.aH3(p,q),y.H)
t=y.C
s=y.H
new A.r4(r,"error",!1,t).gP(0).bl(0,new B.aH4(p,q),s)
A.ih(r,"message",new B.aH5(q),!1,y.m)
new A.r4(r,"close",!1,t).gP(0).bl(0,new B.aH6(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cmv,w)},
BE:function BE(d,e){this.a=d
this.b=e},
aH3:function aH3(d,e){this.a=d
this.b=e},
aH4:function aH4(d,e){this.a=d
this.b=e},
aH5:function aH5(d){this.a=d},
aH6:function aH6(d,e){this.a=d
this.b=e},
cpa(){return new B.Ni("Connection Closed")},
wu:function wu(){},
ML:function ML(d){this.a=d},
I3:function I3(d){this.a=d},
Iu:function Iu(d,e){this.a=d
this.b=e},
Nj:function Nj(d){this.a=d},
Ni:function Ni(d){this.a=d},
cKQ(d){var x=null,w=$.aQ,v=new B.akl(y.Z),u=y.X,t=A.iD(x,x,x,!0,u),s=A.iD(x,x,x,!0,u)
v.a=B.cwc(new A.df(s,A.y(s).i("df<1>")),new A.Pj(t),!0,u)
v.b=B.cwc(new A.df(t,A.y(t).i("df<1>")),new A.Pj(s),!1,u)
v=new B.aDb(new A.bu(new A.aM(w,y.d4),y.w),v)
v.aSk(d)
return v},
aDb:function aDb(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aDf:function aDf(d){this.a=d},
aDc:function aDc(d){this.a=d},
aDd:function aDd(d){this.a=d},
aDe:function aDe(d,e){this.a=d
this.b=e},
aDg:function aDg(d){this.a=d},
azi:function azi(d,e){this.b=d
this.a=e},
alW:function alW(d){this.a=d},
d3F(d){switch(d){case"new":return D.bbA
case"checking":return D.bbB
case"connected":return D.bbD
case"completed":return D.bbC
case"failed":return D.Sx
case"disconnected":return D.bbF
case"closed":return D.Sy
case"count":return D.bbE}return D.Sy},
d3G(d){switch(d){case"new":return D.Sz
case"gathering":return D.bbG
case"complete":return D.bbH}return D.Sz},
d6s(d){switch(d){case"stable":return D.bbI
case"have-local-offer":return D.bbJ
case"have-local-pranswer":return D.bbL
case"have-remote-offer":return D.bbK
case"have-remote-pranswer":return D.bbM
case"closed":return D.SI}return D.SI},
d5L(d){switch(d){case"new":return D.SC
case"connecting":return D.SD
case"connected":return D.SE
case"closed":return D.xT
case"disconnected":return D.SB
case"failed":return D.SA}return D.xT},
cFs(d){if(d==null)return null
return $.d6W.h(0,d)},
zx:function zx(d,e){this.a=d
this.b=e},
WR:function WR(d,e){this.a=d
this.b=e},
zv:function zv(d,e){this.a=d
this.b=e},
p4:function p4(d,e){this.a=d
this.b=e},
zw:function zw(d,e){this.a=d
this.b=e},
b19:function b19(){},
UF:function UF(){},
Kv:function Kv(){},
aX0:function aX0(){},
Lx:function Lx(d,e,f){this.a=d
this.b=e
this.c=f},
WS:function WS(){},
cos:function cos(){},
ahM:function ahM(){},
Ly:function Ly(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Lw:function Lw(d){this.b=d},
b1l:function b1l(d){this.d=d},
WT:function WT(){},
b1q:function b1q(){},
F2:function F2(d,e){this.a=d
this.b=e},
Za:function Za(d,e,f){this.a=d
this.b=e
this.d=f},
WU:function WU(d,e){this.b=d
this.c=e},
WW:function WW(d,e,f){this.a=d
this.b=e
this.c=f},
cqX(){var x=0,w=A.l(y.H),v
var $async$cqX=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cqX,w)},
cnu(d){var x=0,w=A.l(y.y)
var $async$cnu=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$cnu,w)},
ag3(d){var x=0,w=A.l(y.H),v
var $async$ag3=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bcG("enableSpeakerphone",A.W(["enable",d],y.N,v),v,v),$async$ag3)
case 2:return A.j(null,w)}})
return A.k($async$ag3,w)},
aZ9(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aZ9=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hz(y.f.a(A.Hq(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0B(0,u),$async$aZ9)
case 5:case 4:v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aZ9,w)},
bcG(d,e,f,g){return B.cVy(d,e,f,g,f.i("0?"))},
cVy(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcG=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcF(),$async$bcG)
case 3:v=D.O4.ck(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcG,w)},
bcF(){var x=0,w=A.l(y.H),v,u
var $async$bcF=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cAe?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.O4.ck("initialize",A.W(["options",A.A(v,u)],v,u),!1,y.H),$async$bcF)
case 4:$.cAe=!0
case 3:return A.j(null,w)}})
return A.k($async$bcF,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.J5.prototype={
F(d,e){this.a.F(0,e)},
ec(d,e){this.a.ec(d,e)},
ao(d){return this.a.ao(0)},
$ieP:1}
B.YK.prototype={
ik(d){var x=A.cD("subscription"),w=A.iD(new B.b8_(x),null,null,!0,this.$ti.y[1])
x.b=d.iw(new B.b80(this,w),w.gpQ(w),w.guc())
return new A.df(w,A.y(w).i("df<1>"))}}
B.aEI.prototype={}
B.Mi.prototype={}
B.abA.prototype={}
B.rK.prototype={
O(){return new B.a1v(A.b2(y.N),C.a0)}}
B.a1v.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.a_()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b6E(B.cyr(),B.cyr())
o.d!==$&&A.aN()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.abg(new A.ds(n,n,y.g),new A.ds(n,n,y.n))
o.e!==$&&A.aN()
o.e=v
x.ch=new B.bmP(o)
o.fy=!0
o.fx!==$&&A.aN()
o.fx=new B.afd()
u=w.x
if(u!=null){t=$.hy()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.hy()
t=o.r
s=w.e
q=w.d
p=w.f
u.bCz(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.VP()
return}if(x.f)o.Xb()
o.tB()},
Xb(){var x=0,w=A.l(y.H),v,u=this,t
var $async$Xb=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.xc("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Xb)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Xb,w)},
m(){var x=this,w=x.cy
if(w!=null)w.X(0)
w=x.db
if(w!=null)w.X(0)
w=x.dx
if(w!=null)w.X(0)
w=x.dy
if(w!=null)w.X(0)
w=x.fr
if(w!=null)w.X(0)
w=x.fx
w===$&&A.e()
w.dg()
if(x.fy)w.hc()
w=$.hy()
if(!(w.w&&w.a===x.r&&!x.y)){A.aBP()
w=x.d
w===$&&A.e()
w.hc()
w=x.e
w===$&&A.e()
w.Gh()}x.a4()},
VP(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VP=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ak()
s.w=o.grN()
o=$.hy()
s.Q=o.y
s.as=o.z
s.ay=o.as
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pa(0).length!==0
s.ch=m===!0
s.x=o.f
o=o.r
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aF(o,0,!1).ed(m)}B.cDW(s.r)
u=4
s.a.toString
o=$.ak()
x=7
return A.c(o.c1("/messagerie/appels/"+s.r+"/signaux"),$async$VP)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.coE(q)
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
break}n.f=new B.bmD(s)
n.r=new B.bmE(s)
n.w=new B.bmF(s)
s.z=!0
if(o)s.k(new B.bmG())
s.dx=A.hh(C.c9,new B.bmH(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c5(n,A.y(n).i("c5<1>")).da(s.gaz3())
o=o.w
s.fr=new A.c5(o,A.y(o).i("c5<1>")).da(new B.bmI())
s.cy=A.hh(C.ef,new B.bmJ(s))
s.yV()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VP,w)},
b1E(){var x=this.db
if(x!=null)x.X(0)
this.db=A.di(C.eg,new B.bmf(this))},
tB(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tB=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tB)
case 10:r=e
j=s.r=B.aEJ(r).a
x=8
break
case 9:i=$.ak()
x=11
return A.c(i.GO(j.c),$async$tB)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.hy()
i.bCc(j)
B.cDW(s.r)
if(s.a.f)i.a2g()
q=B.aEJ(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mz(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ak()
s.w=j.grN()
g="ice"
s.a.toString
j=$.ak()
p=j.a3h()
o=s.Mn()
x=12
return A.c(p,$async$tB)
case 12:n=e
m=B.cMw(n)
x=15
return A.c(o,$async$tB)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bmi(s))
x=16
return A.c(A.fp(C.ou,null,y.z),$async$tB)
case 16:if(s.c==null){x=1
break}s.mz(null)
x=1
break
case 14:s.b1E()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xs(A.W(["iceServers",m.a],y.N,y.z),!1),$async$tB)
case 17:j.f=new B.bmj(s)
j.r=new B.bmk(s)
j.w=new B.bml(s)
if(s.c==null){x=1
break}s.k(new B.bmm(s))
i.bJP()
s.dx=A.hh(C.c9,new B.bmn(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c5(i,A.y(i).i("c5<1>")).da(s.gaz3())
i=j.w
s.fr=new A.c5(i,A.y(i).i("c5<1>")).da(new B.bmo())
s.a.toString
i=$.ak()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ak()
j.a1D(C.d.jb("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hh(C.ef,new B.bmp(s))
s.yV()
u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
if(s.c==null){x=1
break}A.pC().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aHa(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cI?k.a:s.bdQ(g)
j.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
s.mz(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tB,w)},
bdQ(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Mn(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Mn=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9K(),$async$Mn)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HS(!1),$async$Mn)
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
return A.k($async$Mn,w)},
a9K(){var x=0,w=A.l(y.y),v,u=this
var $async$a9K=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBX(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9K,w)},
yV(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yV=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ak()
x=7
return A.c(p.c1("/messagerie/appels/"+s.r+"/signaux"),$async$yV)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.az4(B.coE(q))}u=2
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
return A.k($async$yV,w)},
az4(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Nw(d)
break
case"reponse":if(!t.a.f)return
v=B.cEY(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0A(A.W(["sdp",v.a,"type",v.b],y.N,y.z)).bl(0,new B.bmL(t),y.a).fV(new B.bmM(t))
break
case"candidat_ice":u=B.d1C(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a0r(A.W(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KR()
break
case"refuse":t.mz(A.b("Appel refus\xe9"))
break
case"annule":t.mz(A.b("Appel annul\xe9"))
break
case"termine":t.mz(A.b("Appel termin\xe9"))
break}},
KR(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KR=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r7(),$async$KR)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bme(s))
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
return A.c(q.Ga(),$async$KR)
case 14:r=e
if(s.c!=null&&!s.y)s.Xu("offre",r)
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
return A.k($async$KR,w)},
Nw(d){return this.bnc(d)},
bnc(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Nw=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cEY(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r7(),$async$Nw)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bmz(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bmA(s))
$.hy().aFq("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Gb(A.W(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Nw)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.ZJ()
s.Xu("reponse",r)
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
return A.k($async$Nw,w)},
ZJ(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$ZJ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.X(0)
t=u.fx
t===$&&A.e()
t.dg()
u.k(new B.bmw(u,!1))
t=$.hy()
t.bMi()
s=u.Q
t.aiB(u.as,s)
B.cqX()
case 1:return A.j(v,w)}})
return A.k($async$ZJ,w)},
yO(d,e,f){return this.b3I(d,e,f)},
Xu(d,e){return this.yO(d,e,!0)},
b3I(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yO=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ak()
x=6
return A.c(s.aDd(t.r,e,d),$async$yO)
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
return A.k($async$yO,w)},
Nk(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Nk=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.X(0)
r=s.fx
r===$&&A.e()
r.dg()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ak()
x=9
return A.c(q.QW(r,"termine"),$async$Nk)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.aBP()
$.hy().If()
r=s.c
if(r!=null)A.N(r,!1).bp()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nk,w)},
awu(){var x=this
if(!x.x||x.y)return
$.hy().bO9()
x.k(new B.bmx(x))
$.aU.aM$.push(new B.bmy(x))},
mz(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.X(0)
x=v.fx
x===$&&A.e()
x.dg()
x=v.r
if(x.length!==0){v.a.toString
w=$.ak()
w.QW(x,"termine").fV(new B.bmK())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.R(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.r,u,u,u,u,u,u,u,u,u))
A.aBP()
$.hy().If()
x=v.c
if(x!=null)A.N(x,!1).bp()},
VZ(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VZ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8M(u),$async$VZ)
case 2:if(v.c!=null)v.k(new B.bma(v,u))
$.hy().aiB(v.as,u)
return A.j(null,w)}})
return A.k($async$VZ,w)},
VY(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VY=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.VQ(!v.as),$async$VY)
case 2:u=$.hy()
t=v.Q
u.aiB(v.as,t)
return A.j(null,w)}})
return A.k($async$VY,w)},
VQ(d){return this.aVc(d)},
aVc(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VQ=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Ja(d),$async$VQ)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.al(o)
A.pC().$1("Appel : haut-parleur impossible : "+A.aHa(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bm7(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VQ,w)},
CM(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CM=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fo(),$async$CM)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.UK(!0),$async$CM)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bm8(u))
$.hy().aFp(!0)
u.Xu("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.UK(q),$async$CM)
case 7:if(u.c!=null)u.k(new B.bm9(u,q))
$.hy().aFp(q)
case 1:return A.j(v,w)}})
return A.k($async$CM,w)},
K6(){var x=0,w=A.l(y.H),v=this,u
var $async$K6=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0K(),$async$K6)
case 2:return A.j(null,w)}})
return A.k($async$K6,w)},
aya(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.hy()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b6(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b6(C.e.l(C.e.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
W_(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$W_=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fo(),$async$W_)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bmd(u))
$.hy().aFq("video")
u.Xu("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$W_,w)},
JL(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$JL=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.V6(),$async$JL)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c6(s)?A.b("Statistiques indisponibles pour cet appel."):B.cE6(s)
t=u.c
t.toString
x=4
return A.c(A.bB(null,null,!0,null,new B.bm6(r),t,null,!0,y.H),$async$JL)
case 4:case 1:return A.j(v,w)}})
return A.k($async$JL,w)},
K9(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$K9=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fv(),$async$K9)
case 5:if(u.c!=null)u.k(new B.bmb())
x=1
break
case 4:x=6
return A.c(t.Bi(),$async$K9)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bmc())
case 1:return A.j(v,w)}})
return A.k($async$K9,w)},
bhm(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azk,u,u,new B.bmr(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d1,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.awB:D.aww,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bms(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azi,u,u,new B.bmt(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d1,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az0,u,u,new B.bmu(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dG(D.tI,new B.bmv(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pa(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dX(p,A.ahO(o.e,!1,C.xV),C.v,!1,p,q.gao8(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aZ)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.be(A.z(A.a([new B.OP(x,v,u,56,p),C.W,B.cCK(x,22),C.u,A.d(q.aya(),p,p,p,p,p,D.zg,p,p,p)],y.p),C.n,C.j,C.I),p,p)}x=A.a([A.ET(0,x)],y.p)
if(q.ch)x.push(A.ez(p,A.iq(A.Q(12),A.ahO(o.d,!0,C.xV),C.aM),160,p,p,16,16,110))
if(q.ch)x.push(A.ez(p,new A.ab(36,36,A.aA(!1,D.azj,C.l,p,C.q,p,p,p,p,q.gao8(),p,A.cg(C.ahm,p,p,p,p,C.S,C.cv,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.ez(p,new B.a0b(q.gawt(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.ez(24,B.cAF(q.ay,!0,v,o,q.gaoc(),q.gao7(),q.gao9(),q.gaoa(),q.gauW(),q.gaw9(),!0),p,p,0,0,p,p))
x=A.ec(C.bh,x,C.m,C.bl,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.ez(p,A.oV(A.ahO(o.e,!1,C.q_),0),1,p,0,p,0,1))
if(q.x)v.push(A.ez(p,new B.a0b(q.gawt(),p),p,p,16,p,16,p))
o=B.cCK(q.a.e,24)
u=A.d(q.aya(),p,p,p,p,p,D.zg,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.X(A.be(new B.OP(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.z(A.a([C.W,o,C.u,new A.I(C.oI,u,p),t,B.cAF(q.ay,!1,r,s,q.gaoc(),q.gao7(),q.gao9(),q.gaoa(),q.gauW(),q.gaw9(),q.x),C.W],x),C.n,C.j,C.k))
v=A.ec(C.bh,v,C.m,C.bl,p)
o=v}return A.ER(w,A.dp(p,C.i,A.ee(!0,o,C.S,!0),p,p,p),new B.bmN(q),y.K)}}
B.aou.prototype={
v(d){var x,w,v=this,u=null,t=A.Q(28),s=A.X(new B.Ay(C.vn,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awD:D.awE,q=A.b("Appel vid\xe9o")
r=A.X(new B.Ay(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awm:D.awl
w=y.p
q=A.U(A.a([s,r,A.X(new B.Ay(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.j,C.k,u,u)
x=A.b("Plus")
return A.T(u,A.z(A.a([q,C.W,A.U(A.a([A.X(new B.Ay(C.Ez,!1,x,v.r?v.Q:u,u,u),1),A.X(new B.Ay(C.ve,!1,A.b("Terminer"),v.as,C.bL,u),1),D.at5],w),C.n,u,C.j,C.k,u,u)],w),C.n,C.j,C.I),C.l,u,u,new A.Y(D.tI,u,u,t,u,u,C.z),u,u,u,C.oG,D.an5,u,u,u)}}
B.a0b.prototype={
v(d){var x=null
return A.z(A.a([new A.ab(48,48,A.aA(!1,D.az_,C.l,x,C.q,x,x,x,x,this.c,x,A.cg(C.id,x,x,x,x,C.S,C.cv,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.WB,x,x,x)],y.p),C.n,C.j,C.I)}}
B.Ay.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.id
if(!r)x=C.f
else x=u.d?C.i:C.f
r=u.f
w=r==null?0.4:1
v=A.cg(s,t,t,t,t,C.S,C.cv,t,t)
return A.oV(A.z(A.a([new A.ab(72,72,A.aA(!1,A.ax(u.c,x,t,t,30),C.l,t,C.q,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bky,C.a1,t,t)],y.p),C.n,C.j,C.I),w)}}
B.OP.prototype={
O(){return new B.atP(null,null)}}
B.atP.prototype={
V(){var x,w=this
w.a_()
x=A.cy(null,A.cW(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Th(0,!0)
w.d!==$&&A.aN()
w.d=x},
aS(d){var x,w
this.b9(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cW(0,0,x?1100:2400,0)
w.Th(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aRp()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jf(v,x,v,v,t):A.jf(C.p,v,A.d(B.cEp(u.c),v,v,v,v,v,A.r(v,v,C.i,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ab(r,r,A.hK(q,new B.c2a(w,s),u),v)}}
B.a8e.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a4()},
bQ(){this.cs()
this.cd()
this.en()}}
B.b6E.prototype={
gaH_(){return this.e},
gaDN(){return this.c},
HS(d){return this.bLZ(!1)},
bLZ(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HS=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iO(0),$async$HS)
case 3:$.aCz()
s=y.N
r=A.W(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.UE().BR(0,A.W(["audio",r,"video",!1],s,y.z)),$async$HS)
case 4:q=f
u.b=q
t.sC3(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HS,w)},
xs(d,e){return this.bMS(d,!1)},
bMS(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xs=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iO(0),$async$xs)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HS(!1),$async$xs)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aCz().agB(d,A.A(y.N,y.z)),$async$xs)
case 6:t=v.a=g
s=u.IY(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a0o(0,p,u),$async$xs)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.Em(),$async$xs)
case 11:t.e=new B.b6G(v)
t.Q=new B.b6H(v)
t.d=new B.b6I(v)
return A.j(null,w)}})
return A.k($async$xs,w)},
b1o(d){var x,w,v,u=this
u.c=d
x=d.pa(0)
w=x.length!==0?C.c.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sC3(0,d)
u.JZ()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sC3(0,d)
v=u.r
if(v!=null)v.$0()}}},
JZ(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$JZ=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Ue(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aZ9(n,s),$async$JZ)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.al(l)
A.pC().$1("Appel : volume distant impossible : "+A.aHa(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$JZ,w)},
Em(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Em=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.W(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cS6(o)
m=B.cS5(o)
B.cS4(o)
r=new B.b1l(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Je(r),$async$Em)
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
return A.k($async$Em,w)},
Ga(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Ga=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1T(0),$async$Ga)
case 3:t=e
x=4
return A.c(s.Jc(0,t),$async$Ga)
case 4:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ga,w)},
Gb(d){return this.bBn(d)},
bBn(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Gb=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Jf(0,new B.F2(d.h(0,"sdp"),d.h(0,"type"))),$async$Gb)
case 3:x=4
return A.c(s.a1P(0),$async$Gb)
case 4:t=f
x=5
return A.c(s.Jc(0,t),$async$Gb)
case 5:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Gb,w)},
a0A(d){return this.bwK(d)},
bwK(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0A=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Jf(0,new B.F2(d.h(0,"sdp"),d.h(0,"type"))),$async$a0A)
case 2:return A.j(null,w)}})
return A.k($async$a0A,w)},
a0r(d){return this.bwq(d)},
bwq(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a0r=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a0i(new B.Lx(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e7(d.h(0,"sdpMLineIndex")))),$async$a0r)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0r,w)},
a8M(d){return this.aLi(d)},
aLi(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8M=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Ue(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8M,w)},
Ja(d){return this.aL6(d)},
aL6(d){var x=0,w=A.l(y.H),v=this
var $async$Ja=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.ag3(d),$async$Ja)
case 2:v.CW=d
x=3
return A.c(v.JZ(),$async$Ja)
case 3:return A.j(null,w)}})
return A.k($async$Ja,w)},
UK(d){return this.aKY(d)},
aKY(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$UK=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pa(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$UK,w)},
a0K(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0K=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pa(0)
if(s==null)s=D.I2
if(s.length===0){x=1
break}x=3
return A.c(B.cnu(C.c.gP(s)),$async$a0K)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0K,w)},
r7(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r7=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pa(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCz()
m=y.N
l=y.S
x=7
return A.c(new B.UE().BR(0,A.W(["audio",!1,"video",A.W(["facingMode","user","width",A.W(["ideal",640],m,l),"height",A.W(["ideal",480],m,l),"frameRate",A.W(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r7)
case 7:r=a2
q=J.ctm(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fv(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dS(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cE(m,y.H),$async$r7)
case 8:s.d.sC3(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cK2(e,p,m),$async$r7)
case 9:o=a2
s.as=o
x=10
return A.c(s.Em(),$async$r7)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.ctl(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9x(n)
if(!i.b(g)){f=new A.aM($.aQ,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r7)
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
return A.k($async$r7,w)},
Fo(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fo=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r7(),$async$Fo)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Ga(),$async$Fo)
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
return A.k($async$Fo,w)},
Bi(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Bi=A.h(function(a2,a3){if(a2===1){t=a3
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
$.aCz()
x=7
return A.c(new B.UE().IL(A.W(["video",!0,"audio",!1],y.N,y.z)),$async$Bi)
case 7:q=a3
p=J.ctm(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fv(p)
l=s.b
k=l==null?null:l.pa(0)
n=k==null?D.I2:k
s.ax=J.az(n)!==0?J.fv(n):null
x=8
return A.c(r.a6Z(o),$async$Bi)
case 8:s.at=q
s.ay=!0
s.d.sC3(0,q)
x=9
return A.c(s.Em(),$async$Bi)
case 9:o.c=new B.b6F(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.ctl(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9x(m)
if(!g.b(e)){d=new A.aM($.aQ,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Bi)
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
return A.k($async$Bi,w)},
Fv(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fv=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6Z(q),$async$Fv)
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
o=o==null?null:o.IY(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9x(p)
if(!k.b(i)){h=new A.aM($.aQ,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fv)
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
s.d.sC3(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fv,w)},
V6(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$V6=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aG
x=1
break}u=4
x=7
return A.c(J.cKr(o),$async$V6)
case 7:r=e
q=B.d69(r,s.Q)
s.Q=q
A.pC().$1("Appel : statistiques : "+B.cE6(q))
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
return A.k($async$V6,w)},
hc(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hc=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.IY(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9x(r)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hc)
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
return A.c(B.ag3(!1),$async$hc)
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
return A.c(y.x.b(p)?p:A.cE(p,y.H),$async$hc)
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
p=p==null?null:p.IY(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9x(q)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hc)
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
return A.c(s.d.m(),$async$hc)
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
return A.c(s.e.m(),$async$hc)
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
return A.k($async$hc,w)}}
B.abg.prototype={
gbzg(){return this.b!=null&&!this.e},
a1D(d,e){return this.bzh(d,e)},
bzh(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1D=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JY(),$async$a1D)
case 2:return A.j(null,w)}})
return A.k($async$a1D,w)},
JY(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JY=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cKQ(B.cmv(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JY)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkJ().a.F(0,C.aa.eD(A.W(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.df(o,A.y(o).i("df<1>")).bx(s.gbmf(),!0,s.gbko(),new B.aIc(s))
u=2
x=6
break
case 4:u=3
m=t
s.ada()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JY,w)},
bmg(d){var x,w,v,u
try{x=C.aa.cO(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.coE(w))}catch(u){}},
ada(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNT[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.di(A.cW(0,0,0,x),new B.aId(w))},
Gh(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Gh=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cE(s,y.H),$async$Gh)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkJ().ao(0)
x=7
return A.c(y._.b(s)?s:A.cE(s,y.z),$async$Gh)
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
return A.k($async$Gh,w)}}
B.afd.prototype={
xc(d){return this.bIU(d)},
bIU(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$xc=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QI(!1,!1):r).aW(0),$async$xc)
case 6:r=t.a
r.toString
x=7
return A.c(r.vn(A.xs(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$xc)
case 7:x=8
return A.c(t.a.jF(C.NC),$async$xc)
case 8:x=9
return A.c(t.a.iY(1),$async$xc)
case 9:t.a.eq(0).fV(new B.aTM(d))
v=1
x=5
break
case 3:v=2
p=u
s=A.al(p)
A.pC().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$xc,w)},
dg(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$dg=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aW(0)
x=6
return A.c(y.x.b(s)?s:A.cE(s,y.H),$async$dg)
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
return A.k($async$dg,w)},
hc(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hc=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cE(s,y.H),$async$hc)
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
return A.k($async$hc,w)}}
B.b1a.prototype={
agB(d,e){return this.bAX(d,e)},
bAX(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$agB=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.W(["mandatory",A.A(r,r),"optional",A.a([A.W(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i7(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cf(t)))
t=J.n(s)
v=B.cS3(C.dy.goD().bg(new A.fx(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$agB,w)}}
B.qh.prototype={
Ue(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
J.h0(w,new B.aXg(x))
return x},
pa(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
J.h0(w,new B.aXh(x))
return x},
IY(d){var x=A.G(this.Ue(0),!0,y.G)
C.c.t(x,this.pa(0))
return x}}
B.afI.prototype={
aSU(d){var x=this,w=x.d
w.addEventListener("ended",A.cc(new B.aXd(x)))
w.addEventListener("mute",A.cc(new B.aXe(x)))
w.addEventListener("unmute",A.cc(new B.aXf(x)))},
slN(d,e){this.d.enabled=e},
a0B(d,e){return this.bwN(0,e)},
bwN(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0B=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dP(v.d.applyConstraints(y.m.a(A.cf(e))),y.X),$async$a0B)
case 2:return A.j(null,w)}})
return A.k($async$a0B,w)},
aW(d){var x=0,w=A.l(y.H),v=this
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aW,w)}}
B.UE.prototype={
BR(d,e){return this.aK6(0,e)},
aK6(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BR=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d45())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fR(e.h(0,"video"),"facingMode")
e.cf(0,"video",new B.aX2())
e.cf(0,"audio",new B.aX3())}catch(a0){A.rh("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f0(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.h0(s,new B.aX4(r))
J.fR(e.h(0,"audio"),"optional")
J.n6(e.h(0,"audio"),r)}}catch(a0){q=A.al(a0)
p=A.bE(a0)
A.rh("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cf(e)
x=10
return A.c(A.dP(o.getUserMedia(h.a(n)),h),$async$BR)
case 10:m=a2
i=m
h=i.id
v=new B.qh(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dP(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BR)
case 11:l=a2
h=l
g=h.id
v=new B.qh(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
i=J.n(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$BR,w)},
IL(d){return this.aJv(d)},
aJv(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$IL=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cf(d)
n=y.m
x=10
return A.c(A.dP(s.getDisplayMedia(n.a(r)),n),$async$IL)
case 10:q=f
n=q
m=n.id
v=new B.qh(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cf(A.W(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dP(n.getUserMedia({video:m,audio:l}),y.m),$async$IL)
case 11:p=f
l=p
m=l.id
v=new B.qh(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.al(j)
n=J.n(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IL,w)}}
B.ahL.prototype={
aT3(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cc(new B.b1c(x)))
w.addEventListener("icecandidate",A.cc(new B.b1d(x)))
w.addEventListener("iceconnectionstatechange",A.cc(new B.b1e(x)))
w.onicegatheringstatechange=A.cc(new B.b1f(x))
w.addEventListener("signalingstatechange",A.cc(new B.b1g(x)))
if(!$.crV())w.addEventListener("connectionstatechange",A.cc(new B.b1h(x)))
w.addEventListener("negotiationneeded",A.cc(new B.b1i(x)))
w.addEventListener("track",A.cc(new B.b1j(x)))},
a1T(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1T=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dP(s.createOffer(y.m.a(A.cf(A.A(y.N,y.z)))),y.A),$async$a1T)
case 3:t=f
v=new B.F2(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1T,w)},
a1P(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1P=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dP(s.createAnswer(y.m.a(A.cf(A.A(y.N,y.z)))),y.A),$async$a1P)
case 3:t=f
v=new B.F2(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1P,w)},
Jc(d,e){return this.aLc(0,e)},
aLc(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Jc=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dP(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Jc)
case 2:return A.j(null,w)}})
return A.k($async$Jc,w)},
Jf(d,e){return this.aLs(0,e)},
aLs(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Jf=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dP(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Jf)
case 2:return A.j(null,w)}})
return A.k($async$Jf,w)},
a0i(d){return this.bvW(d)},
bvW(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a0i=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dP(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a0i)
case 2:return A.j(null,w)}})
return A.k($async$a0i,w)},
Uq(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Uq=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dP(r.getStats(),y.m),$async$Uq)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8E(new B.b1k(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Uq,w)},
ao(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$ao=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ao,w)},
a0o(d,e,f){return this.bwj(0,e,f)},
bwj(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a0o=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahN(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0o,w)}}
B.ahN.prototype={
a6Z(d){return this.bOE(d)},
bOE(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6Z=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.al(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6Z,w)},
Je(d){return this.aLk(d)},
aLk(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Je=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ad<1,as<p,@>>")
n=A.cf(A.G(new A.ad(o,new B.b1p(),n),!0,n.i("aE.E")))
o=n==null?A.cf([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dP(p.setParameters(r),y.X),$async$Je)
case 7:x=8
return A.c(A.dS(!0,y.y),$async$Je)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.al(l)
if(y.L.b(p)){q=p
throw A.m("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Je,w)}}
B.cot.prototype={
aW(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.al(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aW,w)}}
B.WV.prototype={
saFE(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.H1()
if(x!=null)x.style.objectFit=e},
gbOz(){return this.z!=null},
gbQX(){return"RTCVideoRenderer-"+this.Q},
azb(){var x=this,w=x.H1(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aC9(u,x.z!=null,0,t))},
sC3(d,e){var x,w,v,u,t=this
if(e==null){x=t.H1()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pa(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dn(x,A.a_(x).i("dn<1,aL>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.Ue(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dn(x,A.a_(x).i("dn<1,aL>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b3z()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.H1()
if(u!=null){u.srcObject=t.x
x=t.H1()
x.toString
t.anQ(x)}t.sp(0,t.a.bzN(t.z!=null))},
b3z(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
H1(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].X(0)
q=u.H1()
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
iO(d){var x=0,w=A.l(y.H),v=this
var $async$iO=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.HJ()
$.rk().v0("RTCVideoRenderer-"+v.Q,new B.b1v(v),!0)
return A.j(null,w)}})
return A.k($async$iO,w)},
anQ(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.adR.prototype={
aSA(d,e,f,g){var x=this,w=$.aQ
x.a!==$&&A.aN()
x.a=new B.a2f(d,x,new A.bu(new A.aM(w,y.c),y.u),e)
if(f.a.gj6())f.a=new B.YK(g.i("@<0>").aY(g).i("YK<1,2>")).ik(f.a)
w=A.iD(null,new B.aQd(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
auL(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.e()
w.ao(0)}}
B.a2f.prototype={
F(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
ec(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.b6I(d,e)},
hq(d){return this.ec(d,null)},
b6I(d,e){var x=this
if(x.w){x.a.a.ec(d,e)
return}x.c.kq(d,e)
x.auM()
x.b.auL()
x.a.a.ao(0).fV(new B.bqV())},
ao(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auL()
x.c.dh(0,x.a.a.ao(0))}return x.c.a},
auM(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieP:1}
B.akl.prototype={}
B.akm.prototype={}
B.BE.prototype={
app(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Iu(d,e))
x.ao(0)},
als(d){var x
if((this.b.b&4)!==0)throw A.m(B.cpa())
x=A.cf(d)
x.toString
this.a.send(x)},
Aa(d,e,f){return this.byU(0,e,f)},
byU(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$Aa=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cpa())
u.ao(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$Aa,w)},
$icp9:1}
B.wu.prototype={}
B.ML.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.ML&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I3.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I3&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hF(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Iu.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Iu&&e.a===this.a&&e.b===this.b},
gH(d){return A.hF([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Nj.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibK:1}
B.Ni.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aDb.prototype={
gkJ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.azi(w,x)}return v},
aSk(d){d.iS(0,new B.aDf(this),new B.aDg(this),y.a)}}
B.azi.prototype={
ao(d){var x=this.b
x.e=x.d=null
return this.aNt(0)}}
B.alW.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibK:1}
B.zx.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WR.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zv.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p4.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.zw.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b19.prototype={}
B.UF.prototype={}
B.Kv.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aX0.prototype={}
B.Lx.prototype={}
B.WS.prototype={}
B.cos.prototype={}
B.ahM.prototype={}
B.Ly.prototype={}
B.Lw.prototype={}
B.b1l.prototype={}
B.WT.prototype={}
B.b1q.prototype={}
B.F2.prototype={}
B.Za.prototype={}
B.WU.prototype={}
B.WW.prototype={
aC9(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WW(x,w,v)},
bzN(d){return this.aC9(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Mi)","bX(Lx)","bX(WU)","bX(p4)","~(@)","qh(@)","Lw(aL)","as<p,@>(Ly)","bX(cp9)","~(wu)"])
B.b8_.prototype={
$0(){return J.cK5(this.a.bo())},
$S:1}
B.b80.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.al(v)
if(y.i.b(u)){x=u
w=A.bE(v)
this.b.ec(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cif.prototype={
$1(d){var x,w,v,u=$.ak().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.eD(A.W(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cie.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEK.prototype={
$1(d){if(d==null)return null
return A.br(J.n(d))},
$S:100}
B.bmP.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmO())},
$S:0}
B.bmO.prototype={
$0(){},
$S:0}
B.bmD.prototype={
$1(d){this.a.yO("candidat_ice",d,!1)},
$S:155}
B.bmE.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmC(x))},
$S:0}
B.bmC.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmF.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmG.prototype={
$0(){},
$S:0}
B.bmH.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bmB(x,w))},
$S:27}
B.bmB.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ed(this.b)},
$S:0}
B.bmI.prototype={
$1(d){},
$S:245}
B.bmJ.prototype={
$1(d){this.a.yV()},
$S:27}
B.bmf.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yO("annule",C.aG,!1)
x.mz(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bmi.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bmj.prototype={
$1(d){this.a.yO("candidat_ice",d,!1)},
$S:155}
B.bmk.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmh(x))},
$S:0}
B.bmh.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bml.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmm.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bmn.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bmg(x,w))},
$S:27}
B.bmg.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ed(this.b)},
$S:0}
B.bmo.prototype={
$1(d){},
$S:245}
B.bmp.prototype={
$1(d){this.a.yV()},
$S:27}
B.bmL.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.ZJ()},
$S:36}
B.bmM.prototype={
$1(d){this.a.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bme.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmz.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmA.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bmw.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aF(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.bmx.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bmy.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bp()},
$S:7}
B.bmK.prototype={
$1(d){return A.A(y.N,y.z)},
$S:179}
B.bma.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bm7.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bm8.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bm9.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bmd.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bm6.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d1,x,x,x),v=this.a,u=A.cL(A.d(v,x,x,x,x,x,C.d1,x,x,x),x,C.v,x,x,x,C.H)
return A.bN(A.a([A.aG(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.bm4(d),x,x),A.aG(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.bm5(v,d),x,x)],y.p),D.tI,u,x,w)},
$S:9}
B.bm4.prototype={
$0(){return A.N(this.a,!1).bp()},
$S:0}
B.bm5.prototype={
$0(){var x,w,v=null
A.rA(new A.oo(this.a))
x=this.b
A.N(x,!1).bp()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.R(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.r,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bmb.prototype={
$0(){},
$S:0}
B.bmc.prototype={
$0(){},
$S:0}
B.bmr.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bp()
x.K6()},
$S:0}
B.bms.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bp()
x.K9()},
$S:0}
B.bmt.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bp()
x.JL()},
$S:0}
B.bmu.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Sb().bl(0,new B.bmq(x),y.H)},
$S:0}
B.bmq.prototype={
$1(d){return this.a.awu()},
$S:5}
B.bmv.prototype={
$1(d){return A.ee(!0,A.z(this.a,C.n,C.j,C.I),C.S,!0)},
$S:72}
B.bmN.prototype={
$2(d,e){if(!d)this.a.Nk()},
$S:233}
B.c2a.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.czM(A.T(u,u,C.l,u,u,new A.Y(u,u,A.b0(C.p.aP(t*(1-s)),C.x,3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.Y(u,u,A.b0(C.p,C.x,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.ec(C.a2,A.a([s,w,e],y.p),C.m,C.bl,u)},
$S:1261}
B.ciK.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1262}
B.b6G.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.W(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6H.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gP(x):null
if(w!=null)this.a.b1o(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6I.prototype={
$1(d){var x
if(d===D.Sx){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6F.prototype={
$0(){var x=this.a
if(x.ay){x.Fv()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aIc.prototype={
$1(d){return this.a.ada()},
$S:24}
B.aId.prototype={
$0(){var x=this.a
if(!x.e)x.JY()},
$S:0}
B.cju.prototype={
$1(d){return d.length!==0},
$S:6}
B.aTM.prototype={
$1(d){A.pC().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:33}
B.aXg.prototype={
$1(d){return this.a.push(B.cnR(d))},
$S:24}
B.aXh.prototype={
$1(d){return this.a.push(B.cnR(d))},
$S:24}
B.aXd.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aXe.prototype={
$1(d){},
$S:28}
B.aXf.prototype={
$1(d){},
$S:28}
B.aX2.prototype={
$0(){return!1},
$S:39}
B.aX3.prototype={
$0(){return!1},
$S:39}
B.aX4.prototype={
$1(d){J.h0(d,new B.aX1(this.a))},
$S:155}
B.aX1.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:50}
B.b1c.prototype={
$1(d){},
$S:28}
B.b1d.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lx(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b1e.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d3F(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.crV())switch(w.cx.a){case 0:w.cy=D.SC
break
case 1:w.cy=D.SD
break
case 3:w.cy=D.SE
break
case 5:w.cy=D.SA
break
case 6:w.cy=D.SB
break
case 7:w.cy=D.xT
break
default:break}},
$S:33}
B.b1f.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d3G(w.iceGatheringState)},
$S:33}
B.b1g.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d6s(w.signalingState)},
$S:33}
B.b1h.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d5L(w.connectionState)},
$S:33}
B.b1i.prototype={
$1(d){},
$S:33}
B.b1j.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cnR(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
v=J.cH(w,new B.b1b(v),y.h)
u.$1(new B.WU(A.G(v,!0,v.$ti.i("aE.E")),x))}},
$S:28}
B.b1b.prototype={
$1(d){return new B.qh(d,d.id,this.a.as)},
$S:z+7}
B.b1k.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hq(d)),u=A.A(y.N,y.z)
for(x=v.ge4(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Za(d.id,d.type,u))},
$S:1263}
B.b1o.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hq(d)),u=J.dw(v)
if(u.ah(v,w))u.j(v,w,C.h.D(A.ij(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Lw(x)},
$S:z+8}
B.b1n.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hq(d.rid),k=d.active,j=d.maxBitrate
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
k=B.cFs(p.h(0,"priority"))
l=k==null?D.xU:k
this.a.push(new B.Ly(q,r,s,u,t,v,w,x,j,l,B.cFs(p.h(0,"networkPriority"))))},
$S:24}
B.b1m.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.by(v)
u=d.parameters
u=u==null?s:A.Hq(u)
t=y.z
t=A.W(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahM())},
$S:24}
B.b1p.prototype={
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
x=$.cJK()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cjE.prototype={
$1(d){return J.ip(self.window.navigator.userAgent,A.bt(d,!1,!1))},
$S:6}
B.b1v.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.D)(w),++u)w[u].X(0)
C.c.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.anQ(t)
v=y.bU.c
w.push(A.ih(t,"canplay",new B.b1r(x),!1,v))
w.push(A.ih(t,"resize",new B.b1s(x),!1,v))
w.push(A.ih(t,"error",new B.b1t(t),!1,v))
w.push(A.ih(t,"ended",new B.b1u(),!1,v))
return t},
$S:147}
B.b1r.prototype={
$1(d){this.a.azb()},
$S:24}
B.b1s.prototype={
$1(d){this.a.azb()},
$S:24}
B.b1t.prototype={
$1(d){var x,w,v=this.a.error
A.rh("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.NG.h(0,A.aD(v,"code"))
x.toString
w=!J.t(A.aD(v,"message"),"")?A.aD(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oY(x,C.NF.h(0,A.aD(v,"code")),w,null))},
$S:23}
B.b1u.prototype={
$1(d){},
$S:24}
B.aQd.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iw(w.glD(w),new B.aQc(v),w.guc())},
$S:0}
B.aQc.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.auM()
x=x.b
x===$&&A.e()
x.ao(0)},
$S:0}
B.bqV.prototype={
$1(d){},
$S:25}
B.aH3.prototype={
$1(d){this.a.dh(0,this.b)},
$S:28}
B.aH4.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i7(new B.Nj("Failed to connect WebSocket"))
else this.b.app(1006,"error")},
$S:28}
B.aH5.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cD("data")
if(typeof x==="string")w.b=new B.ML(A.bD(x))
else if(typeof x==="object"&&A.cwO(y.m.a(x),"ArrayBuffer"))w.b=new B.I3(A.KG(y.R.a(x),0,null))
else throw A.m(A.ar("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bo())},
$S:23}
B.aH6.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dh(0,this.b)
this.b.app(d.code,d.reason)},
$S:28}
B.aDf.prototype={
$1(d){var x=d.b,w=this.a
new A.df(x,A.y(x).i("df<1>")).da(new B.aDc(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.df(x,A.y(x).i("df<1>")).bJf(new B.aDd(d),new B.aDe(w,d))
w.f.dz(0)},
$S:z+10}
B.aDc.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.ML
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.I3
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.Iu){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ao(0)}}},
$S:z+11}
B.aDd.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.cpa())
s=A.cf(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.als(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.als(new Uint8Array(A.bI(u)))
break $label1$1}t=A.b8("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.al(r) instanceof B.Ni))throw r}},
$S:18}
B.aDe.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.Aa(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.al(q) instanceof B.Ni))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aDg.prototype={
$1(d){var x,w=d instanceof A.ZW?d:new B.alW(J.n(d)),v=this.a
v.f.i7(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hq(w)
v=v.a
v===$&&A.e()
v.ao(0)},
$S:33};(function aliases(){var x=B.J5.prototype
x.aNt=x.ao
x=B.a8e.prototype
x.aRp=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1v.prototype,"gaz3","az4",2)
w(v,"gaw9","Nk",0)
w(v,"gawt","awu",1)
w(v,"gaoa","VZ",0)
w(v,"gao9","VY",0)
w(v,"gao7","CM",0)
w(v,"gao8","K6",0)
w(v,"gaoc","W_",0)
w(v,"gauW","bhm",1)
x(v=B.abg.prototype,"gbmf","bmg",6)
w(v,"gbko","ada",1)
w(B.WV.prototype,"gdG","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J5,B.aEI,B.Mi,B.abA,B.b6E,B.abg,B.afd,B.b19,B.UF,B.Kv,B.aX0,B.WS,B.WT,B.b1q,B.akm,B.a2f,B.akl,B.BE,B.wu,B.Nj,B.alW,B.Lx,B.cos,B.ahM,B.Ly,B.Lw,B.b1l,B.F2,B.Za,B.WU,B.WW])
v(B.YK,A.hg)
w(A.BQ,[B.b8_,B.cie,B.bmP,B.bmO,B.bmE,B.bmC,B.bmF,B.bmG,B.bmB,B.bmf,B.bmi,B.bmk,B.bmh,B.bml,B.bmm,B.bmg,B.bme,B.bmz,B.bmA,B.bmw,B.bmx,B.bma,B.bm7,B.bm8,B.bm9,B.bmd,B.bm4,B.bm5,B.bmb,B.bmc,B.bmr,B.bms,B.bmt,B.bmu,B.b6F,B.aId,B.aX2,B.aX3,B.aQd,B.aQc,B.aDe])
w(A.rB,[B.b80,B.cif,B.aEK,B.bmD,B.bmH,B.bmI,B.bmJ,B.bmj,B.bmn,B.bmo,B.bmp,B.bmL,B.bmM,B.bmy,B.bmK,B.bm6,B.bmq,B.bmv,B.ciK,B.b6G,B.b6H,B.b6I,B.aIc,B.cju,B.aTM,B.aXg,B.aXh,B.aXd,B.aXe,B.aXf,B.aX4,B.b1c,B.b1d,B.b1e,B.b1f,B.b1g,B.b1h,B.b1i,B.b1j,B.b1b,B.b1o,B.b1n,B.b1m,B.b1p,B.cjE,B.b1v,B.b1r,B.b1s,B.b1t,B.b1u,B.bqV,B.aH3,B.aH4,B.aH5,B.aH6,B.aDf,B.aDc,B.aDd,B.aDg])
w(A.a0,[B.rK,B.OP])
w(A.a2,[B.a1v,B.a8e])
w(A.RC,[B.bmN,B.c2a,B.aX1,B.b1k])
w(A.a1,[B.aou,B.a0b,B.Ay])
v(B.atP,B.a8e)
v(B.b1a,B.b19)
v(B.qh,B.UF)
v(B.afI,B.Kv)
v(B.UE,B.aX0)
v(B.ahL,B.WS)
v(B.ahN,B.WT)
v(B.cot,B.b1q)
v(B.WV,A.dO)
w(B.akm,[B.adR,B.aDb])
w(B.wu,[B.ML,B.I3,B.Iu])
v(B.Ni,B.Nj)
v(B.azi,B.J5)
w(A.aqf,[B.zx,B.WR,B.zv,B.p4,B.zw])
x(B.a8e,A.eA)})()
A.ayS(b.typeUniverse,JSON.parse('{"J5":{"eP":["1"]},"YK":{"hg":["1","2"],"hg.S":"1","hg.T":"2"},"OP":{"a0":[],"o":[]},"rK":{"a0":[],"o":[]},"a1v":{"a2":["rK"]},"aou":{"a1":[],"o":[]},"a0b":{"a1":[],"o":[]},"Ay":{"a1":[],"o":[]},"atP":{"a2":["OP"]},"qh":{"UF":[]},"afI":{"Kv":[]},"ahL":{"WS":[]},"ahN":{"WT":[]},"WV":{"dO":["WW"],"b_":[]},"a2f":{"eP":["1"]},"BE":{"cp9":[]},"ML":{"wu":[]},"I3":{"wu":[]},"Iu":{"wu":[]},"Nj":{"bK":[]},"Ni":{"bK":[]},"azi":{"eP":["@"]},"alW":{"bK":[]}}'))
A.cBr(b.typeUniverse,JSON.parse('{"J5":1,"a2f":1,"akm":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("BE"),L:x("bK"),_:x("aw<@>"),x:x("aw<~>"),T:x("B<as<p,K>>"),t:x("B<as<p,@>>"),Q:x("B<Kv>"),B:x("B<ahM>"),O:x("B<Ly>"),o:x("B<Za>"),d:x("B<kl<@>>"),s:x("B<p>"),p:x("B<o>"),r:x("B<ah?>"),m:x("aL"),M:x("Ul<ah?,ah?>"),l:x("J<aL>"),F:x("J<as<p,@>>"),J:x("J<Za>"),j:x("J<@>"),I:x("J<x>"),P:x("as<p,@>"),f:x("as<@,@>"),E:x("UF"),G:x("Kv"),h:x("qh"),R:x("t2"),a:x("bX"),K:x("ah"),W:x("Lw"),Y:x("WS"),e:x("WT"),v:x("F2"),Z:x("akl<ah?>"),N:x("p"),i:x("tK"),k:x("fZ"),D:x("wu"),U:x("a6<p>"),g:x("ds<Mi>"),n:x("ds<~>"),V:x("bu<BE>"),u:x("bu<@>"),w:x("bu<~>"),bU:x("a1C<aL>"),C:x("r4<aL>"),cF:x("aM<BE>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("H0"),y:x("K"),z:x("@"),S:x("x"),A:x("aL?"),cO:x("as<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tI=new A.Z(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.C)
D.ahp=new B.abA(C.bb)
D.an5=new A.S(8,20,8,20)
D.at5=new A.dx(1,C.aT,C.yM,null)
D.awl=new A.a9(58337,"MaterialIcons",null,!1)
D.awm=new A.a9(58341,"MaterialIcons",null,!1)
D.aww=new A.a9(58721,"MaterialIcons",null,!0)
D.awB=new A.a9(58888,"MaterialIcons",null,!1)
D.awD=new A.a9(59048,"MaterialIcons",null,!1)
D.awE=new A.a9(59049,"MaterialIcons",null,!1)
D.az0=new A.au(C.vj,null,C.f,null,null)
D.az_=new A.au(C.vj,28,C.f,null,null)
D.awN=new A.a9(61044,"MaterialIcons",null,!1)
D.azi=new A.au(D.awN,null,C.f,null,null)
D.EJ=new A.a9(58923,"MaterialIcons",null,!1)
D.azk=new A.au(D.EJ,null,C.f,null,null)
D.azj=new A.au(D.EJ,20,C.f,null,null)
D.aNT=A.a(x([1,2,4,8,16]),A.aB("B<x>"))
D.I2=A.a(x([]),y.Q)
D.O4=new A.fX("FlutterWebRTC.Method",C.bE,null)
D.bbA=new B.p4(0,"RTCIceConnectionStateNew")
D.bbB=new B.p4(1,"RTCIceConnectionStateChecking")
D.bbC=new B.p4(2,"RTCIceConnectionStateCompleted")
D.bbD=new B.p4(3,"RTCIceConnectionStateConnected")
D.bbE=new B.p4(4,"RTCIceConnectionStateCount")
D.Sx=new B.p4(5,"RTCIceConnectionStateFailed")
D.bbF=new B.p4(6,"RTCIceConnectionStateDisconnected")
D.Sy=new B.p4(7,"RTCIceConnectionStateClosed")
D.Sz=new B.WR(0,"RTCIceGatheringStateNew")
D.bbG=new B.WR(1,"RTCIceGatheringStateGathering")
D.bbH=new B.WR(2,"RTCIceGatheringStateComplete")
D.xT=new B.zv(0,"RTCPeerConnectionStateClosed")
D.SA=new B.zv(1,"RTCPeerConnectionStateFailed")
D.SB=new B.zv(2,"RTCPeerConnectionStateDisconnected")
D.SC=new B.zv(3,"RTCPeerConnectionStateNew")
D.SD=new B.zv(4,"RTCPeerConnectionStateConnecting")
D.SE=new B.zv(5,"RTCPeerConnectionStateConnected")
D.SF=new B.zw(0,"veryLow")
D.xU=new B.zw(1,"low")
D.SG=new B.zw(2,"medium")
D.SH=new B.zw(3,"high")
D.bbI=new B.zx(0,"RTCSignalingStateStable")
D.bbJ=new B.zx(1,"RTCSignalingStateHaveLocalOffer")
D.bbK=new B.zx(2,"RTCSignalingStateHaveRemoteOffer")
D.bbL=new B.zx(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbM=new B.zx(4,"RTCSignalingStateHaveRemotePrAnswer")
D.SI=new B.zx(5,"RTCSignalingStateClosed")
D.bbN=new B.WW(0,0,0)
D.zg=new A.C(!0,C.b0,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bky=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cAe=!1
$.cys=1
$.d6W=A.W(["very-low",D.SF,"low",D.xU,"medium",D.SG,"high",D.SH],y.N,A.aB("zw"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"daS","aCz",()=>new B.b1a())
x($,"d8U","crV",()=>C.d.q(A.aD(A.aD(A.aD(A.cry(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"dge","cJK",()=>A.W([D.SF,"very-low",D.xU,"low",D.SG,"medium",D.SH,"high"],A.aB("zw"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"61Q0YRtpXbII5CKm6DcwX4fMlOQ=");