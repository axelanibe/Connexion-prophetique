((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G8:function G8(){},Up:function Up(d){this.$ti=d},aYW:function aYW(d){this.a=d},aYX:function aYX(d,e){this.a=d
this.b=e},
c6i(d){var x
B.bOm()
if(d.length===0)return
x=A.bD(new B.bP0(d))
self.window.addEventListener("beforeunload",x)
$.bVw=new B.bP_(x)},
bOm(){var x=$.bVw
if(x!=null)x.$0()
$.bVw=null},
bP0:function bP0(d){this.a=d},
bP_:function bP_(d){this.a=d},
aw_(d){var x,w,v=new B.aw0(),u=J.K(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.a2(u.h(d,"appele_id"))
A.a2(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avZ(t,x,w)},
bU9(d){var x,w,v,u=J.K(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mk(t,y.N,y.z):C.aC
if(u.h(d,"cree_le")!=null)A.bF(J.o(u.h(d,"cree_le")))
return new B.J8(s,x,w,v)},
ce4(d){var x,w,v,u,t,s,r=J.K(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a1M
x=A.a([],y.t)
for(r=J.a6(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mk(s,u,t))}return new B.a5o(x)},
c79(d){var x=J.K(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pg(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.ans(w,v)},
csx(d){var x,w,v=J.K(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anv(u,A.jt(w)?w:null,v)},
avZ:function avZ(d,e,f){this.a=d
this.c=e
this.w=f},
aw0:function aw0(){},
J8:function J8(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5o:function a5o(d){this.a=d},
atq(d){return B.ctr(d)},
ctr(d){var x=0,w=A.i(y.y),v
var $async$atq=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$atq,w)},
bZV(d,e,f,g,h,i,j,k,l,m){return new B.vz(f,m,h,l,i,d,j,k,e,g,null)},
c3D(d,e,f,g,h,i,j,k,l,m,n){return new B.ahA(e,g,f,d,n,k,j,i,h,l,m,null)},
c5n(d,e){var x=null
return new A.a_(C.mp,A.k(d.toUpperCase(),x,2,C.Y,x,x,A.bC(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.Q,x,x,!0,x,1.2,x,x,x,x,x,x),C.al,x,x),x)},
vz:function vz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xw:function Xw(d,e){var _=this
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
baa:function baa(d){this.a=d},
ba9:function ba9(){},
b9X:function b9X(d){this.a=d},
b9Y:function b9Y(d){this.a=d},
b9W:function b9W(d){this.a=d},
b9Z:function b9Z(d){this.a=d},
ba_:function ba_(){},
ba0:function ba0(d){this.a=d},
b9V:function b9V(d,e){this.a=d
this.b=e},
ba1:function ba1(){},
ba2:function ba2(d){this.a=d},
b9A:function b9A(d){this.a=d},
b9D:function b9D(d){this.a=d},
b9E:function b9E(d){this.a=d},
b9F:function b9F(d){this.a=d},
b9C:function b9C(d){this.a=d},
b9G:function b9G(d){this.a=d},
b9H:function b9H(d){this.a=d},
b9I:function b9I(d){this.a=d},
b9B:function b9B(d,e){this.a=d
this.b=e},
b9J:function b9J(){},
b9K:function b9K(d){this.a=d},
ba4:function ba4(d){this.a=d},
ba5:function ba5(d){this.a=d},
ba6:function ba6(d){this.a=d},
ba7:function ba7(d){this.a=d},
b9U:function b9U(d){this.a=d},
b9R:function b9R(d,e){this.a=d
this.b=e},
b9S:function b9S(d){this.a=d},
b9T:function b9T(d){this.a=d},
ba3:function ba3(){},
b9w:function b9w(d,e){this.a=d
this.b=e},
b9u:function b9u(d,e){this.a=d
this.b=e},
b9v:function b9v(d,e){this.a=d
this.b=e},
b9z:function b9z(d){this.a=d},
b9t:function b9t(d){this.a=d},
b9r:function b9r(d){this.a=d},
b9s:function b9s(d,e){this.a=d
this.b=e},
b9x:function b9x(){},
b9y:function b9y(){},
b9M:function b9M(d){this.a=d},
b9N:function b9N(d){this.a=d},
b9O:function b9O(d){this.a=d},
b9P:function b9P(d){this.a=d},
b9L:function b9L(d){this.a=d},
b9Q:function b9Q(d){this.a=d},
ba8:function ba8(d){this.a=d},
ahA:function ahA(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wz:function Wz(d,e){this.c=d
this.a=e},
xS:function xS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Lm:function Lm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ame:function ame(d,e){var _=this
_.d=$
_.e_$=d
_.bd$=e
_.c=_.a=null},
bCP:function bCP(d,e){this.a=d
this.b=e},
a2j:function a2j(){},
cwc(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a6(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.c.bn(j,"video/"))m=C.c.c_(j,6)}else if(l==="outbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,"bytesSent"))
n=l==null?d:C.e.u(l)
l=A.b8(k.h(0,"packetsSent"))
o=l==null?d:C.e.u(l)
u=A.b8(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.b8(k.h(0,"frameWidth"))
v=l==null?d:C.e.u(l)
l=A.b8(k.h(0,"frameHeight"))
w=l==null?d:C.e.u(l)}else if(l==="remote-inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,a2))
p=l==null?d:C.e.u(l)
r=A.b8(k.h(0,"jitter"))
if(r==null)r=d
i=A.b8(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.b8(k.h(0,a2))
q=l==null?d:C.e.u(l)
s=A.b8(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.p(k.h(0,"state"),"succeeded")){i=A.b8(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.b8(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.u(l)
l=A.b8(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.u(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.N(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c6s(d){var x=new B.bPq(),w=J.K(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aD(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bPq:function bPq(){},
aXL:function aXL(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aXN:function aXN(d){this.a=d},
aXO:function aXO(d){this.a=d},
aXP:function aXP(d){this.a=d},
aXM:function aXM(d){this.a=d},
a54:function a54(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aze:function aze(d){this.a=d},
azf:function azf(d){this.a=d},
c6H(d){var x=y.U,w=A.H(new A.ak(A.a(d.split(" "),y.s),new B.bPT(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bPT:function bPT(){},
a8Q:function a8Q(){this.a=null},
aSB:function aSB(){},
oi:function oi(d,e){this.e=d
this.b=e},
aNQ:function aNQ(d){this.a=d},
aNR:function aNR(d){this.a=d},
bTo(d){var x=new B.a9m(d)
x.aGn(d)
return x},
a9m:function a9m(d){this.d=d
this.c=null},
aNN:function aNN(d){this.a=d},
aNO:function aNO(d){this.a=d},
aNP:function aNP(d){this.a=d},
QV:function QV(){},
aNC:function aNC(){},
aND:function aND(){},
aNE:function aNE(d){this.a=d},
aNB:function aNB(d){this.a=d},
cjw(d,e){var x=y.N
x=new B.abv(d,e,A.z(x,y.E),A.z(x,y.z))
x.aGx(d,e)
return x},
abv:function abv(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSD:function aSD(d){this.a=d},
aSE:function aSE(d){this.a=d},
aSF:function aSF(d){this.a=d},
aSG:function aSG(d){this.a=d},
aSH:function aSH(d){this.a=d},
aSI:function aSI(d){this.a=d},
aSJ:function aSJ(d){this.a=d},
aSK:function aSK(d){this.a=d},
aSC:function aSC(d){this.a=d},
aSL:function aSL(d){this.a=d},
cjz(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d0(x,A.a1(x).i("d0<1,ap>"))
x=J.cF(x,new B.aSP(),y.W)
return A.H(x,!0,x.$ti.i("av.E"))},
cjy(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aSO(w))
return w},
cjx(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aSN(w))
return w},
aSP:function aSP(){},
aSO:function aSO(d){this.a=d},
aSN:function aSN(d){this.a=d},
abx:function abx(d){this.a=d},
aSQ:function aSQ(){},
bTY:function bTY(d){this.a=d},
cuI(){return C.b.m_(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bQ0())!==-1},
bQ0:function bQ0(){},
c1B(){var x=A.a([],y.d),w=$.c1C
$.c1C=w+1
return new B.SP(w,x,D.aCU,$.aa())},
SP:function SP(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aSW:function aSW(d){this.a=d},
aSS:function aSS(d){this.a=d},
aST:function aST(d){this.a=d},
aSU:function aSU(d){this.a=d},
aSV:function aSV(){},
bTZ(d,e,f){return new B.SR(d,f,e,null)},
SR:function SR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SS:function SS(){this.c=this.a=null},
aSX:function aSX(){},
aSZ:function aSZ(d){this.a=d},
aSY:function aSY(d){this.a=d},
c_z(d,e,f,g){var x,w={}
w.a=d
x=new B.a7y(g.i("a7y<0>"))
x.aG5(e,f,w,g)
return x},
a7y:function a7y(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGV:function aGV(d,e){this.a=d
this.b=e},
aGU:function aGU(d){this.a=d},
Yb:function Yb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bds:function bds(){},
ae3:function ae3(d){this.b=this.a=$
this.$ti=d},
ae4:function ae4(){},
bS7(d,e){return B.cd4(d,e)},
cd4(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bS7=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Yo("ws")&&!d.Yo("wss"))throw A.j(A.fd(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yS(r,A.hH(null,null,null,!1,y.D))
u=new A.au($.aB,y.cF)
p=new A.b6(u,y.V)
if(J.p(r.readyState,1))p.cX(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hE(new B.K4("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p3(r,"open",!1,y.C).gS(0).bb(0,new B.ay7(p,q),y.H)
t=y.C
s=y.H
new A.p3(r,"error",!1,t).gS(0).bb(0,new B.ay8(p,q),s)
A.hv(r,"message",new B.ay9(q),!1,y.m)
new A.p3(r,"close",!1,t).gS(0).bb(0,new B.aya(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bS7,w)},
yS:function yS(d,e){this.a=d
this.b=e},
ay7:function ay7(d,e){this.a=d
this.b=e},
ay8:function ay8(d,e){this.a=d
this.b=e},
ay9:function ay9(d){this.a=d},
aya:function aya(d,e){this.a=d
this.b=e},
bUD(){return new B.K3("Connection Closed")},
ud:function ud(){},
JB:function JB(d){this.a=d},
F6:function F6(d){this.a=d},
Fx:function Fx(d,e){this.a=d
this.b=e},
K4:function K4(d){this.a=d},
K3:function K3(d){this.a=d},
cct(d){var x=null,w=$.aB,v=new B.ae3(y.Z),u=y.X,t=A.hH(x,x,x,!0,u),s=A.hH(x,x,x,!0,u)
v.a=B.c_z(new A.cK(s,A.y(s).i("cK<1>")),new A.LQ(t),!0,u)
v.b=B.c_z(new A.cK(t,A.y(t).i("cK<1>")),new A.LQ(s),!1,u)
v=new B.auz(new A.b6(new A.au(w,y.d4),y.w),v)
v.aFQ(d)
return v},
auz:function auz(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auD:function auD(d){this.a=d},
auA:function auA(d){this.a=d},
auB:function auB(d){this.a=d},
auC:function auC(d,e){this.a=d
this.b=e},
auE:function auE(d){this.a=d},
aro:function aro(d,e){this.b=d
this.a=e},
afz:function afz(d){this.a=d},
cui(d){switch(d){case"new":return D.aCH
case"checking":return D.aCI
case"connected":return D.aCK
case"completed":return D.aCJ
case"failed":return D.Oz
case"disconnected":return D.aCM
case"closed":return D.OA
case"count":return D.aCL}return D.OA},
cuj(d){switch(d){case"new":return D.OB
case"gathering":return D.aCN
case"complete":return D.aCO}return D.OB},
cws(d){switch(d){case"stable":return D.aCP
case"have-local-offer":return D.aCQ
case"have-local-pranswer":return D.aCS
case"have-remote-offer":return D.aCR
case"have-remote-pranswer":return D.aCT
case"closed":return D.OK}return D.OK},
cw1(d){switch(d){case"new":return D.OE
case"connecting":return D.OF
case"connected":return D.OG
case"closed":return D.ux
case"disconnected":return D.OD
case"failed":return D.OC}return D.ux},
c7x(d){if(d==null)return null
return $.cwP.h(0,d)},
x1:function x1(d,e){this.a=d
this.b=e},
SL:function SL(d,e){this.a=d
this.b=e},
x_:function x_(d,e){this.a=d
this.b=e},
nb:function nb(d,e){this.a=d
this.b=e},
aby:function aby(d,e){this.a=d
this.b=e},
x0:function x0(d,e){this.a=d
this.b=e},
aSA:function aSA(){},
QW:function QW(){},
Ho:function Ho(){},
aNA:function aNA(){},
Io:function Io(d,e,f){this.a=d
this.b=e
this.c=f},
SM:function SM(){},
bTX:function bTX(){},
abw:function abw(){},
Ip:function Ip(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
In:function In(){},
aSM:function aSM(d){this.d=d},
SN:function SN(){},
aSR:function aSR(){},
Cc:function Cc(d,e){this.a=d
this.b=e},
UO:function UO(d,e){this.b=d
this.d=e},
SO:function SO(d,e){this.b=d
this.c=e},
SQ:function SQ(d,e,f){this.a=d
this.b=e
this.c=f},
bVQ(){var x=0,w=A.i(y.H),v
var $async$bVQ=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bVQ,w)},
bT2(d){var x=0,w=A.i(y.y)
var $async$bT2=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bT2,w)},
a9H(d){var x=0,w=A.i(y.H),v
var $async$a9H=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b2A("enableSpeakerphone",A.N(["enable",d],y.N,v),v,v),$async$a9H)
case 2:return A.f(null,w)}})
return A.h($async$a9H,w)},
aPG(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aPG=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mk(y.f.a(A.Ev(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.UV(0,u),$async$aPG)
case 5:case 4:v=A.dn(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aPG,w)},
b2A(d,e,f,g){return B.cmZ(d,e,f,g,f.i("0?"))},
cmZ(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b2A=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b2z(),$async$b2A)
case 3:v=D.K9.c6(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b2A,w)},
b2z(){var x=0,w=A.i(y.H),v,u
var $async$b2z=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c3s?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.K9.c6("initialize",A.N(["options",A.z(v,u)],v,u),!1,y.H),$async$b2z)
case 4:$.c3s=!0
case 3:return A.f(null,w)}})
return A.h($async$b2z,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G8.prototype={
E(d,e){this.a.E(0,e)},
dL(d,e){this.a.dL(d,e)},
ar(d){return this.a.ar(0)},
$ied:1}
B.Up.prototype={
hQ(d){var x=A.cs("subscription"),w=A.hH(new B.aYW(x),null,null,!0,this.$ti.y[1])
x.b=d.i_(new B.aYX(this,w),w.goE(w),w.grn())
return new A.cK(w,A.y(w).i("cK<1>"))}}
B.avZ.prototype={}
B.J8.prototype={}
B.a5o.prototype={}
B.vz.prototype={
O(){return new B.Xw(A.b7(y.N),C.R)}}
B.Xw.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.X()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXL(B.c1B(),B.c1B())
o.d!==$&&A.aM()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a54(new A.cY(n,n,y.g),new A.cY(n,n,y.n))
o.e!==$&&A.aM()
o.e=v
x.ch=new B.baa(o)
o.fx=!0
u=new B.a8Q()
o.fr!==$&&A.aM()
o.fr=u
t=w.x
if(t!=null){s=$.ju()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.ju()
s=o.r
r=w.e
p=w.d
t.bh5(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.TD()
return}if(x.f)u.t1("assets/audio/tonalite-appel.wav")
o.qV()},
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
w.e4()
if(x.fx)w.hl()
w=$.ju()
if(!(w.r&&w.a===x.r&&!x.y)){B.bOm()
w=x.d
w===$&&A.c()
w.hl()
w=x.e
w===$&&A.c()
w.Ls()}x.a7()},
TD(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$TD=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aR()
s.w=o.gMX()
o=$.ju()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aL(o,0,!1).eK(n)}B.c6i(s.r)
u=4
s.a.toString
o=$.aR()
x=7
return A.b(o.bW("/messagerie/appels/"+s.r+"/signaux"),$async$TD)
case 7:r=e
for(o=J.a6(r),n=s.f;o.t();){q=o.gH(o)
p=B.bU9(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lO(A.v("Appel termin\xe9"))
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
n.f=new B.b9X(s)
n.r=new B.b9Y(s)
n.w=new B.b9Z(s)
s.z=!0
if(o)s.p(new B.ba_())
s.db=A.jP(C.cu,new B.ba0(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bI(n,A.y(n).i("bI<1>")).de(s.gao1())
o=o.w
s.dy=new A.bI(o,A.y(o).i("bI<1>")).de(new B.ba1())
s.cx=A.jP(C.ew,new B.ba2(s))
s.wI()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$TD,w)},
aNp(){var x=this.cy
if(x!=null)x.Z(0)
this.cy=A.dj(C.ds,new B.b9A(this))},
qV(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qV=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qV)
case 10:r=a0
j=s.r=B.aw_(r).a
x=8
break
case 9:i=$.aR()
x=11
return A.b(i.Di(j.c),$async$qV)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.ju()
i.bgN(j)
B.c6i(s.r)
if(s.a.f)i.Wl()
q=B.aw_(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lO(A.v("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aR()
s.w=j.gMX()
f="ice"
s.a.toString
j=$.aR()
p=j.Xf()
o=s.I_()
x=12
return A.b(p,$async$qV)
case 12:n=a0
m=B.ce4(n)
x=15
return A.b(o,$async$qV)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b9D(s))
x=16
return A.b(A.it(C.jS,null,y.z),$async$qV)
case 16:if(s.c==null){x=1
break}s.lO(null)
x=1
break
case 14:s.aNp()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vw(A.N(["iceServers",m.a],y.N,y.z),h),$async$qV)
case 17:j.f=new B.b9E(s)
j.r=new B.b9F(s)
j.w=new B.b9G(s)
if(s.c==null){x=1
break}s.p(new B.b9H(s))
i.bnL()
s.db=A.jP(C.cu,new B.b9I(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bI(i,A.y(i).i("bI<1>")).de(s.gao1())
i=j.w
s.dy=new A.bI(i,A.y(i).i("bI<1>")).de(new B.b9J())
s.a.toString
i=$.aR()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.aR()
j.VM(C.c.tf("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jP(C.ew,new B.b9K(s))
s.wI()
u=2
x=6
break
case 4:u=3
e=t
k=A.ae(e)
if(s.c==null){x=1
break}A.nG().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.aye(A.t(k)))
j=s.c
j.toString
i=k instanceof A.ef?k.a:s.aXL(f)
j.C(y.q).f.N(A.a5(null,null,null,null,null,C.h,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lO(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qV,w)},
aXL(d){if(d==="ice")return A.v("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.v("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.v("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
I_(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$I_=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a1Q(),$async$I_)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.Eb(s.a.d==="video"||s.at),$async$I_)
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
return A.h($async$I_,w)},
a1Q(){var x=0,w=A.i(y.y),v,u=this
var $async$a1Q=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.atq(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a1Q,w)},
wI(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wI=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aR()
x=7
return A.b(p.bW("/messagerie/appels/"+s.r+"/signaux"),$async$wI)
case 7:r=e
for(p=J.a6(r);p.t();){q=p.gH(p)
s.ao2(B.bU9(q))}u=2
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
return A.h($async$wI,w)},
ao2(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.IX(d)
break
case"reponse":if(!t.a.f)return
v=B.c79(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.UU(A.N(["sdp",v.a,"type",v.b],y.N,y.z)).bb(0,new B.ba4(t),y.a).fG(new B.ba5(t))
break
case"candidat_ice":u=B.csx(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.UN(A.N(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.CN().bb(0,new B.ba6(t),y.a).fG(new B.ba7(t))
break
case"refuse":t.lO(A.v("Appel refus\xe9"))
break
case"annule":t.lO(A.v("Appel annul\xe9"))
break
case"termine":t.lO(A.v("Appel termin\xe9"))
break}},
IX(d){return this.b4i(d)},
b4i(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IX=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c79(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.ro(),$async$IX)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9U(s))
$.ju().atV("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.CO(A.N(["sdp",o.a,"type",o.b],y.N,y.z)),$async$IX)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.T9()
s.a2V("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lO(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$IX,w)},
T9(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$T9=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Z(0)
t=u.fr
t===$&&A.c()
t.e4()
u.p(new B.b9R(u,!1))
t=$.ju()
t.bpX()
s=u.Q
t.a9N(u.as,s)
B.bVQ()
case 1:return A.f(v,w)}})
return A.h($async$T9,w)},
wC(d,e,f){return this.aP3(d,e,f)},
a2V(d,e){return this.wC(d,e,!0)},
aP3(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wC=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aR()
x=6
return A.b(s.arW(t.r,e,d),$async$wC)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lO(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wC,w)},
IN(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$IN=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Z(0)
r=s.fr
r===$&&A.c()
r.e4()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aR()
x=9
return A.b(q.LQ(r,"termine"),$async$IN)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bOm()
$.ju().O5()
r=s.c
if(r!=null)A.S(r,!1).c4()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$IN,w)},
alP(){var x=this
if(!x.x||x.y)return
$.ju().brv()
x.p(new B.b9S(x))
$.aQ.aU$.push(new B.b9T(x))},
lO(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Z(0)
x=v.fr
x===$&&A.c()
x.e4()
x=v.r
if(x.length!==0){v.a.toString
w=$.aR()
w.LQ(x,"termine").fG(new B.ba3())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.a5(u,u,u,u,u,C.h,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bOm()
$.ju().O5()
x=v.c
if(x!=null)A.S(x,!1).c4()},
Qi(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qi=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0T(u),$async$Qi)
case 2:if(v.c!=null)v.p(new B.b9w(v,u))
$.ju().a9N(v.as,u)
return A.f(null,w)}})
return A.h($async$Qi,w)},
Qh(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qh=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.Qb(!v.as),$async$Qh)
case 2:u=$.ju()
t=v.Q
u.a9N(v.as,t)
return A.f(null,w)}})
return A.h($async$Qh,w)},
Qb(d){return this.aI8(d)},
aI8(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Qb=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.Fn(d),$async$Qb)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ae(o)
A.nG().$1("Appel : haut-parleur impossible : "+A.aye(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b9u(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Qb,w)},
Qf(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Qf=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0P(u),$async$Qf)
case 2:if(v.c!=null)v.p(new B.b9v(v,u))
$.ju().bnW(u)
return A.f(null,w)}})
return A.h($async$Qf,w)},
Gd(){var x=0,w=A.i(y.H),v=this,u
var $async$Gd=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.V3(),$async$Gd)
case 2:return A.f(null,w)}})
return A.h($async$Gd,w)},
ann(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.ju()
if(w.x){u=A.v(v)
x=C.d.aB(w.CW.a,1e6)
return u+" "+(C.c.bK(C.d.k(C.d.aB(x,60)),2,"0")+":"+C.c.bK(C.d.k(C.d.av(x,60)),2,"0"))}if(w.z)return w.a.f?A.v("\xc7a sonne\u2026"):A.v(v)
return A.v("Connexion\u2026")},
Qj(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Qj=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.v("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.a5(null,null,null,null,null,C.h,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.JY(),$async$Qj)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.v("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.a5(null,null,null,null,null,C.h,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b9z(u))
$.ju().atV("video")
u.a2V("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$Qj,w)},
FW(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$FW=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.PB(),$async$FW)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cA(s)?A.v("Statistiques indisponibles pour cet appel."):B.c6s(s)
t=u.c
t.toString
x=4
return A.b(A.c2(null,null,!0,null,new B.b9t(r),t,null,!0,y.H),$async$FW)
case 4:case 1:return A.f(v,w)}})
return A.h($async$FW,w)},
Gg(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Gg=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.Cc(),$async$Gg)
case 5:if(u.c!=null)u.p(new B.b9x())
x=1
break
case 4:x=6
return A.b(t.yU(),$async$Gg)
case 6:if(!e){t=u.c
if(t!=null){s=A.v("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.a5(null,null,null,null,null,C.h,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b9y())
case 1:return A.f(v,w)}})
return A.h($async$Gg,w)},
b_y(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.aaO,u,new B.b9M(v),!1,u,u,u,u,u,A.k(A.v("Basculer"),u,u,u,u,u,C.d2,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.c4(x?D.a7Z:D.a7V,C.f,u,u)
t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b9N(v),!1,u,u,u,u,u,A.k(x?A.v("Arr\xeater le partage"):A.v("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(v.x){t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.aaL,u,new B.b9O(v),!1,u,u,u,u,u,A.k(A.v("Statistiques"),u,u,u,u,u,C.d2,u,u,u),u,u))
t.push(A.b3(!1,u,u,u,!0,u,u,!0,!1,D.aaD,u,new B.b9P(v),!1,u,u,u,u,u,A.k(A.v("R\xe9duire"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.f2(D.q3,new B.b9Q(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qF(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eh(p,B.bTZ(o.e,!1,D.OL),C.q,!1,p,q.gaeR(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aN)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cB(A.P(A.a([new B.Lm(x,v,u,56,p),C.K,B.c5n(x,22),C.p,A.k(q.ann(),p,p,p,p,p,D.vX,p,p,p)],y.p),C.m,C.i,C.H),p,p)}o=A.a([A.aaT(0,x),A.fW(p,A.mw(A.a7(12),B.bTZ(o.d,!0,D.OL),C.bb),160,p,p,16,16,110),A.fW(p,new A.ax(36,36,A.aV(!1,D.aaN,C.j,p,C.n,p,p,p,p,q.gaeR(),p,A.cR(C.a17,p,p,p,p,C.N,C.d7,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fW(p,new B.Wz(q.galO(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fW(24,B.c3D(q.ay,!0,v,x,q.gaeU(),q.gaeQ(),q.gaeS(),q.gaeT(),q.gakB(),q.gals(),!0),p,p,0,0,p,p))
o=A.eR(C.bq,o,C.h,C.bl,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fW(p,A.tl(B.bTZ(o.e,!1,D.uz),0),1,p,0,p,0,1))
if(q.x)v.push(A.fW(p,new B.Wz(q.galO(),p),p,p,16,p,16,p))
o=B.c5n(q.a.e,24)
u=A.k(q.ann(),p,p,p,p,p,D.vX,C.al,p,p)
t=q.a
s=t.e
t=t.r
t=A.ay(A.cB(new B.Lm(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.P(A.a([C.K,o,C.p,new A.a_(C.mp,u,p),t,B.c3D(q.ay,!1,r,s,q.gaeU(),q.gaeQ(),q.gaeS(),q.gaeT(),q.gakB(),q.gals(),q.x),C.K],x),C.m,C.i,C.l))
v=A.eR(C.bq,v,C.h,C.bl,p)
o=v}return A.aRR(w,A.dC(p,C.k,A.fM(!0,o,C.N,!0),p,p,p),new B.ba8(q),y.K)}}
B.ahA.prototype={
v(d){var x,w,v=this,u=null,t=A.a7(28),s=A.ay(new B.xS(C.rm,v.e,A.v("Haut-parleur"),v.x,u,u),1),r=v.f?D.a81:D.a82,q=A.v("Appel vid\xe9o")
r=A.ay(new B.xS(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a7O:D.a7N
w=y.p
q=A.am(A.a([s,r,A.ay(new B.xS(x,q,A.v("Muet"),v.w,u,u),1)],w),C.m,C.i,C.l)
x=A.v("Plus")
return A.ah(u,A.P(A.a([q,C.K,A.am(A.a([A.ay(new B.xS(C.Bo,!1,x,v.r?v.Q:u,u,u),1),A.ay(new B.xS(D.Bg,!1,A.v("Terminer"),v.as,C.et,u),1),D.a6a],w),C.m,C.i,C.l)],w),C.m,C.i,C.H),C.j,u,u,new A.as(D.q3,u,u,t,u,u,C.B),u,u,u,C.qO,D.a5Q,u,u,u)}}
B.Wz.prototype={
v(d){var x=null
return A.P(A.a([new A.ax(48,48,A.aV(!1,D.aaC,C.j,x,C.n,x,x,x,x,this.c,x,A.cR(C.lX,x,x,x,x,C.N,C.d7,x)),x),C.a5,A.k(A.v("R\xe9duire"),x,x,x,x,x,C.QD,x,x,x)],y.p),C.m,C.i,C.H)}}
B.xS.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lX
if(!r)x=C.f
else x=u.d?C.k:C.f
r=u.f
w=r==null?0.4:1
v=A.cR(s,t,t,t,t,C.N,C.d7,t)
return A.tl(A.P(A.a([new A.ax(72,72,A.aV(!1,A.c4(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.p,A.k(u.e,t,t,t,t,t,D.aMz,C.al,t,t)],y.p),C.m,C.i,C.H),w)}}
B.Lm.prototype={
O(){return new B.ame(null,null)}}
B.ame.prototype={
U(){var x,w=this
w.X()
x=A.bW(null,A.ct(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.NP(0,!0)
w.d!==$&&A.aM()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.ct(0,0,x?1100:2400,0)
w.NP(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aF6()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mt(v,x,v,t):A.mt(C.t,v,A.k(B.c6H(u.c),v,v,v,v,v,A.bC(v,v,C.k,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.ax(r,r,A.hU(q,new B.bCP(w,s),u),v)}}
B.a2j.prototype={
m(){var x=this,w=x.bd$
if(w!=null)w.R(0,x.geU())
x.bd$=null
x.a7()},
bH(){this.cA()
this.cr()
this.eV()}}
B.aXL.prototype={
Eb(d){return this.bpE(d)},
bpE(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$Eb=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jj(0),$async$Eb)
case 3:$.atX()
s=y.N
r=A.N(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.N(["facingMode","user","width",A.N(["ideal",640],s,q),"height",A.N(["ideal",480],s,q),"frameRate",A.N(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.QV().zq(0,A.N(["audio",r,"video",q],s,y.z)),$async$Eb)
case 4:p=f
u.b=p
t.szE(0,p)
case 1:return A.f(v,w)}})
return A.h($async$Eb,w)},
vw(d,e){return this.bqt(d,e)},
bqt(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vw=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jj(0),$async$vw)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.Eb(e),$async$vw)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.atX().a7J(d,A.z(y.N,y.z)),$async$vw)
case 6:t=v.a=g
s=u.Fc(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.UK(0,p,u),$async$vw)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.b(v.Bf(),$async$vw)
case 11:t.e=new B.aXN(v)
t.Q=new B.aXO(v)
t.d=new B.aXP(v)
return A.f(null,w)}})
return A.h($async$vw,w)},
aNd(d){var x,w,v,u=this
u.c=d
x=d.qF(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szE(0,d)
u.G8()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szE(0,d)
v=u.r
if(v!=null)v.$0()}}},
G8(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$G8=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.OK(0)
if(m==null)m=C.W
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aPG(n,s),$async$G8)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ae(l)
A.nG().$1("Appel : volume distant impossible : "+A.aye(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$G8,w)},
Bf(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Bf=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.N(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cjz(o)
m=B.cjy(o)
B.cjx(o)
r=new B.aSM(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.Fr(r),$async$Bf)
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
return A.h($async$Bf,w)},
CN(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CN=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ad("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.VY(0),$async$CN)
case 3:t=e
x=4
return A.b(s.Fp(0,t),$async$CN)
case 4:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CN,w)},
CO(d){return this.bgd(d)},
bgd(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CO=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ad("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Fs(0,new B.Cc(d.h(0,"sdp"),d.h(0,"type"))),$async$CO)
case 3:x=4
return A.b(s.VV(0),$async$CO)
case 4:t=f
x=5
return A.b(s.Fp(0,t),$async$CO)
case 5:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CO,w)},
UU(d){return this.bbX(d)},
bbX(d){var x=0,w=A.i(y.H),v=this,u
var $async$UU=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.ad("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.Fs(0,new B.Cc(d.h(0,"sdp"),d.h(0,"type"))),$async$UU)
case 2:return A.f(null,w)}})
return A.h($async$UU,w)},
UN(d){return this.bbC(d)},
bbC(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$UN=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.UE(new B.Io(A.a2(d.h(0,"candidate")),A.a2(d.h(0,"sdpMid")),A.dO(d.h(0,"sdpMLineIndex")))),$async$UN)
case 3:case 1:return A.f(v,w)}})
return A.h($async$UN,w)},
a0T(d){return this.azo(d)},
azo(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a0T=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OK(0)
if(r==null)r=C.W
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].sl6(0,t)
return A.f(null,w)}})
return A.h($async$a0T,w)},
Fn(d){return this.azd(d)},
azd(d){var x=0,w=A.i(y.H),v=this
var $async$Fn=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a9H(d),$async$Fn)
case 2:v.CW=d
x=3
return A.b(v.G8(),$async$Fn)
case 3:return A.f(null,w)}})
return A.h($async$Fn,w)},
a0P(d){return this.az5(d)},
az5(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a0P=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qF(0)
if(s==null)s=C.W
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].sl6(0,d)
return A.f(null,w)}})
return A.h($async$a0P,w)},
V3(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$V3=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qF(0)
if(s==null)s=D.Er
if(s.length===0){x=1
break}x=3
return A.b(B.bT2(C.b.gS(s)),$async$V3)
case 3:case 1:return A.f(v,w)}})
return A.h($async$V3,w)},
ro(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ro=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qF(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atX()
m=y.N
l=y.S
x=7
return A.b(new B.QV().zq(0,A.N(["audio",!1,"video",A.N(["facingMode","user","width",A.N(["ideal",640],m,l),"height",A.N(["ideal",480],m,l),"frameRate",A.N(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$ro)
case 7:r=a2
q=J.bXR(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.h3(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dn(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cN(m,y.H),$async$ro)
case 8:s.d.szE(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.cbF(e,p,m),$async$ro)
case 9:o=a2
s.as=o
x=10
return A.b(s.Bf(),$async$ro)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bXQ(m)
if(m==null)m=C.W
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3q(n)
if(!i.b(g)){f=new A.au($.aB,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$ro)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.G)(m),++h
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
return A.h($async$ro,w)},
JY(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$JY=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.ro(),$async$JY)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.CN(),$async$JY)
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
return A.h($async$JY,w)},
yU(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yU=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bN()===C.aF){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atX()
x=7
return A.b(new B.QV().F0(A.N(["video",!0,"audio",!1],y.N,y.z)),$async$yU)
case 7:q=a3
p=J.bXR(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.h3(p)
l=s.b
k=l==null?null:l.qF(0)
n=k==null?D.Er:k
s.ax=J.aw(n)!==0?J.h3(n):null
x=8
return A.b(r.a_j(o),$async$yU)
case 8:s.at=q
s.ay=!0
s.d.szE(0,q)
x=9
return A.b(s.Bf(),$async$yU)
case 9:o.c=new B.aXM(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bXQ(l)
if(l==null)l=C.W
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3q(m)
if(!g.b(e)){d=new A.au($.aB,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$yU)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.G)(l),++f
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
return A.h($async$yU,w)},
Cc(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Cc=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.a_j(q),$async$Cc)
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
o=o==null?null:o.Fc(0)
if(o==null)o=C.W
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3q(p)
if(!k.b(i)){h=new A.au($.aB,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$Cc)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.G)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.szE(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Cc,w)},
PB(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$PB=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aC
x=1
break}u=4
x=7
return A.b(J.cc2(o),$async$PB)
case 7:r=e
q=B.cwc(r,s.Q)
s.Q=q
A.nG().$1("Appel : statistiques : "+B.c6s(q))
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
return A.h($async$PB,w)},
hl(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hl=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Fc(0)
if(p==null)p=C.W
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3q(r)
if(!m.b(k)){j=new A.au($.aB,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$hl)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.G)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.b(B.a9H(!1),$async$hl)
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
p=p==null?null:p.ar(0)
x=20
return A.b(y.x.b(p)?p:A.cN(p,y.H),$async$hl)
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
p=p==null?null:p.Fc(0)
if(p==null)p=C.W
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3q(q)
if(!m.b(k)){j=new A.au($.aB,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$hl)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.G)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.b(s.d.m(),$async$hl)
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
return A.b(s.e.m(),$async$hl)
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
return A.h($async$hl,w)}}
B.a54.prototype={
gbek(){return this.b!=null&&!this.e},
VM(d,e){return this.bel(d,e)},
bel(d,e){var x=0,w=A.i(y.H),v=this
var $async$VM=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.G6(),$async$VM)
case 2:return A.f(null,w)}})
return A.h($async$VM,w)},
G6(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$G6=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cct(B.bS7(A.c9(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$G6)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkh().a.E(0,C.a1.f9(A.N(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cK(o,A.y(o).i("cK<1>")).bh(s.gb3v(),!0,s.gb1R(),new B.aze(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4L()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$G6,w)},
b3w(d){var x,w,v,u
try{x=C.a1.d2(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bU9(w))}catch(u){}},
a4L(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.alO[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dj(A.ct(0,0,0,x),new B.azf(w))},
Ls(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$Ls=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.b(y.x.b(s)?s:A.cN(s,y.H),$async$Ls)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkh().ar(0)
x=7
return A.b(y._.b(s)?s:A.cN(s,y.z),$async$Ls)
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
return A.h($async$Ls,w)}}
B.a8Q.prototype={
t1(d){return this.bmT(d)},
bmT(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$t1=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.N9():r).aQ(0),$async$t1)
case 6:x=7
return A.b(t.a.acq(d),$async$t1)
case 7:x=8
return A.b(t.a.iL(C.JS),$async$t1)
case 8:x=9
return A.b(t.a.i4(1),$async$t1)
case 9:x=10
return A.b(t.a.e1(0),$async$t1)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ae(p)
A.nG().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$t1,w)},
e4(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$e4=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aQ(0)
x=6
return A.b(y.x.b(s)?s:A.cN(s,y.H),$async$e4)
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
return A.h($async$e4,w)},
hl(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$hl=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cN(s,y.H),$async$hl)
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
return A.h($async$hl,w)}}
B.aSB.prototype={
a7J(d,e){return this.bfQ(d,e)},
bfQ(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a7J=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.N(["mandatory",A.z(r,r),"optional",A.a([A.N(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iw(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bE(t)))
t=J.o(s)
v=B.cjw(C.dm.goN().bo(new A.eV(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a7J,w)}}
B.oi.prototype={
OK(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d0(w,A.a1(w).i("d0<1,ap>"))
J.fx(w,new B.aNQ(x))
return x},
qF(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d0(w,A.a1(w).i("d0<1,ap>"))
J.fx(w,new B.aNR(x))
return x},
Fc(d){var x=A.H(this.OK(0),!0,y.G)
C.b.B(x,this.qF(0))
return x}}
B.a9m.prototype={
aGn(d){var x=this,w=x.d
w.addEventListener("ended",A.bD(new B.aNN(x)))
w.addEventListener("mute",A.bD(new B.aNO(x)))
w.addEventListener("unmute",A.bD(new B.aNP(x)))},
sl6(d,e){this.d.enabled=e},
UV(d,e){return this.bc_(0,e)},
bc_(d,e){var x=0,w=A.i(y.H),v=this
var $async$UV=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dk(v.d.applyConstraints(y.m.a(A.bE(e))),y.X),$async$UV)
case 2:return A.f(null,w)}})
return A.h($async$UV,w)},
aQ(d){var x=0,w=A.i(y.H),v=this
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.QV.prototype={
zq(d,e){return this.ayg(0,e)},
ayg(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zq=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cuI())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.ik(e.h(0,"video"),"facingMode")
e.cb(0,"video",new B.aNC())
e.cb(0,"audio",new B.aND())}catch(a0){A.ph("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fK(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fx(s,new B.aNE(r))
J.ik(e.h(0,"audio"),"optional")
J.nI(e.h(0,"audio"),r)}}catch(a0){q=A.ae(a0)
p=A.bb(a0)
A.ph("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bE(e)
x=10
return A.b(A.dk(o.getUserMedia(h.a(n)),h),$async$zq)
case 10:m=a2
v=new B.oi(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dk(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zq)
case 11:l=a2
v=new B.oi(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ae(f)
i=J.o(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zq,w)},
F0(d){return this.axD(d)},
axD(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$F0=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bE(d)
n=y.m
x=10
return A.b(A.dk(s.getDisplayMedia(n.a(r)),n),$async$F0)
case 10:q=f
v=new B.oi(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bE(A.N(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.dk(n.getUserMedia({video:m,audio:l}),y.m),$async$F0)
case 11:p=f
v=new B.oi(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ae(j)
n=J.o(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$F0,w)}}
B.abv.prototype={
aGx(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bD(new B.aSD(x)))
w.addEventListener("icecandidate",A.bD(new B.aSE(x)))
w.addEventListener("iceconnectionstatechange",A.bD(new B.aSF(x)))
w.onicegatheringstatechange=A.bD(new B.aSG(x))
w.addEventListener("signalingstatechange",A.bD(new B.aSH(x)))
if(!$.bWB())w.addEventListener("connectionstatechange",A.bD(new B.aSI(x)))
w.addEventListener("negotiationneeded",A.bD(new B.aSJ(x)))
w.addEventListener("track",A.bD(new B.aSK(x)))},
VY(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$VY=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dk(s.createOffer(y.m.a(A.bE(A.z(y.N,y.z)))),y.A),$async$VY)
case 3:t=f
v=new B.Cc(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$VY,w)},
VV(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$VV=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dk(s.createAnswer(y.m.a(A.bE(A.z(y.N,y.z)))),y.A),$async$VV)
case 3:t=f
v=new B.Cc(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$VV,w)},
Fp(d,e){return this.azi(0,e)},
azi(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fp=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dk(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Fp)
case 2:return A.f(null,w)}})
return A.h($async$Fp,w)},
Fs(d,e){return this.azz(0,e)},
azz(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fs=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dk(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fs)
case 2:return A.f(null,w)}})
return A.h($async$Fs,w)},
UE(d){return this.bba(d)},
bba(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$UE=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dk(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$UE)
case 2:return A.f(null,w)}})
return A.h($async$UE,w)},
OX(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$OX=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dk(r.getStats(),y.m),$async$OX)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2E(new B.aSL(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$OX,w)},
ar(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$ar=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dn(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$ar,w)},
UK(d,e,f){return this.bbx(0,e,f)},
bbx(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$UK=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.abx(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UK,w)}}
B.abx.prototype={
a_j(d){return this.brZ(d)},
brZ(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_j=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ae(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$a_j,w)},
Fr(d){return this.azq(d)},
azq(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Fr=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a1(o).i("af<1,al<m,@>>")
n=A.bE(A.H(new A.af(o,new B.aSQ(),n),!0,n.i("av.E")))
o=n==null?A.bE([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dk(p.setParameters(r),y.X),$async$Fr)
case 7:x=8
return A.b(A.dn(!0,y.y),$async$Fr)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ae(l)
if(y.L.b(p)){q=p
throw A.j("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fr,w)}}
B.bTY.prototype={
aQ(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ae(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.SP.prototype={
sau7(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Dv()
if(x!=null)x.style.objectFit=e},
aoa(){var x=this,w=x.Dv(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.ar1(u,x.z!=null,0,t))},
szE(d,e){var x,w,v,u,t=this
if(e==null){x=t.Dv()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qF(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a6(y.l.b(x)?x:new A.d0(x,A.a1(x).i("d0<1,ap>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OK(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a6(y.l.b(x)?x:new A.d0(x,A.a1(x).i("d0<1,ap>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aOZ()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Dv()
if(u!=null){u.srcObject=t.x
x=t.Dv()
x.toString
t.aez(x)}t.sl(0,t.a.beP(t.z!=null))},
aOZ(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Dv(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].Z(0)
q=u.Dv()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eC()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
jj(d){var x=0,w=A.i(y.H),v=this
var $async$jj=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.Mx()
$.r6().vB("RTCVideoRenderer-"+v.Q,new B.aSW(v),!0)
return A.f(null,w)}})
return A.h($async$jj,w)},
aez(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SR.prototype={
O(){return new B.SS()}}
B.SS.prototype={
U(){var x,w,v=this
v.X()
v.a.c.a9(0,v.gaZk())
x=v.a
w=x.c
w.as=x.e
w.sau7(0,x.d===D.uz?"contain":"cover")},
aZl(){if(this.c!=null)this.p(new B.aSX())},
m(){if(this.c!=null)this.a7()},
aY(d){var x,w
this.ba(d)
A.dj(A.ct(0,0,10,0),new B.aSZ(this))
x=this.a
w=x.c
w.sau7(0,x.d===D.uz?"contain":"cover")},
v(d){return new A.mS(new B.aSY(this),null)}}
B.a7y.prototype={
aG5(d,e,f,g){var x=this,w=$.aB
x.a!==$&&A.aM()
x.a=new B.Yb(d,x,new A.b6(new A.au(w,y.c),y.u),e)
if(f.a.giF())f.a=new B.Up(g.i("@<0>").aR(g).i("Up<1,2>")).hQ(f.a)
w=A.hH(null,new B.aGV(f,x),null,!0,g)
x.b!==$&&A.aM()
x.b=w},
aks(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.c()
w.ar(0)}}
B.Yb.prototype={
E(d,e){if(this.e)throw A.j(A.ad("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dL(d,e){if(this.e)throw A.j(A.ad("Cannot add event after closing."))
if(this.d)return
this.aRD(d,e)},
fX(d){return this.dL(d,null)},
aRD(d,e){var x=this
if(x.w){x.a.a.dL(d,e)
return}x.c.jM(d,e)
x.akt()
x.b.aks()
x.a.a.ar(0).fG(new B.bds())},
ar(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aks()
x.c.cX(0,x.a.a.ar(0))}return x.c.a},
akt(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dd(0)
return},
$ied:1}
B.ae3.prototype={}
B.ae4.prototype={}
B.yS.prototype={
afO(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fx(d,e))
x.ar(0)},
acp(d){var x
if((this.b.b&4)!==0)throw A.j(B.bUD())
x=A.bE(d)
x.toString
this.a.send(x)},
xQ(d,e,f){return this.bdZ(0,e,f)},
bdZ(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xQ=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bUD())
u.ar(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xQ,w)},
$ibUC:1}
B.ud.prototype={}
B.JB.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.JB&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.F6.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F6&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fX(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fx.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fx&&e.a===this.a&&e.b===this.b},
gD(d){return A.fX([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.K4.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibA:1}
B.K3.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auz.prototype={
gkh(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aJ()
v=w.w=new B.aro(w,x)}return v},
aFQ(d){d.ir(0,new B.auD(this),new B.auE(this),y.a)}}
B.aro.prototype={
ar(d){var x=this.b
x.e=x.d=null
return this.aBn(0)}}
B.afz.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibA:1}
B.x1.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SL.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.x_.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.nb.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.aby.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.x0.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aSA.prototype={}
B.QW.prototype={}
B.Ho.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNA.prototype={}
B.Io.prototype={}
B.SM.prototype={}
B.bTX.prototype={}
B.abw.prototype={}
B.Ip.prototype={}
B.In.prototype={}
B.aSM.prototype={}
B.SN.prototype={}
B.aSR.prototype={}
B.Cc.prototype={}
B.UO.prototype={}
B.SO.prototype={}
B.SQ.prototype={
ar1(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SQ(x,w,v)},
beP(d){return this.ar1(null,d,null,null)},
k(d){var x=this
return A.Z(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["an<~>()","~()","~(J8)","bo(Io)","bo(SO)","bo(nb)","~(@)","oi(@)","In(ap)","al<m,@>(Ip)","bo(bUC)","~(ud)"])
B.aYW.prototype={
$0(){return J.cbI(this.a.bc())},
$S:1}
B.aYX.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ae(v)
if(y.i.b(u)){x=u
w=A.bb(v)
this.b.dL(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bP0.prototype={
$1(d){var x,w,v,u=$.aR().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a1.f9(A.N(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:17}
B.bP_.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aw0.prototype={
$1(d){if(d==null)return null
return A.bF(J.o(d))},
$S:152}
B.baa.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.ba9())},
$S:0}
B.ba9.prototype={
$0(){},
$S:0}
B.b9X.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:129}
B.b9Y.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9W(x))},
$S:0}
B.b9W.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9Z.prototype={
$0(){this.a.lO(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.ba_.prototype={
$0(){},
$S:0}
B.ba0.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9V(x,w))},
$S:39}
B.b9V.prototype={
$0(){return this.a.CW=new A.aL(Date.now(),0,!1).eK(this.b)},
$S:0}
B.ba1.prototype={
$1(d){},
$S:213}
B.ba2.prototype={
$1(d){this.a.wI()},
$S:39}
B.b9A.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wC("annule",C.aC,!1)
x.lO(A.v("Pas de r\xe9ponse"))}},
$S:0}
B.b9D.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.v("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.v("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b9E.prototype={
$1(d){this.a.wC("candidat_ice",d,!1)},
$S:129}
B.b9F.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9C(x))},
$S:0}
B.b9C.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9G.prototype={
$0(){this.a.lO(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9H.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b9I.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9B(x,w))},
$S:39}
B.b9B.prototype={
$0(){return this.a.CW=new A.aL(Date.now(),0,!1).eK(this.b)},
$S:0}
B.b9J.prototype={
$1(d){},
$S:213}
B.b9K.prototype={
$1(d){this.a.wI()},
$S:39}
B.ba4.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.T9()},
$S:33}
B.ba5.prototype={
$1(d){this.a.lO(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.ba6.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a2V("offre",d)},
$S:1089}
B.ba7.prototype={
$1(d){this.a.lO(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.b9U.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9R.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aL(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b9S.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9T.prototype={
$1(d){var x=this.a.c
if(x!=null)A.S(x,!1).c4()},
$S:5}
B.ba3.prototype={
$1(d){return A.z(y.N,y.z)},
$S:220}
B.b9w.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b9u.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b9v.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b9z.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9t.prototype={
$1(d){var x=null,w=A.k(A.v("Statistiques de l\u2019appel"),x,x,x,x,x,C.d2,x,x,x),v=this.a,u=A.eb(A.k(v,x,x,x,x,x,C.d2,x,x,x),x,C.q,x,x,C.x)
return A.c8(A.a([A.aY(!1,A.k(A.v("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b9r(d),x,x),A.aY(!1,A.k(A.v("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b9s(v,d),x,x)],y.p),D.q3,u,x,w)},
$S:6}
B.b9r.prototype={
$0(){return A.S(this.a,!1).c4()},
$S:0}
B.b9s.prototype={
$0(){var x,w,v=null
A.z2(new A.rp(this.a))
x=this.b
A.S(x,!1).c4()
w=A.v("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.a5(v,v,v,v,v,C.h,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b9x.prototype={
$0(){},
$S:0}
B.b9y.prototype={
$0(){},
$S:0}
B.b9M.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).c4()
x.Gd()},
$S:0}
B.b9N.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).c4()
x.Gg()},
$S:0}
B.b9O.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).c4()
x.FW()},
$S:0}
B.b9P.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.S(w,!1).YM().bb(0,new B.b9L(x),y.H)},
$S:0}
B.b9L.prototype={
$1(d){return this.a.alP()},
$S:11}
B.b9Q.prototype={
$1(d){return A.fM(!0,A.P(this.a,C.m,C.i,C.H),C.N,!0)},
$S:255}
B.ba8.prototype={
$2(d,e){if(!d)this.a.IN()},
$S:352}
B.bCP.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c3_(A.ah(u,u,C.j,u,u,new A.as(u,u,A.d4(C.t.bG(t*(1-s)),3),u,u,u,C.bx),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ah(u,u,C.j,u,u,new A.as(u,u,A.d4(C.t,2),u,u,u,C.bx),u,w,u,u,u,u,u,w)
e.toString
return A.eR(C.U,A.a([s,w,e],y.p),C.h,C.bl,u)},
$S:1090}
B.bPq.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1091}
B.aXN.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.N(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXO.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aNd(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXP.prototype={
$1(d){var x
if(d===D.Oz){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXM.prototype={
$0(){var x=this.a
if(x.ay){x.Cc()
x=x.ch
if(x!=null)x.$0()}},
$S:21}
B.aze.prototype={
$1(d){return this.a.a4L()},
$S:18}
B.azf.prototype={
$0(){var x=this.a
if(!x.e)x.G6()},
$S:0}
B.bPT.prototype={
$1(d){return d.length!==0},
$S:12}
B.aNQ.prototype={
$1(d){return this.a.push(B.bTo(d))},
$S:18}
B.aNR.prototype={
$1(d){return this.a.push(B.bTo(d))},
$S:18}
B.aNN.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:22}
B.aNO.prototype={
$1(d){},
$S:22}
B.aNP.prototype={
$1(d){},
$S:22}
B.aNC.prototype={
$0(){return!1},
$S:49}
B.aND.prototype={
$0(){return!1},
$S:49}
B.aNE.prototype={
$1(d){J.fx(d,new B.aNB(this.a))},
$S:129}
B.aNB.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:44}
B.aSD.prototype={
$1(d){},
$S:22}
B.aSE.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Io(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:22}
B.aSF.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.cui(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bWB())switch(w.cx.a){case 0:w.cy=D.OE
break
case 1:w.cy=D.OF
break
case 3:w.cy=D.OG
break
case 5:w.cy=D.OC
break
case 6:w.cy=D.OD
break
case 7:w.cy=D.ux
break
default:break}},
$S:30}
B.aSG.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.cuj(w.iceGatheringState)},
$S:30}
B.aSH.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cws(w.signalingState)},
$S:30}
B.aSI.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cw1(w.connectionState)},
$S:30}
B.aSJ.prototype={
$1(d){},
$S:30}
B.aSK.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bTo(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d0(w,A.a1(w).i("d0<1,ap>"))
v=J.cF(w,new B.aSC(v),y.h)
u.$1(new B.SO(A.H(v,!0,v.$ti.i("av.E")),x))}},
$S:22}
B.aSC.prototype={
$1(d){return new B.oi(d,this.a.as)},
$S:z+7}
B.aSL.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ev(d)),u=A.z(y.N,y.z)
for(x=v.gea(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.UO(d.type,u))},
$S:1092}
B.aSP.prototype={
$1(d){var x="id",w=y.f.a(A.Ev(d)),v=J.d6(w)
if(v.ai(w,x))v.j(w,x,C.e.u(A.iI(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.In()},
$S:z+8}
B.aSO.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ev(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.ba(j)
x=d.maxFramerate
x=x==null?o:A.ba(x)
w=d.minBitrate
w=w==null?o:A.ba(w)
v=d.numTemporalLayers
v=v==null?o:A.ba(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.ba(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.N(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c7x(p.h(0,"priority"))
l=k==null?D.uy:k
this.a.push(new B.Ip(q,r,s,u,t,v,w,x,j,l,B.c7x(p.h(0,"networkPriority"))))},
$S:18}
B.aSN.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.ba(v)
u=d.parameters
u=u==null?s:A.Ev(u)
t=y.z
t=A.N(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abw())},
$S:18}
B.aSQ.prototype={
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
x=$.cbw()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bQ0.prototype={
$1(d){return J.jv(self.window.navigator.userAgent,A.bP(d,!1,!1))},
$S:12}
B.aSW.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].Z(0)
C.b.ad(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aez(t)
v=y.bU.c
w.push(A.hv(t,"canplay",new B.aSS(x),!1,v))
w.push(A.hv(t,"resize",new B.aST(x),!1,v))
w.push(A.hv(t,"error",new B.aSU(t),!1,v))
w.push(A.hv(t,"ended",new B.aSV(),!1,v))
return t},
$S:148}
B.aSS.prototype={
$1(d){this.a.aoa()},
$S:18}
B.aST.prototype={
$1(d){this.a.aoa()},
$S:18}
B.aSU.prototype={
$1(d){var x,w,v=this.a.error
A.ph("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.JW.h(0,A.aj(v,"code"))
x.toString
w=!J.p(A.aj(v,"message"),"")?A.aj(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.n4(x,C.JV.h(0,A.aj(v,"code")),w,null))},
$S:17}
B.aSV.prototype={
$1(d){},
$S:18}
B.aSX.prototype={
$0(){},
$S:0}
B.aSZ.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSY.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHJ("RTCVideoRenderer-"+w.Q)
else w=A.ah(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.cB(A.ah(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1093}
B.aGV.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.i_(w.gl0(w),new B.aGU(v),w.grn())},
$S:0}
B.aGU.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.akt()
x=x.b
x===$&&A.c()
x.ar(0)},
$S:0}
B.bds.prototype={
$1(d){},
$S:19}
B.ay7.prototype={
$1(d){this.a.cX(0,this.b)},
$S:22}
B.ay8.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hE(new B.K4("Failed to connect WebSocket"))
else this.b.afO(1006,"error")},
$S:22}
B.ay9.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cs("data")
if(typeof x==="string")w.b=new B.JB(A.bi(x))
else if(typeof x==="object"&&A.c07(y.m.a(x),"ArrayBuffer"))w.b=new B.F6(A.Hy(y.R.a(x),0,null))
else throw A.j(A.ad("unexpected message type: "+J.az(x).k(0)))
v.E(0,w.bc())},
$S:17}
B.aya.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cX(0,this.b)
this.b.afO(d.code,d.reason)},
$S:22}
B.auD.prototype={
$1(d){var x=d.b,w=this.a
new A.cK(x,A.y(x).i("cK<1>")).de(new B.auA(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cK(x,A.y(x).i("cK<1>")).bnc(new B.auB(d),new B.auC(w,d))
w.f.dd(0)},
$S:z+10}
B.auA.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.JB
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,w)
break $label0$0}x=d instanceof B.F6
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.E(0,v)
break $label0$0}if(d instanceof B.Fx){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.ar(0)}}},
$S:z+11}
B.auB.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.at(B.bUD())
s=A.bE(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.acp(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.acp(new Uint8Array(A.bu(u)))
break $label1$1}t=A.aX("Cannot send "+J.az(d).k(0))
throw A.j(t)}}catch(r){if(!(A.ae(r) instanceof B.K3))throw r}},
$S:14}
B.auC.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xQ(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ae(q) instanceof B.K3))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.auE.prototype={
$1(d){var x,w=d instanceof A.Vu?d:new B.afz(J.o(d)),v=this.a
v.f.hE(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.fX(w)
v=v.a
v===$&&A.c()
v.ar(0)},
$S:30};(function aliases(){var x=B.G8.prototype
x.aBn=x.ar
x=B.a2j.prototype
x.aF6=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xw.prototype,"gao1","ao2",2)
w(v,"gals","IN",0)
w(v,"galO","alP",1)
w(v,"gaeT","Qi",0)
w(v,"gaeS","Qh",0)
w(v,"gaeQ","Qf",0)
w(v,"gaeR","Gd",0)
w(v,"gaeU","Qj",0)
w(v,"gakB","b_y",1)
x(v=B.a54.prototype,"gb3v","b3w",6)
w(v,"gb1R","a4L",1)
w(B.SP.prototype,"gdZ","m",0)
w(B.SS.prototype,"gaZk","aZl",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.W,[B.G8,B.avZ,B.J8,B.a5o,B.aXL,B.a54,B.a8Q,B.aSA,B.QW,B.Ho,B.aNA,B.SM,B.SN,B.aSR,B.ae4,B.Yb,B.ae3,B.yS,B.ud,B.K4,B.afz,B.Io,B.bTX,B.abw,B.Ip,B.In,B.aSM,B.Cc,B.UO,B.SO,B.SQ])
v(B.Up,A.fB)
w(A.z3,[B.aYW,B.bP_,B.baa,B.ba9,B.b9Y,B.b9W,B.b9Z,B.ba_,B.b9V,B.b9A,B.b9D,B.b9F,B.b9C,B.b9G,B.b9H,B.b9B,B.b9U,B.b9R,B.b9S,B.b9w,B.b9u,B.b9v,B.b9z,B.b9r,B.b9s,B.b9x,B.b9y,B.b9M,B.b9N,B.b9O,B.b9P,B.aXM,B.azf,B.aNC,B.aND,B.aSX,B.aSZ,B.aGV,B.aGU,B.auC])
w(A.pz,[B.aYX,B.bP0,B.aw0,B.b9X,B.ba0,B.ba1,B.ba2,B.b9E,B.b9I,B.b9J,B.b9K,B.ba4,B.ba5,B.ba6,B.ba7,B.b9T,B.ba3,B.b9t,B.b9L,B.b9Q,B.bPq,B.aXN,B.aXO,B.aXP,B.aze,B.bPT,B.aNQ,B.aNR,B.aNN,B.aNO,B.aNP,B.aNE,B.aSD,B.aSE,B.aSF,B.aSG,B.aSH,B.aSI,B.aSJ,B.aSK,B.aSC,B.aSP,B.aSO,B.aSN,B.aSQ,B.bQ0,B.aSW,B.aSS,B.aST,B.aSU,B.aSV,B.bds,B.ay7,B.ay8,B.ay9,B.aya,B.auD,B.auA,B.auB,B.auE])
w(A.O,[B.vz,B.Lm,B.SR])
w(A.T,[B.Xw,B.a2j,B.SS])
w(A.O1,[B.ba8,B.bCP,B.aNB,B.aSL,B.aSY])
w(A.a3,[B.ahA,B.Wz,B.xS])
v(B.ame,B.a2j)
v(B.aSB,B.aSA)
v(B.oi,B.QW)
v(B.a9m,B.Ho)
v(B.QV,B.aNA)
v(B.abv,B.SM)
v(B.abx,B.SN)
v(B.bTY,B.aSR)
v(B.SP,A.dv)
w(B.ae4,[B.a7y,B.auz])
w(B.ud,[B.JB,B.F6,B.Fx])
v(B.K3,B.K4)
v(B.aro,B.G8)
w(A.ajb,[B.x1,B.SL,B.x_,B.nb,B.aby,B.x0])
x(B.a2j,A.eQ)})()
A.ar0(b.typeUniverse,JSON.parse('{"G8":{"ed":["1"]},"Up":{"fB":["1","2"],"fB.S":"1","fB.T":"2"},"Lm":{"O":[],"l":[]},"vz":{"O":[],"l":[]},"Xw":{"T":["vz"]},"ahA":{"a3":[],"l":[]},"Wz":{"a3":[],"l":[]},"xS":{"a3":[],"l":[]},"ame":{"T":["Lm"]},"oi":{"QW":[]},"a9m":{"Ho":[]},"abv":{"SM":[]},"abx":{"SN":[]},"SP":{"dv":["SQ"],"aT":[]},"SR":{"O":[],"l":[]},"SS":{"T":["SR"]},"Yb":{"ed":["1"]},"yS":{"bUC":[]},"JB":{"ud":[]},"F6":{"ud":[]},"Fx":{"ud":[]},"K4":{"bA":[]},"K3":{"bA":[]},"aro":{"ed":["@"]},"afz":{"bA":[]}}'))
A.c4g(b.typeUniverse,JSON.parse('{"G8":1,"Yb":1,"ae4":1}'))
var y=(function rtii(){var x=A.aq
return{b:x("yS"),L:x("bA"),_:x("an<@>"),x:x("an<~>"),T:x("C<al<m,J>>"),t:x("C<al<m,@>>"),Q:x("C<Ho>"),B:x("C<abw>"),O:x("C<Ip>"),o:x("C<UO>"),d:x("C<jk<@>>"),s:x("C<m>"),p:x("C<l>"),r:x("C<W?>"),m:x("ap"),M:x("QC<W?,W?>"),l:x("E<ap>"),F:x("E<al<m,@>>"),J:x("E<UO>"),j:x("E<@>"),I:x("E<u>"),P:x("al<m,@>"),f:x("al<@,@>"),E:x("QW"),G:x("Ho"),h:x("oi"),R:x("q5"),a:x("bo"),K:x("W"),W:x("In"),Y:x("SM"),e:x("SN"),v:x("Cc"),Z:x("ae3<W?>"),N:x("m"),i:x("qF"),k:x("fw"),D:x("ud"),U:x("ak<m>"),g:x("cY<J8>"),n:x("cY<~>"),V:x("b6<yS>"),u:x("b6<@>"),w:x("b6<~>"),bU:x("XD<ap>"),C:x("p3<ap>"),cF:x("au<yS>"),c:x("au<@>"),d4:x("au<~>"),q:x("E7"),y:x("J"),z:x("@"),S:x("u"),A:x("ap?"),cO:x("al<m,@>?"),X:x("W?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.q3=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.a1M=new B.a5o(C.bR)
D.a5Q=new A.X(8,20,8,20)
D.a6a=new A.ez(1,C.b3,C.vn,null)
D.Bg=new A.a4(57639,"MaterialIcons",null,!1)
D.a7N=new A.a4(58337,"MaterialIcons",null,!1)
D.a7O=new A.a4(58341,"MaterialIcons",null,!1)
D.a7V=new A.a4(58721,"MaterialIcons",null,!0)
D.a7Z=new A.a4(58888,"MaterialIcons",null,!1)
D.a81=new A.a4(59048,"MaterialIcons",null,!1)
D.a82=new A.a4(59049,"MaterialIcons",null,!1)
D.aaD=new A.a9(C.rk,null,C.f,null,null)
D.aaC=new A.a9(C.rk,28,C.f,null,null)
D.a85=new A.a4(61044,"MaterialIcons",null,!1)
D.aaL=new A.a9(D.a85,null,C.f,null,null)
D.Bw=new A.a4(58923,"MaterialIcons",null,!1)
D.aaO=new A.a9(D.Bw,null,C.f,null,null)
D.aaN=new A.a9(D.Bw,20,C.f,null,null)
D.alO=A.a(x([1,2,4,8,16]),A.aq("C<u>"))
D.Er=A.a(x([]),y.Q)
D.K9=new A.fq("FlutterWebRTC.Method",C.b2,null)
D.aCH=new B.nb(0,"RTCIceConnectionStateNew")
D.aCI=new B.nb(1,"RTCIceConnectionStateChecking")
D.aCJ=new B.nb(2,"RTCIceConnectionStateCompleted")
D.aCK=new B.nb(3,"RTCIceConnectionStateConnected")
D.aCL=new B.nb(4,"RTCIceConnectionStateCount")
D.Oz=new B.nb(5,"RTCIceConnectionStateFailed")
D.aCM=new B.nb(6,"RTCIceConnectionStateDisconnected")
D.OA=new B.nb(7,"RTCIceConnectionStateClosed")
D.OB=new B.SL(0,"RTCIceGatheringStateNew")
D.aCN=new B.SL(1,"RTCIceGatheringStateGathering")
D.aCO=new B.SL(2,"RTCIceGatheringStateComplete")
D.ux=new B.x_(0,"RTCPeerConnectionStateClosed")
D.OC=new B.x_(1,"RTCPeerConnectionStateFailed")
D.OD=new B.x_(2,"RTCPeerConnectionStateDisconnected")
D.OE=new B.x_(3,"RTCPeerConnectionStateNew")
D.OF=new B.x_(4,"RTCPeerConnectionStateConnecting")
D.OG=new B.x_(5,"RTCPeerConnectionStateConnected")
D.OH=new B.x0(0,"veryLow")
D.uy=new B.x0(1,"low")
D.OI=new B.x0(2,"medium")
D.OJ=new B.x0(3,"high")
D.aCP=new B.x1(0,"RTCSignalingStateStable")
D.aCQ=new B.x1(1,"RTCSignalingStateHaveLocalOffer")
D.aCR=new B.x1(2,"RTCSignalingStateHaveRemoteOffer")
D.aCS=new B.x1(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aCT=new B.x1(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OK=new B.x1(5,"RTCSignalingStateClosed")
D.aCU=new B.SQ(0,0,0)
D.uz=new B.aby(0,"RTCVideoViewObjectFitContain")
D.OL=new B.aby(1,"RTCVideoViewObjectFitCover")
D.vX=new A.B(!0,C.az,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aMz=new A.B(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bVw=null
$.c3s=!1
$.c1C=1
$.cwP=A.N(["very-low",D.OH,"low",D.uy,"medium",D.OI,"high",D.OJ],y.N,A.aq("x0"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cAt","atX",()=>new B.aSB())
x($,"cyx","bWB",()=>C.c.q(A.aj(A.aj(A.aj(A.bWh(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cFj","cbw",()=>A.N([D.OH,"very-low",D.uy,"low",D.OI,"medium",D.OJ,"high"],A.aq("x0"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"ieV+FE/fJzdUz1Qc0VySPyW+KAs=");