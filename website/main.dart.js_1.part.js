((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G3:function G3(){},Uh:function Uh(d){this.$ti=d},aYw:function aYw(d){this.a=d},aYx:function aYx(d,e){this.a=d
this.b=e},
c4P(d){var x
B.bMS()
if(d.length===0)return
x=A.bD(new B.bNw(d))
self.window.addEventListener("beforeunload",x)
$.bU_=new B.bNv(x)},
bMS(){var x=$.bU_
if(x!=null)x.$0()
$.bU_=null},
bNw:function bNw(d){this.a=d},
bNv:function bNv(d){this.a=d},
avB(d){var x,w,v=new B.avC(),u=J.K(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.a1(u.h(d,"appele_id"))
A.a1(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avA(t,x,w)},
bSD(d){var x,w,v,u=J.K(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mk(t,y.N,y.z):C.aB
if(u.h(d,"cree_le")!=null)A.bI(J.o(u.h(d,"cree_le")))
return new B.J2(s,x,w,v)},
ccA(d){var x,w,v,u,t,s,r=J.K(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a1j
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mk(s,u,t))}return new B.a5d(x)},
c5F(d){var x=J.K(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pe(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.an7(w,v)},
cr1(d){var x,w,v=J.K(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ana(u,A.jr(w)?w:null,v)},
avA:function avA(d,e,f){this.a=d
this.c=e
this.w=f},
avC:function avC(){},
J2:function J2(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5d:function a5d(d){this.a=d},
at3(d){return B.crW(d)},
crW(d){var x=0,w=A.i(y.y),v
var $async$at3=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$at3,w)},
bYo(d,e,f,g,h,i,j,k,l,m){return new B.vy(f,m,h,l,i,d,j,k,e,g,null)},
c29(d,e,f,g,h,i,j,k,l,m,n){return new B.ahi(e,g,f,d,n,k,j,i,h,l,m,null)},
c3U(d,e){var x=null
return new A.a_(C.mk,A.k(d.toUpperCase(),x,2,C.Y,x,x,A.bC(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.Q,x,x,!0,x,1.2,x,x,x,x,x,x),C.ak,x,x),x)},
vy:function vy(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xn:function Xn(d,e){var _=this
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
b9z:function b9z(d){this.a=d},
b9y:function b9y(){},
b9l:function b9l(d){this.a=d},
b9m:function b9m(d){this.a=d},
b9k:function b9k(d){this.a=d},
b9n:function b9n(d){this.a=d},
b9o:function b9o(){},
b9p:function b9p(d){this.a=d},
b9j:function b9j(d,e){this.a=d
this.b=e},
b9q:function b9q(){},
b9r:function b9r(d){this.a=d},
b8Z:function b8Z(d){this.a=d},
b91:function b91(d){this.a=d},
b92:function b92(d){this.a=d},
b93:function b93(d){this.a=d},
b90:function b90(d){this.a=d},
b94:function b94(d){this.a=d},
b95:function b95(d){this.a=d},
b96:function b96(d){this.a=d},
b9_:function b9_(d,e){this.a=d
this.b=e},
b97:function b97(){},
b98:function b98(d){this.a=d},
b9t:function b9t(d){this.a=d},
b9u:function b9u(d){this.a=d},
b9v:function b9v(d){this.a=d},
b9w:function b9w(d){this.a=d},
b9i:function b9i(d){this.a=d},
b9f:function b9f(d,e){this.a=d
this.b=e},
b9g:function b9g(d){this.a=d},
b9h:function b9h(d){this.a=d},
b9s:function b9s(){},
b8V:function b8V(d,e){this.a=d
this.b=e},
b8T:function b8T(d,e){this.a=d
this.b=e},
b8U:function b8U(d,e){this.a=d
this.b=e},
b8Y:function b8Y(d){this.a=d},
b8S:function b8S(d){this.a=d},
b8Q:function b8Q(d){this.a=d},
b8R:function b8R(d,e){this.a=d
this.b=e},
b8W:function b8W(){},
b8X:function b8X(){},
b9a:function b9a(d){this.a=d},
b9b:function b9b(d){this.a=d},
b9c:function b9c(d){this.a=d},
b9d:function b9d(d){this.a=d},
b99:function b99(d){this.a=d},
b9e:function b9e(d){this.a=d},
b9x:function b9x(d){this.a=d},
ahi:function ahi(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wr:function Wr(d,e){this.c=d
this.a=e},
xO:function xO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Lf:function Lf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alU:function alU(d,e){var _=this
_.d=$
_.e5$=d
_.bg$=e
_.c=_.a=null},
bBr:function bBr(d,e){this.a=d
this.b=e},
a2a:function a2a(){},
cuH(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.c.bl(j,"video/"))m=C.c.bZ(j,6)}else if(l==="outbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.bb(k.h(0,"bytesSent"))
n=l==null?d:C.e.u(l)
l=A.bb(k.h(0,"packetsSent"))
o=l==null?d:C.e.u(l)
u=A.bb(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bb(k.h(0,"frameWidth"))
v=l==null?d:C.e.u(l)
l=A.bb(k.h(0,"frameHeight"))
w=l==null?d:C.e.u(l)}else if(l==="remote-inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.bb(k.h(0,a2))
p=l==null?d:C.e.u(l)
r=A.bb(k.h(0,"jitter"))
if(r==null)r=d
i=A.bb(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.bb(k.h(0,a2))
q=l==null?d:C.e.u(l)
s=A.bb(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.p(k.h(0,"state"),"succeeded")){i=A.bb(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bb(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.u(l)
l=A.bb(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.u(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.N(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c4Z(d){var x=new B.bNW(),w=J.K(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aE(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bNW:function bNW(){},
aXl:function aXl(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aXn:function aXn(d){this.a=d},
aXo:function aXo(d){this.a=d},
aXp:function aXp(d){this.a=d},
aXm:function aXm(d){this.a=d},
a4U:function a4U(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
ayQ:function ayQ(d){this.a=d},
ayR:function ayR(d){this.a=d},
c5d(d){var x=y.U,w=A.G(new A.ak(A.a(d.split(" "),y.s),new B.bOo(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bOo:function bOo(){},
a8E:function a8E(){this.a=null},
aSb:function aSb(){},
og:function og(d,e){this.e=d
this.b=e},
aNs:function aNs(d){this.a=d},
aNt:function aNt(d){this.a=d},
bRU(d){var x=new B.a9a(d)
x.aFC(d)
return x},
a9a:function a9a(d){this.d=d
this.c=null},
aNp:function aNp(d){this.a=d},
aNq:function aNq(d){this.a=d},
aNr:function aNr(d){this.a=d},
QL:function QL(){},
aNe:function aNe(){},
aNf:function aNf(){},
aNg:function aNg(d){this.a=d},
aNd:function aNd(d){this.a=d},
ci1(d,e){var x=y.N
x=new B.abf(d,e,A.B(x,y.E),A.B(x,y.z))
x.aFM(d,e)
return x},
abf:function abf(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSd:function aSd(d){this.a=d},
aSe:function aSe(d){this.a=d},
aSf:function aSf(d){this.a=d},
aSg:function aSg(d){this.a=d},
aSh:function aSh(d){this.a=d},
aSi:function aSi(d){this.a=d},
aSj:function aSj(d){this.a=d},
aSk:function aSk(d){this.a=d},
aSc:function aSc(d){this.a=d},
aSl:function aSl(d){this.a=d},
ci4(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a2(x).i("d_<1,ap>"))
x=J.cF(x,new B.aSp(),y.W)
return A.G(x,!0,x.$ti.i("av.E"))},
ci3(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aSo(w))
return w},
ci2(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aSn(w))
return w},
aSp:function aSp(){},
aSo:function aSo(d){this.a=d},
aSn:function aSn(d){this.a=d},
abh:function abh(d){this.a=d},
aSq:function aSq(){},
bSt:function bSt(d){this.a=d},
ctc(){return C.b.lX(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bOw())!==-1},
bOw:function bOw(){},
c05(){var x=A.a([],y.d),w=$.c06
$.c06=w+1
return new B.SH(w,x,D.aCb,$.ad())},
SH:function SH(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aSw:function aSw(d){this.a=d},
aSs:function aSs(d){this.a=d},
aSt:function aSt(d){this.a=d},
aSu:function aSu(d){this.a=d},
aSv:function aSv(){},
bSu(d,e,f){return new B.SJ(d,f,e,null)},
SJ:function SJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SK:function SK(){this.c=this.a=null},
aSx:function aSx(){},
aSz:function aSz(d){this.a=d},
aSy:function aSy(d){this.a=d},
bZ2(d,e,f,g){var x,w={}
w.a=d
x=new B.a7l(g.i("a7l<0>"))
x.aFk(e,f,w,g)
return x},
a7l:function a7l(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGw:function aGw(d,e){this.a=d
this.b=e},
aGv:function aGv(d){this.a=d},
Y2:function Y2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bcF:function bcF(){},
adO:function adO(d){this.b=this.a=$
this.$ti=d},
adP:function adP(){},
bQD(d,e){return B.cbA(d,e)},
cbA(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bQD=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.XR("ws")&&!d.XR("wss"))throw A.j(A.fc(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yN(r,A.hH(null,null,null,!1,y.D))
u=new A.as($.aA,y.cF)
p=new A.b6(u,y.V)
if(J.p(r.readyState,1))p.cV(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hC(new B.JZ("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p1(r,"open",!1,y.C).gS(0).bb(0,new B.axJ(p,q),y.H)
t=y.C
s=y.H
new A.p1(r,"error",!1,t).gS(0).bb(0,new B.axK(p,q),s)
A.hu(r,"message",new B.axL(q),!1,y.m)
new A.p1(r,"close",!1,t).gS(0).bb(0,new B.axM(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bQD,w)},
yN:function yN(d,e){this.a=d
this.b=e},
axJ:function axJ(d,e){this.a=d
this.b=e},
axK:function axK(d,e){this.a=d
this.b=e},
axL:function axL(d){this.a=d},
axM:function axM(d,e){this.a=d
this.b=e},
bT6(){return new B.JY("Connection Closed")},
uc:function uc(){},
Jv:function Jv(d){this.a=d},
F1:function F1(d){this.a=d},
Fs:function Fs(d,e){this.a=d
this.b=e},
JZ:function JZ(d){this.a=d},
JY:function JY(d){this.a=d},
caZ(d){var x=null,w=$.aA,v=new B.adO(y.Z),u=y.X,t=A.hH(x,x,x,!0,u),s=A.hH(x,x,x,!0,u)
v.a=B.bZ2(new A.cI(s,A.y(s).i("cI<1>")),new A.LJ(t),!0,u)
v.b=B.bZ2(new A.cI(t,A.y(t).i("cI<1>")),new A.LJ(s),!1,u)
v=new B.auc(new A.b6(new A.as(w,y.d4),y.w),v)
v.aF4(d)
return v},
auc:function auc(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aug:function aug(d){this.a=d},
aud:function aud(d){this.a=d},
aue:function aue(d){this.a=d},
auf:function auf(d,e){this.a=d
this.b=e},
auh:function auh(d){this.a=d},
ar1:function ar1(d,e){this.b=d
this.a=e},
afj:function afj(d){this.a=d},
csN(d){switch(d){case"new":return D.aBZ
case"checking":return D.aC_
case"connected":return D.aC1
case"completed":return D.aC0
case"failed":return D.Od
case"disconnected":return D.aC3
case"closed":return D.Oe
case"count":return D.aC2}return D.Oe},
csO(d){switch(d){case"new":return D.Of
case"gathering":return D.aC4
case"complete":return D.aC5}return D.Of},
cuX(d){switch(d){case"stable":return D.aC6
case"have-local-offer":return D.aC7
case"have-local-pranswer":return D.aC9
case"have-remote-offer":return D.aC8
case"have-remote-pranswer":return D.aCa
case"closed":return D.Oo}return D.Oo},
cuw(d){switch(d){case"new":return D.Oi
case"connecting":return D.Oj
case"connected":return D.Ok
case"closed":return D.ul
case"disconnected":return D.Oh
case"failed":return D.Og}return D.ul},
c62(d){if(d==null)return null
return $.cvj.h(0,d)},
wY:function wY(d,e){this.a=d
this.b=e},
SD:function SD(d,e){this.a=d
this.b=e},
wW:function wW(d,e){this.a=d
this.b=e},
n9:function n9(d,e){this.a=d
this.b=e},
abi:function abi(d,e){this.a=d
this.b=e},
wX:function wX(d,e){this.a=d
this.b=e},
aSa:function aSa(){},
QM:function QM(){},
Hj:function Hj(){},
aNc:function aNc(){},
Ii:function Ii(d,e,f){this.a=d
this.b=e
this.c=f},
SE:function SE(){},
bSs:function bSs(){},
abg:function abg(){},
Ij:function Ij(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ih:function Ih(){},
aSm:function aSm(d){this.d=d},
SF:function SF(){},
aSr:function aSr(){},
C7:function C7(d,e){this.a=d
this.b=e},
UG:function UG(d,e){this.b=d
this.d=e},
SG:function SG(d,e){this.b=d
this.c=e},
SI:function SI(d,e,f){this.a=d
this.b=e
this.c=f},
bUj(){var x=0,w=A.i(y.H),v
var $async$bUj=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bUj,w)},
bRy(d){var x=0,w=A.i(y.y)
var $async$bRy=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bRy,w)},
a9u(d){var x=0,w=A.i(y.H),v
var $async$a9u=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b2a("enableSpeakerphone",A.N(["enable",d],y.N,v),v,v),$async$a9u)
case 2:return A.f(null,w)}})
return A.h($async$a9u,w)},
aPi(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aPi=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mk(y.f.a(A.Eq(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.Uq(0,u),$async$aPi)
case 5:case 4:v=A.dk(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aPi,w)},
b2a(d,e,f,g){return B.clu(d,e,f,g,f.i("0?"))},
clu(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b2a=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b29(),$async$b2a)
case 3:v=D.JP.c5(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b2a,w)},
b29(){var x=0,w=A.i(y.H),v,u
var $async$b29=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c1Z?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.JP.c5("initialize",A.N(["options",A.B(v,u)],v,u),!1,y.H),$async$b29)
case 4:$.c1Z=!0
case 3:return A.f(null,w)}})
return A.h($async$b29,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G3.prototype={
D(d,e){this.a.D(0,e)},
dL(d,e){this.a.dL(d,e)},
aq(d){return this.a.aq(0)},
$ied:1}
B.Uh.prototype={
hN(d){var x=A.cq("subscription"),w=A.hH(new B.aYw(x),null,null,!0,this.$ti.y[1])
x.b=d.hY(new B.aYx(this,w),w.goC(w),w.grj())
return new A.cI(w,A.y(w).i("cI<1>"))}}
B.avA.prototype={}
B.J2.prototype={}
B.a5d.prototype={}
B.vy.prototype={
O(){return new B.Xn(A.b7(y.N),C.R)}}
B.Xn.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.X()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXl(B.c05(),B.c05())
o.d!==$&&A.aI()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4U(new A.cW(n,n,y.g),new A.cW(n,n,y.n))
o.e!==$&&A.aI()
o.e=v
x.ch=new B.b9z(o)
o.fx=!0
u=new B.a8E()
o.fr!==$&&A.aI()
o.fr=u
t=w.x
if(t!=null){s=$.js()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.js()
s=o.r
r=w.e
p=w.d
t.bfX(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.T9()
return}if(x.f)u.rY("assets/audio/tonalite-appel.wav")
o.qR()},
n(){var x=this,w=x.cx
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
w.e2()
if(x.fx)w.hj()
w=$.js()
if(!(w.r&&w.a===x.r&&!x.y)){B.bMS()
w=x.d
w===$&&A.c()
w.hj()
w=x.e
w===$&&A.c()
w.L6()}x.a7()},
T9(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$T9=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aZ()
s.w=o.gMC()
o=$.js()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aM(o,0,!1).eK(n)}B.c4P(s.r)
u=4
s.a.toString
o=$.aZ()
x=7
return A.b(o.c_("/messagerie/appels/"+s.r+"/signaux"),$async$T9)
case 7:r=e
for(o=J.a5(r),n=s.f;o.t();){q=o.gG(o)
p=B.bSD(q)
n.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lK(A.v("Appel termin\xe9"))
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
n.f=new B.b9l(s)
n.r=new B.b9m(s)
n.w=new B.b9n(s)
s.z=!0
if(o)s.p(new B.b9o())
s.db=A.jN(C.cr,new B.b9p(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bG(n,A.y(n).i("bG<1>")).dd(s.gang())
o=o.w
s.dy=new A.bG(o,A.y(o).i("bG<1>")).dd(new B.b9q())
s.cx=A.jN(C.et,new B.b9r(s))
s.wD()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$T9,w)},
aMC(){var x=this.cy
if(x!=null)x.Z(0)
this.cy=A.dh(C.dG,new B.b8Z(this))},
qR(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qR=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qR)
case 10:r=a0
j=s.r=B.avB(r).a
x=8
break
case 9:i=$.aZ()
x=11
return A.b(i.D2(j.c),$async$qR)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.js()
i.bfF(j)
B.c4P(s.r)
if(s.a.f)i.VR()
q=B.avB(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lK(A.v("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aZ()
s.w=j.gMC()
f="ice"
s.a.toString
j=$.aZ()
p=j.WI()
o=s.HH()
x=12
return A.b(p,$async$qR)
case 12:n=a0
m=B.ccA(n)
x=15
return A.b(o,$async$qR)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b91(s))
x=16
return A.b(A.ir(C.jO,null,y.z),$async$qR)
case 16:if(s.c==null){x=1
break}s.lK(null)
x=1
break
case 14:s.aMC()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vt(A.N(["iceServers",m.a],y.N,y.z),h),$async$qR)
case 17:j.f=new B.b92(s)
j.r=new B.b93(s)
j.w=new B.b94(s)
if(s.c==null){x=1
break}s.p(new B.b95(s))
i.bmz()
s.db=A.jN(C.cr,new B.b96(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bG(i,A.y(i).i("bG<1>")).dd(s.gang())
i=j.w
s.dy=new A.bG(i,A.y(i).i("bG<1>")).dd(new B.b97())
s.a.toString
i=$.aZ()
l=i.b
if(l!=null&&J.ax(l)!==0){s.a.toString
$.aZ()
j.Vi(C.c.tc("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jN(C.et,new B.b98(s))
s.wD()
u=2
x=6
break
case 4:u=3
e=t
k=A.af(e)
if(s.c==null){x=1
break}A.nE().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.axQ(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eP?k.a:s.aWS(f)
j.E(y.q).f.N(A.ac(null,null,null,null,null,C.i,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lK(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qR,w)},
aWS(d){if(d==="ice")return A.v("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.v("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.v("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
HH(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$HH=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a1g(),$async$HH)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.DX(s.a.d==="video"||s.at),$async$HH)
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
return A.h($async$HH,w)},
a1g(){var x=0,w=A.i(y.y),v,u=this
var $async$a1g=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.at3(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a1g,w)},
wD(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wD=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aZ()
x=7
return A.b(p.c_("/messagerie/appels/"+s.r+"/signaux"),$async$wD)
case 7:r=e
for(p=J.a5(r);p.t();){q=p.gG(p)
s.anh(B.bSD(q))}u=2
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
return A.h($async$wD,w)},
anh(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.IB(d)
break
case"reponse":if(!t.a.f)return
v=B.c5F(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.Up(A.N(["sdp",v.a,"type",v.b],y.N,y.z)).bb(0,new B.b9t(t),y.a).fF(new B.b9u(t))
break
case"candidat_ice":u=B.cr1(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.Ui(A.N(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.Cy().bb(0,new B.b9v(t),y.a).fF(new B.b9w(t))
break
case"refuse":t.lK(A.v("Appel refus\xe9"))
break
case"annule":t.lK(A.v("Appel annul\xe9"))
break
case"termine":t.lK(A.v("Appel termin\xe9"))
break}},
IB(d){return this.b3j(d)},
b3j(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IB=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c5F(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rk(),$async$IB)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9i(s))
$.js().at9("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.Cz(A.N(["sdp",o.a,"type",o.b],y.N,y.z)),$async$IB)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.SH()
s.a2i("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lK(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$IB,w)},
SH(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$SH=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Z(0)
t=u.fr
t===$&&A.c()
t.e2()
u.p(new B.b9f(u,!1))
t=$.js()
t.boL()
s=u.Q
t.a94(u.as,s)
B.bUj()
case 1:return A.f(v,w)}})
return A.h($async$SH,w)},
wx(d,e,f){return this.aOc(d,e,f)},
a2i(d,e){return this.wx(d,e,!0)},
aOc(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wx=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aZ()
x=6
return A.b(s.ar9(t.r,e,d),$async$wx)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lK(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wx,w)},
Iq(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Iq=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Z(0)
r=s.fr
r===$&&A.c()
r.e2()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aZ()
x=9
return A.b(q.Lv(r,"termine"),$async$Iq)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMS()
$.js().NJ()
r=s.c
if(r!=null)A.V(r,!1).c9()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Iq,w)},
al2(){var x=this
if(!x.x||x.y)return
$.js().bqi()
x.p(new B.b9g(x))
$.aP.aU$.push(new B.b9h(x))},
lK(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Z(0)
x=v.fr
x===$&&A.c()
x.e2()
x=v.r
if(x.length!==0){v.a.toString
w=$.aZ()
w.Lv(x,"termine").fF(new B.b9s())}if(d!=null&&v.c!=null)v.c.E(y.q).f.N(A.ac(u,u,u,u,u,C.i,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMS()
$.js().NJ()
x=v.c
if(x!=null)A.V(x,!1).c9()},
PV(){var x=0,w=A.i(y.H),v=this,u,t
var $async$PV=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0j(u),$async$PV)
case 2:if(v.c!=null)v.p(new B.b8V(v,u))
$.js().a94(v.as,u)
return A.f(null,w)}})
return A.h($async$PV,w)},
PU(){var x=0,w=A.i(y.H),v=this,u,t
var $async$PU=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.PO(!v.as),$async$PU)
case 2:u=$.js()
t=v.Q
u.a94(v.as,t)
return A.f(null,w)}})
return A.h($async$PU,w)},
PO(d){return this.aHm(d)},
aHm(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$PO=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.F6(d),$async$PO)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.af(o)
A.nE().$1("Appel : haut-parleur impossible : "+A.axQ(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8T(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$PO,w)},
PS(){var x=0,w=A.i(y.H),v=this,u,t
var $async$PS=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0f(u),$async$PS)
case 2:if(v.c!=null)v.p(new B.b8U(v,u))
$.js().bmK(u)
return A.f(null,w)}})
return A.h($async$PS,w)},
FX(){var x=0,w=A.i(y.H),v=this,u
var $async$FX=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.Uz(),$async$FX)
case 2:return A.f(null,w)}})
return A.h($async$FX,w)},
amC(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.js()
if(w.x){u=A.v(v)
x=C.d.aB(w.CW.a,1e6)
return u+" "+(C.c.bX(C.d.k(C.d.aB(x,60)),2,"0")+":"+C.c.bX(C.d.k(C.d.au(x,60)),2,"0"))}if(w.z)return w.a.f?A.v("\xc7a sonne\u2026"):A.v(v)
return A.v("Connexion\u2026")},
PW(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$PW=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.v("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.E(y.q).f.N(A.ac(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.JC(),$async$PW)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.v("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.E(y.q).f.N(A.ac(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8Y(u))
$.js().at9("video")
u.a2i("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$PW,w)},
FF(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$FF=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Pe(),$async$FF)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cy(s)?A.v("Statistiques indisponibles pour cet appel."):B.c4Z(s)
t=u.c
t.toString
x=4
return A.b(A.c7(null,null,!0,null,new B.b8S(r),t,null,!0,y.H),$async$FF)
case 4:case 1:return A.f(v,w)}})
return A.h($async$FF,w)},
G_(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$G_=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.BX(),$async$G_)
case 5:if(u.c!=null)u.p(new B.b8W())
x=1
break
case 4:x=6
return A.b(t.yN(),$async$G_)
case 6:if(!e){t=u.c
if(t!=null){s=A.v("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.E(y.q).f.N(A.ac(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8X())
case 1:return A.f(v,w)}})
return A.h($async$G_,w)},
aZE(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aag,u,new B.b9a(v),!1,u,u,u,u,u,A.k(A.v("Basculer"),u,u,u,u,u,C.d2,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.c3(x?D.a7x:D.a7t,C.f,u,u)
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b9b(v),!1,u,u,u,u,u,A.k(x?A.v("Arr\xeater le partage"):A.v("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(v.x){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aad,u,new B.b9c(v),!1,u,u,u,u,u,A.k(A.v("Statistiques"),u,u,u,u,u,C.d2,u,u,u),u,u))
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aa4,u,new B.b9d(v),!1,u,u,u,u,u,A.k(A.v("R\xe9duire"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.f1(D.pY,new B.b9e(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qC(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eg(p,B.bSu(o.e,!1,D.Op),C.r,!1,p,q.gae7(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aM)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cA(A.Q(A.a([new B.Lf(x,v,u,56,p),C.K,B.c3U(x,22),C.p,A.k(q.amC(),p,p,p,p,p,D.vJ,p,p,p)],y.p),C.m,C.h,C.H),p,p)}o=A.a([A.aaD(0,x),A.fW(p,A.pw(A.a7(12),B.bSu(o.d,!0,D.Op),C.bm),160,p,p,16,16,110),A.fW(p,new A.aw(36,36,A.aX(!1,D.aaf,C.j,p,C.n,p,p,p,p,q.gae7(),p,A.cY(C.a0F,p,p,p,p,C.M,C.dm,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fW(p,new B.Wr(q.gal1(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fW(24,B.c29(q.ay,!0,v,x,q.gaea(),q.gae6(),q.gae8(),q.gae9(),q.gajS(),q.gakH(),!0),p,p,0,0,p,p))
o=A.f_(C.bv,o,C.i,C.bk,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fW(p,A.tl(B.bSu(o.e,!1,D.un),0),1,p,0,p,0,1))
if(q.x)v.push(A.fW(p,new B.Wr(q.gal1(),p),p,p,16,p,16,p))
o=B.c3U(q.a.e,24)
u=A.k(q.amC(),p,p,p,p,p,D.vJ,C.ak,p,p)
t=q.a
s=t.e
t=t.r
t=A.ay(A.cA(new B.Lf(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.Q(A.a([C.K,o,C.p,new A.a_(C.mk,u,p),t,B.c29(q.ay,!1,r,s,q.gaea(),q.gae6(),q.gae8(),q.gae9(),q.gajS(),q.gakH(),q.x),C.K],x),C.m,C.h,C.k))
v=A.f_(C.bv,v,C.i,C.bk,p)
o=v}return A.aRr(w,A.dP(p,C.l,A.fL(!0,o,C.M,!0),p,p,p),new B.b9x(q),y.K)}}
B.ahi.prototype={
v(d){var x,w,v=this,u=null,t=A.a7(28),s=A.ay(new B.xO(C.rg,v.e,A.v("Haut-parleur"),v.x,u,u),1),r=v.f?D.a7A:D.a7B,q=A.v("Appel vid\xe9o")
r=A.ay(new B.xO(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a7m:D.a7l
w=y.p
q=A.ao(A.a([s,r,A.ay(new B.xO(x,q,A.v("Muet"),v.w,u,u),1)],w),C.m,C.h,C.k)
x=A.v("Plus")
return A.ah(u,A.Q(A.a([q,C.K,A.ao(A.a([A.ay(new B.xO(C.B3,!1,x,v.r?v.Q:u,u,u),1),A.ay(new B.xO(D.AX,!1,A.v("Terminer"),v.as,C.ep,u),1),D.a5H],w),C.m,C.h,C.k)],w),C.m,C.h,C.H),C.j,u,u,new A.at(D.pY,u,u,t,u,u,C.B),u,u,u,C.qI,D.a5m,u,u,u)}}
B.Wr.prototype={
v(d){var x=null
return A.Q(A.a([new A.aw(48,48,A.aX(!1,D.aa3,C.j,x,C.n,x,x,x,x,this.c,x,A.cY(C.lR,x,x,x,x,C.M,C.dm,x)),x),C.a2,A.k(A.v("R\xe9duire"),x,x,x,x,x,C.Qj,x,x,x)],y.p),C.m,C.h,C.H)}}
B.xO.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lR
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cY(s,t,t,t,t,C.M,C.dm,t)
return A.tl(A.Q(A.a([new A.aw(72,72,A.aX(!1,A.c3(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.p,A.k(u.e,t,t,t,t,t,D.aLR,C.ak,t,t)],y.p),C.m,C.h,C.H),w)}}
B.Lf.prototype={
O(){return new B.alU(null,null)}}
B.alU.prototype={
U(){var x,w=this
w.X()
x=A.bZ(null,A.cr(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.ZM(0,!0)
w.d!==$&&A.aI()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cr(0,0,x?1100:2400,0)
w.ZM(0,!0)}},
n(){var x=this.d
x===$&&A.c()
x.n()
this.aEm()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mt(v,x,v,t):A.mt(C.t,v,A.k(B.c5d(u.c),v,v,v,v,v,A.bC(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.aw(r,r,A.ih(q,new B.bBr(w,s),u),v)}}
B.a2a.prototype={
n(){var x=this,w=x.bg$
if(w!=null)w.R(0,x.gf3())
x.bg$=null
x.a7()},
bI(){this.cC()
this.ct()
this.f4()}}
B.aXl.prototype={
DX(d){return this.bos(d)},
bos(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$DX=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jh(0),$async$DX)
case 3:$.atA()
s=y.N
r=A.N(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.N(["facingMode","user","width",A.N(["ideal",640],s,q),"height",A.N(["ideal",480],s,q),"frameRate",A.N(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.QL().zk(0,A.N(["audio",r,"video",q],s,y.z)),$async$DX)
case 4:p=f
u.b=p
t.szy(0,p)
case 1:return A.f(v,w)}})
return A.h($async$DX,w)},
vt(d,e){return this.bpg(d,e)},
bpg(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vt=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jh(0),$async$vt)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.DX(e),$async$vt)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.atA().a70(d,A.B(y.N,y.z)),$async$vt)
case 6:t=v.a=g
s=u.EW(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.Uf(0,p,u),$async$vt)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.b(v.B2(),$async$vt)
case 11:t.e=new B.aXn(v)
t.Q=new B.aXo(v)
t.d=new B.aXp(v)
return A.f(null,w)}})
return A.h($async$vt,w)},
aMq(d){var x,w,v,u=this
u.c=d
x=d.qC(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szy(0,d)
u.FS()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szy(0,d)
v=u.r
if(v!=null)v.$0()}}},
FS(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FS=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.On(0)
if(m==null)m=C.V
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aPi(n,s),$async$FS)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.af(l)
A.nE().$1("Appel : volume distant impossible : "+A.axQ(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$FS,w)},
B2(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$B2=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.N(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.ci4(o)
m=B.ci3(o)
B.ci2(o)
r=new B.aSm(m)
q=r.d
if(q==null||J.ax(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.Fa(r),$async$B2)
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
return A.h($async$B2,w)},
Cy(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Cy=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.aa("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Vu(0),$async$Cy)
case 3:t=e
x=4
return A.b(s.F8(0,t),$async$Cy)
case 4:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Cy,w)},
Cz(d){return this.bf5(d)},
bf5(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Cz=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.aa("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Fb(0,new B.C7(d.h(0,"sdp"),d.h(0,"type"))),$async$Cz)
case 3:x=4
return A.b(s.Vr(0),$async$Cz)
case 4:t=f
x=5
return A.b(s.F8(0,t),$async$Cz)
case 5:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Cz,w)},
Up(d){return this.baQ(d)},
baQ(d){var x=0,w=A.i(y.H),v=this,u
var $async$Up=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.aa("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.Fb(0,new B.C7(d.h(0,"sdp"),d.h(0,"type"))),$async$Up)
case 2:return A.f(null,w)}})
return A.h($async$Up,w)},
Ui(d){return this.bav(d)},
bav(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$Ui=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.U9(new B.Ii(A.a1(d.h(0,"candidate")),A.a1(d.h(0,"sdpMid")),A.dK(d.h(0,"sdpMLineIndex")))),$async$Ui)
case 3:case 1:return A.f(v,w)}})
return A.h($async$Ui,w)},
a0j(d){return this.ayE(d)},
ayE(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a0j=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.On(0)
if(r==null)r=C.V
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].sl2(0,t)
return A.f(null,w)}})
return A.h($async$a0j,w)},
F6(d){return this.ayt(d)},
ayt(d){var x=0,w=A.i(y.H),v=this
var $async$F6=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a9u(d),$async$F6)
case 2:v.CW=d
x=3
return A.b(v.FS(),$async$F6)
case 3:return A.f(null,w)}})
return A.h($async$F6,w)},
a0f(d){return this.ayl(d)},
ayl(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a0f=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qC(0)
if(s==null)s=C.V
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].sl2(0,d)
return A.f(null,w)}})
return A.h($async$a0f,w)},
Uz(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Uz=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qC(0)
if(s==null)s=D.E8
if(s.length===0){x=1
break}x=3
return A.b(B.bRy(C.b.gS(s)),$async$Uz)
case 3:case 1:return A.f(v,w)}})
return A.h($async$Uz,w)},
rk(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rk=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qC(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atA()
m=y.N
l=y.S
x=7
return A.b(new B.QL().zk(0,A.N(["audio",!1,"video",A.N(["facingMode","user","width",A.N(["ideal",640],m,l),"height",A.N(["ideal",480],m,l),"frameRate",A.N(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rk)
case 7:r=a2
q=J.bWl(r)
if(J.ax(q)===0){v=!1
x=1
break}p=J.h3(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dk(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cL(m,y.H),$async$rk)
case 8:s.d.szy(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.caa(e,p,m),$async$rk)
case 9:o=a2
s.as=o
x=10
return A.b(s.B2(),$async$rk)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bWk(m)
if(m==null)m=C.V
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3g(n)
if(!i.b(g)){f=new A.as($.aA,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rk)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.H)(m),++h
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
return A.h($async$rk,w)},
JC(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$JC=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rk(),$async$JC)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.Cy(),$async$JC)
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
return A.h($async$JC,w)},
yN(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yN=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bM()===C.aF){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atA()
x=7
return A.b(new B.QL().EK(A.N(["video",!0,"audio",!1],y.N,y.z)),$async$yN)
case 7:q=a3
p=J.bWl(q)
if(J.ax(p)===0){v=!1
x=1
break}o=J.h3(p)
l=s.b
k=l==null?null:l.qC(0)
n=k==null?D.E8:k
s.ax=J.ax(n)!==0?J.h3(n):null
x=8
return A.b(r.ZN(o),$async$yN)
case 8:s.at=q
s.ay=!0
s.d.szy(0,q)
x=9
return A.b(s.B2(),$async$yN)
case 9:o.c=new B.aXm(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bWk(l)
if(l==null)l=C.V
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3g(m)
if(!g.b(e)){d=new A.as($.aA,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$yN)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.H)(l),++f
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
return A.h($async$yN,w)},
BX(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BX=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.ZN(q),$async$BX)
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
o=o==null?null:o.EW(0)
if(o==null)o=C.V
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3g(p)
if(!k.b(i)){h=new A.as($.aA,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$BX)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.H)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.szy(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$BX,w)},
Pe(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Pe=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aB
x=1
break}u=4
x=7
return A.b(J.cay(o),$async$Pe)
case 7:r=e
q=B.cuH(r,s.Q)
s.Q=q
A.nE().$1("Appel : statistiques : "+B.c4Z(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aB
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Pe,w)},
hj(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hj=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EW(0)
if(p==null)p=C.V
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3g(r)
if(!m.b(k)){j=new A.as($.aA,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$hj)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.H)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.b(B.a9u(!1),$async$hj)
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
p=p==null?null:p.aq(0)
x=20
return A.b(y.x.b(p)?p:A.cL(p,y.H),$async$hj)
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
p=p==null?null:p.EW(0)
if(p==null)p=C.V
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3g(q)
if(!m.b(k)){j=new A.as($.aA,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$hj)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.H)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.b(s.d.n(),$async$hj)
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
return A.b(s.e.n(),$async$hj)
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
return A.h($async$hj,w)}}
B.a4U.prototype={
gbdd(){return this.b!=null&&!this.e},
Vi(d,e){return this.bde(d,e)},
bde(d,e){var x=0,w=A.i(y.H),v=this
var $async$Vi=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.FQ(),$async$Vi)
case 2:return A.f(null,w)}})
return A.h($async$Vi,w)},
FQ(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$FQ=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ax(r)===0){x=1
break}u=4
q=B.caZ(B.bQD(A.cc(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$FQ)
case 7:s.f=0
p=s.y
if(p!=null&&J.ax(p)!==0)try{o=y.N
q.gke().a.D(0,C.a0.f7(A.N(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cI(o,A.y(o).i("cI<1>")).bf(s.gb2x(),!0,s.gb0S(),new B.ayQ(s))
u=2
x=6
break
case 4:u=3
m=t
s.a44()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$FQ,w)},
b2y(d){var x,w,v,u
try{x=C.a0.d2(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bSD(w))}catch(u){}},
a44(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.alb[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dh(A.cr(0,0,0,x),new B.ayR(w))},
L6(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$L6=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.b(y.x.b(s)?s:A.cL(s,y.H),$async$L6)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gke().aq(0)
x=7
return A.b(y._.b(s)?s:A.cL(s,y.z),$async$L6)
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
return A.h($async$L6,w)}}
B.a8E.prototype={
rY(d){return this.blH(d)},
blH(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$rY=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.N1():r).aQ(0),$async$rY)
case 6:x=7
return A.b(t.a.abH(d),$async$rY)
case 7:x=8
return A.b(t.a.iJ(C.Jy),$async$rY)
case 8:x=9
return A.b(t.a.i3(1),$async$rY)
case 9:x=10
return A.b(t.a.e_(0),$async$rY)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.af(p)
A.nE().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$rY,w)},
e2(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$e2=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aQ(0)
x=6
return A.b(y.x.b(s)?s:A.cL(s,y.H),$async$e2)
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
return A.h($async$e2,w)},
hj(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$hj=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.n()
x=6
return A.b(y.x.b(s)?s:A.cL(s,y.H),$async$hj)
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
return A.h($async$hj,w)}}
B.aSb.prototype={
a70(d,e){return this.beI(d,e)},
beI(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a70=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.N(["mandatory",A.B(r,r),"optional",A.a([A.N(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iu(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bE(t)))
t=J.o(s)
v=B.ci1(C.dk.goL().bm(new A.eS(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a70,w)}}
B.og.prototype={
On(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a2(w).i("d_<1,ap>"))
J.fw(w,new B.aNs(x))
return x},
qC(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a2(w).i("d_<1,ap>"))
J.fw(w,new B.aNt(x))
return x},
EW(d){var x=A.G(this.On(0),!0,y.G)
C.b.B(x,this.qC(0))
return x}}
B.a9a.prototype={
aFC(d){var x=this,w=x.d
w.addEventListener("ended",A.bD(new B.aNp(x)))
w.addEventListener("mute",A.bD(new B.aNq(x)))
w.addEventListener("unmute",A.bD(new B.aNr(x)))},
sl2(d,e){this.d.enabled=e},
Uq(d,e){return this.baT(0,e)},
baT(d,e){var x=0,w=A.i(y.H),v=this
var $async$Uq=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.di(v.d.applyConstraints(y.m.a(A.bE(e))),y.X),$async$Uq)
case 2:return A.f(null,w)}})
return A.h($async$Uq,w)},
aQ(d){var x=0,w=A.i(y.H),v=this
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.QL.prototype={
zk(d,e){return this.axw(0,e)},
axw(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zk=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.ctc())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.ig(e.h(0,"video"),"facingMode")
e.cb(0,"video",new B.aNe())
e.cb(0,"audio",new B.aNf())}catch(a0){A.pf("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fJ(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fw(s,new B.aNg(r))
J.ig(e.h(0,"audio"),"optional")
J.nG(e.h(0,"audio"),r)}}catch(a0){q=A.af(a0)
p=A.b9(a0)
A.pf("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bE(e)
x=10
return A.b(A.di(o.getUserMedia(h.a(n)),h),$async$zk)
case 10:m=a2
v=new B.og(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.di(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zk)
case 11:l=a2
v=new B.og(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.af(f)
i=J.o(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$zk,w)},
EK(d){return this.awT(d)},
awT(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$EK=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bE(d)
n=y.m
x=10
return A.b(A.di(s.getDisplayMedia(n.a(r)),n),$async$EK)
case 10:q=f
v=new B.og(q,"local")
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
return A.b(A.di(n.getUserMedia({video:m,audio:l}),y.m),$async$EK)
case 11:p=f
v=new B.og(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.af(j)
n=J.o(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$EK,w)}}
B.abf.prototype={
aFM(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bD(new B.aSd(x)))
w.addEventListener("icecandidate",A.bD(new B.aSe(x)))
w.addEventListener("iceconnectionstatechange",A.bD(new B.aSf(x)))
w.onicegatheringstatechange=A.bD(new B.aSg(x))
w.addEventListener("signalingstatechange",A.bD(new B.aSh(x)))
if(!$.bV5())w.addEventListener("connectionstatechange",A.bD(new B.aSi(x)))
w.addEventListener("negotiationneeded",A.bD(new B.aSj(x)))
w.addEventListener("track",A.bD(new B.aSk(x)))},
Vu(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$Vu=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.di(s.createOffer(y.m.a(A.bE(A.B(y.N,y.z)))),y.A),$async$Vu)
case 3:t=f
v=new B.C7(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Vu,w)},
Vr(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$Vr=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.di(s.createAnswer(y.m.a(A.bE(A.B(y.N,y.z)))),y.A),$async$Vr)
case 3:t=f
v=new B.C7(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Vr,w)},
F8(d,e){return this.ayy(0,e)},
ayy(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$F8=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.di(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$F8)
case 2:return A.f(null,w)}})
return A.h($async$F8,w)},
Fb(d,e){return this.ayP(0,e)},
ayP(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fb=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.di(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fb)
case 2:return A.f(null,w)}})
return A.h($async$Fb,w)},
U9(d){return this.ba3(d)},
ba3(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$U9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.di(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$U9)
case 2:return A.f(null,w)}})
return A.h($async$U9,w)},
OA(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$OA=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.di(r.getStats(),y.m),$async$OA)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2u(new B.aSl(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$OA,w)},
aq(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$aq=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dk(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aq,w)},
Uf(d,e,f){return this.baq(0,e,f)},
baq(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$Uf=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.abh(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Uf,w)}}
B.abh.prototype={
ZN(d){return this.bqK(d)},
bqK(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$ZN=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.af(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$ZN,w)},
Fa(d){return this.ayG(d)},
ayG(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Fa=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a2(o).i("ae<1,al<m,@>>")
n=A.bE(A.G(new A.ae(o,new B.aSq(),n),!0,n.i("av.E")))
o=n==null?A.bE([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.di(p.setParameters(r),y.X),$async$Fa)
case 7:x=8
return A.b(A.dk(!0,y.y),$async$Fa)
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
throw A.j("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fa,w)}}
B.bSt.prototype={
aQ(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.af(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.SH.prototype={
satm(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Df()
if(x!=null)x.style.objectFit=e},
anp(){var x=this,w=x.Df(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aqg(u,x.z!=null,0,t))},
szy(d,e){var x,w,v,u,t=this
if(e==null){x=t.Df()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qC(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.d_(x,A.a2(x).i("d_<1,ap>")))
for(;x.t();){w=x.gG(x)
t.x.addTrack(w)}}if(e.On(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.d_(x,A.a2(x).i("d_<1,ap>")))
for(;x.t();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aO7()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Df()
if(u!=null){u.srcObject=t.x
x=t.Df()
x.toString
t.adQ(x)}t.sl(0,t.a.bdI(t.z!=null))},
aO7(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Df(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
n(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$n=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Z(0)
q=u.Df()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eA()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$n,w)},
jh(d){var x=0,w=A.i(y.H),v=this
var $async$jh=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.Mp()
$.r5().vy("RTCVideoRenderer-"+v.Q,new B.aSw(v),!0)
return A.f(null,w)}})
return A.h($async$jh,w)},
adQ(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SJ.prototype={
O(){return new B.SK()}}
B.SK.prototype={
U(){var x,w,v=this
v.X()
v.a.c.a9(0,v.gaYr())
x=v.a
w=x.c
w.as=x.e
w.satm(0,x.d===D.un?"contain":"cover")},
aYs(){if(this.c!=null)this.p(new B.aSx())},
n(){if(this.c!=null)this.a7()},
aY(d){var x,w
this.ba(d)
A.dh(A.cr(0,0,10,0),new B.aSz(this))
x=this.a
w=x.c
w.satm(0,x.d===D.un?"contain":"cover")},
v(d){return new A.mR(new B.aSy(this),null)}}
B.a7l.prototype={
aFk(d,e,f,g){var x=this,w=$.aA
x.a!==$&&A.aI()
x.a=new B.Y2(d,x,new A.b6(new A.as(w,y.c),y.u),e)
if(f.a.giD())f.a=new B.Uh(g.i("@<0>").aR(g).i("Uh<1,2>")).hN(f.a)
w=A.hH(null,new B.aGw(f,x),null,!0,g)
x.b!==$&&A.aI()
x.b=w},
ajJ(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.c()
w.aq(0)}}
B.Y2.prototype={
D(d,e){if(this.e)throw A.j(A.aa("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dL(d,e){if(this.e)throw A.j(A.aa("Cannot add event after closing."))
if(this.d)return
this.aQL(d,e)},
fW(d){return this.dL(d,null)},
aQL(d,e){var x=this
if(x.w){x.a.a.dL(d,e)
return}x.c.jK(d,e)
x.ajK()
x.b.ajJ()
x.a.a.aq(0).fF(new B.bcF())},
aq(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajJ()
x.c.cV(0,x.a.a.aq(0))}return x.c.a},
ajK(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dc(0)
return},
$ied:1}
B.adO.prototype={}
B.adP.prototype={}
B.yN.prototype={
af4(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.Fs(d,e))
x.aq(0)},
abG(d){var x
if((this.b.b&4)!==0)throw A.j(B.bT6())
x=A.bE(d)
x.toString
this.a.send(x)},
xK(d,e,f){return this.bcS(0,e,f)},
bcS(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xK=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bT6())
u.aq(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xK,w)},
$ibT5:1}
B.uc.prototype={}
B.Jv.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Jv&&e.a===this.a},
gC(d){return C.c.gC(this.a)}}
B.F1.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F1&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gC(d){return A.fX(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fs.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Fs&&e.a===this.a&&e.b===this.b},
gC(d){return A.fX([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JZ.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$iby:1}
B.JY.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auc.prototype={
gke(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aQ()
v=w.w=new B.ar1(w,x)}return v},
aF4(d){d.ip(0,new B.aug(this),new B.auh(this),y.a)}}
B.ar1.prototype={
aq(d){var x=this.b
x.e=x.d=null
return this.aAD(0)}}
B.afj.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$iby:1}
B.wY.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SD.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wW.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.n9.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abi.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wX.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aSa.prototype={}
B.QM.prototype={}
B.Hj.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNc.prototype={}
B.Ii.prototype={}
B.SE.prototype={}
B.bSs.prototype={}
B.abg.prototype={}
B.Ij.prototype={}
B.Ih.prototype={}
B.aSm.prototype={}
B.SF.prototype={}
B.aSr.prototype={}
B.C7.prototype={}
B.UG.prototype={}
B.SG.prototype={}
B.SI.prototype={
aqg(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SI(x,w,v)},
bdI(d){return this.aqg(null,d,null,null)},
k(d){var x=this
return A.Z(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["an<~>()","~()","~(J2)","bn(Ii)","bn(SG)","bn(n9)","~(@)","og(@)","Ih(ap)","al<m,@>(Ij)","bn(bT5)","~(uc)"])
B.aYw.prototype={
$0(){return J.cad(this.a.bc())},
$S:1}
B.aYx.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.af(v)
if(y.i.b(u)){x=u
w=A.b9(v)
this.b.dL(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bNw.prototype={
$1(d){var x,w,v,u=$.aZ().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a0.f7(A.N(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:16}
B.bNv.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avC.prototype={
$1(d){if(d==null)return null
return A.bI(J.o(d))},
$S:144}
B.b9z.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9y())},
$S:0}
B.b9y.prototype={
$0(){},
$S:0}
B.b9l.prototype={
$1(d){this.a.wx("candidat_ice",d,!1)},
$S:113}
B.b9m.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9k(x))},
$S:0}
B.b9k.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9n.prototype={
$0(){this.a.lK(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9o.prototype={
$0(){},
$S:0}
B.b9p.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9j(x,w))},
$S:41}
B.b9j.prototype={
$0(){return this.a.CW=new A.aM(Date.now(),0,!1).eK(this.b)},
$S:0}
B.b9q.prototype={
$1(d){},
$S:202}
B.b9r.prototype={
$1(d){this.a.wD()},
$S:41}
B.b8Z.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wx("annule",C.aB,!1)
x.lK(A.v("Pas de r\xe9ponse"))}},
$S:0}
B.b91.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.v("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.v("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b92.prototype={
$1(d){this.a.wx("candidat_ice",d,!1)},
$S:113}
B.b93.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b90(x))},
$S:0}
B.b90.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b94.prototype={
$0(){this.a.lK(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b95.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b96.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9_(x,w))},
$S:41}
B.b9_.prototype={
$0(){return this.a.CW=new A.aM(Date.now(),0,!1).eK(this.b)},
$S:0}
B.b97.prototype={
$1(d){},
$S:202}
B.b98.prototype={
$1(d){this.a.wD()},
$S:41}
B.b9t.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.SH()},
$S:33}
B.b9u.prototype={
$1(d){this.a.lK(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.b9v.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a2i("offre",d)},
$S:1086}
B.b9w.prototype={
$1(d){this.a.lK(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.b9i.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9f.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aM(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b9g.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9h.prototype={
$1(d){var x=this.a.c
if(x!=null)A.V(x,!1).c9()},
$S:6}
B.b9s.prototype={
$1(d){return A.B(y.N,y.z)},
$S:185}
B.b8V.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8T.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b8U.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8Y.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8S.prototype={
$1(d){var x=null,w=A.k(A.v("Statistiques de l\u2019appel"),x,x,x,x,x,C.d2,x,x,x),v=this.a,u=A.eb(A.k(v,x,x,x,x,x,C.d2,x,x,x),x,C.r,x,x,C.x)
return A.cd(A.a([A.aY(!1,A.k(A.v("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8Q(d),x,x),A.aY(!1,A.k(A.v("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8R(v,d),x,x)],y.p),D.pY,u,x,w)},
$S:8}
B.b8Q.prototype={
$0(){return A.V(this.a,!1).c9()},
$S:0}
B.b8R.prototype={
$0(){var x,w,v=null
A.yY(new A.rp(this.a))
x=this.b
A.V(x,!1).c9()
w=A.v("Statistiques copi\xe9es.")
x.E(y.q).f.N(A.ac(v,v,v,v,v,C.i,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8W.prototype={
$0(){},
$S:0}
B.b8X.prototype={
$0(){},
$S:0}
B.b9a.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).c9()
x.FX()},
$S:0}
B.b9b.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).c9()
x.G_()},
$S:0}
B.b9c.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).c9()
x.FF()},
$S:0}
B.b9d.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).Ye().bb(0,new B.b99(x),y.H)},
$S:0}
B.b99.prototype={
$1(d){return this.a.al2()},
$S:11}
B.b9e.prototype={
$1(d){return A.fL(!0,A.Q(this.a,C.m,C.h,C.H),C.M,!0)},
$S:267}
B.b9x.prototype={
$2(d,e){if(!d)this.a.Iq()},
$S:228}
B.bBr.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c1w(A.ah(u,u,C.j,u,u,new A.at(u,u,A.dd(C.t.bH(t*(1-s)),3),u,u,u,C.bw),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ah(u,u,C.j,u,u,new A.at(u,u,A.dd(C.t,2),u,u,u,C.bw),u,w,u,u,u,u,u,w)
e.toString
return A.f_(C.U,A.a([s,w,e],y.p),C.i,C.bk,u)},
$S:1087}
B.bNW.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1088}
B.aXn.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.N(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXo.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aMq(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXp.prototype={
$1(d){var x
if(d===D.Od){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXm.prototype={
$0(){var x=this.a
if(x.ay){x.BX()
x=x.ch
if(x!=null)x.$0()}},
$S:21}
B.ayQ.prototype={
$1(d){return this.a.a44()},
$S:19}
B.ayR.prototype={
$0(){var x=this.a
if(!x.e)x.FQ()},
$S:0}
B.bOo.prototype={
$1(d){return d.length!==0},
$S:12}
B.aNs.prototype={
$1(d){return this.a.push(B.bRU(d))},
$S:19}
B.aNt.prototype={
$1(d){return this.a.push(B.bRU(d))},
$S:19}
B.aNp.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:24}
B.aNq.prototype={
$1(d){},
$S:24}
B.aNr.prototype={
$1(d){},
$S:24}
B.aNe.prototype={
$0(){return!1},
$S:49}
B.aNf.prototype={
$0(){return!1},
$S:49}
B.aNg.prototype={
$1(d){J.fw(d,new B.aNd(this.a))},
$S:113}
B.aNd.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.aSd.prototype={
$1(d){},
$S:24}
B.aSe.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ii(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:24}
B.aSf.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.csN(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bV5())switch(w.cx.a){case 0:w.cy=D.Oi
break
case 1:w.cy=D.Oj
break
case 3:w.cy=D.Ok
break
case 5:w.cy=D.Og
break
case 6:w.cy=D.Oh
break
case 7:w.cy=D.ul
break
default:break}},
$S:31}
B.aSg.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.csO(w.iceGatheringState)},
$S:31}
B.aSh.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cuX(w.signalingState)},
$S:31}
B.aSi.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cuw(w.connectionState)},
$S:31}
B.aSj.prototype={
$1(d){},
$S:31}
B.aSk.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bRU(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a2(w).i("d_<1,ap>"))
v=J.cF(w,new B.aSc(v),y.h)
u.$1(new B.SG(A.G(v,!0,v.$ti.i("av.E")),x))}},
$S:24}
B.aSc.prototype={
$1(d){return new B.og(d,this.a.as)},
$S:z+7}
B.aSl.prototype={
$2(d,e){var x,w,v=y.M.a(A.Eq(d)),u=A.B(y.N,y.z)
for(x=v.gel(v),x=x.ga1(x);x.t();){w=x.gG(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.UG(d.type,u))},
$S:1089}
B.aSp.prototype={
$1(d){var x="id",w=y.f.a(A.Eq(d)),v=J.d4(w)
if(v.ai(w,x))v.j(w,x,C.e.u(A.iG(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.Ih()},
$S:z+8}
B.aSo.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Eq(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.b8(j)
x=d.maxFramerate
x=x==null?o:A.b8(x)
w=d.minBitrate
w=w==null?o:A.b8(w)
v=d.numTemporalLayers
v=v==null?o:A.b8(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.b8(t)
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
k=B.c62(p.h(0,"priority"))
l=k==null?D.um:k
this.a.push(new B.Ij(q,r,s,u,t,v,w,x,j,l,B.c62(p.h(0,"networkPriority"))))},
$S:19}
B.aSn.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.b8(v)
u=d.parameters
u=u==null?s:A.Eq(u)
t=y.z
t=A.N(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abg())},
$S:19}
B.aSq.prototype={
$1(d){var x,w,v=A.B(y.N,y.z)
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
x=$.ca1()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bOw.prototype={
$1(d){return J.jt(self.window.navigator.userAgent,A.bO(d,!1,!1))},
$S:12}
B.aSw.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].Z(0)
C.b.ad(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.adQ(t)
v=y.bU.c
w.push(A.hu(t,"canplay",new B.aSs(x),!1,v))
w.push(A.hu(t,"resize",new B.aSt(x),!1,v))
w.push(A.hu(t,"error",new B.aSu(t),!1,v))
w.push(A.hu(t,"ended",new B.aSv(),!1,v))
return t},
$S:145}
B.aSs.prototype={
$1(d){this.a.anp()},
$S:19}
B.aSt.prototype={
$1(d){this.a.anp()},
$S:19}
B.aSu.prototype={
$1(d){var x,w,v=this.a.error
A.pf("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.JC.h(0,A.aj(v,"code"))
x.toString
w=!J.p(A.aj(v,"message"),"")?A.aj(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.n2(x,C.JB.h(0,A.aj(v,"code")),w,null))},
$S:16}
B.aSv.prototype={
$1(d){},
$S:19}
B.aSx.prototype={
$0(){},
$S:0}
B.aSz.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSy.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHk("RTCVideoRenderer-"+w.Q)
else w=A.ah(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.cA(A.ah(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1090}
B.aGw.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.hY(w.gkY(w),new B.aGv(v),w.grj())},
$S:0}
B.aGv.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.ajK()
x=x.b
x===$&&A.c()
x.aq(0)},
$S:0}
B.bcF.prototype={
$1(d){},
$S:18}
B.axJ.prototype={
$1(d){this.a.cV(0,this.b)},
$S:24}
B.axK.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hC(new B.JZ("Failed to connect WebSocket"))
else this.b.af4(1006,"error")},
$S:24}
B.axL.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cq("data")
if(typeof x==="string")w.b=new B.Jv(A.bh(x))
else if(typeof x==="object"&&A.bZB(y.m.a(x),"ArrayBuffer"))w.b=new B.F1(A.Ht(y.R.a(x),0,null))
else throw A.j(A.aa("unexpected message type: "+J.az(x).k(0)))
v.D(0,w.bc())},
$S:16}
B.axM.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cV(0,this.b)
this.b.af4(d.code,d.reason)},
$S:24}
B.aug.prototype={
$1(d){var x=d.b,w=this.a
new A.cI(x,A.y(x).i("cI<1>")).dd(new B.aud(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cI(x,A.y(x).i("cI<1>")).bm0(new B.aue(d),new B.auf(w,d))
w.f.dc(0)},
$S:z+10}
B.aud.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jv
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,w)
break $label0$0}x=d instanceof B.F1
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,v)
break $label0$0}if(d instanceof B.Fs){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.aq(0)}}},
$S:z+11}
B.aue.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ar(B.bT6())
s=A.bE(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abG(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abG(new Uint8Array(A.bu(u)))
break $label1$1}t=A.aV("Cannot send "+J.az(d).k(0))
throw A.j(t)}}catch(r){if(!(A.af(r) instanceof B.JY))throw r}},
$S:14}
B.auf.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xK(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.af(q) instanceof B.JY))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.auh.prototype={
$1(d){var x,w=d instanceof A.Vm?d:new B.afj(J.o(d)),v=this.a
v.f.hC(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.fW(w)
v=v.a
v===$&&A.c()
v.aq(0)},
$S:31};(function aliases(){var x=B.G3.prototype
x.aAD=x.aq
x=B.a2a.prototype
x.aEm=x.n})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xn.prototype,"gang","anh",2)
w(v,"gakH","Iq",0)
w(v,"gal1","al2",1)
w(v,"gae9","PV",0)
w(v,"gae8","PU",0)
w(v,"gae6","PS",0)
w(v,"gae7","FX",0)
w(v,"gaea","PW",0)
w(v,"gajS","aZE",1)
x(v=B.a4U.prototype,"gb2x","b2y",6)
w(v,"gb0S","a44",1)
w(B.SH.prototype,"gdY","n",0)
w(B.SK.prototype,"gaYr","aYs",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.W,[B.G3,B.avA,B.J2,B.a5d,B.aXl,B.a4U,B.a8E,B.aSa,B.QM,B.Hj,B.aNc,B.SE,B.SF,B.aSr,B.adP,B.Y2,B.adO,B.yN,B.uc,B.JZ,B.afj,B.Ii,B.bSs,B.abg,B.Ij,B.Ih,B.aSm,B.C7,B.UG,B.SG,B.SI])
v(B.Uh,A.fA)
w(A.yZ,[B.aYw,B.bNv,B.b9z,B.b9y,B.b9m,B.b9k,B.b9n,B.b9o,B.b9j,B.b8Z,B.b91,B.b93,B.b90,B.b94,B.b95,B.b9_,B.b9i,B.b9f,B.b9g,B.b8V,B.b8T,B.b8U,B.b8Y,B.b8Q,B.b8R,B.b8W,B.b8X,B.b9a,B.b9b,B.b9c,B.b9d,B.aXm,B.ayR,B.aNe,B.aNf,B.aSx,B.aSz,B.aGw,B.aGv,B.auf])
w(A.px,[B.aYx,B.bNw,B.avC,B.b9l,B.b9p,B.b9q,B.b9r,B.b92,B.b96,B.b97,B.b98,B.b9t,B.b9u,B.b9v,B.b9w,B.b9h,B.b9s,B.b8S,B.b99,B.b9e,B.bNW,B.aXn,B.aXo,B.aXp,B.ayQ,B.bOo,B.aNs,B.aNt,B.aNp,B.aNq,B.aNr,B.aNg,B.aSd,B.aSe,B.aSf,B.aSg,B.aSh,B.aSi,B.aSj,B.aSk,B.aSc,B.aSp,B.aSo,B.aSn,B.aSq,B.bOw,B.aSw,B.aSs,B.aSt,B.aSu,B.aSv,B.bcF,B.axJ,B.axK,B.axL,B.axM,B.aug,B.aud,B.aue,B.auh])
w(A.O,[B.vy,B.Lf,B.SJ])
w(A.T,[B.Xn,B.a2a,B.SK])
w(A.NU,[B.b9x,B.bBr,B.aNd,B.aSl,B.aSy])
w(A.a3,[B.ahi,B.Wr,B.xO])
v(B.alU,B.a2a)
v(B.aSb,B.aSa)
v(B.og,B.QM)
v(B.a9a,B.Hj)
v(B.QL,B.aNc)
v(B.abf,B.SE)
v(B.abh,B.SF)
v(B.bSt,B.aSr)
v(B.SH,A.dv)
w(B.adP,[B.a7l,B.auc])
w(B.uc,[B.Jv,B.F1,B.Fs])
v(B.JY,B.JZ)
v(B.ar1,B.G3)
w(A.aiU,[B.wY,B.SD,B.wW,B.n9,B.abi,B.wX])
x(B.a2a,A.eZ)})()
A.aqF(b.typeUniverse,JSON.parse('{"G3":{"ed":["1"]},"Uh":{"fA":["1","2"],"fA.S":"1","fA.T":"2"},"Lf":{"O":[],"l":[]},"vy":{"O":[],"l":[]},"Xn":{"T":["vy"]},"ahi":{"a3":[],"l":[]},"Wr":{"a3":[],"l":[]},"xO":{"a3":[],"l":[]},"alU":{"T":["Lf"]},"og":{"QM":[]},"a9a":{"Hj":[]},"abf":{"SE":[]},"abh":{"SF":[]},"SH":{"dv":["SI"],"aU":[]},"SJ":{"O":[],"l":[]},"SK":{"T":["SJ"]},"Y2":{"ed":["1"]},"yN":{"bT5":[]},"Jv":{"uc":[]},"F1":{"uc":[]},"Fs":{"uc":[]},"JZ":{"by":[]},"JY":{"by":[]},"ar1":{"ed":["@"]},"afj":{"by":[]}}'))
A.c2N(b.typeUniverse,JSON.parse('{"G3":1,"Y2":1,"adP":1}'))
var y=(function rtii(){var x=A.aq
return{b:x("yN"),L:x("by"),_:x("an<@>"),x:x("an<~>"),T:x("C<al<m,J>>"),t:x("C<al<m,@>>"),Q:x("C<Hj>"),B:x("C<abg>"),O:x("C<Ij>"),o:x("C<UG>"),d:x("C<ji<@>>"),s:x("C<m>"),p:x("C<l>"),r:x("C<W?>"),m:x("ap"),M:x("Qt<W?,W?>"),l:x("E<ap>"),F:x("E<al<m,@>>"),J:x("E<UG>"),j:x("E<@>"),I:x("E<u>"),P:x("al<m,@>"),f:x("al<@,@>"),E:x("QM"),G:x("Hj"),h:x("og"),R:x("q4"),a:x("bn"),K:x("W"),W:x("Ih"),Y:x("SE"),e:x("SF"),v:x("C7"),Z:x("adO<W?>"),N:x("m"),i:x("qF"),k:x("fv"),D:x("uc"),U:x("ak<m>"),g:x("cW<J2>"),n:x("cW<~>"),V:x("b6<yN>"),u:x("b6<@>"),w:x("b6<~>"),bU:x("Xu<ap>"),C:x("p1<ap>"),cF:x("as<yN>"),c:x("as<@>"),d4:x("as<~>"),q:x("E1"),y:x("J"),z:x("@"),S:x("u"),A:x("ap?"),cO:x("al<m,@>?"),X:x("W?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.pY=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a1j=new B.a5d(C.bR)
D.a5m=new A.Y(8,20,8,20)
D.a5H=new A.ex(1,C.b3,C.va,null)
D.AX=new A.a4(57639,"MaterialIcons",null,!1)
D.a7l=new A.a4(58337,"MaterialIcons",null,!1)
D.a7m=new A.a4(58341,"MaterialIcons",null,!1)
D.a7t=new A.a4(58721,"MaterialIcons",null,!0)
D.a7x=new A.a4(58888,"MaterialIcons",null,!1)
D.a7A=new A.a4(59048,"MaterialIcons",null,!1)
D.a7B=new A.a4(59049,"MaterialIcons",null,!1)
D.aa4=new A.ab(C.re,null,C.f,null,null)
D.aa3=new A.ab(C.re,28,C.f,null,null)
D.a7E=new A.a4(61044,"MaterialIcons",null,!1)
D.aad=new A.ab(D.a7E,null,C.f,null,null)
D.Bb=new A.a4(58923,"MaterialIcons",null,!1)
D.aag=new A.ab(D.Bb,null,C.f,null,null)
D.aaf=new A.ab(D.Bb,20,C.f,null,null)
D.alb=A.a(x([1,2,4,8,16]),A.aq("C<u>"))
D.E8=A.a(x([]),y.Q)
D.JP=new A.fp("FlutterWebRTC.Method",C.b1,null)
D.aBZ=new B.n9(0,"RTCIceConnectionStateNew")
D.aC_=new B.n9(1,"RTCIceConnectionStateChecking")
D.aC0=new B.n9(2,"RTCIceConnectionStateCompleted")
D.aC1=new B.n9(3,"RTCIceConnectionStateConnected")
D.aC2=new B.n9(4,"RTCIceConnectionStateCount")
D.Od=new B.n9(5,"RTCIceConnectionStateFailed")
D.aC3=new B.n9(6,"RTCIceConnectionStateDisconnected")
D.Oe=new B.n9(7,"RTCIceConnectionStateClosed")
D.Of=new B.SD(0,"RTCIceGatheringStateNew")
D.aC4=new B.SD(1,"RTCIceGatheringStateGathering")
D.aC5=new B.SD(2,"RTCIceGatheringStateComplete")
D.ul=new B.wW(0,"RTCPeerConnectionStateClosed")
D.Og=new B.wW(1,"RTCPeerConnectionStateFailed")
D.Oh=new B.wW(2,"RTCPeerConnectionStateDisconnected")
D.Oi=new B.wW(3,"RTCPeerConnectionStateNew")
D.Oj=new B.wW(4,"RTCPeerConnectionStateConnecting")
D.Ok=new B.wW(5,"RTCPeerConnectionStateConnected")
D.Ol=new B.wX(0,"veryLow")
D.um=new B.wX(1,"low")
D.Om=new B.wX(2,"medium")
D.On=new B.wX(3,"high")
D.aC6=new B.wY(0,"RTCSignalingStateStable")
D.aC7=new B.wY(1,"RTCSignalingStateHaveLocalOffer")
D.aC8=new B.wY(2,"RTCSignalingStateHaveRemoteOffer")
D.aC9=new B.wY(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aCa=new B.wY(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Oo=new B.wY(5,"RTCSignalingStateClosed")
D.aCb=new B.SI(0,0,0)
D.un=new B.abi(0,"RTCVideoViewObjectFitContain")
D.Op=new B.abi(1,"RTCVideoViewObjectFitCover")
D.vJ=new A.A(!0,C.ax,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLR=new A.A(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bU_=null
$.c1Z=!1
$.c06=1
$.cvj=A.N(["very-low",D.Ol,"low",D.um,"medium",D.Om,"high",D.On],y.N,A.aq("wX"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyY","atA",()=>new B.aSb())
x($,"cx1","bV5",()=>C.c.q(A.aj(A.aj(A.aj(A.bUM(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cDO","ca1",()=>A.N([D.Ol,"very-low",D.um,"low",D.Om,"medium",D.On,"high"],A.aq("wX"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"8u62gyVfACafdOd6yIo5J3e3QzI=");