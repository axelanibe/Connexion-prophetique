((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G4:function G4(){},Ui:function Ui(d){this.$ti=d},aYz:function aYz(d){this.a=d},aYA:function aYA(d,e){this.a=d
this.b=e},
c4V(d){var x
B.bMY()
if(d.length===0)return
x=A.bD(new B.bNC(d))
self.window.addEventListener("beforeunload",x)
$.bU5=new B.bNB(x)},
bMY(){var x=$.bU5
if(x!=null)x.$0()
$.bU5=null},
bNC:function bNC(d){this.a=d},
bNB:function bNB(d){this.a=d},
avE(d){var x,w,v=new B.avF(),u=J.K(d),t=u.h(d,"id")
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
return new B.avD(t,x,w)},
bSJ(d){var x,w,v,u=J.K(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.ml(t,y.N,y.z):C.aB
if(u.h(d,"cree_le")!=null)A.bH(J.o(u.h(d,"cree_le")))
return new B.J4(s,x,w,v)},
ccG(d){var x,w,v,u,t,s,r=J.K(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a1k
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.ml(s,u,t))}return new B.a5e(x)},
c5L(d){var x=J.K(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.pe(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.an9(w,v)},
cr7(d){var x,w,v=J.K(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.anc(u,A.jr(w)?w:null,v)},
avD:function avD(d,e,f){this.a=d
this.c=e
this.w=f},
avF:function avF(){},
J4:function J4(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5e:function a5e(d){this.a=d},
at6(d){return B.cs1(d)},
cs1(d){var x=0,w=A.i(y.y),v
var $async$at6=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$at6,w)},
bYu(d,e,f,g,h,i,j,k,l,m){return new B.vy(f,m,h,l,i,d,j,k,e,g,null)},
c2f(d,e,f,g,h,i,j,k,l,m,n){return new B.ahk(e,g,f,d,n,k,j,i,h,l,m,null)},
c4_(d,e){var x=null
return new A.a_(C.ml,A.k(d.toUpperCase(),x,2,C.Y,x,x,A.bC(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.Q,x,x,!0,x,1.2,x,x,x,x,x,x),C.ak,x,x),x)},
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
Xo:function Xo(d,e){var _=this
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
b9C:function b9C(d){this.a=d},
b9B:function b9B(){},
b9o:function b9o(d){this.a=d},
b9p:function b9p(d){this.a=d},
b9n:function b9n(d){this.a=d},
b9q:function b9q(d){this.a=d},
b9r:function b9r(){},
b9s:function b9s(d){this.a=d},
b9m:function b9m(d,e){this.a=d
this.b=e},
b9t:function b9t(){},
b9u:function b9u(d){this.a=d},
b91:function b91(d){this.a=d},
b94:function b94(d){this.a=d},
b95:function b95(d){this.a=d},
b96:function b96(d){this.a=d},
b93:function b93(d){this.a=d},
b97:function b97(d){this.a=d},
b98:function b98(d){this.a=d},
b99:function b99(d){this.a=d},
b92:function b92(d,e){this.a=d
this.b=e},
b9a:function b9a(){},
b9b:function b9b(d){this.a=d},
b9w:function b9w(d){this.a=d},
b9x:function b9x(d){this.a=d},
b9y:function b9y(d){this.a=d},
b9z:function b9z(d){this.a=d},
b9l:function b9l(d){this.a=d},
b9i:function b9i(d,e){this.a=d
this.b=e},
b9j:function b9j(d){this.a=d},
b9k:function b9k(d){this.a=d},
b9v:function b9v(){},
b8Y:function b8Y(d,e){this.a=d
this.b=e},
b8W:function b8W(d,e){this.a=d
this.b=e},
b8X:function b8X(d,e){this.a=d
this.b=e},
b90:function b90(d){this.a=d},
b8V:function b8V(d){this.a=d},
b8T:function b8T(d){this.a=d},
b8U:function b8U(d,e){this.a=d
this.b=e},
b8Z:function b8Z(){},
b9_:function b9_(){},
b9d:function b9d(d){this.a=d},
b9e:function b9e(d){this.a=d},
b9f:function b9f(d){this.a=d},
b9g:function b9g(d){this.a=d},
b9c:function b9c(d){this.a=d},
b9h:function b9h(d){this.a=d},
b9A:function b9A(d){this.a=d},
ahk:function ahk(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Ws:function Ws(d,e){this.c=d
this.a=e},
xP:function xP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Lh:function Lh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alW:function alW(d,e){var _=this
_.d=$
_.e5$=d
_.bg$=e
_.c=_.a=null},
bBw:function bBw(d,e){this.a=d
this.b=e},
a2b:function a2b(){},
cuN(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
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
c54(d){var x=new B.bO1(),w=J.K(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aE(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bO1:function bO1(){},
aXo:function aXo(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aXq:function aXq(d){this.a=d},
aXr:function aXr(d){this.a=d},
aXs:function aXs(d){this.a=d},
aXp:function aXp(d){this.a=d},
a4V:function a4V(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
ayT:function ayT(d){this.a=d},
ayU:function ayU(d){this.a=d},
c5j(d){var x=y.U,w=A.G(new A.ak(A.a(d.split(" "),y.s),new B.bOu(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bOu:function bOu(){},
a8F:function a8F(){this.a=null},
aSe:function aSe(){},
oh:function oh(d,e){this.e=d
this.b=e},
aNv:function aNv(d){this.a=d},
aNw:function aNw(d){this.a=d},
bS_(d){var x=new B.a9b(d)
x.aFM(d)
return x},
a9b:function a9b(d){this.d=d
this.c=null},
aNs:function aNs(d){this.a=d},
aNt:function aNt(d){this.a=d},
aNu:function aNu(d){this.a=d},
QM:function QM(){},
aNh:function aNh(){},
aNi:function aNi(){},
aNj:function aNj(d){this.a=d},
aNg:function aNg(d){this.a=d},
ci7(d,e){var x=y.N
x=new B.abg(d,e,A.B(x,y.E),A.B(x,y.z))
x.aFW(d,e)
return x},
abg:function abg(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSg:function aSg(d){this.a=d},
aSh:function aSh(d){this.a=d},
aSi:function aSi(d){this.a=d},
aSj:function aSj(d){this.a=d},
aSk:function aSk(d){this.a=d},
aSl:function aSl(d){this.a=d},
aSm:function aSm(d){this.a=d},
aSn:function aSn(d){this.a=d},
aSf:function aSf(d){this.a=d},
aSo:function aSo(d){this.a=d},
cia(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a2(x).i("d_<1,ap>"))
x=J.cF(x,new B.aSs(),y.W)
return A.G(x,!0,x.$ti.i("av.E"))},
ci9(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aSr(w))
return w},
ci8(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aSq(w))
return w},
aSs:function aSs(){},
aSr:function aSr(d){this.a=d},
aSq:function aSq(d){this.a=d},
abi:function abi(d){this.a=d},
aSt:function aSt(){},
bSz:function bSz(d){this.a=d},
cti(){return C.b.lX(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bOC())!==-1},
bOC:function bOC(){},
c0b(){var x=A.a([],y.d),w=$.c0c
$.c0c=w+1
return new B.SI(w,x,D.aCj,$.ae())},
SI:function SI(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aSz:function aSz(d){this.a=d},
aSv:function aSv(d){this.a=d},
aSw:function aSw(d){this.a=d},
aSx:function aSx(d){this.a=d},
aSy:function aSy(){},
bSA(d,e,f){return new B.SK(d,f,e,null)},
SK:function SK(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SL:function SL(){this.c=this.a=null},
aSA:function aSA(){},
aSC:function aSC(d){this.a=d},
aSB:function aSB(d){this.a=d},
bZ8(d,e,f,g){var x,w={}
w.a=d
x=new B.a7m(g.i("a7m<0>"))
x.aFu(e,f,w,g)
return x},
a7m:function a7m(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGz:function aGz(d,e){this.a=d
this.b=e},
aGy:function aGy(d){this.a=d},
Y3:function Y3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bcI:function bcI(){},
adP:function adP(d){this.b=this.a=$
this.$ti=d},
adQ:function adQ(){},
bQJ(d,e){return B.cbG(d,e)},
cbG(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bQJ=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.XT("ws")&&!d.XT("wss"))throw A.j(A.fc(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yO(r,A.hH(null,null,null,!1,y.D))
u=new A.at($.aA,y.cF)
p=new A.b6(u,y.V)
if(J.p(r.readyState,1))p.cV(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hC(new B.K0("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p2(r,"open",!1,y.C).gS(0).bb(0,new B.axM(p,q),y.H)
t=y.C
s=y.H
new A.p2(r,"error",!1,t).gS(0).bb(0,new B.axN(p,q),s)
A.hu(r,"message",new B.axO(q),!1,y.m)
new A.p2(r,"close",!1,t).gS(0).bb(0,new B.axP(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bQJ,w)},
yO:function yO(d,e){this.a=d
this.b=e},
axM:function axM(d,e){this.a=d
this.b=e},
axN:function axN(d,e){this.a=d
this.b=e},
axO:function axO(d){this.a=d},
axP:function axP(d,e){this.a=d
this.b=e},
bTc(){return new B.K_("Connection Closed")},
uc:function uc(){},
Jx:function Jx(d){this.a=d},
F2:function F2(d){this.a=d},
Ft:function Ft(d,e){this.a=d
this.b=e},
K0:function K0(d){this.a=d},
K_:function K_(d){this.a=d},
cb4(d){var x=null,w=$.aA,v=new B.adP(y.Z),u=y.X,t=A.hH(x,x,x,!0,u),s=A.hH(x,x,x,!0,u)
v.a=B.bZ8(new A.cI(s,A.y(s).i("cI<1>")),new A.LL(t),!0,u)
v.b=B.bZ8(new A.cI(t,A.y(t).i("cI<1>")),new A.LL(s),!1,u)
v=new B.auf(new A.b6(new A.at(w,y.d4),y.w),v)
v.aFe(d)
return v},
auf:function auf(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auj:function auj(d){this.a=d},
aug:function aug(d){this.a=d},
auh:function auh(d){this.a=d},
aui:function aui(d,e){this.a=d
this.b=e},
auk:function auk(d){this.a=d},
ar4:function ar4(d,e){this.b=d
this.a=e},
afk:function afk(d){this.a=d},
csT(d){switch(d){case"new":return D.aC6
case"checking":return D.aC7
case"connected":return D.aC9
case"completed":return D.aC8
case"failed":return D.Of
case"disconnected":return D.aCb
case"closed":return D.Og
case"count":return D.aCa}return D.Og},
csU(d){switch(d){case"new":return D.Oh
case"gathering":return D.aCc
case"complete":return D.aCd}return D.Oh},
cv2(d){switch(d){case"stable":return D.aCe
case"have-local-offer":return D.aCf
case"have-local-pranswer":return D.aCh
case"have-remote-offer":return D.aCg
case"have-remote-pranswer":return D.aCi
case"closed":return D.Oq}return D.Oq},
cuC(d){switch(d){case"new":return D.Ok
case"connecting":return D.Ol
case"connected":return D.Om
case"closed":return D.um
case"disconnected":return D.Oj
case"failed":return D.Oi}return D.um},
c68(d){if(d==null)return null
return $.cvp.h(0,d)},
wZ:function wZ(d,e){this.a=d
this.b=e},
SE:function SE(d,e){this.a=d
this.b=e},
wX:function wX(d,e){this.a=d
this.b=e},
n9:function n9(d,e){this.a=d
this.b=e},
abj:function abj(d,e){this.a=d
this.b=e},
wY:function wY(d,e){this.a=d
this.b=e},
aSd:function aSd(){},
QN:function QN(){},
Hk:function Hk(){},
aNf:function aNf(){},
Ik:function Ik(d,e,f){this.a=d
this.b=e
this.c=f},
SF:function SF(){},
bSy:function bSy(){},
abh:function abh(){},
Il:function Il(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ij:function Ij(){},
aSp:function aSp(d){this.d=d},
SG:function SG(){},
aSu:function aSu(){},
C7:function C7(d,e){this.a=d
this.b=e},
UH:function UH(d,e){this.b=d
this.d=e},
SH:function SH(d,e){this.b=d
this.c=e},
SJ:function SJ(d,e,f){this.a=d
this.b=e
this.c=f},
bUp(){var x=0,w=A.i(y.H),v
var $async$bUp=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bUp,w)},
bRE(d){var x=0,w=A.i(y.y)
var $async$bRE=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bRE,w)},
a9v(d){var x=0,w=A.i(y.H),v
var $async$a9v=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b2d("enableSpeakerphone",A.N(["enable",d],y.N,v),v,v),$async$a9v)
case 2:return A.f(null,w)}})
return A.h($async$a9v,w)},
aPl(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aPl=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.ml(y.f.a(A.Eq(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.Us(0,u),$async$aPl)
case 5:case 4:v=A.dl(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aPl,w)},
b2d(d,e,f,g){return B.clA(d,e,f,g,f.i("0?"))},
clA(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b2d=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b2c(),$async$b2d)
case 3:v=D.JR.c6(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b2d,w)},
b2c(){var x=0,w=A.i(y.H),v,u
var $async$b2c=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c24?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.JR.c6("initialize",A.N(["options",A.B(v,u)],v,u),!1,y.H),$async$b2c)
case 4:$.c24=!0
case 3:return A.f(null,w)}})
return A.h($async$b2c,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G4.prototype={
D(d,e){this.a.D(0,e)},
dL(d,e){this.a.dL(d,e)},
aq(d){return this.a.aq(0)},
$iec:1}
B.Ui.prototype={
hN(d){var x=A.cq("subscription"),w=A.hH(new B.aYz(x),null,null,!0,this.$ti.y[1])
x.b=d.hY(new B.aYA(this,w),w.goC(w),w.grk())
return new A.cI(w,A.y(w).i("cI<1>"))}}
B.avD.prototype={}
B.J4.prototype={}
B.a5e.prototype={}
B.vy.prototype={
O(){return new B.Xo(A.b7(y.N),C.R)}}
B.Xo.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.X()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXo(B.c0b(),B.c0b())
o.d!==$&&A.aJ()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4V(new A.cX(n,n,y.g),new A.cX(n,n,y.n))
o.e!==$&&A.aJ()
o.e=v
x.ch=new B.b9C(o)
o.fx=!0
u=new B.a8F()
o.fr!==$&&A.aJ()
o.fr=u
t=w.x
if(t!=null){s=$.js()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.js()
s=o.r
r=w.e
p=w.d
t.bg7(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Tb()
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
if(!(w.r&&w.a===x.r&&!x.y)){B.bMY()
w=x.d
w===$&&A.c()
w.hj()
w=x.e
w===$&&A.c()
w.L9()}x.a7()},
Tb(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Tb=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aY()
s.w=o.gMF()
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
s.CW=new A.aI(o,0,!1).eK(n)}B.c4V(s.r)
u=4
s.a.toString
o=$.aY()
x=7
return A.b(o.c_("/messagerie/appels/"+s.r+"/signaux"),$async$Tb)
case 7:r=e
for(o=J.a5(r),n=s.f;o.t();){q=o.gG(o)
p=B.bSJ(q)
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
n.f=new B.b9o(s)
n.r=new B.b9p(s)
n.w=new B.b9q(s)
s.z=!0
if(o)s.p(new B.b9r())
s.db=A.jN(C.cr,new B.b9s(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bG(n,A.y(n).i("bG<1>")).dd(s.ganq())
o=o.w
s.dy=new A.bG(o,A.y(o).i("bG<1>")).dd(new B.b9t())
s.cx=A.jN(C.et,new B.b9u(s))
s.wF()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Tb,w)},
aMM(){var x=this.cy
if(x!=null)x.Z(0)
this.cy=A.di(C.dI,new B.b91(this))},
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
j=s.r=B.avE(r).a
x=8
break
case 9:i=$.aY()
x=11
return A.b(i.D6(j.c),$async$qR)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.js()
i.bfQ(j)
B.c4V(s.r)
if(s.a.f)i.VT()
q=B.avE(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lK(A.v("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aY()
s.w=j.gMF()
f="ice"
s.a.toString
j=$.aY()
p=j.WK()
o=s.HK()
x=12
return A.b(p,$async$qR)
case 12:n=a0
m=B.ccG(n)
x=15
return A.b(o,$async$qR)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b94(s))
x=16
return A.b(A.ir(C.jS,null,y.z),$async$qR)
case 16:if(s.c==null){x=1
break}s.lK(null)
x=1
break
case 14:s.aMM()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vv(A.N(["iceServers",m.a],y.N,y.z),h),$async$qR)
case 17:j.f=new B.b95(s)
j.r=new B.b96(s)
j.w=new B.b97(s)
if(s.c==null){x=1
break}s.p(new B.b98(s))
i.bmK()
s.db=A.jN(C.cr,new B.b99(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bG(i,A.y(i).i("bG<1>")).dd(s.ganq())
i=j.w
s.dy=new A.bG(i,A.y(i).i("bG<1>")).dd(new B.b9a())
s.a.toString
i=$.aY()
l=i.b
if(l!=null&&J.ay(l)!==0){s.a.toString
$.aY()
j.Vk(C.c.tc("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jN(C.et,new B.b9b(s))
s.wF()
u=2
x=6
break
case 4:u=3
e=t
k=A.af(e)
if(s.c==null){x=1
break}A.nE().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.axT(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eP?k.a:s.aX1(f)
j.E(y.q).f.N(A.ab(null,null,null,null,null,C.i,null,A.k(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lK(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qR,w)},
aX1(d){if(d==="ice")return A.v("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.v("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.v("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
HK(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$HK=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a1i(),$async$HK)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.E0(s.a.d==="video"||s.at),$async$HK)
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
return A.h($async$HK,w)},
a1i(){var x=0,w=A.i(y.y),v,u=this
var $async$a1i=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.at6(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a1i,w)},
wF(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wF=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aY()
x=7
return A.b(p.c_("/messagerie/appels/"+s.r+"/signaux"),$async$wF)
case 7:r=e
for(p=J.a5(r);p.t();){q=p.gG(p)
s.anr(B.bSJ(q))}u=2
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
return A.h($async$wF,w)},
anr(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.IE(d)
break
case"reponse":if(!t.a.f)return
v=B.c5L(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.Ur(A.N(["sdp",v.a,"type",v.b],y.N,y.z)).bb(0,new B.b9w(t),y.a).fF(new B.b9x(t))
break
case"candidat_ice":u=B.cr7(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.Uk(A.N(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.CC().bb(0,new B.b9y(t),y.a).fF(new B.b9z(t))
break
case"refuse":t.lK(A.v("Appel refus\xe9"))
break
case"annule":t.lK(A.v("Appel annul\xe9"))
break
case"termine":t.lK(A.v("Appel termin\xe9"))
break}},
IE(d){return this.b3u(d)},
b3u(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$IE=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c5L(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rl(),$async$IE)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9l(s))
$.js().atj("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.CD(A.N(["sdp",o.a,"type",o.b],y.N,y.z)),$async$IE)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.SJ()
s.a2j("reponse",r)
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
return A.h($async$IE,w)},
SJ(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$SJ=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Z(0)
t=u.fr
t===$&&A.c()
t.e2()
u.p(new B.b9i(u,!1))
t=$.js()
t.boW()
s=u.Q
t.a97(u.as,s)
B.bUp()
case 1:return A.f(v,w)}})
return A.h($async$SJ,w)},
wz(d,e,f){return this.aOn(d,e,f)},
a2j(d,e){return this.wz(d,e,!0)},
aOn(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wz=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aY()
x=6
return A.b(s.ark(t.r,e,d),$async$wz)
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
return A.h($async$wz,w)},
Iu(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Iu=A.d(function(d,e){if(d===1){t=e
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
q=$.aY()
x=9
return A.b(q.Ly(r,"termine"),$async$Iu)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMY()
$.js().NM()
r=s.c
if(r!=null)A.V(r,!1).ca()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Iu,w)},
alc(){var x=this
if(!x.x||x.y)return
$.js().bqt()
x.p(new B.b9j(x))
$.aN.aU$.push(new B.b9k(x))},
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
w=$.aY()
w.Ly(x,"termine").fF(new B.b9v())}if(d!=null&&v.c!=null)v.c.E(y.q).f.N(A.ab(u,u,u,u,u,C.i,u,A.k(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMY()
$.js().NM()
x=v.c
if(x!=null)A.V(x,!1).ca()},
PY(){var x=0,w=A.i(y.H),v=this,u,t
var $async$PY=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0l(u),$async$PY)
case 2:if(v.c!=null)v.p(new B.b8Y(v,u))
$.js().a97(v.as,u)
return A.f(null,w)}})
return A.h($async$PY,w)},
PX(){var x=0,w=A.i(y.H),v=this,u,t
var $async$PX=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.PR(!v.as),$async$PX)
case 2:u=$.js()
t=v.Q
u.a97(v.as,t)
return A.f(null,w)}})
return A.h($async$PX,w)},
PR(d){return this.aHw(d)},
aHw(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$PR=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.Fa(d),$async$PR)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.af(o)
A.nE().$1("Appel : haut-parleur impossible : "+A.axT(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8W(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$PR,w)},
PV(){var x=0,w=A.i(y.H),v=this,u,t
var $async$PV=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a0h(u),$async$PV)
case 2:if(v.c!=null)v.p(new B.b8X(v,u))
$.js().bmV(u)
return A.f(null,w)}})
return A.h($async$PV,w)},
G_(){var x=0,w=A.i(y.H),v=this,u
var $async$G_=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.UB(),$async$G_)
case 2:return A.f(null,w)}})
return A.h($async$G_,w)},
amM(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.js()
if(w.x){u=A.v(v)
x=C.d.aB(w.CW.a,1e6)
return u+" "+(C.c.bX(C.d.k(C.d.aB(x,60)),2,"0")+":"+C.c.bX(C.d.k(C.d.au(x,60)),2,"0"))}if(w.z)return w.a.f?A.v("\xc7a sonne\u2026"):A.v(v)
return A.v("Connexion\u2026")},
PZ(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$PZ=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.v("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.E(y.q).f.N(A.ab(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.JF(),$async$PZ)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.v("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.E(y.q).f.N(A.ab(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b90(u))
$.js().atj("video")
u.a2j("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$PZ,w)},
FJ(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$FJ=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Ph(),$async$FJ)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cz(s)?A.v("Statistiques indisponibles pour cet appel."):B.c54(s)
t=u.c
t.toString
x=4
return A.b(A.cc(null,null,!0,null,new B.b8V(r),t,null,!0,y.H),$async$FJ)
case 4:case 1:return A.f(v,w)}})
return A.h($async$FJ,w)},
G2(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$G2=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.C0(),$async$G2)
case 5:if(u.c!=null)u.p(new B.b8Z())
x=1
break
case 4:x=6
return A.b(t.yN(),$async$G2)
case 6:if(!e){t=u.c
if(t!=null){s=A.v("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.E(y.q).f.N(A.ab(null,null,null,null,null,C.i,null,A.k(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b9_())
case 1:return A.f(v,w)}})
return A.h($async$G2,w)},
aZN(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aam,u,new B.b9d(v),!1,u,u,u,u,u,A.k(A.v("Basculer"),u,u,u,u,u,C.d2,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.c4(x?D.a7x:D.a7t,C.f,u,u)
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b9e(v),!1,u,u,u,u,u,A.k(x?A.v("Arr\xeater le partage"):A.v("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(v.x){t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aaj,u,new B.b9f(v),!1,u,u,u,u,u,A.k(A.v("Statistiques"),u,u,u,u,u,C.d2,u,u,u),u,u))
t.push(A.b4(!1,u,u,u,!0,u,u,!0,!1,D.aaa,u,new B.b9g(v),!1,u,u,u,u,u,A.k(A.v("R\xe9duire"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.f2(D.q0,new B.b9h(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qC(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eg(p,B.bSA(o.e,!1,D.Or),C.r,!1,p,q.gaea(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aM)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cA(A.Q(A.a([new B.Lh(x,v,u,56,p),C.K,B.c4_(x,22),C.p,A.k(q.amM(),p,p,p,p,p,D.vK,p,p,p)],y.p),C.m,C.h,C.H),p,p)}o=A.a([A.aaE(0,x),A.fX(p,A.pw(A.a6(12),B.bSA(o.d,!0,D.Or),C.bl),160,p,p,16,16,110),A.fX(p,new A.aw(36,36,A.aW(!1,D.aal,C.j,p,C.n,p,p,p,p,q.gaea(),p,A.cV(C.a0G,p,p,p,p,C.M,C.dm,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fX(p,new B.Ws(q.galb(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fX(24,B.c2f(q.ay,!0,v,x,q.gaee(),q.gae9(),q.gaeb(),q.gaed(),q.gak0(),q.gakR(),!0),p,p,0,0,p,p))
o=A.f_(C.bv,o,C.i,C.bj,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fX(p,A.tl(B.bSA(o.e,!1,D.uo),0),1,p,0,p,0,1))
if(q.x)v.push(A.fX(p,new B.Ws(q.galb(),p),p,p,16,p,16,p))
o=B.c4_(q.a.e,24)
u=A.k(q.amM(),p,p,p,p,p,D.vK,C.ak,p,p)
t=q.a
s=t.e
t=t.r
t=A.ax(A.cA(new B.Lh(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.Q(A.a([C.K,o,C.p,new A.a_(C.ml,u,p),t,B.c2f(q.ay,!1,r,s,q.gaee(),q.gae9(),q.gaeb(),q.gaed(),q.gak0(),q.gakR(),q.x),C.K],x),C.m,C.h,C.k))
v=A.f_(C.bv,v,C.i,C.bj,p)
o=v}return A.aRu(w,A.dP(p,C.l,A.fL(!0,o,C.M,!0),p,p,p),new B.b9A(q),y.K)}}
B.ahk.prototype={
v(d){var x,w,v=this,u=null,t=A.a6(28),s=A.ax(new B.xP(C.ri,v.e,A.v("Haut-parleur"),v.x,u,u),1),r=v.f?D.a7A:D.a7B,q=A.v("Appel vid\xe9o")
r=A.ax(new B.xP(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a7m:D.a7l
w=y.p
q=A.am(A.a([s,r,A.ax(new B.xP(x,q,A.v("Muet"),v.w,u,u),1)],w),C.m,C.h,C.k)
x=A.v("Plus")
return A.ah(u,A.Q(A.a([q,C.K,A.am(A.a([A.ax(new B.xP(C.B7,!1,x,v.r?v.Q:u,u,u),1),A.ax(new B.xP(D.B0,!1,A.v("Terminer"),v.as,C.eq,u),1),D.a5I],w),C.m,C.h,C.k)],w),C.m,C.h,C.H),C.j,u,u,new A.ar(D.q0,u,u,t,u,u,C.A),u,u,u,C.qL,D.a5n,u,u,u)}}
B.Ws.prototype={
v(d){var x=null
return A.Q(A.a([new A.aw(48,48,A.aW(!1,D.aa9,C.j,x,C.n,x,x,x,x,this.c,x,A.cV(C.lT,x,x,x,x,C.M,C.dm,x)),x),C.a2,A.k(A.v("R\xe9duire"),x,x,x,x,x,C.Ql,x,x,x)],y.p),C.m,C.h,C.H)}}
B.xP.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lT
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cV(s,t,t,t,t,C.M,C.dm,t)
return A.tl(A.Q(A.a([new A.aw(72,72,A.aW(!1,A.c4(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.p,A.k(u.e,t,t,t,t,t,D.aLY,C.ak,t,t)],y.p),C.m,C.h,C.H),w)}}
B.Lh.prototype={
O(){return new B.alW(null,null)}}
B.alW.prototype={
U(){var x,w=this
w.X()
x=A.bZ(null,A.cr(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.ZO(0,!0)
w.d!==$&&A.aJ()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cr(0,0,x?1100:2400,0)
w.ZO(0,!0)}},
n(){var x=this.d
x===$&&A.c()
x.n()
this.aEw()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mu(v,x,v,t):A.mu(C.t,v,A.k(B.c5j(u.c),v,v,v,v,v,A.bC(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.aw(r,r,A.ih(q,new B.bBw(w,s),u),v)}}
B.a2b.prototype={
n(){var x=this,w=x.bg$
if(w!=null)w.R(0,x.gf3())
x.bg$=null
x.a7()},
bI(){this.cC()
this.ct()
this.f4()}}
B.aXo.prototype={
E0(d){return this.boD(d)},
boD(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$E0=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jh(0),$async$E0)
case 3:$.atD()
s=y.N
r=A.N(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.N(["facingMode","user","width",A.N(["ideal",640],s,q),"height",A.N(["ideal",480],s,q),"frameRate",A.N(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.QM().zk(0,A.N(["audio",r,"video",q],s,y.z)),$async$E0)
case 4:p=f
u.b=p
t.szy(0,p)
case 1:return A.f(v,w)}})
return A.h($async$E0,w)},
vv(d,e){return this.bpr(d,e)},
bpr(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vv=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jh(0),$async$vv)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.E0(e),$async$vv)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.atD().a73(d,A.B(y.N,y.z)),$async$vv)
case 6:t=v.a=g
s=u.F_(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.Uh(0,p,u),$async$vv)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.b(v.B6(),$async$vv)
case 11:t.e=new B.aXq(v)
t.Q=new B.aXr(v)
t.d=new B.aXs(v)
return A.f(null,w)}})
return A.h($async$vv,w)},
aMA(d){var x,w,v,u=this
u.c=d
x=d.qC(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szy(0,d)
u.FV()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szy(0,d)
v=u.r
if(v!=null)v.$0()}}},
FV(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FV=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Oq(0)
if(m==null)m=C.V
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aPl(n,s),$async$FV)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.af(l)
A.nE().$1("Appel : volume distant impossible : "+A.axT(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$FV,w)},
B6(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$B6=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.N(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cia(o)
m=B.ci9(o)
B.ci8(o)
r=new B.aSp(m)
q=r.d
if(q==null||J.ay(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.Fe(r),$async$B6)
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
return A.h($async$B6,w)},
CC(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CC=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ac("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Vw(0),$async$CC)
case 3:t=e
x=4
return A.b(s.Fc(0,t),$async$CC)
case 4:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CC,w)},
CD(d){return this.bfg(d)},
bfg(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$CD=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.ac("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Ff(0,new B.C7(d.h(0,"sdp"),d.h(0,"type"))),$async$CD)
case 3:x=4
return A.b(s.Vt(0),$async$CD)
case 4:t=f
x=5
return A.b(s.Fc(0,t),$async$CD)
case 5:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$CD,w)},
Ur(d){return this.bb0(d)},
bb0(d){var x=0,w=A.i(y.H),v=this,u
var $async$Ur=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.ac("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.Ff(0,new B.C7(d.h(0,"sdp"),d.h(0,"type"))),$async$Ur)
case 2:return A.f(null,w)}})
return A.h($async$Ur,w)},
Uk(d){return this.baG(d)},
baG(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$Uk=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.Ub(new B.Ik(A.a1(d.h(0,"candidate")),A.a1(d.h(0,"sdpMid")),A.dK(d.h(0,"sdpMLineIndex")))),$async$Uk)
case 3:case 1:return A.f(v,w)}})
return A.h($async$Uk,w)},
a0l(d){return this.ayO(d)},
ayO(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a0l=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Oq(0)
if(r==null)r=C.V
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].sl2(0,t)
return A.f(null,w)}})
return A.h($async$a0l,w)},
Fa(d){return this.ayD(d)},
ayD(d){var x=0,w=A.i(y.H),v=this
var $async$Fa=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a9v(d),$async$Fa)
case 2:v.CW=d
x=3
return A.b(v.FV(),$async$Fa)
case 3:return A.f(null,w)}})
return A.h($async$Fa,w)},
a0h(d){return this.ayv(d)},
ayv(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a0h=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qC(0)
if(s==null)s=C.V
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].sl2(0,d)
return A.f(null,w)}})
return A.h($async$a0h,w)},
UB(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$UB=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qC(0)
if(s==null)s=D.E9
if(s.length===0){x=1
break}x=3
return A.b(B.bRE(C.b.gS(s)),$async$UB)
case 3:case 1:return A.f(v,w)}})
return A.h($async$UB,w)},
rl(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rl=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qC(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atD()
m=y.N
l=y.S
x=7
return A.b(new B.QM().zk(0,A.N(["audio",!1,"video",A.N(["facingMode","user","width",A.N(["ideal",640],m,l),"height",A.N(["ideal",480],m,l),"frameRate",A.N(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rl)
case 7:r=a2
q=J.bWr(r)
if(J.ay(q)===0){v=!1
x=1
break}p=J.h4(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dl(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cL(m,y.H),$async$rl)
case 8:s.d.szy(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.cag(e,p,m),$async$rl)
case 9:o=a2
s.as=o
x=10
return A.b(s.B6(),$async$rl)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bWq(m)
if(m==null)m=C.V
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3h(n)
if(!i.b(g)){f=new A.at($.aA,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rl)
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
return A.h($async$rl,w)},
JF(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$JF=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rl(),$async$JF)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.CC(),$async$JF)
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
return A.h($async$JF,w)},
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
$.atD()
x=7
return A.b(new B.QM().EO(A.N(["video",!0,"audio",!1],y.N,y.z)),$async$yN)
case 7:q=a3
p=J.bWr(q)
if(J.ay(p)===0){v=!1
x=1
break}o=J.h4(p)
l=s.b
k=l==null?null:l.qC(0)
n=k==null?D.E9:k
s.ax=J.ay(n)!==0?J.h4(n):null
x=8
return A.b(r.ZP(o),$async$yN)
case 8:s.at=q
s.ay=!0
s.d.szy(0,q)
x=9
return A.b(s.B6(),$async$yN)
case 9:o.c=new B.aXp(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bWq(l)
if(l==null)l=C.V
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3h(m)
if(!g.b(e)){d=new A.at($.aA,h)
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
C0(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$C0=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.ZP(q),$async$C0)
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
o=o==null?null:o.F_(0)
if(o==null)o=C.V
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3h(p)
if(!k.b(i)){h=new A.at($.aA,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$C0)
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
return A.h($async$C0,w)},
Ph(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Ph=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aB
x=1
break}u=4
x=7
return A.b(J.caE(o),$async$Ph)
case 7:r=e
q=B.cuN(r,s.Q)
s.Q=q
A.nE().$1("Appel : statistiques : "+B.c54(q))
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
return A.h($async$Ph,w)},
hj(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hj=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.F_(0)
if(p==null)p=C.V
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3h(r)
if(!m.b(k)){j=new A.at($.aA,n)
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
return A.b(B.a9v(!1),$async$hj)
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
p=p==null?null:p.F_(0)
if(p==null)p=C.V
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3h(q)
if(!m.b(k)){j=new A.at($.aA,n)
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
B.a4V.prototype={
gbdo(){return this.b!=null&&!this.e},
Vk(d,e){return this.bdp(d,e)},
bdp(d,e){var x=0,w=A.i(y.H),v=this
var $async$Vk=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.FT(),$async$Vk)
case 2:return A.f(null,w)}})
return A.h($async$Vk,w)},
FT(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$FT=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ay(r)===0){x=1
break}u=4
q=B.cb4(B.bQJ(A.cb(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$FT)
case 7:s.f=0
p=s.y
if(p!=null&&J.ay(p)!==0)try{o=y.N
q.gke().a.D(0,C.a0.f7(A.N(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cI(o,A.y(o).i("cI<1>")).bf(s.gb2I(),!0,s.gb13(),new B.ayT(s))
u=2
x=6
break
case 4:u=3
m=t
s.a47()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$FT,w)},
b2J(d){var x,w,v,u
try{x=C.a0.d2(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bSJ(w))}catch(u){}},
a47(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.alg[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.di(A.cr(0,0,0,x),new B.ayU(w))},
L9(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$L9=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.b(y.x.b(s)?s:A.cL(s,y.H),$async$L9)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gke().aq(0)
x=7
return A.b(y._.b(s)?s:A.cL(s,y.z),$async$L9)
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
return A.h($async$L9,w)}}
B.a8F.prototype={
rY(d){return this.blS(d)},
blS(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$rY=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.N2():r).aQ(0),$async$rY)
case 6:x=7
return A.b(t.a.abK(d),$async$rY)
case 7:x=8
return A.b(t.a.iJ(C.JA),$async$rY)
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
B.aSe.prototype={
a73(d,e){return this.beT(d,e)},
beT(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a73=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.N(["mandatory",A.B(r,r),"optional",A.a([A.N(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iu(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bE(t)))
t=J.o(s)
v=B.ci7(C.dk.goL().bm(new A.eS(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a73,w)}}
B.oh.prototype={
Oq(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a2(w).i("d_<1,ap>"))
J.fw(w,new B.aNv(x))
return x},
qC(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a2(w).i("d_<1,ap>"))
J.fw(w,new B.aNw(x))
return x},
F_(d){var x=A.G(this.Oq(0),!0,y.G)
C.b.B(x,this.qC(0))
return x}}
B.a9b.prototype={
aFM(d){var x=this,w=x.d
w.addEventListener("ended",A.bD(new B.aNs(x)))
w.addEventListener("mute",A.bD(new B.aNt(x)))
w.addEventListener("unmute",A.bD(new B.aNu(x)))},
sl2(d,e){this.d.enabled=e},
Us(d,e){return this.bb3(0,e)},
bb3(d,e){var x=0,w=A.i(y.H),v=this
var $async$Us=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.dj(v.d.applyConstraints(y.m.a(A.bE(e))),y.X),$async$Us)
case 2:return A.f(null,w)}})
return A.h($async$Us,w)},
aQ(d){var x=0,w=A.i(y.H),v=this
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.QM.prototype={
zk(d,e){return this.axG(0,e)},
axG(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zk=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cti())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.ig(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aNh())
e.cc(0,"audio",new B.aNi())}catch(a0){A.pf("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fJ(e.h(0,"audio"),i,i).ai(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fw(s,new B.aNj(r))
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
return A.b(A.dj(o.getUserMedia(h.a(n)),h),$async$zk)
case 10:m=a2
v=new B.oh(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.dj(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zk)
case 11:l=a2
v=new B.oh(l,"local")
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
EO(d){return this.ax2(d)},
ax2(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$EO=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bE(d)
n=y.m
x=10
return A.b(A.dj(s.getDisplayMedia(n.a(r)),n),$async$EO)
case 10:q=f
v=new B.oh(q,"local")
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
return A.b(A.dj(n.getUserMedia({video:m,audio:l}),y.m),$async$EO)
case 11:p=f
v=new B.oh(p,"local")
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
return A.h($async$EO,w)}}
B.abg.prototype={
aFW(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bD(new B.aSg(x)))
w.addEventListener("icecandidate",A.bD(new B.aSh(x)))
w.addEventListener("iceconnectionstatechange",A.bD(new B.aSi(x)))
w.onicegatheringstatechange=A.bD(new B.aSj(x))
w.addEventListener("signalingstatechange",A.bD(new B.aSk(x)))
if(!$.bVb())w.addEventListener("connectionstatechange",A.bD(new B.aSl(x)))
w.addEventListener("negotiationneeded",A.bD(new B.aSm(x)))
w.addEventListener("track",A.bD(new B.aSn(x)))},
Vw(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$Vw=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dj(s.createOffer(y.m.a(A.bE(A.B(y.N,y.z)))),y.A),$async$Vw)
case 3:t=f
v=new B.C7(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Vw,w)},
Vt(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$Vt=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.dj(s.createAnswer(y.m.a(A.bE(A.B(y.N,y.z)))),y.A),$async$Vt)
case 3:t=f
v=new B.C7(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Vt,w)},
Fc(d,e){return this.ayI(0,e)},
ayI(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Fc=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dj(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Fc)
case 2:return A.f(null,w)}})
return A.h($async$Fc,w)},
Ff(d,e){return this.ayZ(0,e)},
ayZ(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Ff=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.dj(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Ff)
case 2:return A.f(null,w)}})
return A.h($async$Ff,w)},
Ub(d){return this.bae(d)},
bae(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$Ub=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.dj(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Ub)
case 2:return A.f(null,w)}})
return A.h($async$Ub,w)},
OD(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$OD=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.dj(r.getStats(),y.m),$async$OD)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2v(new B.aSo(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$OD,w)},
aq(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$aq=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dl(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aq,w)},
Uh(d,e,f){return this.baB(0,e,f)},
baB(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$Uh=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.abi(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Uh,w)}}
B.abi.prototype={
ZP(d){return this.bqV(d)},
bqV(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$ZP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.af(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$ZP,w)},
Fe(d){return this.ayQ(d)},
ayQ(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Fe=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a2(o).i("ad<1,al<m,@>>")
n=A.bE(A.G(new A.ad(o,new B.aSt(),n),!0,n.i("av.E")))
o=n==null?A.bE([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.dj(p.setParameters(r),y.X),$async$Fe)
case 7:x=8
return A.b(A.dl(!0,y.y),$async$Fe)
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
return A.h($async$Fe,w)}}
B.bSz.prototype={
aQ(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.af(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aQ,w)}}
B.SI.prototype={
satw(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.Dj()
if(x!=null)x.style.objectFit=e},
anz(){var x=this,w=x.Dj(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aqq(u,x.z!=null,0,t))},
szy(d,e){var x,w,v,u,t=this
if(e==null){x=t.Dj()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qC(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.d_(x,A.a2(x).i("d_<1,ap>")))
for(;x.t();){w=x.gG(x)
t.x.addTrack(w)}}if(e.Oq(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.d_(x,A.a2(x).i("d_<1,ap>")))
for(;x.t();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aOi()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.Dj()
if(u!=null){u.srcObject=t.x
x=t.Dj()
x.toString
t.adT(x)}t.sl(0,t.a.bdT(t.z!=null))},
aOi(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
Dj(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
n(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$n=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].Z(0)
q=u.Dj()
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
while(true)switch(x){case 0:$.Mr()
$.r5().vA("RTCVideoRenderer-"+v.Q,new B.aSz(v),!0)
return A.f(null,w)}})
return A.h($async$jh,w)},
adT(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SK.prototype={
O(){return new B.SL()}}
B.SL.prototype={
U(){var x,w,v=this
v.X()
v.a.c.a8(0,v.gaYA())
x=v.a
w=x.c
w.as=x.e
w.satw(0,x.d===D.uo?"contain":"cover")},
aYB(){if(this.c!=null)this.p(new B.aSA())},
n(){if(this.c!=null)this.a7()},
aY(d){var x,w
this.ba(d)
A.di(A.cr(0,0,10,0),new B.aSC(this))
x=this.a
w=x.c
w.satw(0,x.d===D.uo?"contain":"cover")},
v(d){return new A.mS(new B.aSB(this),null)}}
B.a7m.prototype={
aFu(d,e,f,g){var x=this,w=$.aA
x.a!==$&&A.aJ()
x.a=new B.Y3(d,x,new A.b6(new A.at(w,y.c),y.u),e)
if(f.a.giD())f.a=new B.Ui(g.i("@<0>").aR(g).i("Ui<1,2>")).hN(f.a)
w=A.hH(null,new B.aGz(f,x),null,!0,g)
x.b!==$&&A.aJ()
x.b=w},
ajS(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.c()
w.aq(0)}}
B.Y3.prototype={
D(d,e){if(this.e)throw A.j(A.ac("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dL(d,e){if(this.e)throw A.j(A.ac("Cannot add event after closing."))
if(this.d)return
this.aQW(d,e)},
fW(d){return this.dL(d,null)},
aQW(d,e){var x=this
if(x.w){x.a.a.dL(d,e)
return}x.c.jK(d,e)
x.ajT()
x.b.ajS()
x.a.a.aq(0).fF(new B.bcI())},
aq(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajS()
x.c.cV(0,x.a.a.aq(0))}return x.c.a},
ajT(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dc(0)
return},
$iec:1}
B.adP.prototype={}
B.adQ.prototype={}
B.yO.prototype={
afb(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.Ft(d,e))
x.aq(0)},
abJ(d){var x
if((this.b.b&4)!==0)throw A.j(B.bTc())
x=A.bE(d)
x.toString
this.a.send(x)},
xK(d,e,f){return this.bd2(0,e,f)},
bd2(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xK=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bTc())
u.aq(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xK,w)},
$ibTb:1}
B.uc.prototype={}
B.Jx.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Jx&&e.a===this.a},
gC(d){return C.c.gC(this.a)}}
B.F2.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F2&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gC(d){return A.fY(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Ft.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Ft&&e.a===this.a&&e.b===this.b},
gC(d){return A.fY([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.K0.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$iby:1}
B.K_.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auf.prototype={
gke(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aO()
v=w.w=new B.ar4(w,x)}return v},
aFe(d){d.ip(0,new B.auj(this),new B.auk(this),y.a)}}
B.ar4.prototype={
aq(d){var x=this.b
x.e=x.d=null
return this.aAN(0)}}
B.afk.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$iby:1}
B.wZ.prototype={
J(){return"RTCSignalingState."+this.b}}
B.SE.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wX.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.n9.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abj.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wY.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aSd.prototype={}
B.QN.prototype={}
B.Hk.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNf.prototype={}
B.Ik.prototype={}
B.SF.prototype={}
B.bSy.prototype={}
B.abh.prototype={}
B.Il.prototype={}
B.Ij.prototype={}
B.aSp.prototype={}
B.SG.prototype={}
B.aSu.prototype={}
B.C7.prototype={}
B.UH.prototype={}
B.SH.prototype={}
B.SJ.prototype={
aqq(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SJ(x,w,v)},
bdT(d){return this.aqq(null,d,null,null)},
k(d){var x=this
return A.Z(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ao<~>()","~()","~(J4)","bn(Ik)","bn(SH)","bn(n9)","~(@)","oh(@)","Ij(ap)","al<m,@>(Il)","bn(bTb)","~(uc)"])
B.aYz.prototype={
$0(){return J.caj(this.a.bc())},
$S:1}
B.aYA.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.af(v)
if(y.i.b(u)){x=u
w=A.b9(v)
this.b.dL(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bNC.prototype={
$1(d){var x,w,v,u=$.aY().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a0.f7(A.N(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:16}
B.bNB.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avF.prototype={
$1(d){if(d==null)return null
return A.bH(J.o(d))},
$S:144}
B.b9C.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9B())},
$S:0}
B.b9B.prototype={
$0(){},
$S:0}
B.b9o.prototype={
$1(d){this.a.wz("candidat_ice",d,!1)},
$S:113}
B.b9p.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9n(x))},
$S:0}
B.b9n.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9q.prototype={
$0(){this.a.lK(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9r.prototype={
$0(){},
$S:0}
B.b9s.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9m(x,w))},
$S:41}
B.b9m.prototype={
$0(){return this.a.CW=new A.aI(Date.now(),0,!1).eK(this.b)},
$S:0}
B.b9t.prototype={
$1(d){},
$S:202}
B.b9u.prototype={
$1(d){this.a.wF()},
$S:41}
B.b91.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wz("annule",C.aB,!1)
x.lK(A.v("Pas de r\xe9ponse"))}},
$S:0}
B.b94.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.v("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.v("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b95.prototype={
$1(d){this.a.wz("candidat_ice",d,!1)},
$S:113}
B.b96.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b93(x))},
$S:0}
B.b93.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b97.prototype={
$0(){this.a.lK(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b98.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b99.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b92(x,w))},
$S:41}
B.b92.prototype={
$0(){return this.a.CW=new A.aI(Date.now(),0,!1).eK(this.b)},
$S:0}
B.b9a.prototype={
$1(d){},
$S:202}
B.b9b.prototype={
$1(d){this.a.wF()},
$S:41}
B.b9w.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.SJ()},
$S:33}
B.b9x.prototype={
$1(d){this.a.lK(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.b9y.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a2j("offre",d)},
$S:1086}
B.b9z.prototype={
$1(d){this.a.lK(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:18}
B.b9l.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9i.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aI(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b9j.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9k.prototype={
$1(d){var x=this.a.c
if(x!=null)A.V(x,!1).ca()},
$S:6}
B.b9v.prototype={
$1(d){return A.B(y.N,y.z)},
$S:185}
B.b8Y.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8W.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b8X.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b90.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8V.prototype={
$1(d){var x=null,w=A.k(A.v("Statistiques de l\u2019appel"),x,x,x,x,x,C.d2,x,x,x),v=this.a,u=A.ee(A.k(v,x,x,x,x,x,C.d2,x,x,x),x,C.r,x,x,C.w)
return A.cf(A.a([A.aZ(!1,A.k(A.v("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8T(d),x,x),A.aZ(!1,A.k(A.v("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8U(v,d),x,x)],y.p),D.q0,u,x,w)},
$S:10}
B.b8T.prototype={
$0(){return A.V(this.a,!1).ca()},
$S:0}
B.b8U.prototype={
$0(){var x,w,v=null
A.yZ(new A.rp(this.a))
x=this.b
A.V(x,!1).ca()
w=A.v("Statistiques copi\xe9es.")
x.E(y.q).f.N(A.ab(v,v,v,v,v,C.i,v,A.k(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8Z.prototype={
$0(){},
$S:0}
B.b9_.prototype={
$0(){},
$S:0}
B.b9d.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).ca()
x.G_()},
$S:0}
B.b9e.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).ca()
x.G2()},
$S:0}
B.b9f.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).ca()
x.FJ()},
$S:0}
B.b9g.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.V(w,!1).Yg().bb(0,new B.b9c(x),y.H)},
$S:0}
B.b9c.prototype={
$1(d){return this.a.alc()},
$S:11}
B.b9h.prototype={
$1(d){return A.fL(!0,A.Q(this.a,C.m,C.h,C.H),C.M,!0)},
$S:267}
B.b9A.prototype={
$2(d,e){if(!d)this.a.Iu()},
$S:228}
B.bBw.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c1C(A.ah(u,u,C.j,u,u,new A.ar(u,u,A.d3(C.t.bG(t*(1-s)),3),u,u,u,C.bw),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ah(u,u,C.j,u,u,new A.ar(u,u,A.d3(C.t,2),u,u,u,C.bw),u,w,u,u,u,u,u,w)
e.toString
return A.f_(C.T,A.a([s,w,e],y.p),C.i,C.bj,u)},
$S:1087}
B.bO1.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1088}
B.aXq.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.N(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXr.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aMA(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXs.prototype={
$1(d){var x
if(d===D.Of){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXp.prototype={
$0(){var x=this.a
if(x.ay){x.C0()
x=x.ch
if(x!=null)x.$0()}},
$S:21}
B.ayT.prototype={
$1(d){return this.a.a47()},
$S:19}
B.ayU.prototype={
$0(){var x=this.a
if(!x.e)x.FT()},
$S:0}
B.bOu.prototype={
$1(d){return d.length!==0},
$S:12}
B.aNv.prototype={
$1(d){return this.a.push(B.bS_(d))},
$S:19}
B.aNw.prototype={
$1(d){return this.a.push(B.bS_(d))},
$S:19}
B.aNs.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:24}
B.aNt.prototype={
$1(d){},
$S:24}
B.aNu.prototype={
$1(d){},
$S:24}
B.aNh.prototype={
$0(){return!1},
$S:49}
B.aNi.prototype={
$0(){return!1},
$S:49}
B.aNj.prototype={
$1(d){J.fw(d,new B.aNg(this.a))},
$S:113}
B.aNg.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.aSg.prototype={
$1(d){},
$S:24}
B.aSh.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ik(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:24}
B.aSi.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.csT(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bVb())switch(w.cx.a){case 0:w.cy=D.Ok
break
case 1:w.cy=D.Ol
break
case 3:w.cy=D.Om
break
case 5:w.cy=D.Oi
break
case 6:w.cy=D.Oj
break
case 7:w.cy=D.um
break
default:break}},
$S:31}
B.aSj.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.csU(w.iceGatheringState)},
$S:31}
B.aSk.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cv2(w.signalingState)},
$S:31}
B.aSl.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cuC(w.connectionState)},
$S:31}
B.aSm.prototype={
$1(d){},
$S:31}
B.aSn.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bS_(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a2(w).i("d_<1,ap>"))
v=J.cF(w,new B.aSf(v),y.h)
u.$1(new B.SH(A.G(v,!0,v.$ti.i("av.E")),x))}},
$S:24}
B.aSf.prototype={
$1(d){return new B.oh(d,this.a.as)},
$S:z+7}
B.aSo.prototype={
$2(d,e){var x,w,v=y.M.a(A.Eq(d)),u=A.B(y.N,y.z)
for(x=v.gel(v),x=x.ga1(x);x.t();){w=x.gG(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.UH(d.type,u))},
$S:1089}
B.aSs.prototype={
$1(d){var x="id",w=y.f.a(A.Eq(d)),v=J.d5(w)
if(v.ai(w,x))v.j(w,x,C.e.u(A.iG(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.Ij()},
$S:z+8}
B.aSr.prototype={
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
k=B.c68(p.h(0,"priority"))
l=k==null?D.un:k
this.a.push(new B.Il(q,r,s,u,t,v,w,x,j,l,B.c68(p.h(0,"networkPriority"))))},
$S:19}
B.aSq.prototype={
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
this.a.push(new B.abh())},
$S:19}
B.aSt.prototype={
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
x=$.ca7()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bOC.prototype={
$1(d){return J.jt(self.window.navigator.userAgent,A.bO(d,!1,!1))},
$S:12}
B.aSz.prototype={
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
x.adT(t)
v=y.bU.c
w.push(A.hu(t,"canplay",new B.aSv(x),!1,v))
w.push(A.hu(t,"resize",new B.aSw(x),!1,v))
w.push(A.hu(t,"error",new B.aSx(t),!1,v))
w.push(A.hu(t,"ended",new B.aSy(),!1,v))
return t},
$S:145}
B.aSv.prototype={
$1(d){this.a.anz()},
$S:19}
B.aSw.prototype={
$1(d){this.a.anz()},
$S:19}
B.aSx.prototype={
$1(d){var x,w,v=this.a.error
A.pf("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.JE.h(0,A.aj(v,"code"))
x.toString
w=!J.p(A.aj(v,"message"),"")?A.aj(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.n2(x,C.JD.h(0,A.aj(v,"code")),w,null))},
$S:16}
B.aSy.prototype={
$1(d){},
$S:19}
B.aSA.prototype={
$0(){},
$S:0}
B.aSC.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSB.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHn("RTCVideoRenderer-"+w.Q)
else w=A.ah(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.cA(A.ah(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1090}
B.aGz.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.hY(w.gkY(w),new B.aGy(v),w.grk())},
$S:0}
B.aGy.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.ajT()
x=x.b
x===$&&A.c()
x.aq(0)},
$S:0}
B.bcI.prototype={
$1(d){},
$S:18}
B.axM.prototype={
$1(d){this.a.cV(0,this.b)},
$S:24}
B.axN.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hC(new B.K0("Failed to connect WebSocket"))
else this.b.afb(1006,"error")},
$S:24}
B.axO.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cq("data")
if(typeof x==="string")w.b=new B.Jx(A.bh(x))
else if(typeof x==="object"&&A.bZH(y.m.a(x),"ArrayBuffer"))w.b=new B.F2(A.Hu(y.R.a(x),0,null))
else throw A.j(A.ac("unexpected message type: "+J.az(x).k(0)))
v.D(0,w.bc())},
$S:16}
B.axP.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cV(0,this.b)
this.b.afb(d.code,d.reason)},
$S:24}
B.auj.prototype={
$1(d){var x=d.b,w=this.a
new A.cI(x,A.y(x).i("cI<1>")).dd(new B.aug(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cI(x,A.y(x).i("cI<1>")).bmb(new B.auh(d),new B.aui(w,d))
w.f.dc(0)},
$S:z+10}
B.aug.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jx
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,w)
break $label0$0}x=d instanceof B.F2
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,v)
break $label0$0}if(d instanceof B.Ft){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.aq(0)}}},
$S:z+11}
B.auh.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.as(B.bTc())
s=A.bE(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abJ(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abJ(new Uint8Array(A.bu(u)))
break $label1$1}t=A.aV("Cannot send "+J.az(d).k(0))
throw A.j(t)}}catch(r){if(!(A.af(r) instanceof B.K_))throw r}},
$S:14}
B.aui.prototype={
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
if(!(A.af(q) instanceof B.K_))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.auk.prototype={
$1(d){var x,w=d instanceof A.Vn?d:new B.afk(J.o(d)),v=this.a
v.f.hC(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.fW(w)
v=v.a
v===$&&A.c()
v.aq(0)},
$S:31};(function aliases(){var x=B.G4.prototype
x.aAN=x.aq
x=B.a2b.prototype
x.aEw=x.n})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xo.prototype,"ganq","anr",2)
w(v,"gakR","Iu",0)
w(v,"galb","alc",1)
w(v,"gaed","PY",0)
w(v,"gaeb","PX",0)
w(v,"gae9","PV",0)
w(v,"gaea","G_",0)
w(v,"gaee","PZ",0)
w(v,"gak0","aZN",1)
x(v=B.a4V.prototype,"gb2I","b2J",6)
w(v,"gb13","a47",1)
w(B.SI.prototype,"gdY","n",0)
w(B.SL.prototype,"gaYA","aYB",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.W,[B.G4,B.avD,B.J4,B.a5e,B.aXo,B.a4V,B.a8F,B.aSd,B.QN,B.Hk,B.aNf,B.SF,B.SG,B.aSu,B.adQ,B.Y3,B.adP,B.yO,B.uc,B.K0,B.afk,B.Ik,B.bSy,B.abh,B.Il,B.Ij,B.aSp,B.C7,B.UH,B.SH,B.SJ])
v(B.Ui,A.fA)
w(A.z_,[B.aYz,B.bNB,B.b9C,B.b9B,B.b9p,B.b9n,B.b9q,B.b9r,B.b9m,B.b91,B.b94,B.b96,B.b93,B.b97,B.b98,B.b92,B.b9l,B.b9i,B.b9j,B.b8Y,B.b8W,B.b8X,B.b90,B.b8T,B.b8U,B.b8Z,B.b9_,B.b9d,B.b9e,B.b9f,B.b9g,B.aXp,B.ayU,B.aNh,B.aNi,B.aSA,B.aSC,B.aGz,B.aGy,B.aui])
w(A.px,[B.aYA,B.bNC,B.avF,B.b9o,B.b9s,B.b9t,B.b9u,B.b95,B.b99,B.b9a,B.b9b,B.b9w,B.b9x,B.b9y,B.b9z,B.b9k,B.b9v,B.b8V,B.b9c,B.b9h,B.bO1,B.aXq,B.aXr,B.aXs,B.ayT,B.bOu,B.aNv,B.aNw,B.aNs,B.aNt,B.aNu,B.aNj,B.aSg,B.aSh,B.aSi,B.aSj,B.aSk,B.aSl,B.aSm,B.aSn,B.aSf,B.aSs,B.aSr,B.aSq,B.aSt,B.bOC,B.aSz,B.aSv,B.aSw,B.aSx,B.aSy,B.bcI,B.axM,B.axN,B.axO,B.axP,B.auj,B.aug,B.auh,B.auk])
w(A.O,[B.vy,B.Lh,B.SK])
w(A.T,[B.Xo,B.a2b,B.SL])
w(A.NV,[B.b9A,B.bBw,B.aNg,B.aSo,B.aSB])
w(A.a3,[B.ahk,B.Ws,B.xP])
v(B.alW,B.a2b)
v(B.aSe,B.aSd)
v(B.oh,B.QN)
v(B.a9b,B.Hk)
v(B.QM,B.aNf)
v(B.abg,B.SF)
v(B.abi,B.SG)
v(B.bSz,B.aSu)
v(B.SI,A.du)
w(B.adQ,[B.a7m,B.auf])
w(B.uc,[B.Jx,B.F2,B.Ft])
v(B.K_,B.K0)
v(B.ar4,B.G4)
w(A.aiW,[B.wZ,B.SE,B.wX,B.n9,B.abj,B.wY])
x(B.a2b,A.eZ)})()
A.aqI(b.typeUniverse,JSON.parse('{"G4":{"ec":["1"]},"Ui":{"fA":["1","2"],"fA.S":"1","fA.T":"2"},"Lh":{"O":[],"l":[]},"vy":{"O":[],"l":[]},"Xo":{"T":["vy"]},"ahk":{"a3":[],"l":[]},"Ws":{"a3":[],"l":[]},"xP":{"a3":[],"l":[]},"alW":{"T":["Lh"]},"oh":{"QN":[]},"a9b":{"Hk":[]},"abg":{"SF":[]},"abi":{"SG":[]},"SI":{"du":["SJ"],"aT":[]},"SK":{"O":[],"l":[]},"SL":{"T":["SK"]},"Y3":{"ec":["1"]},"yO":{"bTb":[]},"Jx":{"uc":[]},"F2":{"uc":[]},"Ft":{"uc":[]},"K0":{"by":[]},"K_":{"by":[]},"ar4":{"ec":["@"]},"afk":{"by":[]}}'))
A.c2T(b.typeUniverse,JSON.parse('{"G4":1,"Y3":1,"adQ":1}'))
var y=(function rtii(){var x=A.aq
return{b:x("yO"),L:x("by"),_:x("ao<@>"),x:x("ao<~>"),T:x("C<al<m,J>>"),t:x("C<al<m,@>>"),Q:x("C<Hk>"),B:x("C<abh>"),O:x("C<Il>"),o:x("C<UH>"),d:x("C<ji<@>>"),s:x("C<m>"),p:x("C<l>"),r:x("C<W?>"),m:x("ap"),M:x("Qu<W?,W?>"),l:x("E<ap>"),F:x("E<al<m,@>>"),J:x("E<UH>"),j:x("E<@>"),I:x("E<u>"),P:x("al<m,@>"),f:x("al<@,@>"),E:x("QN"),G:x("Hk"),h:x("oh"),R:x("q4"),a:x("bn"),K:x("W"),W:x("Ij"),Y:x("SF"),e:x("SG"),v:x("C7"),Z:x("adP<W?>"),N:x("m"),i:x("qF"),k:x("fv"),D:x("uc"),U:x("ak<m>"),g:x("cX<J4>"),n:x("cX<~>"),V:x("b6<yO>"),u:x("b6<@>"),w:x("b6<~>"),bU:x("Xv<ap>"),C:x("p2<ap>"),cF:x("at<yO>"),c:x("at<@>"),d4:x("at<~>"),q:x("E1"),y:x("J"),z:x("@"),S:x("u"),A:x("ap?"),cO:x("al<m,@>?"),X:x("W?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.q0=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a1k=new B.a5e(C.bS)
D.a5n=new A.X(8,20,8,20)
D.a5I=new A.eq(1,C.aY,C.vb,null)
D.B0=new A.a4(57639,"MaterialIcons",null,!1)
D.a7l=new A.a4(58337,"MaterialIcons",null,!1)
D.a7m=new A.a4(58341,"MaterialIcons",null,!1)
D.a7t=new A.a4(58721,"MaterialIcons",null,!0)
D.a7x=new A.a4(58888,"MaterialIcons",null,!1)
D.a7A=new A.a4(59048,"MaterialIcons",null,!1)
D.a7B=new A.a4(59049,"MaterialIcons",null,!1)
D.aaa=new A.a9(C.rg,null,C.f,null,null)
D.aa9=new A.a9(C.rg,28,C.f,null,null)
D.a7E=new A.a4(61044,"MaterialIcons",null,!1)
D.aaj=new A.a9(D.a7E,null,C.f,null,null)
D.Bf=new A.a4(58923,"MaterialIcons",null,!1)
D.aam=new A.a9(D.Bf,null,C.f,null,null)
D.aal=new A.a9(D.Bf,20,C.f,null,null)
D.alg=A.a(x([1,2,4,8,16]),A.aq("C<u>"))
D.E9=A.a(x([]),y.Q)
D.JR=new A.fp("FlutterWebRTC.Method",C.b3,null)
D.aC6=new B.n9(0,"RTCIceConnectionStateNew")
D.aC7=new B.n9(1,"RTCIceConnectionStateChecking")
D.aC8=new B.n9(2,"RTCIceConnectionStateCompleted")
D.aC9=new B.n9(3,"RTCIceConnectionStateConnected")
D.aCa=new B.n9(4,"RTCIceConnectionStateCount")
D.Of=new B.n9(5,"RTCIceConnectionStateFailed")
D.aCb=new B.n9(6,"RTCIceConnectionStateDisconnected")
D.Og=new B.n9(7,"RTCIceConnectionStateClosed")
D.Oh=new B.SE(0,"RTCIceGatheringStateNew")
D.aCc=new B.SE(1,"RTCIceGatheringStateGathering")
D.aCd=new B.SE(2,"RTCIceGatheringStateComplete")
D.um=new B.wX(0,"RTCPeerConnectionStateClosed")
D.Oi=new B.wX(1,"RTCPeerConnectionStateFailed")
D.Oj=new B.wX(2,"RTCPeerConnectionStateDisconnected")
D.Ok=new B.wX(3,"RTCPeerConnectionStateNew")
D.Ol=new B.wX(4,"RTCPeerConnectionStateConnecting")
D.Om=new B.wX(5,"RTCPeerConnectionStateConnected")
D.On=new B.wY(0,"veryLow")
D.un=new B.wY(1,"low")
D.Oo=new B.wY(2,"medium")
D.Op=new B.wY(3,"high")
D.aCe=new B.wZ(0,"RTCSignalingStateStable")
D.aCf=new B.wZ(1,"RTCSignalingStateHaveLocalOffer")
D.aCg=new B.wZ(2,"RTCSignalingStateHaveRemoteOffer")
D.aCh=new B.wZ(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aCi=new B.wZ(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Oq=new B.wZ(5,"RTCSignalingStateClosed")
D.aCj=new B.SJ(0,0,0)
D.uo=new B.abj(0,"RTCVideoViewObjectFitContain")
D.Or=new B.abj(1,"RTCVideoViewObjectFitCover")
D.vK=new A.A(!0,C.az,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLY=new A.A(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bU5=null
$.c24=!1
$.c0c=1
$.cvp=A.N(["very-low",D.On,"low",D.un,"medium",D.Oo,"high",D.Op],y.N,A.aq("wY"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cz3","atD",()=>new B.aSe())
x($,"cx7","bVb",()=>C.c.q(A.aj(A.aj(A.aj(A.bUS(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cDU","ca7",()=>A.N([D.On,"very-low",D.un,"low",D.Oo,"medium",D.Op,"high"],A.aq("wY"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"pNpXnJph7FV6s1li1QjgHm8qeRA=");