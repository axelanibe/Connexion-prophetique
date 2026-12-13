((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J3:function J3(){},YK:function YK(d){this.$ti=d},b7P:function b7P(d){this.a=d},b7Q:function b7Q(d,e){this.a=d
this.b=e},
cDn(d){var x
B.cgR()
if(d.length===0)return
x=A.cc(new B.chJ(d))
self.window.addEventListener("beforeunload",x)
$.cpW=new B.chI(x)},
cgR(){var x=$.cpW
if(x!=null)x.$0()
$.cpW=null},
chJ:function chJ(d){this.a=d},
chI:function chI(d){this.a=d},
aEC(d){var x,w,v=new B.aED(),u=J.Q(d),t=u.h(d,"id")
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
return new B.aEB(t,x,w)},
co3(d){var x,w,v,u=J.Q(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hx(t,y.N,y.z):C.aG
if(u.h(d,"cree_le")!=null)A.br(J.o(u.h(d,"cree_le")))
return new B.Mg(s,x,w,v)},
cLV(d){var x,w,v,u,t,s,r=J.Q(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahn
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hx(s,u,t))}return new B.aby(x)},
cEn(d){var x=J.Q(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o8(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.av3(w,v)},
d11(d){var x,w,v=J.Q(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.av8(u,A.ht(w)?w:null,v)},
aEB:function aEB(d,e,f){this.a=d
this.c=e
this.w=f},
aED:function aED(){},
Mg:function Mg(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
aby:function aby(d){this.a=d},
aBO(d){return B.d26(d)},
d26(d){var x=0,w=A.l(y.y),v
var $async$aBO=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBO,w)},
cuX(d,e,f,g,h,i,j,k,l,m){return new B.xZ(f,m,h,l,i,d,j,k,e,g,null)},
cA6(d,e,f,g,h,i,j,k,l,m,n){return new B.aoo(e,g,f,d,n,k,j,i,h,l,m,null)},
cCb(d,e){var x=null
return new A.I(C.oC,A.d(d.toUpperCase(),x,2,C.S,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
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
a1u:function a1u(d,e){var _=this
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
bmA:function bmA(d){this.a=d},
bmz:function bmz(){},
bmo:function bmo(d){this.a=d},
bmp:function bmp(d){this.a=d},
bmn:function bmn(d){this.a=d},
bmq:function bmq(d){this.a=d},
bmr:function bmr(){},
bms:function bms(d){this.a=d},
bmm:function bmm(d,e){this.a=d
this.b=e},
bmt:function bmt(){},
bmu:function bmu(d){this.a=d},
bm0:function bm0(d){this.a=d},
bm3:function bm3(d){this.a=d},
bm4:function bm4(d){this.a=d},
bm5:function bm5(d){this.a=d},
bm2:function bm2(d){this.a=d},
bm6:function bm6(d){this.a=d},
bm7:function bm7(d){this.a=d},
bm8:function bm8(d){this.a=d},
bm1:function bm1(d,e){this.a=d
this.b=e},
bm9:function bm9(){},
bma:function bma(d){this.a=d},
bmw:function bmw(d){this.a=d},
bmx:function bmx(d){this.a=d},
bm_:function bm_(d){this.a=d},
bmk:function bmk(d){this.a=d},
bml:function bml(d){this.a=d},
bmh:function bmh(d,e){this.a=d
this.b=e},
bmi:function bmi(d){this.a=d},
bmj:function bmj(d){this.a=d},
bmv:function bmv(){},
blW:function blW(d,e){this.a=d
this.b=e},
blT:function blT(d,e){this.a=d
this.b=e},
blU:function blU(d){this.a=d},
blV:function blV(d,e){this.a=d
this.b=e},
blZ:function blZ(d){this.a=d},
blS:function blS(d){this.a=d},
blQ:function blQ(d){this.a=d},
blR:function blR(d,e){this.a=d
this.b=e},
blX:function blX(){},
blY:function blY(){},
bmc:function bmc(d){this.a=d},
bmd:function bmd(d){this.a=d},
bme:function bme(d){this.a=d},
bmf:function bmf(d){this.a=d},
bmb:function bmb(d){this.a=d},
bmg:function bmg(d){this.a=d},
bmy:function bmy(d){this.a=d},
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
a0b:function a0b(d,e){this.c=d
this.a=e},
AA:function AA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OM:function OM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
atH:function atH(d,e){var _=this
_.d=$
_.dm$=d
_.b1$=e
_.c=_.a=null},
c1D:function c1D(d,e){this.a=d
this.b=e},
a8d:function a8d(){},
d5A(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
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
return A.W(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cDy(d){var x=new B.cid(),w=J.Q(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ai(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cid:function cid(){},
b6t:function b6t(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6v:function b6v(d){this.a=d},
b6w:function b6w(d){this.a=d},
b6x:function b6x(d){this.a=d},
b6u:function b6u(d){this.a=d},
abe:function abe(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aI5:function aI5(d){this.a=d},
aI6:function aI6(d){this.a=d},
cDQ(d){var x=y.U,w=A.G(new A.a6(A.a(d.split(" "),y.s),new B.ciY(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gP(w),0).toUpperCase()
return(J.q(C.c.gP(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
ciY:function ciY(){},
afb:function afb(){this.a=null},
b1_:function b1_(){},
qe:function qe(d,e,f){this.e=d
this.a=e
this.b=f},
aX6:function aX6(d){this.a=d},
aX7:function aX7(d){this.a=d},
cnf(d){var x=new B.afG(d)
x.aSF(d)
return x},
afG:function afG(d){this.d=d
this.c=null},
aX3:function aX3(d){this.a=d},
aX4:function aX4(d){this.a=d},
aX5:function aX5(d){this.a=d},
UE:function UE(){},
aWT:function aWT(){},
aWU:function aWU(){},
aWV:function aWV(d){this.a=d},
aWS:function aWS(d){this.a=d},
cRs(d,e){var x=y.N
x=new B.ahJ(d,e,A.A(x,y.E),A.A(x,y.z))
x.aSP(d,e)
return x},
ahJ:function ahJ(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b11:function b11(d){this.a=d},
b12:function b12(d){this.a=d},
b13:function b13(d){this.a=d},
b14:function b14(d){this.a=d},
b15:function b15(d){this.a=d},
b16:function b16(d){this.a=d},
b17:function b17(d){this.a=d},
b18:function b18(d){this.a=d},
b10:function b10(d){this.a=d},
b19:function b19(d){this.a=d},
cRv(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dm(x,A.a_(x).i("dm<1,aL>"))
x=J.cG(x,new B.b1d(),y.W)
return A.G(x,!0,x.$ti.i("aE.E"))},
cRu(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b1c(w))
return w},
cRt(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b1b(w))
return w},
b1d:function b1d(){},
b1c:function b1c(d){this.a=d},
b1b:function b1b(d){this.a=d},
ahL:function ahL(d){this.a=d},
b1e:function b1e(){},
cnS:function cnS(d){this.a=d},
d3x(){return C.c.nC(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cj7())!==-1},
cj7:function cj7(){},
cxT(){var x=A.a([],y.d),w=$.cxU
$.cxU=w+1
return new B.WV(w,x,D.bbH,$.ad())},
WV:function WV(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b1k:function b1k(d){this.a=d},
b1g:function b1g(d){this.a=d},
b1h:function b1h(d){this.a=d},
b1i:function b1i(d){this.a=d},
b1j:function b1j(){},
cnT(d,e,f){return new B.WX(d,f,e,null)},
WX:function WX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WY:function WY(){this.c=this.a=null},
b1l:function b1l(){},
b1n:function b1n(d){this.a=d},
b1m:function b1m(d){this.a=d},
cvE(d,e,f,g){var x,w={}
w.a=d
x=new B.adP(g.i("adP<0>"))
x.aSl(e,f,w,g)
return x},
adP:function adP(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aQ4:function aQ4(d,e){this.a=d
this.b=e},
aQ3:function aQ3(d){this.a=d},
a2e:function a2e(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bqv:function bqv(){},
akh:function akh(d){this.b=this.a=$
this.$ti=d},
aki:function aki(){},
clW(d,e){return B.cKV(d,e)},
cKV(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$clW=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4G("ws")&&!d.a4G("wss"))throw A.m(A.fv(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BE(r,A.iz(null,null,null,!1,y.D))
u=new A.aM($.aQ,y.cF)
p=new A.bu(u,y.V)
if(J.t(r.readyState,1))p.dh(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i7(new B.Ng("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r3(r,"open",!1,y.C).gP(0).bm(0,new B.aGX(p,q),y.H)
t=y.C
s=y.H
new A.r3(r,"error",!1,t).gP(0).bm(0,new B.aGY(p,q),s)
A.id(r,"message",new B.aGZ(q),!1,y.m)
new A.r3(r,"close",!1,t).gP(0).bm(0,new B.aH_(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$clW,w)},
BE:function BE(d,e){this.a=d
this.b=e},
aGX:function aGX(d,e){this.a=d
this.b=e},
aGY:function aGY(d,e){this.a=d
this.b=e},
aGZ:function aGZ(d){this.a=d},
aH_:function aH_(d,e){this.a=d
this.b=e},
coA(){return new B.Nf("Connection Closed")},
wt:function wt(){},
MI:function MI(d){this.a=d},
I2:function I2(d){this.a=d},
Is:function Is(d,e){this.a=d
this.b=e},
Ng:function Ng(d){this.a=d},
Nf:function Nf(d){this.a=d},
cKe(d){var x=null,w=$.aQ,v=new B.akh(y.Z),u=y.X,t=A.iz(x,x,x,!0,u),s=A.iz(x,x,x,!0,u)
v.a=B.cvE(new A.de(s,A.y(s).i("de<1>")),new A.Pi(t),!0,u)
v.b=B.cvE(new A.de(t,A.y(t).i("de<1>")),new A.Pi(s),!1,u)
v=new B.aD4(new A.bu(new A.aM(w,y.d4),y.w),v)
v.aS5(d)
return v},
aD4:function aD4(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aD8:function aD8(d){this.a=d},
aD5:function aD5(d){this.a=d},
aD6:function aD6(d){this.a=d},
aD7:function aD7(d,e){this.a=d
this.b=e},
aD9:function aD9(d){this.a=d},
aza:function aza(d,e){this.b=d
this.a=e},
alS:function alS(d){this.a=d},
d36(d){switch(d){case"new":return D.bbu
case"checking":return D.bbv
case"connected":return D.bbx
case"completed":return D.bbw
case"failed":return D.Sv
case"disconnected":return D.bbz
case"closed":return D.Sw
case"count":return D.bby}return D.Sw},
d37(d){switch(d){case"new":return D.Sx
case"gathering":return D.bbA
case"complete":return D.bbB}return D.Sx},
d5T(d){switch(d){case"stable":return D.bbC
case"have-local-offer":return D.bbD
case"have-local-pranswer":return D.bbF
case"have-remote-offer":return D.bbE
case"have-remote-pranswer":return D.bbG
case"closed":return D.SG}return D.SG},
d5b(d){switch(d){case"new":return D.SA
case"connecting":return D.SB
case"connected":return D.SC
case"closed":return D.xN
case"disconnected":return D.Sz
case"failed":return D.Sy}return D.xN},
cER(d){if(d==null)return null
return $.d6k.h(0,d)},
zz:function zz(d,e){this.a=d
this.b=e},
WR:function WR(d,e){this.a=d
this.b=e},
zx:function zx(d,e){this.a=d
this.b=e},
p1:function p1(d,e){this.a=d
this.b=e},
ahM:function ahM(d,e){this.a=d
this.b=e},
zy:function zy(d,e){this.a=d
this.b=e},
b0Z:function b0Z(){},
UF:function UF(){},
Kt:function Kt(){},
aWR:function aWR(){},
Lv:function Lv(d,e,f){this.a=d
this.b=e
this.c=f},
WS:function WS(){},
cnR:function cnR(){},
ahK:function ahK(){},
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
b1a:function b1a(d){this.d=d},
WT:function WT(){},
b1f:function b1f(){},
F0:function F0(d,e){this.a=d
this.b=e},
Za:function Za(d,e,f){this.a=d
this.b=e
this.d=f},
WU:function WU(d,e){this.b=d
this.c=e},
WW:function WW(d,e,f){this.a=d
this.b=e
this.c=f},
cqm(){var x=0,w=A.l(y.H),v
var $async$cqm=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cqm,w)},
cmT(d){var x=0,w=A.l(y.y)
var $async$cmT=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$cmT,w)},
ag1(d){var x=0,w=A.l(y.H),v
var $async$ag1=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bcv("enableSpeakerphone",A.W(["enable",d],y.N,v),v,v),$async$ag1)
case 2:return A.j(null,w)}})
return A.k($async$ag1,w)},
aZ_(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aZ_=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hx(y.f.a(A.Ho(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0s(0,u),$async$aZ_)
case 5:case 4:v=A.dR(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aZ_,w)},
bcv(d,e,f,g){return B.cUX(d,e,f,g,f.i("0?"))},
cUX(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcv=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcu(),$async$bcv)
case 3:v=D.O3.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcv,w)},
bcu(){var x=0,w=A.l(y.H),v,u
var $async$bcu=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.czG?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.O3.cj("initialize",A.W(["options",A.A(v,u)],v,u),!1,y.H),$async$bcu)
case 4:$.czG=!0
case 3:return A.j(null,w)}})
return A.k($async$bcu,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.J3.prototype={
F(d,e){this.a.F(0,e)},
ec(d,e){this.a.ec(d,e)},
am(d){return this.a.am(0)},
$ieN:1}
B.YK.prototype={
ij(d){var x=A.cD("subscription"),w=A.iz(new B.b7P(x),null,null,!0,this.$ti.y[1])
x.b=d.iw(new B.b7Q(this,w),w.gpP(w),w.gua())
return new A.de(w,A.y(w).i("de<1>"))}}
B.aEB.prototype={}
B.Mg.prototype={}
B.aby.prototype={}
B.xZ.prototype={
O(){return new B.a1u(A.b2(y.N),C.a0)}}
B.a1u.prototype={
V(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b6t(B.cxT(),B.cxT())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.abe(new A.dq(o,o,y.g),new A.dq(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bmA(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.afb()
u=w.x
if(u!=null){t=$.jT()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jT()
t=p.r
s=w.e
q=w.d
u.bCd(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.VH()
return}if(x.f)p.X2()
p.tA()},
X2(){var x=0,w=A.l(y.H),v,u=this,t
var $async$X2=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.uR("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$X2)
case 3:case 1:return A.j(v,w)}})
return A.k($async$X2,w)},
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
w.dg()
if(x.fy)w.hz()
w=$.jT()
if(!(w.r&&w.a===x.r&&!x.y)){B.cgR()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.Qd()}x.a4()},
VH(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VH=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ak()
s.w=o.grM()
o=$.jT()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qq(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aF(o,0,!1).ei(m)}B.cDn(s.r)
u=4
s.a.toString
o=$.ak()
x=7
return A.c(o.c1("/messagerie/appels/"+s.r+"/signaux"),$async$VH)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.co3(q)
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
break}n.f=new B.bmo(s)
n.r=new B.bmp(s)
n.w=new B.bmq(s)
s.z=!0
if(o)s.k(new B.bmr())
s.dx=A.hr(C.ch,new B.bms(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c5(n,A.y(n).i("c5<1>")).da(s.gayQ())
o=o.w
s.fr=new A.c5(o,A.y(o).i("c5<1>")).da(new B.bmt())
s.cy=A.hr(C.eg,new B.bmu(s))
s.yU()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VH,w)},
b1m(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dh(C.eh,new B.bm0(this))},
tA(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tA=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tA)
case 10:r=e
j=s.r=B.aEC(r).a
x=8
break
case 9:i=$.ak()
x=11
return A.c(i.GJ(j.c),$async$tA)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jT()
i.bBR(j)
B.cDn(s.r)
if(s.a.f)i.a27()
q=B.aEC(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mz(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ak()
s.w=j.grM()
g="ice"
s.a.toString
j=$.ak()
p=j.a39()
o=s.Mg()
x=12
return A.c(p,$async$tA)
case 12:n=e
m=B.cLV(n)
x=15
return A.c(o,$async$tA)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bm3(s))
x=16
return A.c(A.fn(C.op,null,y.z),$async$tA)
case 16:if(s.c==null){x=1
break}s.mz(null)
x=1
break
case 14:s.b1m()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xs(A.W(["iceServers",m.a],y.N,y.z),!1),$async$tA)
case 17:j.f=new B.bm4(s)
j.r=new B.bm5(s)
j.w=new B.bm6(s)
if(s.c==null){x=1
break}s.k(new B.bm7(s))
i.bJt()
s.dx=A.hr(C.ch,new B.bm8(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c5(i,A.y(i).i("c5<1>")).da(s.gayQ())
i=j.w
s.fr=new A.c5(i,A.y(i).i("c5<1>")).da(new B.bm9())
s.a.toString
i=$.ak()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ak()
j.a1u(C.d.jb("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hr(C.eg,new B.bma(s))
s.yU()
u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
if(s.c==null){x=1
break}A.rh().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aH3(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cH?k.a:s.bdy(g)
j.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
s.mz(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tA,w)},
bdy(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Mg(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Mg=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9A(),$async$Mg)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HN(!1),$async$Mg)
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
return A.k($async$Mg,w)},
a9A(){var x=0,w=A.l(y.y),v,u=this
var $async$a9A=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBO(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9A,w)},
yU(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yU=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ak()
x=7
return A.c(p.c1("/messagerie/appels/"+s.r+"/signaux"),$async$yU)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.ayR(B.co3(q))}u=2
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
return A.k($async$yU,w)},
ayR(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.No(d)
break
case"reponse":if(!t.a.f)return
v=B.cEn(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0r(A.W(["sdp",v.a,"type",v.b],y.N,y.z)).bm(0,new B.bmw(t),y.a).h6(new B.bmx(t))
break
case"candidat_ice":u=B.d11(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a0i(A.W(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KK()
break
case"refuse":t.mz(A.b("Appel refus\xe9"))
break
case"annule":t.mz(A.b("Appel annul\xe9"))
break
case"termine":t.mz(A.b("Appel termin\xe9"))
break}},
KK(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KK=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r7(),$async$KK)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bm_(s))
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
return A.c(q.G6(),$async$KK)
case 14:r=e
if(s.c!=null&&!s.y)s.Xl("offre",r)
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
return A.k($async$KK,w)},
No(d){return this.bmT(d)},
bmT(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$No=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cEn(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r7(),$async$No)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bmk(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bml(s))
$.jT().aFc("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.G7(A.W(["sdp",n.a,"type",n.b],y.N,y.z)),$async$No)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.ZA()
s.Xl("reponse",r)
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
return A.k($async$No,w)},
ZA(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$ZA=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.dg()
u.k(new B.bmh(u,!1))
t=$.jT()
t.bLW()
s=u.Q
t.aiq(u.as,s)
B.cqm()
case 1:return A.j(v,w)}})
return A.k($async$ZA,w)},
yN(d,e,f){return this.b3p(d,e,f)},
Xl(d,e){return this.yN(d,e,!0)},
b3p(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yN=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ak()
x=6
return A.c(s.aD_(t.r,e,d),$async$yN)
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
return A.k($async$yN,w)},
Nc(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Nc=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Y(0)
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
return A.c(q.QN(r,"termine"),$async$Nc)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cgR()
$.jT().Ts()
r=s.c
if(r!=null)A.N(r,!1).bs()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nc,w)},
awg(){var x=this
if(!x.x||x.y)return
$.jT().bNN()
x.k(new B.bmi(x))
$.aU.aQ$.push(new B.bmj(x))},
mz(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.dg()
x=v.r
if(x.length!==0){v.a.toString
w=$.ak()
w.QN(x,"termine").h6(new B.bmv())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.R(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.r,u,u,u,u,u,u,u,u,u))
B.cgR()
$.jT().Ts()
x=v.c
if(x!=null)A.N(x,!1).bs()},
VR(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VR=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8C(u),$async$VR)
case 2:if(v.c!=null)v.k(new B.blW(v,u))
$.jT().aiq(v.as,u)
return A.j(null,w)}})
return A.k($async$VR,w)},
VQ(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VQ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.VI(!v.as),$async$VQ)
case 2:u=$.jT()
t=v.Q
u.aiq(v.as,t)
return A.j(null,w)}})
return A.k($async$VQ,w)},
VI(d){return this.aUX(d)},
aUX(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VI=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.J4(d),$async$VI)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.al(o)
A.rh().$1("Appel : haut-parleur impossible : "+A.aH3(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.blT(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VI,w)},
CK(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fl(),$async$CK)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.UC(!0),$async$CK)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.blU(u))
$.jT().aFb(!0)
u.Xl("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.UC(q),$async$CK)
case 7:if(u.c!=null)u.k(new B.blV(u,q))
$.jT().aFb(q)
case 1:return A.j(v,w)}})
return A.k($async$CK,w)},
K0(){var x=0,w=A.l(y.H),v=this,u
var $async$K0=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0B(),$async$K0)
case 2:return A.j(null,w)}})
return A.k($async$K0,w)},
axX(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jT()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b9(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b9(C.e.l(C.e.a1(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
VS(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$VS=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fl(),$async$VS)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.blZ(u))
$.jT().aFc("video")
u.Xl("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$VS,w)},
JF(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$JF=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.UZ(),$async$JF)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c6(s)?A.b("Statistiques indisponibles pour cet appel."):B.cDy(s)
t=u.c
t.toString
x=4
return A.c(A.bC(null,null,!0,null,new B.blS(r),t,null,!0,y.H),$async$JF)
case 4:case 1:return A.j(v,w)}})
return A.k($async$JF,w)},
K3(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$K3=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fs(),$async$K3)
case 5:if(u.c!=null)u.k(new B.blX())
x=1
break
case 4:x=6
return A.c(t.Bh(),$async$K3)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.blY())
case 1:return A.j(v,w)}})
return A.k($async$K3,w)},
bh4(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azh,u,u,new B.bmc(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d1,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.awC:D.awx,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bmd(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azf,u,u,new B.bme(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d1,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayY,u,u,new B.bmf(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d1,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dG(D.tD,new B.bmg(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qq(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dZ(p,B.cnT(o.e,!1,D.SH),C.v,!1,p,q.ganZ(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.be(A.z(A.a([new B.OM(x,v,u,56,p),C.W,B.cCb(x,22),C.u,A.d(q.axX(),p,p,p,p,p,D.z9,p,p,p)],y.p),C.n,C.j,C.I),p,p)}x=A.a([A.zs(0,x)],y.p)
if(q.ch)x.push(A.eU(p,A.im(A.P(12),B.cnT(o.d,!0,D.SH),C.aQ),160,p,p,16,16,110))
if(q.ch)x.push(A.eU(p,new A.ab(36,36,A.aC(!1,D.azg,C.l,p,C.q,p,p,p,p,q.ganZ(),p,A.cg(C.ahk,p,p,p,p,C.T,C.ct,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eU(p,new B.a0b(q.gawf(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eU(24,B.cA6(q.ay,!0,v,o,q.gao2(),q.ganY(),q.gao_(),q.gao0(),q.gauI(),q.gavW(),!0),p,p,0,0,p,p))
x=A.eh(C.bm,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eU(p,A.ql(B.cnT(o.e,!1,D.xP),0),1,p,0,p,0,1))
if(q.x)v.push(A.eU(p,new B.a0b(q.gawf(),p),p,p,16,p,16,p))
o=B.cCb(q.a.e,24)
u=A.d(q.axX(),p,p,p,p,p,D.z9,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.X(A.be(new B.OM(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.z(A.a([C.W,o,C.u,new A.I(C.oC,u,p),t,B.cA6(q.ay,!1,r,s,q.gao2(),q.ganY(),q.gao_(),q.gao0(),q.gauI(),q.gavW(),q.x),C.W],x),C.n,C.j,C.k))
v=A.eh(C.bm,v,C.m,C.bk,p)
o=v}return A.EQ(w,A.dw(p,C.i,A.eb(!0,o,C.T,!0),p,p,p),new B.bmy(q),y.K)}}
B.aoo.prototype={
v(d){var x,w,v=this,u=null,t=A.P(28),s=A.X(new B.AA(C.vh,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awE:D.awF,q=A.b("Appel vid\xe9o")
r=A.X(new B.AA(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awn:D.awm
w=y.p
q=A.U(A.a([s,r,A.X(new B.AA(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.j,C.k,u,u)
x=A.b("Plus")
return A.T(u,A.z(A.a([q,C.W,A.U(A.a([A.X(new B.AA(C.Ex,!1,x,v.r?v.Q:u,u,u),1),A.X(new B.AA(D.Es,!1,A.b("Terminer"),v.as,C.bN,u),1),D.at3],w),C.n,u,C.j,C.k,u,u)],w),C.n,C.j,C.I),C.l,u,u,new A.Y(D.tD,u,u,t,u,u,C.z),u,u,u,C.oA,D.an3,u,u,u)}}
B.a0b.prototype={
v(d){var x=null
return A.z(A.a([new A.ab(48,48,A.aC(!1,D.ayX,C.l,x,C.q,x,x,x,x,this.c,x,A.cg(C.ia,x,x,x,x,C.T,C.ct,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Wz,x,x,x)],y.p),C.n,C.j,C.I)}}
B.AA.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.ia
if(!r)x=C.f
else x=u.d?C.i:C.f
r=u.f
w=r==null?0.4:1
v=A.cg(s,t,t,t,t,C.T,C.ct,t,t)
return A.ql(A.z(A.a([new A.ab(72,72,A.aC(!1,A.ax(u.c,x,t,t,30),C.l,t,C.q,t,t,t,t,r,t,v),t),C.u,A.d(u.e,t,t,t,t,t,D.bkt,C.a1,t,t)],y.p),C.n,C.j,C.I),w)}}
B.OM.prototype={
O(){return new B.atH(null,null)}}
B.atH.prototype={
V(){var x,w=this
w.a_()
x=A.cy(null,A.cW(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.T8(0,!0)
w.d!==$&&A.aN()
w.d=x},
aS(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cW(0,0,x?1100:2400,0)
w.T8(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aRa()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jy(v,x,v,v,t):A.jy(C.p,v,A.d(B.cDQ(u.c),v,v,v,v,v,A.r(v,v,C.i,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ab(r,r,A.hH(q,new B.c1D(w,s),u),v)}}
B.a8d.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a4()},
bQ(){this.cr()
this.cd()
this.en()}}
B.b6t.prototype={
HN(d){return this.bLD(!1)},
bLD(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HN=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iO(0),$async$HN)
case 3:$.aCr()
s=y.N
r=A.W(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.UE().BP(0,A.W(["audio",r,"video",!1],s,y.z)),$async$HN)
case 4:q=f
u.b=q
t.sC1(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HN,w)},
xs(d,e){return this.bMv(d,!1)},
bMv(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xs=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iO(0),$async$xs)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HN(!1),$async$xs)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aCr().agq(d,A.A(y.N,y.z)),$async$xs)
case 6:t=v.a=g
s=u.IS(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a0f(0,p,u),$async$xs)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.Ej(),$async$xs)
case 11:t.e=new B.b6v(v)
t.Q=new B.b6w(v)
t.d=new B.b6x(v)
return A.j(null,w)}})
return A.k($async$xs,w)},
b17(d){var x,w,v,u=this
u.c=d
x=d.qq(0)
w=x.length!==0?C.c.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sC1(0,d)
u.JT()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sC1(0,d)
v=u.r
if(v!=null)v.$0()}}},
JT(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$JT=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.U6(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aZ_(n,s),$async$JT)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.al(l)
A.rh().$1("Appel : volume distant impossible : "+A.aH3(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$JT,w)},
Ej(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Ej=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.W(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cRv(o)
m=B.cRu(o)
B.cRt(o)
r=new B.b1a(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.J8(r),$async$Ej)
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
return A.k($async$Ej,w)},
G6(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$G6=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1K(0),$async$G6)
case 3:t=e
x=4
return A.c(s.J6(0,t),$async$G6)
case 4:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$G6,w)},
G7(d){return this.bB1(d)},
bB1(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$G7=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.J9(0,new B.F0(d.h(0,"sdp"),d.h(0,"type"))),$async$G7)
case 3:x=4
return A.c(s.a1G(0),$async$G7)
case 4:t=f
x=5
return A.c(s.J6(0,t),$async$G7)
case 5:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$G7,w)},
a0r(d){return this.bwp(d)},
bwp(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0r=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.J9(0,new B.F0(d.h(0,"sdp"),d.h(0,"type"))),$async$a0r)
case 2:return A.j(null,w)}})
return A.k($async$a0r,w)},
a0i(d){return this.bw5(d)},
bw5(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a0i=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a09(new B.Lv(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e6(d.h(0,"sdpMLineIndex")))),$async$a0i)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0i,w)},
a8C(d){return this.aL3(d)},
aL3(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8C=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.U6(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8C,w)},
J4(d){return this.aKS(d)},
aKS(d){var x=0,w=A.l(y.H),v=this
var $async$J4=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.ag1(d),$async$J4)
case 2:v.CW=d
x=3
return A.c(v.JT(),$async$J4)
case 3:return A.j(null,w)}})
return A.k($async$J4,w)},
UC(d){return this.aKJ(d)},
aKJ(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$UC=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qq(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$UC,w)},
a0B(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0B=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qq(0)
if(s==null)s=D.I1
if(s.length===0){x=1
break}x=3
return A.c(B.cmT(C.c.gP(s)),$async$a0B)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0B,w)},
r7(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r7=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qq(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCr()
m=y.N
l=y.S
x=7
return A.c(new B.UE().BP(0,A.W(["audio",!1,"video",A.W(["facingMode","user","width",A.W(["ideal",640],m,l),"height",A.W(["ideal",480],m,l),"frameRate",A.W(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r7)
case 7:r=a2
q=J.csN(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fu(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dR(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cL(m,y.H),$async$r7)
case 8:s.d.sC1(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cJr(e,p,m),$async$r7)
case 9:o=a2
s.as=o
x=10
return A.c(s.Ej(),$async$r7)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.csM(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9v(n)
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
Fl(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fl=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r7(),$async$Fl)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.G6(),$async$Fl)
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
return A.k($async$Fl,w)},
Bh(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Bh=A.h(function(a2,a3){if(a2===1){t=a3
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
$.aCr()
x=7
return A.c(new B.UE().IF(A.W(["video",!0,"audio",!1],y.N,y.z)),$async$Bh)
case 7:q=a3
p=J.csN(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fu(p)
l=s.b
k=l==null?null:l.qq(0)
n=k==null?D.I1:k
s.ax=J.az(n)!==0?J.fu(n):null
x=8
return A.c(r.a6Q(o),$async$Bh)
case 8:s.at=q
s.ay=!0
s.d.sC1(0,q)
x=9
return A.c(s.Ej(),$async$Bh)
case 9:o.c=new B.b6u(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.csM(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9v(m)
if(!g.b(e)){d=new A.aM($.aQ,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Bh)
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
return A.k($async$Bh,w)},
Fs(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fs=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6Q(q),$async$Fs)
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
o=o==null?null:o.IS(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9v(p)
if(!k.b(i)){h=new A.aM($.aQ,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fs)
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
s.d.sC1(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fs,w)},
UZ(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$UZ=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aG
x=1
break}u=4
x=7
return A.c(J.cJQ(o),$async$UZ)
case 7:r=e
q=B.d5A(r,s.Q)
s.Q=q
A.rh().$1("Appel : statistiques : "+B.cDy(q))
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
return A.k($async$UZ,w)},
hz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hz=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.IS(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9v(r)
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
return A.c(B.ag1(!1),$async$hz)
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
p=p==null?null:p.IS(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9v(q)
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
B.abe.prototype={
gbyV(){return this.b!=null&&!this.e},
a1u(d,e){return this.byW(d,e)},
byW(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1u=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JS(),$async$a1u)
case 2:return A.j(null,w)}})
return A.k($async$a1u,w)},
JS(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JS=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cKe(B.clW(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JS)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkJ().a.F(0,C.aa.eD(A.W(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.de(o,A.y(o).i("de<1>")).bx(s.gblW(),!0,s.gbk4(),new B.aI5(s))
u=2
x=6
break
case 4:u=3
m=t
s.ad_()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JS,w)},
blX(d){var x,w,v,u
try{x=C.aa.cO(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.co3(w))}catch(u){}},
ad_(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNM[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dh(A.cW(0,0,0,x),new B.aI6(w))},
Qd(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Qd=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$Qd)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkJ().am(0)
x=7
return A.c(y._.b(s)?s:A.cL(s,y.z),$async$Qd)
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
return A.k($async$Qd,w)}}
B.afb.prototype={
uR(d){return this.bIy(d)},
bIy(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uR=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QH():r).aW(0),$async$uR)
case 6:r=t.a
r.toString
x=7
return A.c(r.vo(A.xr(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$uR)
case 7:x=8
return A.c(t.a.jF(C.NB),$async$uR)
case 8:x=9
return A.c(t.a.iY(1),$async$uR)
case 9:x=10
return A.c(t.a.eq(0),$async$uR)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.al(p)
A.rh().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uR,w)},
dg(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$dg=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aW(0)
x=6
return A.c(y.x.b(s)?s:A.cL(s,y.H),$async$dg)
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
B.b1_.prototype={
agq(d,e){return this.bAB(d,e)},
bAB(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$agq=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.W(["mandatory",A.A(r,r),"optional",A.a([A.W(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i4(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cf(t)))
t=J.o(s)
v=B.cRs(C.dy.goD().bg(new A.fw(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$agq,w)}}
B.qe.prototype={
U6(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dm(w,A.a_(w).i("dm<1,aL>"))
J.fZ(w,new B.aX6(x))
return x},
qq(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dm(w,A.a_(w).i("dm<1,aL>"))
J.fZ(w,new B.aX7(x))
return x},
IS(d){var x=A.G(this.U6(0),!0,y.G)
C.c.t(x,this.qq(0))
return x}}
B.afG.prototype={
aSF(d){var x=this,w=x.d
w.addEventListener("ended",A.cc(new B.aX3(x)))
w.addEventListener("mute",A.cc(new B.aX4(x)))
w.addEventListener("unmute",A.cc(new B.aX5(x)))},
slN(d,e){this.d.enabled=e},
a0s(d,e){return this.bws(0,e)},
bws(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0s=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dO(v.d.applyConstraints(y.m.a(A.cf(e))),y.X),$async$a0s)
case 2:return A.j(null,w)}})
return A.k($async$a0s,w)},
aW(d){var x=0,w=A.l(y.H),v=this
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aW,w)}}
B.UE.prototype={
BP(d,e){return this.aJS(0,e)},
aJS(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BP=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d3x())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fQ(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aWT())
e.ce(0,"audio",new B.aWU())}catch(a0){A.rg("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fo(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.fZ(s,new B.aWV(r))
J.fQ(e.h(0,"audio"),"optional")
J.n4(e.h(0,"audio"),r)}}catch(a0){q=A.al(a0)
p=A.bE(a0)
A.rg("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cf(e)
x=10
return A.c(A.dO(o.getUserMedia(h.a(n)),h),$async$BP)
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
return A.c(A.dO(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BP)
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
k=A.al(f)
i=J.o(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$BP,w)},
IF(d){return this.aJg(d)},
aJg(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$IF=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cf(d)
n=y.m
x=10
return A.c(A.dO(s.getDisplayMedia(n.a(r)),n),$async$IF)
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
m=A.cf(A.W(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dO(n.getUserMedia({video:m,audio:l}),y.m),$async$IF)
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
o=A.al(j)
n=J.o(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IF,w)}}
B.ahJ.prototype={
aSP(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cc(new B.b11(x)))
w.addEventListener("icecandidate",A.cc(new B.b12(x)))
w.addEventListener("iceconnectionstatechange",A.cc(new B.b13(x)))
w.onicegatheringstatechange=A.cc(new B.b14(x))
w.addEventListener("signalingstatechange",A.cc(new B.b15(x)))
if(!$.crl())w.addEventListener("connectionstatechange",A.cc(new B.b16(x)))
w.addEventListener("negotiationneeded",A.cc(new B.b17(x)))
w.addEventListener("track",A.cc(new B.b18(x)))},
a1K(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1K=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createOffer(y.m.a(A.cf(A.A(y.N,y.z)))),y.A),$async$a1K)
case 3:t=f
v=new B.F0(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1K,w)},
a1G(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1G=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createAnswer(y.m.a(A.cf(A.A(y.N,y.z)))),y.A),$async$a1G)
case 3:t=f
v=new B.F0(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1G,w)},
J6(d,e){return this.aKY(0,e)},
aKY(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$J6=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$J6)
case 2:return A.j(null,w)}})
return A.k($async$J6,w)},
J9(d,e){return this.aLd(0,e)},
aLd(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$J9=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$J9)
case 2:return A.j(null,w)}})
return A.k($async$J9,w)},
a09(d){return this.bvB(d)},
bvB(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a09=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dO(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a09)
case 2:return A.j(null,w)}})
return A.k($async$a09,w)},
Ui(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Ui=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dO(r.getStats(),y.m),$async$Ui)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8D(new B.b19(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ui,w)},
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
a0f(d,e,f){return this.bvZ(0,e,f)},
bvZ(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a0f=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahL(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0f,w)}}
B.ahL.prototype={
a6Q(d){return this.bOg(d)},
bOg(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6Q=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.al(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6Q,w)},
J8(d){return this.aL5(d)},
aL5(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$J8=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ae<1,as<p,@>>")
n=A.cf(A.G(new A.ae(o,new B.b1e(),n),!0,n.i("aE.E")))
o=n==null?A.cf([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dO(p.setParameters(r),y.X),$async$J8)
case 7:x=8
return A.c(A.dR(!0,y.y),$async$J8)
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
throw A.m("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$J8,w)}}
B.cnS.prototype={
aW(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.al(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aW,w)}}
B.WV.prototype={
saFq(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.GX()
if(x!=null)x.style.objectFit=e},
ayY(){var x=this,w=x.GX(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aBW(u,x.z!=null,0,t))},
sC1(d,e){var x,w,v,u,t=this
if(e==null){x=t.GX()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qq(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dm(x,A.a_(x).i("dm<1,aL>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.U6(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dm(x,A.a_(x).i("dm<1,aL>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b3g()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.GX()
if(u!=null){u.srcObject=t.x
x=t.GX()
x.toString
t.anF(x)}t.sp(0,t.a.bzr(t.z!=null))},
b3g(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
GX(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.GX()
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
while(true)switch(x){case 0:$.HH()
$.rk().v1("RTCVideoRenderer-"+v.Q,new B.b1k(v),!0)
return A.j(null,w)}})
return A.k($async$iO,w)},
anF(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.WX.prototype={
O(){return new B.WY()}}
B.WY.prototype={
V(){var x,w,v=this
v.a_()
v.a.c.ad(0,v.gbfr())
x=v.a
w=x.c
w.as=x.e
w.saFq(0,x.d===D.xP?"contain":"cover")},
bfs(){if(this.c!=null)this.k(new B.b1l())},
m(){if(this.c!=null)this.a4()},
aS(d){var x,w
this.ba(d)
A.dh(A.cW(0,0,10,0),new B.b1n(this))
x=this.a
w=x.c
w.saFq(0,x.d===D.xP?"contain":"cover")},
v(d){return new A.hb(new B.b1m(this),null)}}
B.adP.prototype={
aSl(d,e,f,g){var x=this,w=$.aQ
x.a!==$&&A.aN()
x.a=new B.a2e(d,x,new A.bu(new A.aM(w,y.c),y.u),e)
if(f.a.gj6())f.a=new B.YK(g.i("@<0>").aY(g).i("YK<1,2>")).ij(f.a)
w=A.iz(null,new B.aQ4(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
aux(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a2e.prototype={
F(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
ec(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.b6q(d,e)},
hp(d){return this.ec(d,null)},
b6q(d,e){var x=this
if(x.w){x.a.a.ec(d,e)
return}x.c.kq(d,e)
x.auy()
x.b.aux()
x.a.a.am(0).h6(new B.bqv())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aux()
x.c.dh(0,x.a.a.am(0))}return x.c.a},
auy(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieN:1}
B.akh.prototype={}
B.aki.prototype={}
B.BE.prototype={
apd(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Is(d,e))
x.am(0)},
alg(d){var x
if((this.b.b&4)!==0)throw A.m(B.coA())
x=A.cf(d)
x.toString
this.a.send(x)},
A9(d,e,f){return this.byy(0,e,f)},
byy(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A9=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.coA())
u.am(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A9,w)},
$icoz:1}
B.wt.prototype={}
B.MI.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MI&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I2.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I2&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hC(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Is.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Is&&e.a===this.a&&e.b===this.b},
gH(d){return A.hC([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Ng.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibK:1}
B.Nf.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aD4.prototype={
gkJ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.aza(w,x)}return v},
aS5(d){d.iS(0,new B.aD8(this),new B.aD9(this),y.a)}}
B.aza.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aNe(0)}}
B.alS.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibK:1}
B.zz.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WR.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zx.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p1.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahM.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zy.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b0Z.prototype={}
B.UF.prototype={}
B.Kt.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWR.prototype={}
B.Lv.prototype={}
B.WS.prototype={}
B.cnR.prototype={}
B.ahK.prototype={}
B.Lw.prototype={}
B.Lu.prototype={}
B.b1a.prototype={}
B.WT.prototype={}
B.b1f.prototype={}
B.F0.prototype={}
B.Za.prototype={}
B.WU.prototype={}
B.WW.prototype={
aBW(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WW(x,w,v)},
bzr(d){return this.aBW(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["av<~>()","~()","~(Mg)","bW(Lv)","bW(WU)","bW(p1)","~(@)","qe(@)","Lu(aL)","as<p,@>(Lw)","bW(coz)","~(wt)"])
B.b7P.prototype={
$0(){return J.cJu(this.a.bp())},
$S:1}
B.b7Q.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.al(v)
if(y.i.b(u)){x=u
w=A.bE(v)
this.b.ec(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.chJ.prototype={
$1(d){var x,w,v,u=$.ak().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.eD(A.W(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.chI.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aED.prototype={
$1(d){if(d==null)return null
return A.br(J.o(d))},
$S:109}
B.bmA.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmz())},
$S:0}
B.bmz.prototype={
$0(){},
$S:0}
B.bmo.prototype={
$1(d){this.a.yN("candidat_ice",d,!1)},
$S:157}
B.bmp.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmn(x))},
$S:0}
B.bmn.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmq.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmr.prototype={
$0(){},
$S:0}
B.bms.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bmm(x,w))},
$S:27}
B.bmm.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bmt.prototype={
$1(d){},
$S:246}
B.bmu.prototype={
$1(d){this.a.yU()},
$S:27}
B.bm0.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yN("annule",C.aG,!1)
x.mz(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bm3.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bm4.prototype={
$1(d){this.a.yN("candidat_ice",d,!1)},
$S:157}
B.bm5.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bm2(x))},
$S:0}
B.bm2.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bm6.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bm7.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bm8.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bm1(x,w))},
$S:27}
B.bm1.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bm9.prototype={
$1(d){},
$S:246}
B.bma.prototype={
$1(d){this.a.yU()},
$S:27}
B.bmw.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.ZA()},
$S:36}
B.bmx.prototype={
$1(d){this.a.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.bm_.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmk.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bml.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bmh.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aF(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.bmi.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bmj.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bs()},
$S:7}
B.bmv.prototype={
$1(d){return A.A(y.N,y.z)},
$S:238}
B.blW.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.blT.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.blU.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.blV.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.blZ.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.blS.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d1,x,x,x),v=this.a,u=A.cK(A.d(v,x,x,x,x,x,C.d1,x,x,x),x,C.v,x,x,x,C.H)
return A.bN(A.a([A.aG(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blQ(d),x,x),A.aG(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blR(v,d),x,x)],y.p),D.tD,u,x,w)},
$S:9}
B.blQ.prototype={
$0(){return A.N(this.a,!1).bs()},
$S:0}
B.blR.prototype={
$0(){var x,w,v=null
A.rA(new A.om(this.a))
x=this.b
A.N(x,!1).bs()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.R(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.r,v,v,v,v,v,v,v,v,v))},
$S:0}
B.blX.prototype={
$0(){},
$S:0}
B.blY.prototype={
$0(){},
$S:0}
B.bmc.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bs()
x.K0()},
$S:0}
B.bmd.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bs()
x.K3()},
$S:0}
B.bme.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bs()
x.JF()},
$S:0}
B.bmf.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).S1().bm(0,new B.bmb(x),y.H)},
$S:0}
B.bmb.prototype={
$1(d){return this.a.awg()},
$S:5}
B.bmg.prototype={
$1(d){return A.eb(!0,A.z(this.a,C.n,C.j,C.I),C.T,!0)},
$S:72}
B.bmy.prototype={
$2(d,e){if(!d)this.a.Nc()},
$S:232}
B.c1D.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.czd(A.T(u,u,C.l,u,u,new A.Y(u,u,A.b1(C.p.aO(t*(1-s)),C.x,3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.Y(u,u,A.b1(C.p,C.x,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.eh(C.a2,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1255}
B.cid.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1256}
B.b6v.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.W(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6w.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gP(x):null
if(w!=null)this.a.b17(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6x.prototype={
$1(d){var x
if(d===D.Sv){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6u.prototype={
$0(){var x=this.a
if(x.ay){x.Fs()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.aI5.prototype={
$1(d){return this.a.ad_()},
$S:24}
B.aI6.prototype={
$0(){var x=this.a
if(!x.e)x.JS()},
$S:0}
B.ciY.prototype={
$1(d){return d.length!==0},
$S:6}
B.aX6.prototype={
$1(d){return this.a.push(B.cnf(d))},
$S:24}
B.aX7.prototype={
$1(d){return this.a.push(B.cnf(d))},
$S:24}
B.aX3.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aX4.prototype={
$1(d){},
$S:28}
B.aX5.prototype={
$1(d){},
$S:28}
B.aWT.prototype={
$0(){return!1},
$S:39}
B.aWU.prototype={
$0(){return!1},
$S:39}
B.aWV.prototype={
$1(d){J.fZ(d,new B.aWS(this.a))},
$S:157}
B.aWS.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:50}
B.b11.prototype={
$1(d){},
$S:28}
B.b12.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lv(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b13.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d36(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.crl())switch(w.cx.a){case 0:w.cy=D.SA
break
case 1:w.cy=D.SB
break
case 3:w.cy=D.SC
break
case 5:w.cy=D.Sy
break
case 6:w.cy=D.Sz
break
case 7:w.cy=D.xN
break
default:break}},
$S:34}
B.b14.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d37(w.iceGatheringState)},
$S:34}
B.b15.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d5T(w.signalingState)},
$S:34}
B.b16.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d5b(w.connectionState)},
$S:34}
B.b17.prototype={
$1(d){},
$S:34}
B.b18.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cnf(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dm(w,A.a_(w).i("dm<1,aL>"))
v=J.cG(w,new B.b10(v),y.h)
u.$1(new B.WU(A.G(v,!0,v.$ti.i("aE.E")),x))}},
$S:28}
B.b10.prototype={
$1(d){return new B.qe(d,d.id,this.a.as)},
$S:z+7}
B.b19.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ho(d)),u=A.A(y.N,y.z)
for(x=v.ge4(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Za(d.id,d.type,u))},
$S:1257}
B.b1d.prototype={
$1(d){var x,w="id",v=y.f.a(A.Ho(d)),u=J.dv(v)
if(u.ag(v,w))u.j(v,w,C.h.D(A.ig(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Lu(x)},
$S:z+8}
B.b1c.prototype={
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
k=B.cER(p.h(0,"priority"))
l=k==null?D.xO:k
this.a.push(new B.Lw(q,r,s,u,t,v,w,x,j,l,B.cER(p.h(0,"networkPriority"))))},
$S:24}
B.b1b.prototype={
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
t=A.W(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahK())},
$S:24}
B.b1e.prototype={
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
x=$.cJ8()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cj7.prototype={
$1(d){return J.il(self.window.navigator.userAgent,A.bt(d,!1,!1))},
$S:6}
B.b1k.prototype={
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
x.anF(t)
v=y.bU.c
w.push(A.id(t,"canplay",new B.b1g(x),!1,v))
w.push(A.id(t,"resize",new B.b1h(x),!1,v))
w.push(A.id(t,"error",new B.b1i(t),!1,v))
w.push(A.id(t,"ended",new B.b1j(),!1,v))
return t},
$S:175}
B.b1g.prototype={
$1(d){this.a.ayY()},
$S:24}
B.b1h.prototype={
$1(d){this.a.ayY()},
$S:24}
B.b1i.prototype={
$1(d){var x,w,v=this.a.error
A.rg("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.NF.h(0,A.aD(v,"code"))
x.toString
w=!J.t(A.aD(v,"message"),"")?A.aD(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oV(x,C.NE.h(0,A.aD(v,"code")),w,null))},
$S:23}
B.b1j.prototype={
$1(d){},
$S:24}
B.b1l.prototype={
$0(){},
$S:0}
B.b1n.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b1m.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.ae2("RTCVideoRenderer-"+w.Q)
else w=A.T(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.be(A.T(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:336}
B.aQ4.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iw(w.glD(w),new B.aQ3(v),w.gua())},
$S:0}
B.aQ3.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.auy()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bqv.prototype={
$1(d){},
$S:26}
B.aGX.prototype={
$1(d){this.a.dh(0,this.b)},
$S:28}
B.aGY.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i7(new B.Ng("Failed to connect WebSocket"))
else this.b.apd(1006,"error")},
$S:28}
B.aGZ.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cD("data")
if(typeof x==="string")w.b=new B.MI(A.bD(x))
else if(typeof x==="object"&&A.cwf(y.m.a(x),"ArrayBuffer"))w.b=new B.I2(A.KE(y.R.a(x),0,null))
else throw A.m(A.ar("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bp())},
$S:23}
B.aH_.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dh(0,this.b)
this.b.apd(d.code,d.reason)},
$S:28}
B.aD8.prototype={
$1(d){var x=d.b,w=this.a
new A.de(x,A.y(x).i("de<1>")).da(new B.aD5(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.de(x,A.y(x).i("de<1>")).bIU(new B.aD6(d),new B.aD7(w,d))
w.f.dz(0)},
$S:z+10}
B.aD5.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MI
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.I2
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.Is){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.aD6.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.coA())
s=A.cf(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.alg(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.alg(new Uint8Array(A.bI(u)))
break $label1$1}t=A.b8("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.al(r) instanceof B.Nf))throw r}},
$S:18}
B.aD7.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A9(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.al(q) instanceof B.Nf))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aD9.prototype={
$1(d){var x,w=d instanceof A.ZW?d:new B.alS(J.o(d)),v=this.a
v.f.i7(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hp(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:34};(function aliases(){var x=B.J3.prototype
x.aNe=x.am
x=B.a8d.prototype
x.aRa=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1u.prototype,"gayQ","ayR",2)
w(v,"gavW","Nc",0)
w(v,"gawf","awg",1)
w(v,"gao0","VR",0)
w(v,"gao_","VQ",0)
w(v,"ganY","CK",0)
w(v,"ganZ","K0",0)
w(v,"gao2","VS",0)
w(v,"gauI","bh4",1)
x(v=B.abe.prototype,"gblW","blX",6)
w(v,"gbk4","ad_",1)
w(B.WV.prototype,"gdG","m",0)
w(B.WY.prototype,"gbfr","bfs",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J3,B.aEB,B.Mg,B.aby,B.b6t,B.abe,B.afb,B.b0Z,B.UF,B.Kt,B.aWR,B.WS,B.WT,B.b1f,B.aki,B.a2e,B.akh,B.BE,B.wt,B.Ng,B.alS,B.Lv,B.cnR,B.ahK,B.Lw,B.Lu,B.b1a,B.F0,B.Za,B.WU,B.WW])
v(B.YK,A.he)
w(A.BQ,[B.b7P,B.chI,B.bmA,B.bmz,B.bmp,B.bmn,B.bmq,B.bmr,B.bmm,B.bm0,B.bm3,B.bm5,B.bm2,B.bm6,B.bm7,B.bm1,B.bm_,B.bmk,B.bml,B.bmh,B.bmi,B.blW,B.blT,B.blU,B.blV,B.blZ,B.blQ,B.blR,B.blX,B.blY,B.bmc,B.bmd,B.bme,B.bmf,B.b6u,B.aI6,B.aWT,B.aWU,B.b1l,B.b1n,B.aQ4,B.aQ3,B.aD7])
w(A.rB,[B.b7Q,B.chJ,B.aED,B.bmo,B.bms,B.bmt,B.bmu,B.bm4,B.bm8,B.bm9,B.bma,B.bmw,B.bmx,B.bmj,B.bmv,B.blS,B.bmb,B.bmg,B.cid,B.b6v,B.b6w,B.b6x,B.aI5,B.ciY,B.aX6,B.aX7,B.aX3,B.aX4,B.aX5,B.aWV,B.b11,B.b12,B.b13,B.b14,B.b15,B.b16,B.b17,B.b18,B.b10,B.b1d,B.b1c,B.b1b,B.b1e,B.cj7,B.b1k,B.b1g,B.b1h,B.b1i,B.b1j,B.bqv,B.aGX,B.aGY,B.aGZ,B.aH_,B.aD8,B.aD5,B.aD6,B.aD9])
w(A.a1,[B.xZ,B.OM,B.WX])
w(A.a2,[B.a1u,B.a8d,B.WY])
w(A.RC,[B.bmy,B.c1D,B.aWS,B.b19,B.b1m])
w(A.a0,[B.aoo,B.a0b,B.AA])
v(B.atH,B.a8d)
v(B.b1_,B.b0Z)
v(B.qe,B.UF)
v(B.afG,B.Kt)
v(B.UE,B.aWR)
v(B.ahJ,B.WS)
v(B.ahL,B.WT)
v(B.cnS,B.b1f)
v(B.WV,A.dN)
w(B.aki,[B.adP,B.aD4])
w(B.wt,[B.MI,B.I2,B.Is])
v(B.Nf,B.Ng)
v(B.aza,B.J3)
w(A.aq8,[B.zz,B.WR,B.zx,B.p1,B.ahM,B.zy])
x(B.a8d,A.ex)})()
A.ayK(b.typeUniverse,JSON.parse('{"J3":{"eN":["1"]},"YK":{"he":["1","2"],"he.S":"1","he.T":"2"},"OM":{"a1":[],"n":[]},"xZ":{"a1":[],"n":[]},"a1u":{"a2":["xZ"]},"aoo":{"a0":[],"n":[]},"a0b":{"a0":[],"n":[]},"AA":{"a0":[],"n":[]},"atH":{"a2":["OM"]},"qe":{"UF":[]},"afG":{"Kt":[]},"ahJ":{"WS":[]},"ahL":{"WT":[]},"WV":{"dN":["WW"],"b_":[]},"WX":{"a1":[],"n":[]},"WY":{"a2":["WX"]},"a2e":{"eN":["1"]},"BE":{"coz":[]},"MI":{"wt":[]},"I2":{"wt":[]},"Is":{"wt":[]},"Ng":{"bK":[]},"Nf":{"bK":[]},"aza":{"eN":["@"]},"alS":{"bK":[]}}'))
A.cAT(b.typeUniverse,JSON.parse('{"J3":1,"a2e":1,"aki":1}'))
var y=(function rtii(){var x=A.aA
return{b:x("BE"),L:x("bK"),_:x("av<@>"),x:x("av<~>"),T:x("B<as<p,K>>"),t:x("B<as<p,@>>"),Q:x("B<Kt>"),B:x("B<ahK>"),O:x("B<Lw>"),o:x("B<Za>"),d:x("B<kh<@>>"),s:x("B<p>"),p:x("B<n>"),r:x("B<ah?>"),m:x("aL"),M:x("Ul<ah?,ah?>"),l:x("J<aL>"),F:x("J<as<p,@>>"),J:x("J<Za>"),j:x("J<@>"),I:x("J<x>"),P:x("as<p,@>"),f:x("as<@,@>"),E:x("UF"),G:x("Kt"),h:x("qe"),R:x("t1"),a:x("bW"),K:x("ah"),W:x("Lu"),Y:x("WS"),e:x("WT"),v:x("F0"),Z:x("akh<ah?>"),N:x("p"),i:x("tI"),k:x("fY"),D:x("wt"),U:x("a6<p>"),g:x("dq<Mg>"),n:x("dq<~>"),V:x("bu<BE>"),u:x("bu<@>"),w:x("bu<~>"),bU:x("a1B<aL>"),C:x("r3<aL>"),cF:x("aM<BE>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GZ"),y:x("K"),z:x("@"),S:x("x"),A:x("aL?"),cO:x("as<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tD=new A.Z(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.C)
D.ahn=new B.aby(C.bb)
D.an3=new A.S(8,20,8,20)
D.at3=new A.ds(1,C.aT,C.yG,null)
D.Es=new A.a7(57639,"MaterialIcons",null,!1)
D.awm=new A.a7(58337,"MaterialIcons",null,!1)
D.awn=new A.a7(58341,"MaterialIcons",null,!1)
D.awx=new A.a7(58721,"MaterialIcons",null,!0)
D.awC=new A.a7(58888,"MaterialIcons",null,!1)
D.awE=new A.a7(59048,"MaterialIcons",null,!1)
D.awF=new A.a7(59049,"MaterialIcons",null,!1)
D.ayY=new A.aw(C.vd,null,C.f,null,null)
D.ayX=new A.aw(C.vd,28,C.f,null,null)
D.awO=new A.a7(61044,"MaterialIcons",null,!1)
D.azf=new A.aw(D.awO,null,C.f,null,null)
D.EH=new A.a7(58923,"MaterialIcons",null,!1)
D.azh=new A.aw(D.EH,null,C.f,null,null)
D.azg=new A.aw(D.EH,20,C.f,null,null)
D.aNM=A.a(x([1,2,4,8,16]),A.aA("B<x>"))
D.I1=A.a(x([]),y.Q)
D.O3=new A.fW("FlutterWebRTC.Method",C.bD,null)
D.bbu=new B.p1(0,"RTCIceConnectionStateNew")
D.bbv=new B.p1(1,"RTCIceConnectionStateChecking")
D.bbw=new B.p1(2,"RTCIceConnectionStateCompleted")
D.bbx=new B.p1(3,"RTCIceConnectionStateConnected")
D.bby=new B.p1(4,"RTCIceConnectionStateCount")
D.Sv=new B.p1(5,"RTCIceConnectionStateFailed")
D.bbz=new B.p1(6,"RTCIceConnectionStateDisconnected")
D.Sw=new B.p1(7,"RTCIceConnectionStateClosed")
D.Sx=new B.WR(0,"RTCIceGatheringStateNew")
D.bbA=new B.WR(1,"RTCIceGatheringStateGathering")
D.bbB=new B.WR(2,"RTCIceGatheringStateComplete")
D.xN=new B.zx(0,"RTCPeerConnectionStateClosed")
D.Sy=new B.zx(1,"RTCPeerConnectionStateFailed")
D.Sz=new B.zx(2,"RTCPeerConnectionStateDisconnected")
D.SA=new B.zx(3,"RTCPeerConnectionStateNew")
D.SB=new B.zx(4,"RTCPeerConnectionStateConnecting")
D.SC=new B.zx(5,"RTCPeerConnectionStateConnected")
D.SD=new B.zy(0,"veryLow")
D.xO=new B.zy(1,"low")
D.SE=new B.zy(2,"medium")
D.SF=new B.zy(3,"high")
D.bbC=new B.zz(0,"RTCSignalingStateStable")
D.bbD=new B.zz(1,"RTCSignalingStateHaveLocalOffer")
D.bbE=new B.zz(2,"RTCSignalingStateHaveRemoteOffer")
D.bbF=new B.zz(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbG=new B.zz(4,"RTCSignalingStateHaveRemotePrAnswer")
D.SG=new B.zz(5,"RTCSignalingStateClosed")
D.bbH=new B.WW(0,0,0)
D.xP=new B.ahM(0,"RTCVideoViewObjectFitContain")
D.SH=new B.ahM(1,"RTCVideoViewObjectFitCover")
D.z9=new A.C(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkt=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cpW=null
$.czG=!1
$.cxU=1
$.d6k=A.W(["very-low",D.SD,"low",D.xO,"medium",D.SE,"high",D.SF],y.N,A.aA("zy"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dag","aCr",()=>new B.b1_())
x($,"d8i","crl",()=>C.d.q(A.aD(A.aD(A.aD(A.cqZ(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"dfE","cJ8",()=>A.W([D.SD,"very-low",D.xO,"low",D.SE,"medium",D.SF,"high"],A.aA("zy"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"Qx2quVEJkFd3Tl8CZ1WETITlwMU=");