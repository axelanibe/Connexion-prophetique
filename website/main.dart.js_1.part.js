((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J2:function J2(){},YJ:function YJ(d){this.$ti=d},b7Q:function b7Q(d){this.a=d},b7R:function b7R(d,e){this.a=d
this.b=e},
cE_(d){var x
A.aBM()
if(d.length===0)return
x=A.cd(new B.cip(d))
self.window.addEventListener("beforeunload",x)
$.cqD=new B.cio(x)},
cip:function cip(d){this.a=d},
cio:function cio(d){this.a=d},
aEG(d){var x,w,v=new B.aEH(),u=J.R(d),t=u.h(d,"id")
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
return new B.aEF(t,x,w)},
coN(d){var x,w,v,u=J.R(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hz(t,y.N,y.z):C.aE
if(u.h(d,"cree_le")!=null)A.br(J.n(u.h(d,"cree_le")))
return new B.Me(s,x,w,v)},
cMz(d){var x,w,v,u,t,s,r=J.R(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahV
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hz(s,u,t))}return new B.abu(x)},
cF1(d){var x=J.R(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.ob(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.av9(w,v)},
d1E(d){var x,w,v=J.R(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ave(u,A.hv(w)?w:null,v)},
aEF:function aEF(d,e,f){this.a=d
this.c=e
this.w=f},
aEH:function aEH(){},
Me:function Me(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abu:function abu(d){this.a=d},
aBU(d){return B.d2K(d)},
d2K(d){var x=0,w=A.l(y.y),v
var $async$aBU=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBU,w)},
cnc(d,e,f,g,h,i,j,k,l,m){return new B.rM(f,m,h,l,i,d,j,k,e,g,null)},
cAK(d,e,f,g,h,i,j,k,l,m,n){return new B.aoo(e,g,f,d,n,k,j,i,h,l,m,null)},
cCO(d,e){var x=null
return new A.I(C.p6,A.d(d.toUpperCase(),x,2,C.S,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
rM:function rM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bmN:function bmN(d){this.a=d},
bmM:function bmM(){},
bmB:function bmB(d){this.a=d},
bmC:function bmC(d){this.a=d},
bmA:function bmA(d){this.a=d},
bmD:function bmD(d){this.a=d},
bmE:function bmE(){},
bmF:function bmF(d){this.a=d},
bmz:function bmz(d,e){this.a=d
this.b=e},
bmG:function bmG(){},
bmH:function bmH(d){this.a=d},
bmd:function bmd(d){this.a=d},
bmg:function bmg(d){this.a=d},
bmh:function bmh(d){this.a=d},
bmi:function bmi(d){this.a=d},
bmf:function bmf(d){this.a=d},
bmj:function bmj(d){this.a=d},
bmk:function bmk(d){this.a=d},
bml:function bml(d){this.a=d},
bme:function bme(d,e){this.a=d
this.b=e},
bmm:function bmm(){},
bmn:function bmn(d){this.a=d},
bmJ:function bmJ(d){this.a=d},
bmK:function bmK(d){this.a=d},
bmc:function bmc(d){this.a=d},
bmx:function bmx(d){this.a=d},
bmy:function bmy(d){this.a=d},
bmu:function bmu(d,e){this.a=d
this.b=e},
bmv:function bmv(d){this.a=d},
bmw:function bmw(d){this.a=d},
bmI:function bmI(){},
bm8:function bm8(d,e){this.a=d
this.b=e},
bm5:function bm5(d,e){this.a=d
this.b=e},
bm6:function bm6(d){this.a=d},
bm7:function bm7(d,e){this.a=d
this.b=e},
bmb:function bmb(d){this.a=d},
bm4:function bm4(d){this.a=d},
bm2:function bm2(d){this.a=d},
bm3:function bm3(d,e){this.a=d
this.b=e},
bm9:function bm9(){},
bma:function bma(){},
bmp:function bmp(d){this.a=d},
bmq:function bmq(d){this.a=d},
bmr:function bmr(d){this.a=d},
bms:function bms(d){this.a=d},
bmo:function bmo(d){this.a=d},
bmt:function bmt(d){this.a=d},
bmL:function bmL(d){this.a=d},
aoo:function aoo(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a09:function a09(d,e){this.c=d
this.a=e},
Au:function Au(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OL:function OL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
atN:function atN(d,e){var _=this
_.d=$
_.dm$=d
_.b1$=e
_.c=_.a=null},
c2g:function c2g(d,e){this.a=d
this.b=e},
a8c:function a8c(){},
d6c(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.d.bk(j,"video/"))m=C.d.bE(j,6)}else if(l==="outbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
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
return A.Z(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cEa(d){var x=new B.ciU(),w=J.R(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ai(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
ciU:function ciU(){},
b6u:function b6u(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6w:function b6w(d){this.a=d},
b6x:function b6x(d){this.a=d},
b6y:function b6y(d){this.a=d},
b6v:function b6v(d){this.a=d},
aba:function aba(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aI7:function aI7(d){this.a=d},
aI8:function aI8(d){this.a=d},
cEt(d){var x=y.U,w=A.G(new A.a6(A.a(d.split(" "),y.s),new B.cjE(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gP(w),0).toUpperCase()
return(J.q(C.c.gP(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
cjE:function cjE(){},
af7:function af7(){this.a=null},
aTF:function aTF(d){this.a=d},
b10:function b10(){},
qj:function qj(d,e,f){this.e=d
this.a=e
this.b=f},
aXa:function aXa(d){this.a=d},
aXb:function aXb(d){this.a=d},
co_(d){var x=new B.afB(d)
x.aSR(d)
return x},
afB:function afB(d){this.d=d
this.c=null},
aX7:function aX7(d){this.a=d},
aX8:function aX8(d){this.a=d},
aX9:function aX9(d){this.a=d},
UB:function UB(){},
aWW:function aWW(){},
aWX:function aWX(){},
aWY:function aWY(d){this.a=d},
aWV:function aWV(d){this.a=d},
cS7(d,e){var x=y.N
x=new B.ahE(d,e,A.A(x,y.E),A.A(x,y.z))
x.aT0(d,e)
return x},
ahE:function ahE(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b12:function b12(d){this.a=d},
b13:function b13(d){this.a=d},
b14:function b14(d){this.a=d},
b15:function b15(d){this.a=d},
b16:function b16(d){this.a=d},
b17:function b17(d){this.a=d},
b18:function b18(d){this.a=d},
b19:function b19(d){this.a=d},
b11:function b11(d){this.a=d},
b1a:function b1a(d){this.a=d},
cSa(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dn(x,A.a_(x).i("dn<1,aL>"))
x=J.cI(x,new B.b1e(),y.W)
return A.G(x,!0,x.$ti.i("aD.E"))},
cS9(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b1d(w))
return w},
cS8(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b1c(w))
return w},
b1e:function b1e(){},
b1d:function b1d(d){this.a=d},
b1c:function b1c(d){this.a=d},
ahG:function ahG(d){this.a=d},
b1f:function b1f(){},
coC:function coC(d){this.a=d},
d48(){return C.c.nC(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cjO())!==-1},
cjO:function cjO(){},
cyw(){var x=A.a([],y.d),w=$.cyx
$.cyx=w+1
return new B.WT(w,x,D.bcw,$.ae())},
WT:function WT(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.db$=0
_.dx$=g
_.fr$=_.dy$=0},
b1l:function b1l(d){this.a=d},
b1h:function b1h(d){this.a=d},
b1i:function b1i(d){this.a=d},
b1j:function b1j(d){this.a=d},
b1k:function b1k(){},
cwh(d,e,f,g){var x,w={}
w.a=d
x=new B.adL(g.i("adL<0>"))
x.aSx(e,f,w,g)
return x},
adL:function adL(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aQ7:function aQ7(d,e){this.a=d
this.b=e},
aQ6:function aQ6(d){this.a=d},
a2d:function a2d(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bqT:function bqT(){},
ake:function ake(d){this.b=this.a=$
this.$ti=d},
akf:function akf(){},
cmE(d,e){return B.cLz(d,e)},
cLz(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$cmE=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4P("ws")&&!d.a4P("wss"))throw A.m(A.fv(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BA(r,A.iE(null,null,null,!1,y.D))
u=new A.aM($.aP,y.cF)
p=new A.bu(u,y.V)
if(J.t(r.readyState,1))p.dh(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i7(new B.Nf("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r7(r,"open",!1,y.C).gP(0).bl(0,new B.aGZ(p,q),y.H)
t=y.C
s=y.H
new A.r7(r,"error",!1,t).gP(0).bl(0,new B.aH_(p,q),s)
A.ij(r,"message",new B.aH0(q),!1,y.m)
new A.r7(r,"close",!1,t).gP(0).bl(0,new B.aH1(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cmE,w)},
BA:function BA(d,e){this.a=d
this.b=e},
aGZ:function aGZ(d,e){this.a=d
this.b=e},
aH_:function aH_(d,e){this.a=d
this.b=e},
aH0:function aH0(d){this.a=d},
aH1:function aH1(d,e){this.a=d
this.b=e},
cpj(){return new B.Ne("Connection Closed")},
wr:function wr(){},
MH:function MH(d){this.a=d},
I0:function I0(d){this.a=d},
Ir:function Ir(d,e){this.a=d
this.b=e},
Nf:function Nf(d){this.a=d},
Ne:function Ne(d){this.a=d},
cKU(d){var x=null,w=$.aP,v=new B.ake(y.Z),u=y.X,t=A.iE(x,x,x,!0,u),s=A.iE(x,x,x,!0,u)
v.a=B.cwh(new A.de(s,A.y(s).i("de<1>")),new A.Pf(t),!0,u)
v.b=B.cwh(new A.de(t,A.y(t).i("de<1>")),new A.Pf(s),!1,u)
v=new B.aD8(new A.bu(new A.aM(w,y.d4),y.w),v)
v.aSh(d)
return v},
aD8:function aD8(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aDc:function aDc(d){this.a=d},
aD9:function aD9(d){this.a=d},
aDa:function aDa(d){this.a=d},
aDb:function aDb(d,e){this.a=d
this.b=e},
aDd:function aDd(d){this.a=d},
azf:function azf(d,e){this.b=d
this.a=e},
alQ:function alQ(d){this.a=d},
d3I(d){switch(d){case"new":return D.bcj
case"checking":return D.bck
case"connected":return D.bcm
case"completed":return D.bcl
case"failed":return D.SV
case"disconnected":return D.bco
case"closed":return D.SW
case"count":return D.bcn}return D.SW},
d3J(d){switch(d){case"new":return D.SX
case"gathering":return D.bcp
case"complete":return D.bcq}return D.SX},
d6v(d){switch(d){case"stable":return D.bcr
case"have-local-offer":return D.bcs
case"have-local-pranswer":return D.bcu
case"have-remote-offer":return D.bct
case"have-remote-pranswer":return D.bcv
case"closed":return D.T5}return D.T5},
d5O(d){switch(d){case"new":return D.T_
case"connecting":return D.T0
case"connected":return D.T1
case"closed":return D.yb
case"disconnected":return D.SZ
case"failed":return D.SY}return D.yb},
cFw(d){if(d==null)return null
return $.d6Z.h(0,d)},
zt:function zt(d,e){this.a=d
this.b=e},
WP:function WP(d,e){this.a=d
this.b=e},
zr:function zr(d,e){this.a=d
this.b=e},
p5:function p5(d,e){this.a=d
this.b=e},
zs:function zs(d,e){this.a=d
this.b=e},
b1_:function b1_(){},
UD:function UD(){},
Kt:function Kt(){},
aWU:function aWU(){},
Lv:function Lv(d,e,f){this.a=d
this.b=e
this.c=f},
WQ:function WQ(){},
coB:function coB(){},
ahF:function ahF(){},
Lw:function Lw(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Lu:function Lu(d){this.b=d},
b1b:function b1b(d){this.d=d},
WR:function WR(){},
b1g:function b1g(){},
F_:function F_(d,e){this.a=d
this.b=e},
Z9:function Z9(d,e,f){this.a=d
this.b=e
this.d=f},
WS:function WS(d,e){this.b=d
this.c=e},
WU:function WU(d,e,f){this.a=d
this.b=e
this.c=f},
cr3(){var x=0,w=A.l(y.H),v
var $async$cr3=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cr3,w)},
cnC(d){var x=0,w=A.l(y.y)
var $async$cnC=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$cnC,w)},
afX(d){var x=0,w=A.l(y.H),v
var $async$afX=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bcw("enableSpeakerphone",A.Z(["enable",d],y.N,v),v,v),$async$afX)
case 2:return A.j(null,w)}})
return A.k($async$afX,w)},
aZ3(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aZ3=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hz(y.f.a(A.Ho(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0A(0,u),$async$aZ3)
case 5:case 4:v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aZ3,w)},
bcw(d,e,f,g){return B.cVB(d,e,f,g,f.i("0?"))},
cVB(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcw=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcv(),$async$bcw)
case 3:v=D.Or.ck(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcw,w)},
bcv(){var x=0,w=A.l(y.H),v,u
var $async$bcv=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cAk?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Or.ck("initialize",A.Z(["options",A.A(v,u)],v,u),!1,y.H),$async$bcv)
case 4:$.cAk=!0
case 3:return A.j(null,w)}})
return A.k($async$bcv,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.J2.prototype={
F(d,e){this.a.F(0,e)},
ea(d,e){this.a.ea(d,e)},
an(d){return this.a.an(0)},
$ieQ:1}
B.YJ.prototype={
ik(d){var x=A.cE("subscription"),w=A.iE(new B.b7Q(x),null,null,!0,this.$ti.y[1])
x.b=d.iw(new B.b7R(this,w),w.gpP(w),w.gu9())
return new A.de(w,A.y(w).i("de<1>"))}}
B.aEF.prototype={}
B.Me.prototype={}
B.abu.prototype={}
B.rM.prototype={
O(){return new B.a1t(A.b2(y.N),C.a0)}}
B.a1t.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.a_()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b6u(B.cyw(),B.cyw())
o.d!==$&&A.aN()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.aba(new A.dv(n,n,y.g),new A.dv(n,n,y.n))
o.e!==$&&A.aN()
o.e=v
x.ch=new B.bmN(o)
o.fy=!0
o.fx!==$&&A.aN()
o.fx=new B.af7()
u=w.x
if(u!=null){t=$.i2()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.i2()
t=o.r
s=w.e
q=w.d
p=w.f
u.bCr(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.VO()
return}if(x.f)o.Xa()
o.tz()},
Xa(){var x=0,w=A.l(y.H),v,u=this,t
var $async$Xa=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.xa("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Xa)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Xa,w)},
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
w=$.i2()
if(!(w.w&&w.a===x.r&&!x.y)){A.aBM()
w=x.d
w===$&&A.e()
w.hc()
w=x.e
w===$&&A.e()
w.Gg()}x.a4()},
VO(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VO=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ak()
s.w=o.grM()
o=$.i2()
s.Q=o.y
s.as=o.z
s.ay=o.as
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.p9(0).length!==0
s.ch=m===!0
s.x=o.f
o=o.r
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aF(o,0,!1).eb(m)}B.cE_(s.r)
u=4
s.a.toString
o=$.ak()
x=7
return A.c(o.c1("/messagerie/appels/"+s.r+"/signaux"),$async$VO)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.coN(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.my(A.b("Appel termin\xe9"))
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
break}n.f=new B.bmB(s)
n.r=new B.bmC(s)
n.w=new B.bmD(s)
s.z=!0
if(o)s.k(new B.bmE())
s.dx=A.hi(C.cb,new B.bmF(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c7(n,A.y(n).i("c7<1>")).da(s.gaz1())
o=o.w
s.fr=new A.c7(o,A.y(o).i("c7<1>")).da(new B.bmG())
s.cy=A.hi(C.ek,new B.bmH(s))
s.yR()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VO,w)},
b1w(){var x=this.db
if(x!=null)x.X(0)
this.db=A.dh(C.el,new B.bmd(this))},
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
j=s.r=B.aEG(r).a
x=8
break
case 9:i=$.ak()
x=11
return A.c(i.GN(j.c),$async$tz)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.i2()
i.bC4(j)
B.cE_(s.r)
if(s.a.f)i.a2g()
q=B.aEG(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.my(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ak()
s.w=j.grM()
g="ice"
s.a.toString
j=$.ak()
p=j.a3h()
o=s.Mp()
x=12
return A.c(p,$async$tz)
case 12:n=e
m=B.cMz(n)
x=15
return A.c(o,$async$tz)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bmg(s))
x=16
return A.c(A.fo(C.oT,null,y.z),$async$tz)
case 16:if(s.c==null){x=1
break}s.my(null)
x=1
break
case 14:s.b1w()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xp(A.Z(["iceServers",m.a],y.N,y.z),!1),$async$tz)
case 17:j.f=new B.bmh(s)
j.r=new B.bmi(s)
j.w=new B.bmj(s)
if(s.c==null){x=1
break}s.k(new B.bmk(s))
i.bJF()
s.dx=A.hi(C.cb,new B.bml(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c7(i,A.y(i).i("c7<1>")).da(s.gaz1())
i=j.w
s.fr=new A.c7(i,A.y(i).i("c7<1>")).da(new B.bmm())
s.a.toString
i=$.ak()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ak()
j.a1C(C.d.jb("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hi(C.ek,new B.bmn(s))
s.yR()
u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
if(s.c==null){x=1
break}A.pD().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aH5(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cJ?k.a:s.bdH(g)
j.C(y.q).f.G(A.S(null,null,null,null,null,C.l,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))
s.my(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tz,w)},
bdH(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Mp(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Mp=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9L(),$async$Mp)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HS(!1),$async$Mp)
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
return A.k($async$Mp,w)},
a9L(){var x=0,w=A.l(y.y),v,u=this
var $async$a9L=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBU(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9L,w)},
yR(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yR=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ak()
x=7
return A.c(p.c1("/messagerie/appels/"+s.r+"/signaux"),$async$yR)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.az2(B.coN(q))}u=2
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
return A.k($async$yR,w)},
az2(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ny(d)
break
case"reponse":if(!t.a.f)return
v=B.cF1(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0z(A.Z(["sdp",v.a,"type",v.b],y.N,y.z)).bl(0,new B.bmJ(t),y.a).fT(new B.bmK(t))
break
case"candidat_ice":u=B.d1E(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a0q(A.Z(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KT()
break
case"refuse":t.my(A.b("Appel refus\xe9"))
break
case"annule":t.my(A.b("Appel annul\xe9"))
break
case"termine":t.my(A.b("Appel termin\xe9"))
break}},
KT(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KT=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r5(),$async$KT)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bmc(s))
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
return A.c(q.G9(),$async$KT)
case 14:r=e
if(s.c!=null&&!s.y)s.Xt("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.my(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$KT,w)},
Ny(d){return this.bn5(d)},
bn5(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ny=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cF1(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r5(),$async$Ny)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bmx(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bmy(s))
$.i2().aFp("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Ga(A.Z(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Ny)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.ZI()
s.Xt("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.my(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Ny,w)},
ZI(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$ZI=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.X(0)
t=u.fx
t===$&&A.e()
t.dg()
u.k(new B.bmu(u,!1))
t=$.i2()
t.bM8()
s=u.Q
t.aiC(u.as,s)
B.cr3()
case 1:return A.j(v,w)}})
return A.k($async$ZI,w)},
yK(d,e,f){return this.b3A(d,e,f)},
Xt(d,e){return this.yK(d,e,!0)},
b3A(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yK=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ak()
x=6
return A.c(s.aDc(t.r,e,d),$async$yK)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.my(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yK,w)},
Nm(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Nm=A.h(function(d,e){if(d===1){t=e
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
return A.c(q.QX(r,"termine"),$async$Nm)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.aBM()
$.i2().If()
r=s.c
if(r!=null)A.N(r,!1).bp()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nm,w)},
awt(){var x=this
if(!x.x||x.y)return
$.i2().bO_()
x.k(new B.bmv(x))
$.aS.aM$.push(new B.bmw(x))},
my(d){var x,w,v=this,u=null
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
w.QX(x,"termine").fT(new B.bmI())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.S(u,u,u,u,u,C.l,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.t,u,u,u,u,u,u,u,u,u))
A.aBM()
$.i2().If()
x=v.c
if(x!=null)A.N(x,!1).bp()},
VY(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VY=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8M(u),$async$VY)
case 2:if(v.c!=null)v.k(new B.bm8(v,u))
$.i2().aiC(v.as,u)
return A.j(null,w)}})
return A.k($async$VY,w)},
VX(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VX=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.VP(!v.as),$async$VX)
case 2:u=$.i2()
t=v.Q
u.aiC(v.as,t)
return A.j(null,w)}})
return A.k($async$VX,w)},
VP(d){return this.aV8(d)},
aV8(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VP=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Ja(d),$async$VP)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.al(o)
A.pD().$1("Appel : haut-parleur impossible : "+A.aH5(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bm5(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VP,w)},
CK(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fn(),$async$CK)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.S(null,null,null,null,null,C.l,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.UK(!0),$async$CK)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bm6(u))
$.i2().aFo(!0)
u.Xt("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.UK(q),$async$CK)
case 7:if(u.c!=null)u.k(new B.bm7(u,q))
$.i2().aFo(q)
case 1:return A.j(v,w)}})
return A.k($async$CK,w)},
K7(){var x=0,w=A.l(y.H),v=this,u
var $async$K7=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0J(),$async$K7)
case 2:return A.j(null,w)}})
return A.k($async$K7,w)},
ay8(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.i2()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b6(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b6(C.e.l(C.e.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
VZ(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$VZ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.S(null,null,null,null,null,C.l,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fn(),$async$VZ)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.S(null,null,null,null,null,C.l,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bmb(u))
$.i2().aFp("video")
u.Xt("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$VZ,w)},
JM(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$JM=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.V6(),$async$JM)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c8(s)?A.b("Statistiques indisponibles pour cet appel."):B.cEa(s)
t=u.c
t.toString
x=4
return A.c(A.bC(null,null,!0,null,new B.bm4(r),t,null,!0,y.H),$async$JM)
case 4:case 1:return A.j(v,w)}})
return A.k($async$JM,w)},
Ka(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Ka=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fu(),$async$Ka)
case 5:if(u.c!=null)u.k(new B.bm9())
x=1
break
case 4:x=6
return A.c(t.Bf(),$async$Ka)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.S(null,null,null,null,null,C.l,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bma())
case 1:return A.j(v,w)}})
return A.k($async$Ka,w)},
bhe(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,D.azI,u,u,new B.bmp(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d3,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.ax3:D.awZ,C.f,u,u,u)
t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bmq(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d3,u,u,u),u,u))}if(v.x){t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,D.azG,u,u,new B.bmr(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d3,u,u,u),u,u))
t.push(A.aU(!1,u,u,u,!0,u,u,!0,!1,u,D.azt,u,u,new B.bms(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d3,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dH(D.u9,new B.bmt(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.p9(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dX(p,A.ahH(o.e,!1,C.yd),C.x,!1,p,q.gao9(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aX)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.be(A.z(A.a([new B.OL(x,v,u,56,p),C.X,B.cCO(x,22),C.w,A.d(q.ay8(),p,p,p,p,p,D.zE,p,p,p)],y.p),C.m,C.i,C.K),p,p)}x=A.a([A.EQ(0,x)],y.p)
if(q.ch)x.push(A.e9(p,A.is(A.P(12),A.ahH(o.d,!0,C.yd),C.aK),160,p,p,16,16,110))
if(q.ch)x.push(A.e9(p,new A.ac(36,36,A.aA(!1,D.azH,C.k,p,C.p,p,p,p,p,q.gao9(),p,A.ch(C.ahS,p,p,p,p,C.V,C.cg,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.e9(p,new B.a09(q.gaws(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.e9(24,B.cAK(q.ay,!0,v,o,q.gaod(),q.gao8(),q.gaoa(),q.gaob(),q.gauV(),q.gaw8(),!0),p,p,0,0,p,p))
x=A.eb(C.bi,x,C.l,C.bn,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.e9(p,A.oV(A.ahH(o.e,!1,C.qr),0),1,p,0,p,0,1))
if(q.x)v.push(A.e9(p,new B.a09(q.gaws(),p),p,p,16,p,16,p))
o=B.cCO(q.a.e,24)
u=A.d(q.ay8(),p,p,p,p,p,D.zE,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.Y(A.be(new B.OL(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.z(A.a([C.X,o,C.w,new A.I(C.p6,u,p),t,B.cAK(q.ay,!1,r,s,q.gaod(),q.gao8(),q.gaoa(),q.gaob(),q.gauV(),q.gaw8(),q.x),C.X],x),C.m,C.i,C.j))
v=A.eb(C.bi,v,C.l,C.bn,p)
o=v}return A.EO(w,A.dq(p,C.n,A.ea(!0,o,C.V,!0),p,p,p),new B.bmL(q),y.K)}}
B.aoo.prototype={
v(d){var x,w,v=this,u=null,t=A.P(28),s=A.Y(new B.Au(C.vH,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.ax5:D.ax6,q=A.b("Appel vid\xe9o")
r=A.Y(new B.Au(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awP:D.awO
w=y.p
q=A.U(A.a([s,r,A.Y(new B.Au(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,u,C.i,C.j,u,u)
x=A.b("Plus")
return A.Q(u,A.z(A.a([q,C.X,A.U(A.a([A.Y(new B.Au(C.ET,!1,x,v.r?v.Q:u,u,u),1),A.Y(new B.Au(C.vy,!1,A.b("Terminer"),v.as,C.bM,u),1),D.atB],w),C.m,u,C.i,C.j,u,u)],w),C.m,C.i,C.K),C.k,u,u,new A.W(D.u9,u,u,t,u,u,C.A),u,u,u,C.p4,D.anC,u,u,u)}}
B.a09.prototype={
v(d){var x=null
return A.z(A.a([new A.ac(48,48,A.aA(!1,D.azs,C.k,x,C.p,x,x,x,x,this.c,x,A.ch(C.ig,x,x,x,x,C.V,C.cg,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.X7,x,x,x)],y.p),C.m,C.i,C.K)}}
B.Au.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.ig
if(!r)x=C.f
else x=u.d?C.n:C.f
r=u.f
w=r==null?0.4:1
v=A.ch(s,t,t,t,t,C.V,C.cg,t,t)
return A.oV(A.z(A.a([new A.ac(72,72,A.aA(!1,A.ax(u.c,x,t,t,30),C.k,t,C.p,t,t,t,t,r,t,v),t),C.w,A.d(u.e,t,t,t,t,t,D.blB,C.a1,t,t)],y.p),C.m,C.i,C.K),w)}}
B.OL.prototype={
O(){return new B.atN(null,null)}}
B.atN.prototype={
V(){var x,w=this
w.a_()
x=A.cz(null,A.cV(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Th(0,!0)
w.d!==$&&A.aN()
w.d=x},
aT(d){var x,w
this.bb(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cV(0,0,x?1100:2400,0)
w.Th(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aRm()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jh(v,x,v,v,t):A.jh(C.r,v,A.d(B.cEt(u.c),v,v,v,v,v,A.r(v,v,C.n,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ac(r,r,A.hM(q,new B.c2g(w,s),u),v)}}
B.a8c.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gel())
x.b1$=null
x.a4()},
bS(){this.cv()
this.cl()
this.em()}}
B.b6u.prototype={
gaGY(){return this.e},
gaDM(){return this.c},
HS(d){return this.bLP(!1)},
bLP(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HS=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iO(0),$async$HS)
case 3:$.aCw()
s=y.N
r=A.Z(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.UB().BO(0,A.Z(["audio",r,"video",!1],s,y.z)),$async$HS)
case 4:q=f
u.b=q
t.sC0(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HS,w)},
xp(d,e){return this.bMI(d,!1)},
bMI(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xp=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iO(0),$async$xp)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HS(!1),$async$xp)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aCw().agB(d,A.A(y.N,y.z)),$async$xp)
case 6:t=v.a=g
s=u.IY(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a0n(0,p,u),$async$xp)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.El(),$async$xp)
case 11:t.e=new B.b6w(v)
t.Q=new B.b6x(v)
t.d=new B.b6y(v)
return A.j(null,w)}})
return A.k($async$xp,w)},
b1g(d){var x,w,v,u=this
u.c=d
x=d.p9(0)
w=x.length!==0?C.c.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sC0(0,d)
u.K_()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sC0(0,d)
v=u.r
if(v!=null)v.$0()}}},
K_(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$K_=A.h(function(d,e){if(d===1){u=e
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
return A.c(B.aZ3(n,s),$async$K_)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.al(l)
A.pD().$1("Appel : volume distant impossible : "+A.aH5(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$K_,w)},
El(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$El=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.Z(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cSa(o)
m=B.cS9(o)
B.cS8(o)
r=new B.b1b(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Je(r),$async$El)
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
return A.k($async$El,w)},
G9(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$G9=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1T(0),$async$G9)
case 3:t=e
x=4
return A.c(s.Jc(0,t),$async$G9)
case 4:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$G9,w)},
Ga(d){return this.bBf(d)},
bBf(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Ga=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Jf(0,new B.F_(d.h(0,"sdp"),d.h(0,"type"))),$async$Ga)
case 3:x=4
return A.c(s.a1P(0),$async$Ga)
case 4:t=f
x=5
return A.c(s.Jc(0,t),$async$Ga)
case 5:v=A.Z(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ga,w)},
a0z(d){return this.bwD(d)},
bwD(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0z=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Jf(0,new B.F_(d.h(0,"sdp"),d.h(0,"type"))),$async$a0z)
case 2:return A.j(null,w)}})
return A.k($async$a0z,w)},
a0q(d){return this.bwj(d)},
bwj(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a0q=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a0h(new B.Lv(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e6(d.h(0,"sdpMLineIndex")))),$async$a0q)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0q,w)},
a8M(d){return this.aLg(d)},
aLg(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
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
Ja(d){return this.aL4(d)},
aL4(d){var x=0,w=A.l(y.H),v=this
var $async$Ja=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.afX(d),$async$Ja)
case 2:v.CW=d
x=3
return A.c(v.K_(),$async$Ja)
case 3:return A.j(null,w)}})
return A.k($async$Ja,w)},
UK(d){return this.aKW(d)},
aKW(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$UK=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.p9(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$UK,w)},
a0J(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0J=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.p9(0)
if(s==null)s=D.Io
if(s.length===0){x=1
break}x=3
return A.c(B.cnC(C.c.gP(s)),$async$a0J)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0J,w)},
r5(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r5=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.p9(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCw()
m=y.N
l=y.S
x=7
return A.c(new B.UB().BO(0,A.Z(["audio",!1,"video",A.Z(["facingMode","user","width",A.Z(["ideal",640],m,l),"height",A.Z(["ideal",480],m,l),"frameRate",A.Z(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r5)
case 7:r=a2
q=J.cts(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fu(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dS(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cF(m,y.H),$async$r5)
case 8:s.d.sC0(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cK6(e,p,m),$async$r5)
case 9:o=a2
s.as=o
x=10
return A.c(s.El(),$async$r5)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.ctr(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9v(n)
if(!i.b(g)){f=new A.aM($.aP,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r5)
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
return A.k($async$r5,w)},
Fn(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fn=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r5(),$async$Fn)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.G9(),$async$Fn)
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
return A.k($async$Fn,w)},
Bf(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Bf=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cl()===C.b9){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aCw()
x=7
return A.c(new B.UB().IL(A.Z(["video",!0,"audio",!1],y.N,y.z)),$async$Bf)
case 7:q=a3
p=J.cts(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fu(p)
l=s.b
k=l==null?null:l.p9(0)
n=k==null?D.Io:k
s.ax=J.az(n)!==0?J.fu(n):null
x=8
return A.c(r.a6Z(o),$async$Bf)
case 8:s.at=q
s.ay=!0
s.d.sC0(0,q)
x=9
return A.c(s.El(),$async$Bf)
case 9:o.c=new B.b6v(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.ctr(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9v(m)
if(!g.b(e)){d=new A.aM($.aP,h)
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
Fu(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fu=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6Z(q),$async$Fu)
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
i=J.a9v(p)
if(!k.b(i)){h=new A.aM($.aP,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fu)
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
s.d.sC0(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fu,w)},
V6(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$V6=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aE
x=1
break}u=4
x=7
return A.c(J.cKv(o),$async$V6)
case 7:r=e
q=B.d6c(r,s.Q)
s.Q=q
A.pD().$1("Appel : statistiques : "+B.cEa(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aE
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
k=J.a9v(r)
if(!m.b(k)){j=new A.aM($.aP,n)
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
return A.c(B.afX(!1),$async$hc)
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
return A.c(y.x.b(p)?p:A.cF(p,y.H),$async$hc)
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
k=J.a9v(q)
if(!m.b(k)){j=new A.aM($.aP,n)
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
B.aba.prototype={
gbz9(){return this.b!=null&&!this.e},
a1C(d,e){return this.bza(d,e)},
bza(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1C=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JZ(),$async$a1C)
case 2:return A.j(null,w)}})
return A.k($async$a1C,w)},
JZ(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JZ=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cKU(B.cmE(A.cq(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JZ)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkJ().a.F(0,C.ab.eC(A.Z(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.de(o,A.y(o).i("de<1>")).bx(s.gbm8(),!0,s.gbkk(),new B.aI7(s))
u=2
x=6
break
case 4:u=3
m=t
s.adb()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JZ,w)},
bm9(d){var x,w,v,u
try{x=C.ab.cO(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.coN(w))}catch(u){}},
adb(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aOu[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.dh(A.cV(0,0,0,x),new B.aI8(w))},
Gg(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Gg=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$Gg)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkJ().an(0)
x=7
return A.c(y._.b(s)?s:A.cF(s,y.z),$async$Gg)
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
return A.k($async$Gg,w)}}
B.af7.prototype={
xa(d){return this.bIK(d)},
bIK(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$xa=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QH(!1,!1):r).aW(0),$async$xa)
case 6:r=t.a
r.toString
x=7
return A.c(r.vk(A.xp(A.cq("asset:///"+d,0,null),null,null),null,!0),$async$xa)
case 7:x=8
return A.c(t.a.jF(C.NZ),$async$xa)
case 8:x=9
return A.c(t.a.iY(1),$async$xa)
case 9:t.a.ep(0).fT(new B.aTF(d))
v=1
x=5
break
case 3:v=2
p=u
s=A.al(p)
A.pD().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$xa,w)},
dg(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$dg=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aW(0)
x=6
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$dg)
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
return A.c(y.x.b(s)?s:A.cF(s,y.H),$async$hc)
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
B.b10.prototype={
agB(d,e){return this.bAP(d,e)},
bAP(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$agB=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.Z(["mandatory",A.A(r,r),"optional",A.a([A.Z(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.ib(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cg(t)))
t=J.n(s)
v=B.cS7(C.dz.goC().bg(new A.fw(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$agB,w)}}
B.qj.prototype={
Ue(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
J.h0(w,new B.aXa(x))
return x},
p9(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
J.h0(w,new B.aXb(x))
return x},
IY(d){var x=A.G(this.Ue(0),!0,y.G)
C.c.t(x,this.p9(0))
return x}}
B.afB.prototype={
aSR(d){var x=this,w=x.d
w.addEventListener("ended",A.cd(new B.aX7(x)))
w.addEventListener("mute",A.cd(new B.aX8(x)))
w.addEventListener("unmute",A.cd(new B.aX9(x)))},
slN(d,e){this.d.enabled=e},
a0A(d,e){return this.bwG(0,e)},
bwG(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0A=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dP(v.d.applyConstraints(y.m.a(A.cg(e))),y.X),$async$a0A)
case 2:return A.j(null,w)}})
return A.k($async$a0A,w)},
aW(d){var x=0,w=A.l(y.H),v=this
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aW,w)}}
B.UB.prototype={
BO(d,e){return this.aK4(0,e)},
aK4(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BO=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d48())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fR(e.h(0,"video"),"facingMode")
e.cf(0,"video",new B.aWW())
e.cf(0,"audio",new B.aWX())}catch(a0){A.rk("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f0(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.h0(s,new B.aWY(r))
J.fR(e.h(0,"audio"),"optional")
J.n7(e.h(0,"audio"),r)}}catch(a0){q=A.al(a0)
p=A.bE(a0)
A.rk("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cg(e)
x=10
return A.c(A.dP(o.getUserMedia(h.a(n)),h),$async$BO)
case 10:m=a2
i=m
h=i.id
v=new B.qj(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dP(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BO)
case 11:l=a2
h=l
g=h.id
v=new B.qj(h,g,"local")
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
return A.k($async$BO,w)},
IL(d){return this.aJt(d)},
aJt(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$IL=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cg(d)
n=y.m
x=10
return A.c(A.dP(s.getDisplayMedia(n.a(r)),n),$async$IL)
case 10:q=f
n=q
m=n.id
v=new B.qj(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cg(A.Z(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dP(n.getUserMedia({video:m,audio:l}),y.m),$async$IL)
case 11:p=f
l=p
m=l.id
v=new B.qj(l,m,"local")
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
B.ahE.prototype={
aT0(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cd(new B.b12(x)))
w.addEventListener("icecandidate",A.cd(new B.b13(x)))
w.addEventListener("iceconnectionstatechange",A.cd(new B.b14(x)))
w.onicegatheringstatechange=A.cd(new B.b15(x))
w.addEventListener("signalingstatechange",A.cd(new B.b16(x)))
if(!$.cs1())w.addEventListener("connectionstatechange",A.cd(new B.b17(x)))
w.addEventListener("negotiationneeded",A.cd(new B.b18(x)))
w.addEventListener("track",A.cd(new B.b19(x)))},
a1T(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1T=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dP(s.createOffer(y.m.a(A.cg(A.A(y.N,y.z)))),y.A),$async$a1T)
case 3:t=f
v=new B.F_(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1T,w)},
a1P(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1P=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dP(s.createAnswer(y.m.a(A.cg(A.A(y.N,y.z)))),y.A),$async$a1P)
case 3:t=f
v=new B.F_(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1P,w)},
Jc(d,e){return this.aLa(0,e)},
aLa(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Jc=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dP(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Jc)
case 2:return A.j(null,w)}})
return A.k($async$Jc,w)},
Jf(d,e){return this.aLq(0,e)},
aLq(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Jf=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dP(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Jf)
case 2:return A.j(null,w)}})
return A.k($async$Jf,w)},
a0h(d){return this.bvP(d)},
bvP(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a0h=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dP(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a0h)
case 2:return A.j(null,w)}})
return A.k($async$a0h,w)},
Uq(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Uq=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dP(r.getStats(),y.m),$async$Uq)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8C(new B.b1a(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Uq,w)},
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
a0n(d,e,f){return this.bwc(0,e,f)},
bwc(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a0n=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahG(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0n,w)}}
B.ahG.prototype={
a6Z(d){return this.bOu(d)},
bOu(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6Z=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.al(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6Z,w)},
Je(d){return this.aLi(d)},
aLi(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Je=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ad<1,as<p,@>>")
n=A.cg(A.G(new A.ad(o,new B.b1f(),n),!0,n.i("aD.E")))
o=n==null?A.cg([]):n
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
B.coC.prototype={
aW(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.al(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aW,w)}}
B.WT.prototype={
saFD(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.H1()
if(x!=null)x.style.objectFit=e},
gbOp(){return this.z!=null},
gbQN(){return"RTCVideoRenderer-"+this.Q},
az9(){var x=this,w=x.H1(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aC7(u,x.z!=null,0,t))},
sC0(d,e){var x,w,v,u,t=this
if(e==null){x=t.H1()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.p9(0).length!==0){t.x=new self.MediaStream()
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
x=t.b3r()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.H1()
if(u!=null){u.srcObject=t.x
x=t.H1()
x.toString
t.anR(x)}t.sp(0,t.a.bzF(t.z!=null))},
b3r(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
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
v=u.eX()
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iO(d){var x=0,w=A.l(y.H),v=this
var $async$iO=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.HH()
$.rn().uY("RTCVideoRenderer-"+v.Q,new B.b1l(v),!0)
return A.j(null,w)}})
return A.k($async$iO,w)},
anR(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.adL.prototype={
aSx(d,e,f,g){var x=this,w=$.aP
x.a!==$&&A.aN()
x.a=new B.a2d(d,x,new A.bu(new A.aM(w,y.c),y.u),e)
if(f.a.gj6())f.a=new B.YJ(g.i("@<0>").aY(g).i("YJ<1,2>")).ik(f.a)
w=A.iE(null,new B.aQ7(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
auL(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.e()
w.an(0)}}
B.a2d.prototype={
F(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
ea(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.b6y(d,e)},
hq(d){return this.ea(d,null)},
b6y(d,e){var x=this
if(x.w){x.a.a.ea(d,e)
return}x.c.kq(d,e)
x.auM()
x.b.auL()
x.a.a.an(0).fT(new B.bqT())},
an(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auL()
x.c.dh(0,x.a.a.an(0))}return x.c.a},
auM(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dw(0)
return},
$ieQ:1}
B.ake.prototype={}
B.akf.prototype={}
B.BA.prototype={
apq(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Ir(d,e))
x.an(0)},
alu(d){var x
if((this.b.b&4)!==0)throw A.m(B.cpj())
x=A.cg(d)
x.toString
this.a.send(x)},
A7(d,e,f){return this.byN(0,e,f)},
byN(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A7=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cpj())
u.an(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A7,w)},
$icpi:1}
B.wr.prototype={}
B.MH.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MH&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I0.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I0&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hH(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Ir.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Ir&&e.a===this.a&&e.b===this.b},
gH(d){return A.hH([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Nf.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibI:1}
B.Ne.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aD8.prototype={
gkJ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aV()
v=w.w=new B.azf(w,x)}return v},
aSh(d){d.iS(0,new B.aDc(this),new B.aDd(this),y.a)}}
B.azf.prototype={
an(d){var x=this.b
x.e=x.d=null
return this.aNr(0)}}
B.alQ.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibI:1}
B.zt.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WP.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zr.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p5.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.zs.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b1_.prototype={}
B.UD.prototype={}
B.Kt.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWU.prototype={}
B.Lv.prototype={}
B.WQ.prototype={}
B.coB.prototype={}
B.ahF.prototype={}
B.Lw.prototype={}
B.Lu.prototype={}
B.b1b.prototype={}
B.WR.prototype={}
B.b1g.prototype={}
B.F_.prototype={}
B.Z9.prototype={}
B.WS.prototype={}
B.WU.prototype={
aC7(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WU(x,w,v)},
bzF(d){return this.aC7(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Me)","bX(Lv)","bX(WS)","bX(p5)","~(@)","qj(@)","Lu(aL)","as<p,@>(Lw)","bX(cpi)","~(wr)"])
B.b7Q.prototype={
$0(){return J.cK9(this.a.bo())},
$S:1}
B.b7R.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.al(v)
if(y.i.b(u)){x=u
w=A.bE(v)
this.b.ea(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cip.prototype={
$1(d){var x,w,v,u=$.ak().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ab.eC(A.Z(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cio.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEH.prototype={
$1(d){if(d==null)return null
return A.br(J.n(d))},
$S:90}
B.bmN.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmM())},
$S:0}
B.bmM.prototype={
$0(){},
$S:0}
B.bmB.prototype={
$1(d){this.a.yK("candidat_ice",d,!1)},
$S:171}
B.bmC.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmA(x))},
$S:0}
B.bmA.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmD.prototype={
$0(){this.a.my(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmE.prototype={
$0(){},
$S:0}
B.bmF.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bmz(x,w))},
$S:25}
B.bmz.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).eb(this.b)},
$S:0}
B.bmG.prototype={
$1(d){},
$S:246}
B.bmH.prototype={
$1(d){this.a.yR()},
$S:25}
B.bmd.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yK("annule",C.aE,!1)
x.my(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bmg.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bmh.prototype={
$1(d){this.a.yK("candidat_ice",d,!1)},
$S:171}
B.bmi.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmf(x))},
$S:0}
B.bmf.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmj.prototype={
$0(){this.a.my(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmk.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bml.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bme(x,w))},
$S:25}
B.bme.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).eb(this.b)},
$S:0}
B.bmm.prototype={
$1(d){},
$S:246}
B.bmn.prototype={
$1(d){this.a.yR()},
$S:25}
B.bmJ.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.ZI()},
$S:36}
B.bmK.prototype={
$1(d){this.a.my(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.bmc.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmx.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmy.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bmu.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aF(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.bmv.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bmw.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bp()},
$S:7}
B.bmI.prototype={
$1(d){return A.A(y.N,y.z)},
$S:221}
B.bm8.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bm5.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bm6.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bm7.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bmb.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bm4.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d3,x,x,x),v=this.a,u=A.cM(A.d(v,x,x,x,x,x,C.d3,x,x,x),x,C.x,x,x,x,C.J)
return A.bL(A.a([A.aG(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bm2(d),x,x),A.aG(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bm3(v,d),x,x)],y.p),D.u9,u,x,w)},
$S:9}
B.bm2.prototype={
$0(){return A.N(this.a,!1).bp()},
$S:0}
B.bm3.prototype={
$0(){var x,w,v=null
A.rC(new A.op(this.a))
x=this.b
A.N(x,!1).bp()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.S(v,v,v,v,v,C.l,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.t,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bm9.prototype={
$0(){},
$S:0}
B.bma.prototype={
$0(){},
$S:0}
B.bmp.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bp()
x.K7()},
$S:0}
B.bmq.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bp()
x.Ka()},
$S:0}
B.bmr.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bp()
x.JM()},
$S:0}
B.bms.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Sb().bl(0,new B.bmo(x),y.H)},
$S:0}
B.bmo.prototype={
$1(d){return this.a.awt()},
$S:5}
B.bmt.prototype={
$1(d){return A.ea(!0,A.z(this.a,C.m,C.i,C.K),C.V,!0)},
$S:69}
B.bmL.prototype={
$2(d,e){if(!d)this.a.Nm()},
$S:210}
B.c2g.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.czS(A.Q(u,u,C.k,u,u,new A.W(u,u,A.b_(C.r.aP(t*(1-s)),C.y,3),u,u,u,C.b0),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.Q(u,u,C.k,u,u,new A.W(u,u,A.b_(C.r,C.y,2),u,u,u,C.b0),u,w,u,u,u,u,u,w)
e.toString
return A.eb(C.a2,A.a([s,w,e],y.p),C.l,C.bn,u)},
$S:1257}
B.ciU.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1258}
B.b6w.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.Z(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6x.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gP(x):null
if(w!=null)this.a.b1g(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6y.prototype={
$1(d){var x
if(d===D.SV){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6v.prototype={
$0(){var x=this.a
if(x.ay){x.Fu()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.aI7.prototype={
$1(d){return this.a.adb()},
$S:24}
B.aI8.prototype={
$0(){var x=this.a
if(!x.e)x.JZ()},
$S:0}
B.cjE.prototype={
$1(d){return d.length!==0},
$S:6}
B.aTF.prototype={
$1(d){A.pD().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:33}
B.aXa.prototype={
$1(d){return this.a.push(B.co_(d))},
$S:24}
B.aXb.prototype={
$1(d){return this.a.push(B.co_(d))},
$S:24}
B.aX7.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aX8.prototype={
$1(d){},
$S:28}
B.aX9.prototype={
$1(d){},
$S:28}
B.aWW.prototype={
$0(){return!1},
$S:38}
B.aWX.prototype={
$0(){return!1},
$S:38}
B.aWY.prototype={
$1(d){J.h0(d,new B.aWV(this.a))},
$S:171}
B.aWV.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:46}
B.b12.prototype={
$1(d){},
$S:28}
B.b13.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lv(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b14.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d3I(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cs1())switch(w.cx.a){case 0:w.cy=D.T_
break
case 1:w.cy=D.T0
break
case 3:w.cy=D.T1
break
case 5:w.cy=D.SY
break
case 6:w.cy=D.SZ
break
case 7:w.cy=D.yb
break
default:break}},
$S:33}
B.b15.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d3J(w.iceGatheringState)},
$S:33}
B.b16.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d6v(w.signalingState)},
$S:33}
B.b17.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d5O(w.connectionState)},
$S:33}
B.b18.prototype={
$1(d){},
$S:33}
B.b19.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.co_(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
v=J.cI(w,new B.b11(v),y.h)
u.$1(new B.WS(A.G(v,!0,v.$ti.i("aD.E")),x))}},
$S:28}
B.b11.prototype={
$1(d){return new B.qj(d,d.id,this.a.as)},
$S:z+7}
B.b1a.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ho(d)),u=A.A(y.N,y.z)
for(x=v.ge2(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.Z9(d.id,d.type,u))},
$S:1259}
B.b1e.prototype={
$1(d){var x,w="id",v=y.f.a(A.Ho(d)),u=J.dz(v)
if(u.ah(v,w))u.j(v,w,C.h.D(A.il(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Lu(x)},
$S:z+8}
B.b1d.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ho(d.rid),k=d.active,j=d.maxBitrate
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
p=A.Z(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.cFw(p.h(0,"priority"))
l=k==null?D.yc:k
this.a.push(new B.Lw(q,r,s,u,t,v,w,x,j,l,B.cFw(p.h(0,"networkPriority"))))},
$S:24}
B.b1c.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.by(v)
u=d.parameters
u=u==null?s:A.Ho(u)
t=y.z
t=A.Z(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahF())},
$S:24}
B.b1f.prototype={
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
x=$.cJO()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cjO.prototype={
$1(d){return J.ir(self.window.navigator.userAgent,A.bt(d,!1,!1))},
$S:6}
B.b1l.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.D)(w),++u)w[u].X(0)
C.c.ad(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.anR(t)
v=y.bU.c
w.push(A.ij(t,"canplay",new B.b1h(x),!1,v))
w.push(A.ij(t,"resize",new B.b1i(x),!1,v))
w.push(A.ij(t,"error",new B.b1j(t),!1,v))
w.push(A.ij(t,"ended",new B.b1k(),!1,v))
return t},
$S:176}
B.b1h.prototype={
$1(d){this.a.az9()},
$S:24}
B.b1i.prototype={
$1(d){this.a.az9()},
$S:24}
B.b1j.prototype={
$1(d){var x,w,v=this.a.error
A.rk("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.O2.h(0,A.aE(v,"code"))
x.toString
w=!J.t(A.aE(v,"message"),"")?A.aE(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oY(x,C.O1.h(0,A.aE(v,"code")),w,null))},
$S:23}
B.b1k.prototype={
$1(d){},
$S:24}
B.aQ7.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iw(w.glD(w),new B.aQ6(v),w.gu9())},
$S:0}
B.aQ6.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.auM()
x=x.b
x===$&&A.e()
x.an(0)},
$S:0}
B.bqT.prototype={
$1(d){},
$S:26}
B.aGZ.prototype={
$1(d){this.a.dh(0,this.b)},
$S:28}
B.aH_.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i7(new B.Nf("Failed to connect WebSocket"))
else this.b.apq(1006,"error")},
$S:28}
B.aH0.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cE("data")
if(typeof x==="string")w.b=new B.MH(A.bD(x))
else if(typeof x==="object"&&A.cwS(y.m.a(x),"ArrayBuffer"))w.b=new B.I0(A.KE(y.R.a(x),0,null))
else throw A.m(A.ar("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bo())},
$S:23}
B.aH1.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dh(0,this.b)
this.b.apq(d.code,d.reason)},
$S:28}
B.aDc.prototype={
$1(d){var x=d.b,w=this.a
new A.de(x,A.y(x).i("de<1>")).da(new B.aD9(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.de(x,A.y(x).i("de<1>")).bJ5(new B.aDa(d),new B.aDb(w,d))
w.f.dw(0)},
$S:z+10}
B.aD9.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MH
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
break $label0$0}if(d instanceof B.Ir){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.an(0)}}},
$S:z+11}
B.aDa.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cpj())
s=A.cg(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.alu(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.alu(new Uint8Array(A.bH(u)))
break $label1$1}t=A.b8("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.al(r) instanceof B.Ne))throw r}},
$S:19}
B.aDb.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A7(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.al(q) instanceof B.Ne))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aDd.prototype={
$1(d){var x,w=d instanceof A.ZU?d:new B.alQ(J.n(d)),v=this.a
v.f.i7(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hq(w)
v=v.a
v===$&&A.e()
v.an(0)},
$S:33};(function aliases(){var x=B.J2.prototype
x.aNr=x.an
x=B.a8c.prototype
x.aRm=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1t.prototype,"gaz1","az2",2)
w(v,"gaw8","Nm",0)
w(v,"gaws","awt",1)
w(v,"gaob","VY",0)
w(v,"gaoa","VX",0)
w(v,"gao8","CK",0)
w(v,"gao9","K7",0)
w(v,"gaod","VZ",0)
w(v,"gauV","bhe",1)
x(v=B.aba.prototype,"gbm8","bm9",6)
w(v,"gbkk","adb",1)
w(B.WT.prototype,"gdF","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J2,B.aEF,B.Me,B.abu,B.b6u,B.aba,B.af7,B.b1_,B.UD,B.Kt,B.aWU,B.WQ,B.WR,B.b1g,B.akf,B.a2d,B.ake,B.BA,B.wr,B.Nf,B.alQ,B.Lv,B.coB,B.ahF,B.Lw,B.Lu,B.b1b,B.F_,B.Z9,B.WS,B.WU])
v(B.YJ,A.hh)
w(A.BM,[B.b7Q,B.cio,B.bmN,B.bmM,B.bmC,B.bmA,B.bmD,B.bmE,B.bmz,B.bmd,B.bmg,B.bmi,B.bmf,B.bmj,B.bmk,B.bme,B.bmc,B.bmx,B.bmy,B.bmu,B.bmv,B.bm8,B.bm5,B.bm6,B.bm7,B.bmb,B.bm2,B.bm3,B.bm9,B.bma,B.bmp,B.bmq,B.bmr,B.bms,B.b6v,B.aI8,B.aWW,B.aWX,B.aQ7,B.aQ6,B.aDb])
w(A.rD,[B.b7R,B.cip,B.aEH,B.bmB,B.bmF,B.bmG,B.bmH,B.bmh,B.bml,B.bmm,B.bmn,B.bmJ,B.bmK,B.bmw,B.bmI,B.bm4,B.bmo,B.bmt,B.ciU,B.b6w,B.b6x,B.b6y,B.aI7,B.cjE,B.aTF,B.aXa,B.aXb,B.aX7,B.aX8,B.aX9,B.aWY,B.b12,B.b13,B.b14,B.b15,B.b16,B.b17,B.b18,B.b19,B.b11,B.b1e,B.b1d,B.b1c,B.b1f,B.cjO,B.b1l,B.b1h,B.b1i,B.b1j,B.b1k,B.bqT,B.aGZ,B.aH_,B.aH0,B.aH1,B.aDc,B.aD9,B.aDa,B.aDd])
w(A.a1,[B.rM,B.OL])
w(A.a2,[B.a1t,B.a8c])
w(A.Rz,[B.bmL,B.c2g,B.aWV,B.b1a])
w(A.a0,[B.aoo,B.a09,B.Au])
v(B.atN,B.a8c)
v(B.b10,B.b1_)
v(B.qj,B.UD)
v(B.afB,B.Kt)
v(B.UB,B.aWU)
v(B.ahE,B.WQ)
v(B.ahG,B.WR)
v(B.coC,B.b1g)
v(B.WT,A.dN)
w(B.akf,[B.adL,B.aD8])
w(B.wr,[B.MH,B.I0,B.Ir])
v(B.Ne,B.Nf)
v(B.azf,B.J2)
w(A.aqb,[B.zt,B.WP,B.zr,B.p5,B.zs])
x(B.a8c,A.eA)})()
A.ayP(b.typeUniverse,JSON.parse('{"J2":{"eQ":["1"]},"YJ":{"hh":["1","2"],"hh.S":"1","hh.T":"2"},"OL":{"a1":[],"o":[]},"rM":{"a1":[],"o":[]},"a1t":{"a2":["rM"]},"aoo":{"a0":[],"o":[]},"a09":{"a0":[],"o":[]},"Au":{"a0":[],"o":[]},"atN":{"a2":["OL"]},"qj":{"UD":[]},"afB":{"Kt":[]},"ahE":{"WQ":[]},"ahG":{"WR":[]},"WT":{"dN":["WU"],"b0":[]},"a2d":{"eQ":["1"]},"BA":{"cpi":[]},"MH":{"wr":[]},"I0":{"wr":[]},"Ir":{"wr":[]},"Nf":{"bI":[]},"Ne":{"bI":[]},"azf":{"eQ":["@"]},"alQ":{"bI":[]}}'))
A.cBv(b.typeUniverse,JSON.parse('{"J2":1,"a2d":1,"akf":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("BA"),L:x("bI"),_:x("aw<@>"),x:x("aw<~>"),T:x("C<as<p,K>>"),t:x("C<as<p,@>>"),Q:x("C<Kt>"),B:x("C<ahF>"),O:x("C<Lw>"),o:x("C<Z9>"),d:x("C<kl<@>>"),s:x("C<p>"),p:x("C<o>"),r:x("C<ah?>"),m:x("aL"),M:x("Ui<ah?,ah?>"),l:x("J<aL>"),F:x("J<as<p,@>>"),J:x("J<Z9>"),j:x("J<@>"),I:x("J<x>"),P:x("as<p,@>"),f:x("as<@,@>"),E:x("UD"),G:x("Kt"),h:x("qj"),R:x("t3"),a:x("bX"),K:x("ah"),W:x("Lu"),Y:x("WQ"),e:x("WR"),v:x("F_"),Z:x("ake<ah?>"),N:x("p"),i:x("tK"),k:x("fZ"),D:x("wr"),U:x("a6<p>"),g:x("dv<Me>"),n:x("dv<~>"),V:x("bu<BA>"),u:x("bu<@>"),w:x("bu<~>"),bU:x("a1A<aL>"),C:x("r7<aL>"),cF:x("aM<BA>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GZ"),y:x("K"),z:x("@"),S:x("x"),A:x("aL?"),cO:x("as<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.u9=new A.X(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.D)
D.ahV=new B.abu(C.bc)
D.anC=new A.T(8,20,8,20)
D.atB=new A.dp(1,C.aN,C.z4,null)
D.awO=new A.a7(58337,"MaterialIcons",null,!1)
D.awP=new A.a7(58341,"MaterialIcons",null,!1)
D.awZ=new A.a7(58721,"MaterialIcons",null,!0)
D.ax3=new A.a7(58888,"MaterialIcons",null,!1)
D.ax5=new A.a7(59048,"MaterialIcons",null,!1)
D.ax6=new A.a7(59049,"MaterialIcons",null,!1)
D.azt=new A.au(C.vD,null,C.f,null,null)
D.azs=new A.au(C.vD,28,C.f,null,null)
D.axf=new A.a7(61044,"MaterialIcons",null,!1)
D.azG=new A.au(D.axf,null,C.f,null,null)
D.F2=new A.a7(58923,"MaterialIcons",null,!1)
D.azI=new A.au(D.F2,null,C.f,null,null)
D.azH=new A.au(D.F2,20,C.f,null,null)
D.aOu=A.a(x([1,2,4,8,16]),A.aB("C<x>"))
D.Io=A.a(x([]),y.Q)
D.Or=new A.fX("FlutterWebRTC.Method",C.bE,null)
D.bcj=new B.p5(0,"RTCIceConnectionStateNew")
D.bck=new B.p5(1,"RTCIceConnectionStateChecking")
D.bcl=new B.p5(2,"RTCIceConnectionStateCompleted")
D.bcm=new B.p5(3,"RTCIceConnectionStateConnected")
D.bcn=new B.p5(4,"RTCIceConnectionStateCount")
D.SV=new B.p5(5,"RTCIceConnectionStateFailed")
D.bco=new B.p5(6,"RTCIceConnectionStateDisconnected")
D.SW=new B.p5(7,"RTCIceConnectionStateClosed")
D.SX=new B.WP(0,"RTCIceGatheringStateNew")
D.bcp=new B.WP(1,"RTCIceGatheringStateGathering")
D.bcq=new B.WP(2,"RTCIceGatheringStateComplete")
D.yb=new B.zr(0,"RTCPeerConnectionStateClosed")
D.SY=new B.zr(1,"RTCPeerConnectionStateFailed")
D.SZ=new B.zr(2,"RTCPeerConnectionStateDisconnected")
D.T_=new B.zr(3,"RTCPeerConnectionStateNew")
D.T0=new B.zr(4,"RTCPeerConnectionStateConnecting")
D.T1=new B.zr(5,"RTCPeerConnectionStateConnected")
D.T2=new B.zs(0,"veryLow")
D.yc=new B.zs(1,"low")
D.T3=new B.zs(2,"medium")
D.T4=new B.zs(3,"high")
D.bcr=new B.zt(0,"RTCSignalingStateStable")
D.bcs=new B.zt(1,"RTCSignalingStateHaveLocalOffer")
D.bct=new B.zt(2,"RTCSignalingStateHaveRemoteOffer")
D.bcu=new B.zt(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bcv=new B.zt(4,"RTCSignalingStateHaveRemotePrAnswer")
D.T5=new B.zt(5,"RTCSignalingStateClosed")
D.bcw=new B.WU(0,0,0)
D.zE=new A.B(!0,C.b4,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.blB=new A.B(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cAk=!1
$.cyx=1
$.d6Z=A.Z(["very-low",D.T2,"low",D.yc,"medium",D.T3,"high",D.T4],y.N,A.aB("zs"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"daV","aCw",()=>new B.b10())
x($,"d8X","cs1",()=>C.d.q(A.aE(A.aE(A.aE(A.crF(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"dgf","cJO",()=>A.Z([D.T2,"very-low",D.yc,"low",D.T3,"medium",D.T4,"high"],A.aB("zs"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"yeuO14AENWnbw81mIFmYQCdptus=");