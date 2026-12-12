((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J4:function J4(){},YN:function YN(d){this.$ti=d},b7K:function b7K(d){this.a=d},b7L:function b7L(d,e){this.a=d
this.b=e},
cF4(d){var x
B.ciA()
if(d.length===0)return
x=A.cd(new B.cjt(d))
self.window.addEventListener("beforeunload",x)
$.crF=new B.cjs(x)},
ciA(){var x=$.crF
if(x!=null)x.$0()
$.crF=null},
cjt:function cjt(d){this.a=d},
cjs:function cjs(d){this.a=d},
aEz(d){var x,w,v=new B.aEA(),u=J.L(d),t=u.h(d,"id")
t=J.m(t==null?"":t)
x=u.h(d,"conversation_id")
J.m(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.m(x==null?"":x)
w=u.h(d,"appelant_nom")
J.m(w==null?"":w)
A.ah(u.h(d,"appele_id"))
A.ah(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.m(w==null?"audio":w)
w=u.h(d,"statut")
w=J.m(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEy(t,x,w)},
cpO(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.m(s==null?"":s)
x=u.h(d,"appel_id")
J.m(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.m(x==null?"":x)
w=u.h(d,"type")
w=J.m(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.lb(t,y.N,y.z):C.aS
if(u.h(d,"cree_le")!=null)A.bs(J.m(u.h(d,"cree_le")))
return new B.Mf(s,x,w,v)},
cNC(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.aiD
x=A.a([],y.t)
for(r=J.a4(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gF(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.lb(s,u,t))}return new B.abD(x)},
cG4(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o7(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.av1(w,v)},
d2O(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.av6(u,A.hl(w)?w:null,v)},
aEy:function aEy(d,e,f){this.a=d
this.c=e
this.w=f},
aEA:function aEA(){},
Mf:function Mf(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abD:function abD(d){this.a=d},
aBJ(d){return B.d3S(d)},
d3S(d){var x=0,w=A.l(y.y),v
var $async$aBJ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBJ,w)},
cwB(d,e,f,g,h,i,j,k,l,m){return new B.y0(f,m,h,l,i,d,j,k,e,g,null)},
cBN(d,e,f,g,h,i,j,k,l,m,n){return new B.aoo(e,g,f,d,n,k,j,i,h,l,m,null)},
cDT(d,e){var x=null
return new A.H(C.oM,A.c(d.toUpperCase(),x,2,C.T,x,x,A.t(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.A,x,x,!0,x,1.2,x,x,x,x,x,x),C.a4,x,x),x)},
y0:function y0(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1y:function a1y(d,e){var _=this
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
bms:function bms(d){this.a=d},
bmr:function bmr(){},
bmg:function bmg(d){this.a=d},
bmh:function bmh(d){this.a=d},
bmf:function bmf(d){this.a=d},
bmi:function bmi(d){this.a=d},
bmj:function bmj(){},
bmk:function bmk(d){this.a=d},
bme:function bme(d,e){this.a=d
this.b=e},
bml:function bml(){},
bmm:function bmm(d){this.a=d},
blT:function blT(d){this.a=d},
blW:function blW(d){this.a=d},
blX:function blX(d){this.a=d},
blY:function blY(d){this.a=d},
blV:function blV(d){this.a=d},
blZ:function blZ(d){this.a=d},
bm_:function bm_(d){this.a=d},
bm0:function bm0(d){this.a=d},
blU:function blU(d,e){this.a=d
this.b=e},
bm1:function bm1(){},
bm2:function bm2(d){this.a=d},
bmo:function bmo(d){this.a=d},
bmp:function bmp(d){this.a=d},
blS:function blS(d){this.a=d},
bmc:function bmc(d){this.a=d},
bmd:function bmd(d){this.a=d},
bm9:function bm9(d,e){this.a=d
this.b=e},
bma:function bma(d){this.a=d},
bmb:function bmb(d){this.a=d},
bmn:function bmn(){},
blO:function blO(d,e){this.a=d
this.b=e},
blL:function blL(d,e){this.a=d
this.b=e},
blM:function blM(d){this.a=d},
blN:function blN(d,e){this.a=d
this.b=e},
blR:function blR(d){this.a=d},
blK:function blK(d){this.a=d},
blI:function blI(d){this.a=d},
blJ:function blJ(d,e){this.a=d
this.b=e},
blP:function blP(){},
blQ:function blQ(){},
bm4:function bm4(d){this.a=d},
bm5:function bm5(d){this.a=d},
bm6:function bm6(d){this.a=d},
bm7:function bm7(d){this.a=d},
bm3:function bm3(d){this.a=d},
bm8:function bm8(d){this.a=d},
bmq:function bmq(d){this.a=d},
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
a0f:function a0f(d,e){this.c=d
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
atC:function atC(d,e){var _=this
_.d=$
_.dk$=d
_.b2$=e
_.c=_.a=null},
c3s:function c3s(d,e){this.a=d
this.b=e},
a8k:function a8k(){},
d7h(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a4(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gF(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.m(l==null?"":l)
if(C.d.bk(j,"video/"))m=C.d.bG(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
n=l==null?d:C.h.D(l)
l=A.be(k.h(0,"packetsSent"))
o=l==null?d:C.h.D(l)
u=A.be(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.be(k.h(0,"frameWidth"))
v=l==null?d:C.h.D(l)
l=A.be(k.h(0,"frameHeight"))
w=l==null?d:C.h.D(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
p=l==null?d:C.h.D(l)
r=A.be(k.h(0,"jitter"))
if(r==null)r=d
i=A.be(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
q=l==null?d:C.h.D(l)
s=A.be(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.be(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.be(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.h.D(l)
l=A.be(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.h.D(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cFf(d){var x=new B.cjY(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ag(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cjY:function cjY(){},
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
abj:function abj(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aI3:function aI3(d){this.a=d},
aI4:function aI4(d){this.a=d},
cFv(d){var x=y.U,w=A.E(new A.a7(A.a(d.split(" "),y.s),new B.ckI(),x),!0,x.i("v.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gR(w),0).toUpperCase()
return(J.q(C.c.gR(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
ckI:function ckI(){},
afh:function afh(){this.a=null},
b0S:function b0S(){},
qd:function qd(d,e,f){this.e=d
this.a=e
this.b=f},
aX1:function aX1(d){this.a=d},
aX2:function aX2(d){this.a=d},
coY(d){var x=new B.afL(d)
x.aSH(d)
return x},
afL:function afL(d){this.d=d
this.c=null},
aWZ:function aWZ(d){this.a=d},
aX_:function aX_(d){this.a=d},
aX0:function aX0(d){this.a=d},
UN:function UN(){},
aWO:function aWO(){},
aWP:function aWP(){},
aWQ:function aWQ(d){this.a=d},
aWN:function aWN(d){this.a=d},
cTa(d,e){var x=y.N
x=new B.ahN(d,e,A.z(x,y.E),A.z(x,y.z))
x.aSR(d,e)
return x},
ahN:function ahN(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b0U:function b0U(d){this.a=d},
b0V:function b0V(d){this.a=d},
b0W:function b0W(d){this.a=d},
b0X:function b0X(d){this.a=d},
b0Y:function b0Y(d){this.a=d},
b0Z:function b0Z(d){this.a=d},
b1_:function b1_(d){this.a=d},
b10:function b10(d){this.a=d},
b0T:function b0T(d){this.a=d},
b11:function b11(d){this.a=d},
cTd(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dl(x,A.Z(x).i("dl<1,aL>"))
x=J.cz(x,new B.b15(),y.W)
return A.E(x,!0,x.$ti.i("aD.E"))},
cTc(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b14(w))
return w},
cTb(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b13(w))
return w},
b15:function b15(){},
b14:function b14(d){this.a=d},
b13:function b13(d){this.a=d},
ahP:function ahP(d){this.a=d},
b16:function b16(){},
cpA:function cpA(d){this.a=d},
d5n(){return C.c.kI(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.ckS())!==-1},
ckS:function ckS(){},
czv(){var x=A.a([],y.d),w=$.czw
$.czw=w+1
return new B.X0(w,x,D.bdO,$.ac())},
X0:function X0(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b1c:function b1c(d){this.a=d},
b18:function b18(d){this.a=d},
b19:function b19(d){this.a=d},
b1a:function b1a(d){this.a=d},
b1b:function b1b(){},
cpB(d,e,f){return new B.X2(d,f,e,null)},
X2:function X2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
X3:function X3(){this.c=this.a=null},
b1d:function b1d(){},
b1f:function b1f(d){this.a=d},
b1e:function b1e(d){this.a=d},
cxi(d,e,f,g){var x,w={}
w.a=d
x=new B.adW(g.i("adW<0>"))
x.aSn(e,f,w,g)
return x},
adW:function adW(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aPZ:function aPZ(d,e){this.a=d
this.b=e},
aPY:function aPY(d){this.a=d},
a2k:function a2k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bqn:function bqn(){},
akk:function akk(d){this.b=this.a=$
this.$ti=d},
akl:function akl(){},
cnB(d,e){return B.cMC(d,e)},
cMC(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$cnB=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4L("ws")&&!d.a4L("wss"))throw A.n(A.fy(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BF(r,A.ix(null,null,null,!1,y.D))
u=new A.aM($.aS,y.cF)
p=new A.bw(u,y.V)
if(J.r(r.readyState,1))p.df(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i7(new B.Ng("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r2(r,"open",!1,y.C).gR(0).bn(0,new B.aGU(p,q),y.H)
t=y.C
s=y.H
new A.r2(r,"error",!1,t).gR(0).bn(0,new B.aGV(p,q),s)
A.id(r,"message",new B.aGW(q),!1,y.m)
new A.r2(r,"close",!1,t).gR(0).bn(0,new B.aGX(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cnB,w)},
BF:function BF(d,e){this.a=d
this.b=e},
aGU:function aGU(d,e){this.a=d
this.b=e},
aGV:function aGV(d,e){this.a=d
this.b=e},
aGW:function aGW(d){this.a=d},
aGX:function aGX(d,e){this.a=d
this.b=e},
cqj(){return new B.Nf("Connection Closed")},
ws:function ws(){},
MI:function MI(d){this.a=d},
I2:function I2(d){this.a=d},
Is:function Is(d,e){this.a=d
this.b=e},
Ng:function Ng(d){this.a=d},
Nf:function Nf(d){this.a=d},
cLW(d){var x=null,w=$.aS,v=new B.akk(y.Z),u=y.X,t=A.ix(x,x,x,!0,u),s=A.ix(x,x,x,!0,u)
v.a=B.cxi(new A.de(s,A.A(s).i("de<1>")),new A.Pj(t),!0,u)
v.b=B.cxi(new A.de(t,A.A(t).i("de<1>")),new A.Pj(s),!1,u)
v=new B.aD_(new A.bw(new A.aM(w,y.d4),y.w),v)
v.aS7(d)
return v},
aD_:function aD_(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aD3:function aD3(d){this.a=d},
aD0:function aD0(d){this.a=d},
aD1:function aD1(d){this.a=d},
aD2:function aD2(d,e){this.a=d
this.b=e},
aD4:function aD4(d){this.a=d},
az7:function az7(d,e){this.b=d
this.a=e},
alU:function alU(d){this.a=d},
d4U(d){switch(d){case"new":return D.bdB
case"checking":return D.bdC
case"connected":return D.bdE
case"completed":return D.bdD
case"failed":return D.SP
case"disconnected":return D.bdG
case"closed":return D.SQ
case"count":return D.bdF}return D.SQ},
d4V(d){switch(d){case"new":return D.SR
case"gathering":return D.bdH
case"complete":return D.bdI}return D.SR},
d7A(d){switch(d){case"stable":return D.bdJ
case"have-local-offer":return D.bdK
case"have-local-pranswer":return D.bdM
case"have-remote-offer":return D.bdL
case"have-remote-pranswer":return D.bdN
case"closed":return D.T_}return D.T_},
d6U(d){switch(d){case"new":return D.SU
case"connecting":return D.SV
case"connected":return D.SW
case"closed":return D.xX
case"disconnected":return D.ST
case"failed":return D.SS}return D.xX},
cGy(d){if(d==null)return null
return $.d80.h(0,d)},
zA:function zA(d,e){this.a=d
this.b=e},
WX:function WX(d,e){this.a=d
this.b=e},
zy:function zy(d,e){this.a=d
this.b=e},
p0:function p0(d,e){this.a=d
this.b=e},
ahQ:function ahQ(d,e){this.a=d
this.b=e},
zz:function zz(d,e){this.a=d
this.b=e},
b0R:function b0R(){},
UO:function UO(){},
Ks:function Ks(){},
aWM:function aWM(){},
Lu:function Lu(d,e,f){this.a=d
this.b=e
this.c=f},
WY:function WY(){},
cpz:function cpz(){},
ahO:function ahO(){},
Lv:function Lv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Lt:function Lt(d){this.b=d},
b12:function b12(d){this.d=d},
WZ:function WZ(){},
b17:function b17(){},
F3:function F3(d,e){this.a=d
this.b=e},
Zd:function Zd(d,e,f){this.a=d
this.b=e
this.d=f},
X_:function X_(d,e){this.b=d
this.c=e},
X1:function X1(d,e,f){this.a=d
this.b=e
this.c=f},
cs2(){var x=0,w=A.l(y.H),v
var $async$cs2=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cs2,w)},
coz(d){var x=0,w=A.l(y.y)
var $async$coz=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.n("The is not a video track => "+d.l(0))
throw A.n("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$coz,w)},
ag5(d){var x=0,w=A.l(y.H),v
var $async$ag5=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.bcq("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$ag5)
case 2:return A.j(null,w)}})
return A.k($async$ag5,w)},
aYV(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aYV=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.lb(y.f.a(A.Hp(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.a0z(0,u),$async$aYV)
case 5:case 4:v=A.dT(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aYV,w)},
bcq(d,e,f,g){return B.cWH(d,e,f,g,f.i("0?"))},
cWH(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcq=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.bcp(),$async$bcq)
case 3:v=D.Om.cl(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcq,w)},
bcp(){var x=0,w=A.l(y.H),v,u
var $async$bcp=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cBk?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.Om.cl("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bcp)
case 4:$.cBk=!0
case 3:return A.j(null,w)}})
return A.k($async$bcp,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.J4.prototype={
G(d,e){this.a.G(0,e)},
ec(d,e){this.a.ec(d,e)},
ap(d){return this.a.ap(0)},
$ieO:1}
B.YN.prototype={
im(d){var x=A.cG("subscription"),w=A.ix(new B.b7K(x),null,null,!0,this.$ti.y[1])
x.b=d.iB(new B.b7L(this,w),w.gpU(w),w.guh())
return new A.de(w,A.A(w).i("de<1>"))}}
B.aEy.prototype={}
B.Mf.prototype={}
B.abD.prototype={}
B.y0.prototype={
O(){return new B.a1y(A.b3(y.N),C.a_)}}
B.a1y.prototype={
V(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b6j(B.czv(),B.czv())
p.d!==$&&A.aR()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.abj(new A.dp(o,o,y.g),new A.dp(o,o,y.n))
p.e!==$&&A.aR()
p.e=v
x.ch=new B.bms(p)
p.fy=!0
p.fx!==$&&A.aR()
p.fx=new B.afh()
u=w.x
if(u!=null){t=$.jV()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jV()
t=p.r
s=w.e
q=w.d
u.bCq(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.VW()
return}if(x.f)p.Xg()
p.tF()},
Xg(){var x=0,w=A.l(y.H),v,u=this,t
var $async$Xg=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.uS("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Xg)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Xg,w)},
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
if(x.fy)w.hF()
w=$.jV()
if(!(w.r&&w.a===x.r&&!x.y)){B.ciA()
w=x.d
w===$&&A.e()
w.hF()
w=x.e
w===$&&A.e()
w.Qq()}x.a5()},
VW(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VW=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aa()
s.w=o.gnU()
o=$.jV()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qv(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aF(o,0,!1).ei(m)}B.cF4(s.r)
u=4
s.a.toString
o=$.aa()
x=7
return A.d(o.bv("/messagerie/appels/"+s.r+"/signaux"),$async$VW)
case 7:r=e
for(o=J.a4(r),m=s.f;o.u();){q=o.gF(o)
p=B.cpO(q)
m.G(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mL(A.b("Appel termin\xe9"))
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
break}n.f=new B.bmg(s)
n.r=new B.bmh(s)
n.w=new B.bmi(s)
s.z=!0
if(o)s.k(new B.bmj())
s.dx=A.hQ(C.ci,new B.bmk(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.ci(n,A.A(n).i("ci<1>")).dl(s.gayT())
o=o.w
s.fr=new A.ci(o,A.A(o).i("ci<1>")).dl(new B.bml())
s.cy=A.hQ(C.el,new B.bmm(s))
s.yT()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VW,w)},
b1A(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.df(C.em,new B.blT(this))},
tF(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tF=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$tF)
case 10:r=e
j=s.r=B.aEz(r).a
x=8
break
case 9:i=$.aa()
x=11
return A.d(i.GR(j.c),$async$tF)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jV()
i.bC3(j)
B.cF4(s.r)
if(s.a.f)i.a2d()
q=B.aEz(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mL(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aa()
s.w=j.gnU()
g="ice"
s.a.toString
j=$.aa()
p=j.a3g()
o=s.Mr()
x=12
return A.d(p,$async$tF)
case 12:n=e
m=B.cNC(n)
x=15
return A.d(o,$async$tF)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.blW(s))
x=16
return A.d(A.fA(C.ox,null,y.z),$async$tF)
case 16:if(s.c==null){x=1
break}s.mL(null)
x=1
break
case 14:s.b1A()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.xt(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tF)
case 17:j.f=new B.blX(s)
j.r=new B.blY(s)
j.w=new B.blZ(s)
if(s.c==null){x=1
break}s.k(new B.bm_(s))
i.bJD()
s.dx=A.hQ(C.ci,new B.bm0(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.ci(i,A.A(i).i("ci<1>")).dl(s.gayT())
i=j.w
s.fr=new A.ci(i,A.A(i).i("ci<1>")).dl(new B.bm1())
s.a.toString
i=$.aa()
l=i.b
if(l!=null&&J.au(l)!==0){s.a.toString
$.aa()
j.a1A(C.d.iF("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hQ(C.el,new B.bm2(s))
s.yT()
u=2
x=6
break
case 4:u=3
f=t
k=A.af(f)
if(s.c==null){x=1
break}A.rh().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aH0(A.u(k)))
j=s.c
j.toString
i=k instanceof A.c4?k.a:s.bdC(g)
j.v(y.q).f.E(A.I(null,null,null,null,null,C.k,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
s.mL(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tF,w)},
bdC(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Mr(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Mr=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a9y(),$async$Mr)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.HU(!1),$async$Mr)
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
return A.k($async$Mr,w)},
a9y(){var x=0,w=A.l(y.y),v,u=this
var $async$a9y=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBJ(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9y,w)},
yT(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yT=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aa()
x=7
return A.d(p.bv("/messagerie/appels/"+s.r+"/signaux"),$async$yT)
case 7:r=e
for(p=J.a4(r);p.u();){q=p.gF(p)
s.ayU(B.cpO(q))}u=2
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
ayU(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.G(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Nx(d)
break
case"reponse":if(!t.a.f)return
v=B.cG4(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0y(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bn(0,new B.bmo(t),y.a).ha(new B.bmp(t))
break
case"candidat_ice":u=B.d2O(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a0q(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KS()
break
case"refuse":t.mL(A.b("Appel refus\xe9"))
break
case"annule":t.mL(A.b("Appel annul\xe9"))
break
case"termine":t.mL(A.b("Appel termin\xe9"))
break}},
KS(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KS=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.rf(),$async$KS)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.blS(s))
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
return A.d(q.Ge(),$async$KS)
case 14:r=e
if(s.c!=null&&!s.y)s.Xy("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mL(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$KS,w)},
Nx(d){return this.bn1(d)},
bn1(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Nx=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cG4(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.rf(),$async$Nx)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bmc(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bmd(s))
$.jV().aFa("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.Gf(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Nx)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.ZG()
s.Xy("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mL(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nx,w)},
ZG(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$ZG=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.de()
u.k(new B.bm9(u,!1))
t=$.jV()
t.bM6()
s=u.Q
t.ais(u.as,s)
B.cs2()
case 1:return A.j(v,w)}})
return A.k($async$ZG,w)},
yN(d,e,f){return this.b3z(d,e,f)},
Xy(d,e){return this.yN(d,e,!0)},
b3z(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yN=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aa()
x=6
return A.d(s.aD2(t.r,e,d),$async$yN)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mL(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yN,w)},
Nm(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Nm=A.h(function(d,e){if(d===1){t=e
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
q=$.aa()
x=9
return A.d(q.QZ(r,"termine"),$async$Nm)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.ciA()
$.jV().TG()
r=s.c
if(r!=null)A.M(r,!1).bB()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nm,w)},
awo(){var x=this
if(!x.x||x.y)return
$.jV().bNY()
x.k(new B.bma(x))
$.aW.aR$.push(new B.bmb(x))},
mL(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.de()
x=v.r
if(x.length!==0){v.a.toString
w=$.aa()
w.QZ(x,"termine").ha(new B.bmn())}if(d!=null&&v.c!=null)v.c.v(y.q).f.E(A.I(u,u,u,u,u,C.k,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.q,u,u,u,u,u,u,u,u,u))
B.ciA()
$.jV().TG()
x=v.c
if(x!=null)A.M(x,!1).bB()},
W4(){var x=0,w=A.l(y.H),v=this,u,t
var $async$W4=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a8z(u),$async$W4)
case 2:if(v.c!=null)v.k(new B.blO(v,u))
$.jV().ais(v.as,u)
return A.j(null,w)}})
return A.k($async$W4,w)},
W3(){var x=0,w=A.l(y.H),v=this,u,t
var $async$W3=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.VX(!v.as),$async$W3)
case 2:u=$.jV()
t=v.Q
u.ais(v.as,t)
return A.j(null,w)}})
return A.k($async$W3,w)},
VX(d){return this.aUZ(d)},
aUZ(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VX=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.Jd(d),$async$VX)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.af(o)
A.rh().$1("Appel : haut-parleur impossible : "+A.aH0(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.blL(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VX,w)},
CM(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CM=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.Fu(),$async$CM)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.I(null,null,null,null,null,C.k,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.US(!0),$async$CM)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.blM(u))
$.jV().aF9(!0)
u.Xy("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.US(q),$async$CM)
case 7:if(u.c!=null)u.k(new B.blN(u,q))
$.jV().aF9(q)
case 1:return A.j(v,w)}})
return A.k($async$CM,w)},
K8(){var x=0,w=A.l(y.H),v=this,u
var $async$K8=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.a0I(),$async$K8)
case 2:return A.j(null,w)}})
return A.k($async$K8,w)},
ay0(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jV()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b4(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b4(C.e.l(C.e.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
W5(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$W5=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.v(y.q).f.E(A.I(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.Fu(),$async$W5)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.v(y.q).f.E(A.I(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.blR(u))
$.jV().aFa("video")
u.Xy("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$W5,w)},
JN(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$JN=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.Ve(),$async$JN)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bN(s)?A.b("Statistiques indisponibles pour cet appel."):B.cFf(s)
t=u.c
t.toString
x=4
return A.d(A.bk(null,null,!0,null,new B.blK(r),t,null,!0,y.H),$async$JN)
case 4:case 1:return A.j(v,w)}})
return A.k($async$JN,w)},
Kb(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Kb=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.FB(),$async$Kb)
case 5:if(u.c!=null)u.k(new B.blP())
x=1
break
case 4:x=6
return A.d(t.Bk(),$async$Kb)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.v(y.q).f.E(A.I(null,null,null,null,null,C.k,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.q,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.blQ())
case 1:return A.j(v,w)}})
return A.k($async$Kb,w)},
bh1(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aN(!1,u,u,u,!0,u,u,!0,!1,u,D.aAK,u,u,new B.bm4(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.d5,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ay(x?D.ay1:D.axW,C.f,u,u,u)
t.push(A.aN(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bm5(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d5,u,u,u),u,u))}if(v.x){t.push(A.aN(!1,u,u,u,!0,u,u,!0,!1,u,D.aAI,u,u,new B.bm6(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.d5,u,u,u),u,u))
t.push(A.aN(!1,u,u,u,!0,u,u,!0,!1,u,D.aAq,u,u,new B.bm7(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.d5,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dL(D.tT,new B.bm8(t),x,!1,u,u,y.H)},
B(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qv(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e0(p,B.cpB(o.e,!1,D.T0),C.u,!1,p,q.gao4(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b2)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bl(A.y(A.a([new B.OM(x,v,u,56,p),C.W,B.cDT(x,22),C.v,A.c(q.ay0(),p,p,p,p,p,D.zg,p,p,p)],y.p),C.n,C.i,C.H),p,p)}x=A.a([A.zt(0,x)],y.p)
if(q.ch)x.push(A.eW(p,A.ja(A.P(12),B.cpB(o.d,!0,D.T0),C.aU),160,p,p,16,16,110))
if(q.ch)x.push(A.eW(p,new A.ai(36,36,A.aA(!1,D.aAJ,C.m,p,C.p,p,p,p,p,q.gao4(),p,A.cy(C.aiz,p,p,p,p,C.S,C.cH,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eW(p,new B.a0f(q.gawn(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eW(24,B.cBN(q.ay,!0,v,o,q.gao8(),q.gao3(),q.gao5(),q.gao6(),q.gauT(),q.gaw2(),!0),p,p,0,0,p,p))
x=A.ek(C.bk,x,C.k,C.bj,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eW(p,A.oR(B.cpB(o.e,!1,D.xZ),0),1,p,0,p,0,1))
if(q.x)v.push(A.eW(p,new B.a0f(q.gawn(),p),p,p,16,p,16,p))
o=B.cDT(q.a.e,24)
u=A.c(q.ay0(),p,p,p,p,p,D.zg,C.a4,p,p)
t=q.a
s=t.e
t=t.r
t=A.Y(A.bl(new B.OM(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.y(A.a([C.W,o,C.v,new A.H(C.oM,u,p),t,B.cBN(q.ay,!1,r,s,q.gao8(),q.gao3(),q.gao5(),q.gao6(),q.gauT(),q.gaw2(),q.x),C.W],x),C.n,C.i,C.l))
v=A.ek(C.bk,v,C.k,C.bj,p)
o=v}return A.WF(w,A.dr(p,C.j,A.ej(!0,o,C.S,!0),p,p,p),new B.bmq(q),y.K)}}
B.aoo.prototype={
B(d){var x,w,v=this,u=null,t=A.P(28),s=A.Y(new B.AA(C.vt,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.ay2:D.ay3,q=A.b("Appel vid\xe9o")
r=A.Y(new B.AA(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.axL:D.axK
w=y.p
q=A.V(A.a([s,r,A.Y(new B.AA(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.i,C.l,u,u)
x=A.b("Plus")
return A.W(u,A.y(A.a([q,C.W,A.V(A.a([A.Y(new B.AA(C.EK,!1,x,v.r?v.Q:u,u,u),1),A.Y(new B.AA(D.EF,!1,A.b("Terminer"),v.as,C.bP,u),1),D.auu],w),C.n,u,C.i,C.l,u,u)],w),C.n,C.i,C.H),C.m,u,u,new A.a_(D.tT,u,u,t,u,u,C.B),u,u,u,C.oK,D.aot,u,u,u)}}
B.a0f.prototype={
B(d){var x=null
return A.y(A.a([new A.ai(48,48,A.aA(!1,D.aAp,C.m,x,C.p,x,x,x,x,this.c,x,A.cy(C.lu,x,x,x,x,C.S,C.cH,x,x)),x),C.Z,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.WT,x,x,x)],y.p),C.n,C.i,C.H)}}
B.AA.prototype={
B(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lu
if(!r)x=C.f
else x=u.d?C.j:C.f
r=u.f
w=r==null?0.4:1
v=A.cy(s,t,t,t,t,C.S,C.cH,t,t)
return A.oR(A.y(A.a([new A.ai(72,72,A.aA(!1,A.ay(u.c,x,t,t,30),C.m,t,C.p,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.bmG,C.a4,t,t)],y.p),C.n,C.i,C.H),w)}}
B.OM.prototype={
O(){return new B.atC(null,null)}}
B.atC.prototype={
V(){var x,w=this
w.a_()
x=A.cn(null,A.cU(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Tm(0,!0)
w.d!==$&&A.aR()
w.d=x},
aV(d){var x,w
this.bb(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cU(0,0,x?1100:2400,0)
w.Tm(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aRa()},
B(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.im(v,x,v,v,t):A.im(C.r,v,A.c(B.cFv(u.c),v,v,v,v,v,A.t(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.A,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ai(r,r,A.hJ(q,new B.c3s(w,s),u),v)}}
B.a8k.prototype={
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gem())
x.b2$=null
x.a5()},
bM(){this.ck()
this.cc()
this.en()}}
B.b6j.prototype={
HU(d){return this.bLO(!1)},
bLO(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HU=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iT(0),$async$HU)
case 3:$.aCm()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.UN().BR(0,A.X(["audio",r,"video",!1],s,y.z)),$async$HU)
case 4:q=f
u.b=q
t.sC4(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HU,w)},
xt(d,e){return this.bMF(d,!1)},
bMF(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xt=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iT(0),$async$xt)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.HU(!1),$async$xt)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.aCm().ago(d,A.z(y.N,y.z)),$async$xt)
case 6:t=v.a=g
s=u.J0(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.a0n(0,p,u),$async$xt)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.d(v.Eq(),$async$xt)
case 11:t.e=new B.b6l(v)
t.Q=new B.b6m(v)
t.d=new B.b6n(v)
return A.j(null,w)}})
return A.k($async$xt,w)},
b1k(d){var x,w,v,u=this
u.c=d
x=d.qv(0)
w=x.length!==0?C.c.gR(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sC4(0,d)
u.K1()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sC4(0,d)
v=u.r
if(v!=null)v.$0()}}},
K1(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$K1=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Um(0)
if(m==null)m=C.a7
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aYV(n,s),$async$K1)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.af(l)
A.rh().$1("Appel : volume distant impossible : "+A.aH0(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$K1,w)},
Eq(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Eq=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cTd(o)
m=B.cTc(o)
B.cTb(o)
r=new B.b12(m)
q=r.d
if(q==null||J.au(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.Jh(r),$async$Eq)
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
return A.k($async$Eq,w)},
Ge(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Ge=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.as("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.a1Q(0),$async$Ge)
case 3:t=e
x=4
return A.d(s.Jf(0,t),$async$Ge)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ge,w)},
Gf(d){return this.bBe(d)},
bBe(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Gf=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.n(A.as("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.Ji(0,new B.F3(d.h(0,"sdp"),d.h(0,"type"))),$async$Gf)
case 3:x=4
return A.d(s.a1M(0),$async$Gf)
case 4:t=f
x=5
return A.d(s.Jf(0,t),$async$Gf)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Gf,w)},
a0y(d){return this.bwE(d)},
bwE(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0y=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.n(A.as("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.Ji(0,new B.F3(d.h(0,"sdp"),d.h(0,"type"))),$async$a0y)
case 2:return A.j(null,w)}})
return A.k($async$a0y,w)},
a0q(d){return this.bwj(d)},
bwj(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a0q=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.a0h(new B.Lu(A.ah(d.h(0,"candidate")),A.ah(d.h(0,"sdpMid")),A.e7(d.h(0,"sdpMLineIndex")))),$async$a0q)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0q,w)},
a8z(d){return this.aL1(d)},
aL1(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8z=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Um(0)
if(r==null)r=C.a7
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].sm_(0,t)
return A.j(null,w)}})
return A.k($async$a8z,w)},
Jd(d){return this.aKQ(d)},
aKQ(d){var x=0,w=A.l(y.H),v=this
var $async$Jd=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.ag5(d),$async$Jd)
case 2:v.CW=d
x=3
return A.d(v.K1(),$async$Jd)
case 3:return A.j(null,w)}})
return A.k($async$Jd,w)},
US(d){return this.aKH(d)},
aKH(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$US=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qv(0)
if(s==null)s=C.a7
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].sm_(0,d)
return A.j(null,w)}})
return A.k($async$US,w)},
a0I(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0I=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qv(0)
if(s==null)s=D.Ij
if(s.length===0){x=1
break}x=3
return A.d(B.coz(C.c.gR(s)),$async$a0I)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0I,w)},
rf(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rf=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qv(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCm()
m=y.N
l=y.S
x=7
return A.d(new B.UN().BR(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rf)
case 7:r=a2
q=J.cus(r)
if(J.au(q)===0){v=!1
x=1
break}p=J.f6(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dT(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.cT(m,y.H),$async$rf)
case 8:s.d.sC4(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cL8(e,p,m),$async$rf)
case 9:o=a2
s.as=o
x=10
return A.d(s.Eq(),$async$rf)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cur(m)
if(m==null)m=C.a7
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9C(n)
if(!i.b(g)){f=new A.aM($.aS,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$rf)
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
return A.k($async$rf,w)},
Fu(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fu=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.rf(),$async$Fu)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.Ge(),$async$Fu)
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
return A.k($async$Fu,w)},
Bk(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Bk=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.ck()===C.ba){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aCm()
x=7
return A.d(new B.UN().IO(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$Bk)
case 7:q=a3
p=J.cus(q)
if(J.au(p)===0){v=!1
x=1
break}o=J.f6(p)
l=s.b
k=l==null?null:l.qv(0)
n=k==null?D.Ij:k
s.ax=J.au(n)!==0?J.f6(n):null
x=8
return A.d(r.a6N(o),$async$Bk)
case 8:s.at=q
s.ay=!0
s.d.sC4(0,q)
x=9
return A.d(s.Eq(),$async$Bk)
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
l=l==null?null:J.cur(l)
if(l==null)l=C.a7
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9C(m)
if(!g.b(e)){d=new A.aM($.aS,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$Bk)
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
return A.k($async$Bk,w)},
FB(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$FB=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a6N(q),$async$FB)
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
o=o==null?null:o.J0(0)
if(o==null)o=C.a7
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9C(p)
if(!k.b(i)){h=new A.aM($.aS,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$FB)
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
s.d.sC4(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$FB,w)},
Ve(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Ve=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aS
x=1
break}u=4
x=7
return A.d(J.cLx(o),$async$Ve)
case 7:r=e
q=B.d7h(r,s.Q)
s.Q=q
A.rh().$1("Appel : statistiques : "+B.cFf(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aS
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Ve,w)},
hF(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hF=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.J0(0)
if(p==null)p=C.a7
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9C(r)
if(!m.b(k)){j=new A.aM($.aS,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hF)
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
return A.d(B.ag5(!1),$async$hF)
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
p=p==null?null:p.ap(0)
x=20
return A.d(y.x.b(p)?p:A.cT(p,y.H),$async$hF)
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
p=p==null?null:p.J0(0)
if(p==null)p=C.a7
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9C(q)
if(!m.b(k)){j=new A.aM($.aS,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hF)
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
return A.d(s.d.m(),$async$hF)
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
return A.d(s.e.m(),$async$hF)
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
return A.k($async$hF,w)}}
B.abj.prototype={
gbza(){return this.b!=null&&!this.e},
a1A(d,e){return this.bzb(d,e)},
bzb(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1A=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.K0(),$async$a1A)
case 2:return A.j(null,w)}})
return A.k($async$a1A,w)},
K0(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$K0=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.au(r)===0){x=1
break}u=4
q=B.cLW(B.cnB(A.ct(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$K0)
case 7:s.f=0
p=s.y
if(p!=null&&J.au(p)!==0)try{o=y.N
q.gkW().a.G(0,C.ac.eC(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.de(o,A.A(o).i("de<1>")).bz(s.gbm5(),!0,s.gbk1(),new B.aI3(s))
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
return A.k($async$K0,w)},
bm6(d){var x,w,v,u
try{x=C.ac.cN(0,J.m(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.G(0,B.cpO(w))}catch(u){}},
acY(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.G(0,null)
return}x=D.aPN[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.df(A.cU(0,0,0,x),new B.aI4(w))},
Qq(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Qq=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.d(y.x.b(s)?s:A.cT(s,y.H),$async$Qq)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkW().ap(0)
x=7
return A.d(y._.b(s)?s:A.cT(s,y.z),$async$Qq)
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
return A.k($async$Qq,w)}}
B.afh.prototype={
uS(d){return this.bIJ(d)},
bIJ(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uS=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.QR():r).aX(0),$async$uS)
case 6:r=t.a
r.toString
x=7
return A.d(r.vo(A.xs(A.ct("asset:///"+d,0,null),null,null),null,!0),$async$uS)
case 7:x=8
return A.d(t.a.jM(C.NS),$async$uS)
case 8:x=9
return A.d(t.a.j3(1),$async$uS)
case 9:x=10
return A.d(t.a.eq(0),$async$uS)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.af(p)
A.rh().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uS,w)},
de(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$de=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aX(0)
x=6
return A.d(y.x.b(s)?s:A.cT(s,y.H),$async$de)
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
hF(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hF=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.cT(s,y.H),$async$hF)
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
return A.k($async$hF,w)}}
B.b0S.prototype={
ago(d,e){return this.bAO(d,e)},
bAO(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$ago=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i6(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cf(t)))
t=J.m(s)
v=B.cTa(C.dk.gnL().bf(new A.fz(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ago,w)}}
B.qd.prototype={
Um(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dl(w,A.Z(w).i("dl<1,aL>"))
J.h0(w,new B.aX1(x))
return x},
qv(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dl(w,A.Z(w).i("dl<1,aL>"))
J.h0(w,new B.aX2(x))
return x},
J0(d){var x=A.E(this.Um(0),!0,y.G)
C.c.t(x,this.qv(0))
return x}}
B.afL.prototype={
aSH(d){var x=this,w=x.d
w.addEventListener("ended",A.cd(new B.aWZ(x)))
w.addEventListener("mute",A.cd(new B.aX_(x)))
w.addEventListener("unmute",A.cd(new B.aX0(x)))},
sm_(d,e){this.d.enabled=e},
a0z(d,e){return this.bwH(0,e)},
bwH(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0z=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dR(v.d.applyConstraints(y.m.a(A.cf(e))),y.X),$async$a0z)
case 2:return A.j(null,w)}})
return A.k($async$a0z,w)},
aX(d){var x=0,w=A.l(y.H),v=this
var $async$aX=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aX,w)}}
B.UN.prototype={
BR(d,e){return this.aJQ(0,e)},
aJQ(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BR=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d5n())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.h1(e.h(0,"video"),"facingMode")
e.cg(0,"video",new B.aWO())
e.cg(0,"audio",new B.aWP())}catch(a0){A.rg("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eE(e.h(0,"audio"),i,i).ak(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.h0(s,new B.aWQ(r))
J.h1(e.h(0,"audio"),"optional")
J.m1(e.h(0,"audio"),r)}}catch(a0){q=A.af(a0)
p=A.bG(a0)
A.rg("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cf(e)
x=10
return A.d(A.dR(o.getUserMedia(h.a(n)),h),$async$BR)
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
return A.d(A.dR(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BR)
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
k=A.af(f)
i=J.m(k)
throw A.n("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$BR,w)},
IO(d){return this.aJe(d)},
aJe(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$IO=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cf(d)
n=y.m
x=10
return A.d(A.dR(s.getDisplayMedia(n.a(r)),n),$async$IO)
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
m=A.cf(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dR(n.getUserMedia({video:m,audio:l}),y.m),$async$IO)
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
o=A.af(j)
n=J.m(o)
throw A.n("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IO,w)}}
B.ahN.prototype={
aSR(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cd(new B.b0U(x)))
w.addEventListener("icecandidate",A.cd(new B.b0V(x)))
w.addEventListener("iceconnectionstatechange",A.cd(new B.b0W(x)))
w.onicegatheringstatechange=A.cd(new B.b0X(x))
w.addEventListener("signalingstatechange",A.cd(new B.b0Y(x)))
if(!$.ct_())w.addEventListener("connectionstatechange",A.cd(new B.b0Z(x)))
w.addEventListener("negotiationneeded",A.cd(new B.b1_(x)))
w.addEventListener("track",A.cd(new B.b10(x)))},
a1Q(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1Q=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dR(s.createOffer(y.m.a(A.cf(A.z(y.N,y.z)))),y.A),$async$a1Q)
case 3:t=f
v=new B.F3(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1Q,w)},
a1M(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1M=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dR(s.createAnswer(y.m.a(A.cf(A.z(y.N,y.z)))),y.A),$async$a1M)
case 3:t=f
v=new B.F3(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1M,w)},
Jf(d,e){return this.aKW(0,e)},
aKW(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Jf=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dR(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Jf)
case 2:return A.j(null,w)}})
return A.k($async$Jf,w)},
Ji(d,e){return this.aLb(0,e)},
aLb(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Ji=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dR(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Ji)
case 2:return A.j(null,w)}})
return A.k($async$Ji,w)},
a0h(d){return this.bvQ(d)},
bvQ(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a0h=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dR(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a0h)
case 2:return A.j(null,w)}})
return A.k($async$a0h,w)},
Uy(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Uy=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dR(r.getStats(),y.m),$async$Uy)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8K(new B.b11(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Uy,w)},
ap(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$ap=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dT(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ap,w)},
a0n(d,e,f){return this.bwd(0,e,f)},
bwd(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a0n=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahP(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0n,w)}}
B.ahP.prototype={
a6N(d){return this.bOr(d)},
bOr(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6N=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.af(q)
if(y.L.b(s)){t=s
throw A.n("Unable to RTCRtpSender::replaceTrack: "+J.m(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6N,w)},
Jh(d){return this.aL3(d)},
aL3(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Jh=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Z(o).i("ad<1,ar<o,@>>")
n=A.cf(A.E(new A.ad(o,new B.b16(),n),!0,n.i("aD.E")))
o=n==null?A.cf([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dR(p.setParameters(r),y.X),$async$Jh)
case 7:x=8
return A.d(A.dT(!0,y.y),$async$Jh)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.af(l)
if(y.L.b(p)){q=p
throw A.n("Unable to RTCRtpSender::setParameters: "+J.m(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Jh,w)}}
B.cpA.prototype={
aX(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aX=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.af(r)
if(y.L.b(s)){u=s
s=u
J.m(s)
throw A.n("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aX,w)}}
B.X0.prototype={
saFo(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.H5()
if(x!=null)x.style.objectFit=e},
az0(){var x=this,w=x.H5(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aC_(u,x.z!=null,0,t))},
sC4(d,e){var x,w,v,u,t=this
if(e==null){x=t.H5()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qv(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a4(y.l.b(x)?x:new A.dl(x,A.Z(x).i("dl<1,aL>")))
for(;x.u();){w=x.gF(x)
t.x.addTrack(w)}}if(e.Um(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a4(y.l.b(x)?x:new A.dl(x,A.Z(x).i("dl<1,aL>")))
for(;x.u();){w=x.gF(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b3s()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.H5()
if(u!=null){u.srcObject=t.x
x=t.H5()
x.toString
t.anK(x)}t.sp(0,t.a.bzG(t.z!=null))},
b3s(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
H5(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.H5()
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
iT(d){var x=0,w=A.l(y.H),v=this
var $async$iT=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.Qa()
$.ug().xz("RTCVideoRenderer-"+v.Q,new B.b1c(v),!0)
return A.j(null,w)}})
return A.k($async$iT,w)},
anK(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.X2.prototype={
O(){return new B.X3()}}
B.X3.prototype={
V(){var x,w,v=this
v.a_()
v.a.c.ad(0,v.gbfs())
x=v.a
w=x.c
w.as=x.e
w.saFo(0,x.d===D.xZ?"contain":"cover")},
bft(){if(this.c!=null)this.k(new B.b1d())},
m(){if(this.c!=null)this.a5()},
aV(d){var x,w
this.bb(d)
A.df(A.cU(0,0,10,0),new B.b1f(this))
x=this.a
w=x.c
w.saFo(0,x.d===D.xZ?"contain":"cover")},
B(d){return new A.hs(new B.b1e(this),null)}}
B.adW.prototype={
aSn(d,e,f,g){var x=this,w=$.aS
x.a!==$&&A.aR()
x.a=new B.a2k(d,x,new A.bw(new A.aM(w,y.c),y.u),e)
if(f.a.gjd())f.a=new B.YN(g.i("@<0>").aY(g).i("YN<1,2>")).im(f.a)
w=A.ix(null,new B.aPZ(f,x),null,!0,g)
x.b!==$&&A.aR()
x.b=w},
auJ(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.ap(0)}}
B.a2k.prototype={
G(d,e){if(this.e)throw A.n(A.as("Cannot add event after closing."))
if(this.d)return
this.a.a.G(0,e)},
ec(d,e){if(this.e)throw A.n(A.as("Cannot add event after closing."))
if(this.d)return
this.b6x(d,e)},
hu(d){return this.ec(d,null)},
b6x(d,e){var x=this
if(x.w){x.a.a.ec(d,e)
return}x.c.kA(d,e)
x.auK()
x.b.auJ()
x.a.a.ap(0).ha(new B.bqn())},
ap(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auJ()
x.c.df(0,x.a.a.ap(0))}return x.c.a},
auK(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dB(0)
return},
$ieO:1}
B.akk.prototype={}
B.akl.prototype={}
B.BF.prototype={
apg(d,e){var x=this.b
if((x.b&4)!==0)return
x.G(0,new B.Is(d,e))
x.ap(0)},
alm(d){var x
if((this.b.b&4)!==0)throw A.n(B.cqj())
x=A.cf(d)
x.toString
this.a.send(x)},
Aa(d,e,f){return this.byO(0,e,f)},
byO(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$Aa=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.n(B.cqj())
u.ap(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$Aa,w)},
$icqi:1}
B.ws.prototype={}
B.MI.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MI&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I2.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I2&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hD(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Is.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Is&&e.a===this.a&&e.b===this.b},
gH(d){return A.hD([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Ng.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibP:1}
B.Nf.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aD_.prototype={
gkW(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.az7(w,x)}return v},
aS7(d){d.iY(0,new B.aD3(this),new B.aD4(this),y.a)}}
B.az7.prototype={
ap(d){var x=this.b
x.e=x.d=null
return this.aNc(0)}}
B.alU.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibP:1}
B.zA.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WX.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zy.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p0.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahQ.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zz.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b0R.prototype={}
B.UO.prototype={}
B.Ks.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWM.prototype={}
B.Lu.prototype={}
B.WY.prototype={}
B.cpz.prototype={}
B.ahO.prototype={}
B.Lv.prototype={}
B.Lt.prototype={}
B.b12.prototype={}
B.WZ.prototype={}
B.b17.prototype={}
B.F3.prototype={}
B.Zd.prototype={}
B.X_.prototype={}
B.X1.prototype={
aC_(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.X1(x,w,v)},
bzG(d){return this.aC_(null,d,null,null)},
l(d){var x=this
return A.al(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ax<~>()","~()","~(Mf)","bZ(Lu)","bZ(X_)","bZ(p0)","~(@)","qd(@)","Lt(aL)","ar<o,@>(Lv)","bZ(cqi)","~(ws)"])
B.b7K.prototype={
$0(){return J.cLb(this.a.bo())},
$S:1}
B.b7L.prototype={
$1(d){var x,w,v,u
try{this.b.G(0,this.a.$ti.y[1].a(d))}catch(v){u=A.af(v)
if(y.i.b(u)){x=u
w=A.bG(v)
this.b.ec(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cjt.prototype={
$1(d){var x,w,v,u=$.aa().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.eC(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cjs.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEA.prototype={
$1(d){if(d==null)return null
return A.bs(J.m(d))},
$S:114}
B.bms.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmr())},
$S:0}
B.bmr.prototype={
$0(){},
$S:0}
B.bmg.prototype={
$1(d){this.a.yN("candidat_ice",d,!1)},
$S:170}
B.bmh.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmf(x))},
$S:0}
B.bmf.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmi.prototype={
$0(){this.a.mL(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmj.prototype={
$0(){},
$S:0}
B.bmk.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bme(x,w))},
$S:32}
B.bme.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bml.prototype={
$1(d){},
$S:245}
B.bmm.prototype={
$1(d){this.a.yT()},
$S:32}
B.blT.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yN("annule",C.aS,!1)
x.mL(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.blW.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.blX.prototype={
$1(d){this.a.yN("candidat_ice",d,!1)},
$S:170}
B.blY.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blV(x))},
$S:0}
B.blV.prototype={
$0(){return this.a.id=!0},
$S:0}
B.blZ.prototype={
$0(){this.a.mL(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bm_.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bm0.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blU(x,w))},
$S:32}
B.blU.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bm1.prototype={
$1(d){},
$S:245}
B.bm2.prototype={
$1(d){this.a.yT()},
$S:32}
B.bmo.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.ZG()},
$S:36}
B.bmp.prototype={
$1(d){this.a.mL(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.blS.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmc.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmd.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bm9.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aF(Date.now(),0,!1)
x.cx=C.a_},
$S:0}
B.bma.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bmb.prototype={
$1(d){var x=this.a.c
if(x!=null)A.M(x,!1).bB()},
$S:9}
B.bmn.prototype={
$1(d){return A.z(y.N,y.z)},
$S:178}
B.blO.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.blL.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.blM.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.blN.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.blR.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.blK.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d5,x,x,x),v=this.a,u=A.cO(A.c(v,x,x,x,x,x,C.d5,x,x,x),x,C.u,x,x,x,C.I)
return A.bu(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.blI(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.blJ(v,d),x,x)],y.p),D.tT,u,x,w)},
$S:5}
B.blI.prototype={
$0(){return A.M(this.a,!1).bB()},
$S:0}
B.blJ.prototype={
$0(){var x,w,v=null
A.xL(new A.ry(this.a))
x=this.b
A.M(x,!1).bB()
w=A.b("Statistiques copi\xe9es.")
x.v(y.q).f.E(A.I(v,v,v,v,v,C.k,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.q,v,v,v,v,v,v,v,v,v))},
$S:0}
B.blP.prototype={
$0(){},
$S:0}
B.blQ.prototype={
$0(){},
$S:0}
B.bm4.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).bB()
x.K8()},
$S:0}
B.bm5.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).bB()
x.Kb()},
$S:0}
B.bm6.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).bB()
x.JN()},
$S:0}
B.bm7.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.M(w,!1).Sf().bn(0,new B.bm3(x),y.H)},
$S:0}
B.bm3.prototype={
$1(d){return this.a.awo()},
$S:6}
B.bm8.prototype={
$1(d){return A.ej(!0,A.y(this.a,C.n,C.i,C.H),C.S,!0)},
$S:78}
B.bmq.prototype={
$2(d,e){if(!d)this.a.Nm()},
$S:206}
B.c3s.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cAS(A.W(u,u,C.m,u,u,new A.a_(u,u,A.b8(C.r.aM(t*(1-s)),C.z,3),u,u,u,C.aT),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.W(u,u,C.m,u,u,new A.a_(u,u,A.b8(C.r,C.z,2),u,u,u,C.aT),u,w,u,u,u,u,u,w)
e.toString
return A.ek(C.a2,A.a([s,w,e],y.p),C.k,C.bj,u)},
$S:1260}
B.cjY.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1261}
B.b6l.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6m.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gR(x):null
if(w!=null)this.a.b1k(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6n.prototype={
$1(d){var x
if(d===D.SP){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6k.prototype={
$0(){var x=this.a
if(x.ay){x.FB()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.aI3.prototype={
$1(d){return this.a.acY()},
$S:24}
B.aI4.prototype={
$0(){var x=this.a
if(!x.e)x.K0()},
$S:0}
B.ckI.prototype={
$1(d){return d.length!==0},
$S:7}
B.aX1.prototype={
$1(d){return this.a.push(B.coY(d))},
$S:24}
B.aX2.prototype={
$1(d){return this.a.push(B.coY(d))},
$S:24}
B.aWZ.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aX_.prototype={
$1(d){},
$S:27}
B.aX0.prototype={
$1(d){},
$S:27}
B.aWO.prototype={
$0(){return!1},
$S:39}
B.aWP.prototype={
$0(){return!1},
$S:39}
B.aWQ.prototype={
$1(d){J.h0(d,new B.aWN(this.a))},
$S:170}
B.aWN.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:51}
B.b0U.prototype={
$1(d){},
$S:27}
B.b0V.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lu(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.b0W.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d4U(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ct_())switch(w.cx.a){case 0:w.cy=D.SU
break
case 1:w.cy=D.SV
break
case 3:w.cy=D.SW
break
case 5:w.cy=D.SS
break
case 6:w.cy=D.ST
break
case 7:w.cy=D.xX
break
default:break}},
$S:33}
B.b0X.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d4V(w.iceGatheringState)},
$S:33}
B.b0Y.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d7A(w.signalingState)},
$S:33}
B.b0Z.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d6U(w.connectionState)},
$S:33}
B.b1_.prototype={
$1(d){},
$S:33}
B.b10.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.coY(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dl(w,A.Z(w).i("dl<1,aL>"))
v=J.cz(w,new B.b0T(v),y.h)
u.$1(new B.X_(A.E(v,!0,v.$ti.i("aD.E")),x))}},
$S:27}
B.b0T.prototype={
$1(d){return new B.qd(d,d.id,this.a.as)},
$S:z+7}
B.b11.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hp(d)),u=A.z(y.N,y.z)
for(x=v.gdC(v),x=x.ga2(x);x.u();){w=x.gF(x)
u.j(0,J.m(w.a),w.b)}this.a.push(new B.Zd(d.id,d.type,u))},
$S:1262}
B.b15.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hp(d)),u=J.dx(v)
if(u.ak(v,w))u.j(v,w,C.h.D(A.ig(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Lt(x)},
$S:z+8}
B.b14.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hp(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bB(j)
x=d.maxFramerate
x=x==null?o:A.bB(x)
w=d.minBitrate
w=w==null?o:A.bB(w)
v=d.numTemporalLayers
v=v==null?o:A.bB(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bB(t)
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
k=B.cGy(p.h(0,"priority"))
l=k==null?D.xY:k
this.a.push(new B.Lv(q,r,s,u,t,v,w,x,j,l,B.cGy(p.h(0,"networkPriority"))))},
$S:24}
B.b13.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bB(v)
u=d.parameters
u=u==null?s:A.Hp(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahO())},
$S:24}
B.b16.prototype={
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
x=$.cKQ()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.ckS.prototype={
$1(d){return J.hH(self.window.navigator.userAgent,A.bx(d,!1,!1))},
$S:7}
B.b1c.prototype={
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
x.anK(t)
v=y.bU.c
w.push(A.id(t,"canplay",new B.b18(x),!1,v))
w.push(A.id(t,"resize",new B.b19(x),!1,v))
w.push(A.id(t,"error",new B.b1a(t),!1,v))
w.push(A.id(t,"ended",new B.b1b(),!1,v))
return t},
$S:169}
B.b18.prototype={
$1(d){this.a.az0()},
$S:24}
B.b19.prototype={
$1(d){this.a.az0()},
$S:24}
B.b1a.prototype={
$1(d){var x,w,v=this.a.error
A.rg("RTCVideoRenderer: videoElement.onError, "+J.m(v))
v.toString
x=C.NW.h(0,A.aE(v,"code"))
x.toString
w=!J.r(A.aE(v,"message"),"")?A.aE(v,"message"):"No further diagnostic information can be determined or provided."
throw A.n(A.oU(x,C.NV.h(0,A.aE(v,"code")),w,null))},
$S:23}
B.b1b.prototype={
$1(d){},
$S:24}
B.b1d.prototype={
$0(){},
$S:0}
B.b1f.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b1e.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aQP("RTCVideoRenderer-"+w.Q)
else w=A.W(x,x,C.m,x,x,x,x,x,x,x,x,x,x,x)
return A.bl(A.W(x,w,C.m,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1263}
B.aPZ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iB(w.glP(w),new B.aPY(v),w.guh())},
$S:0}
B.aPY.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.auK()
x=x.b
x===$&&A.e()
x.ap(0)},
$S:0}
B.bqn.prototype={
$1(d){},
$S:26}
B.aGU.prototype={
$1(d){this.a.df(0,this.b)},
$S:27}
B.aGV.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i7(new B.Ng("Failed to connect WebSocket"))
else this.b.apg(1006,"error")},
$S:27}
B.aGW.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cG("data")
if(typeof x==="string")w.b=new B.MI(A.bH(x))
else if(typeof x==="object"&&A.cxS(y.m.a(x),"ArrayBuffer"))w.b=new B.I2(A.KC(y.R.a(x),0,null))
else throw A.n(A.as("unexpected message type: "+J.aO(x).l(0)))
v.G(0,w.bo())},
$S:23}
B.aGX.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.df(0,this.b)
this.b.apg(d.code,d.reason)},
$S:27}
B.aD3.prototype={
$1(d){var x=d.b,w=this.a
new A.de(x,A.A(x).i("de<1>")).dl(new B.aD0(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.de(x,A.A(x).i("de<1>")).bJ4(new B.aD1(d),new B.aD2(w,d))
w.f.dB(0)},
$S:z+10}
B.aD0.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MI
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.G(0,w)
break $label0$0}x=d instanceof B.I2
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.G(0,v)
break $label0$0}if(d instanceof B.Is){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ap(0)}}},
$S:z+11}
B.aD1.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.cqj())
s=A.cf(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.alm(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.alm(new Uint8Array(A.bK(u)))
break $label1$1}t=A.b7("Cannot send "+J.aO(d).l(0))
throw A.n(t)}}catch(r){if(!(A.af(r) instanceof B.Nf))throw r}},
$S:18}
B.aD2.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.Aa(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.af(q) instanceof B.Nf))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aD4.prototype={
$1(d){var x,w=d instanceof A.ZZ?d:new B.alU(J.m(d)),v=this.a
v.f.i7(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hu(w)
v=v.a
v===$&&A.e()
v.ap(0)},
$S:33};(function aliases(){var x=B.J4.prototype
x.aNc=x.ap
x=B.a8k.prototype
x.aRa=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1y.prototype,"gayT","ayU",2)
w(v,"gaw2","Nm",0)
w(v,"gawn","awo",1)
w(v,"gao6","W4",0)
w(v,"gao5","W3",0)
w(v,"gao3","CM",0)
w(v,"gao4","K8",0)
w(v,"gao8","W5",0)
w(v,"gauT","bh1",1)
x(v=B.abj.prototype,"gbm5","bm6",6)
w(v,"gbk1","acY",1)
w(B.X0.prototype,"gdJ","m",0)
w(B.X3.prototype,"gbfs","bft",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.aj,[B.J4,B.aEy,B.Mf,B.abD,B.b6j,B.abj,B.afh,B.b0R,B.UO,B.Ks,B.aWM,B.WY,B.WZ,B.b17,B.akl,B.a2k,B.akk,B.BF,B.ws,B.Ng,B.alU,B.Lu,B.cpz,B.ahO,B.Lv,B.Lt,B.b12,B.F3,B.Zd,B.X_,B.X1])
v(B.YN,A.hg)
w(A.BR,[B.b7K,B.cjs,B.bms,B.bmr,B.bmh,B.bmf,B.bmi,B.bmj,B.bme,B.blT,B.blW,B.blY,B.blV,B.blZ,B.bm_,B.blU,B.blS,B.bmc,B.bmd,B.bm9,B.bma,B.blO,B.blL,B.blM,B.blN,B.blR,B.blI,B.blJ,B.blP,B.blQ,B.bm4,B.bm5,B.bm6,B.bm7,B.b6k,B.aI4,B.aWO,B.aWP,B.b1d,B.b1f,B.aPZ,B.aPY,B.aD2])
w(A.rz,[B.b7L,B.cjt,B.aEA,B.bmg,B.bmk,B.bml,B.bmm,B.blX,B.bm0,B.bm1,B.bm2,B.bmo,B.bmp,B.bmb,B.bmn,B.blK,B.bm3,B.bm8,B.cjY,B.b6l,B.b6m,B.b6n,B.aI3,B.ckI,B.aX1,B.aX2,B.aWZ,B.aX_,B.aX0,B.aWQ,B.b0U,B.b0V,B.b0W,B.b0X,B.b0Y,B.b0Z,B.b1_,B.b10,B.b0T,B.b15,B.b14,B.b13,B.b16,B.ckS,B.b1c,B.b18,B.b19,B.b1a,B.b1b,B.bqn,B.aGU,B.aGV,B.aGW,B.aGX,B.aD3,B.aD0,B.aD1,B.aD4])
w(A.a0,[B.y0,B.OM,B.X2])
w(A.a2,[B.a1y,B.a8k,B.X3])
w(A.RL,[B.bmq,B.c3s,B.aWN,B.b11,B.b1e])
w(A.a1,[B.aoo,B.a0f,B.AA])
v(B.atC,B.a8k)
v(B.b0S,B.b0R)
v(B.qd,B.UO)
v(B.afL,B.Ks)
v(B.UN,B.aWM)
v(B.ahN,B.WY)
v(B.ahP,B.WZ)
v(B.cpA,B.b17)
v(B.X0,A.dP)
w(B.akl,[B.adW,B.aD_])
w(B.ws,[B.MI,B.I2,B.Is])
v(B.Nf,B.Ng)
v(B.az7,B.J4)
w(A.aq8,[B.zA,B.WX,B.zy,B.p0,B.ahQ,B.zz])
x(B.a8k,A.ex)})()
A.ayI(b.typeUniverse,JSON.parse('{"J4":{"eO":["1"]},"YN":{"hg":["1","2"],"hg.S":"1","hg.T":"2"},"OM":{"a0":[],"p":[]},"y0":{"a0":[],"p":[]},"a1y":{"a2":["y0"]},"aoo":{"a1":[],"p":[]},"a0f":{"a1":[],"p":[]},"AA":{"a1":[],"p":[]},"atC":{"a2":["OM"]},"qd":{"UO":[]},"afL":{"Ks":[]},"ahN":{"WY":[]},"ahP":{"WZ":[]},"X0":{"dP":["X1"],"b_":[]},"X2":{"a0":[],"p":[]},"X3":{"a2":["X2"]},"a2k":{"eO":["1"]},"BF":{"cqi":[]},"MI":{"ws":[]},"I2":{"ws":[]},"Is":{"ws":[]},"Ng":{"bP":[]},"Nf":{"bP":[]},"az7":{"eO":["@"]},"alU":{"bP":[]}}'))
A.cCz(b.typeUniverse,JSON.parse('{"J4":1,"a2k":1,"akl":1}'))
var y=(function rtii(){var x=A.aC
return{b:x("BF"),L:x("bP"),_:x("ax<@>"),x:x("ax<~>"),T:x("B<ar<o,N>>"),t:x("B<ar<o,@>>"),Q:x("B<Ks>"),B:x("B<ahO>"),O:x("B<Lv>"),o:x("B<Zd>"),d:x("B<kg<@>>"),s:x("B<o>"),p:x("B<p>"),r:x("B<aj?>"),m:x("aL"),M:x("Ut<aj?,aj?>"),l:x("K<aL>"),F:x("K<ar<o,@>>"),J:x("K<Zd>"),j:x("K<@>"),I:x("K<x>"),P:x("ar<o,@>"),f:x("ar<@,@>"),E:x("UO"),G:x("Ks"),h:x("qd"),R:x("t0"),a:x("bZ"),K:x("aj"),W:x("Lt"),Y:x("WY"),e:x("WZ"),v:x("F3"),Z:x("akk<aj?>"),N:x("o"),i:x("tK"),k:x("h_"),D:x("ws"),U:x("a7<o>"),g:x("dp<Mf>"),n:x("dp<~>"),V:x("bw<BF>"),u:x("bw<@>"),w:x("bw<~>"),bU:x("a1F<aL>"),C:x("r2<aL>"),cF:x("aM<BF>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("H_"),y:x("N"),z:x("@"),S:x("x"),A:x("aL?"),cO:x("ar<o,@>?"),X:x("aj?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tT=new A.U(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.w)
D.aiD=new B.abD(C.bs)
D.aot=new A.T(8,20,8,20)
D.auu=new A.du(1,C.aR,C.yO,null)
D.EF=new A.a6(57639,"MaterialIcons",null,!1)
D.axK=new A.a6(58337,"MaterialIcons",null,!1)
D.axL=new A.a6(58341,"MaterialIcons",null,!1)
D.axW=new A.a6(58721,"MaterialIcons",null,!0)
D.ay1=new A.a6(58888,"MaterialIcons",null,!1)
D.ay2=new A.a6(59048,"MaterialIcons",null,!1)
D.ay3=new A.a6(59049,"MaterialIcons",null,!1)
D.aAq=new A.av(C.vo,null,C.f,null,null)
D.aAp=new A.av(C.vo,28,C.f,null,null)
D.ayb=new A.a6(61044,"MaterialIcons",null,!1)
D.aAI=new A.av(D.ayb,null,C.f,null,null)
D.ES=new A.a6(58923,"MaterialIcons",null,!1)
D.aAK=new A.av(D.ES,null,C.f,null,null)
D.aAJ=new A.av(D.ES,20,C.f,null,null)
D.aPN=A.a(x([1,2,4,8,16]),A.aC("B<x>"))
D.Ij=A.a(x([]),y.Q)
D.Om=new A.fX("FlutterWebRTC.Method",C.bA,null)
D.bdB=new B.p0(0,"RTCIceConnectionStateNew")
D.bdC=new B.p0(1,"RTCIceConnectionStateChecking")
D.bdD=new B.p0(2,"RTCIceConnectionStateCompleted")
D.bdE=new B.p0(3,"RTCIceConnectionStateConnected")
D.bdF=new B.p0(4,"RTCIceConnectionStateCount")
D.SP=new B.p0(5,"RTCIceConnectionStateFailed")
D.bdG=new B.p0(6,"RTCIceConnectionStateDisconnected")
D.SQ=new B.p0(7,"RTCIceConnectionStateClosed")
D.SR=new B.WX(0,"RTCIceGatheringStateNew")
D.bdH=new B.WX(1,"RTCIceGatheringStateGathering")
D.bdI=new B.WX(2,"RTCIceGatheringStateComplete")
D.xX=new B.zy(0,"RTCPeerConnectionStateClosed")
D.SS=new B.zy(1,"RTCPeerConnectionStateFailed")
D.ST=new B.zy(2,"RTCPeerConnectionStateDisconnected")
D.SU=new B.zy(3,"RTCPeerConnectionStateNew")
D.SV=new B.zy(4,"RTCPeerConnectionStateConnecting")
D.SW=new B.zy(5,"RTCPeerConnectionStateConnected")
D.SX=new B.zz(0,"veryLow")
D.xY=new B.zz(1,"low")
D.SY=new B.zz(2,"medium")
D.SZ=new B.zz(3,"high")
D.bdJ=new B.zA(0,"RTCSignalingStateStable")
D.bdK=new B.zA(1,"RTCSignalingStateHaveLocalOffer")
D.bdL=new B.zA(2,"RTCSignalingStateHaveRemoteOffer")
D.bdM=new B.zA(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bdN=new B.zA(4,"RTCSignalingStateHaveRemotePrAnswer")
D.T_=new B.zA(5,"RTCSignalingStateClosed")
D.bdO=new B.X1(0,0,0)
D.xZ=new B.ahQ(0,"RTCVideoViewObjectFitContain")
D.T0=new B.ahQ(1,"RTCVideoViewObjectFitCover")
D.zg=new A.C(!0,C.b5,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bmG=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.crF=null
$.cBk=!1
$.czw=1
$.d80=A.X(["very-low",D.SX,"low",D.xY,"medium",D.SY,"high",D.SZ],y.N,A.aC("zz"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dbW","aCm",()=>new B.b0S())
x($,"d9Y","ct_",()=>C.d.q(A.aE(A.aE(A.aE(A.csE(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"dhj","cKQ",()=>A.X([D.SX,"very-low",D.xY,"low",D.SY,"medium",D.SZ,"high"],A.aC("zz"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"9A2QJ0wJ8R3sfd52msZV13dD304=");