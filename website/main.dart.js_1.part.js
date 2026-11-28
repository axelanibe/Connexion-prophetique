((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FR:function FR(){},TZ:function TZ(d){this.$ti=d},aXW:function aXW(d){this.a=d},aXX:function aXX(d,e){this.a=d
this.b=e},
c31(d){var x
B.bL4()
if(d.length===0)return
x=A.bC(new B.bLJ(d))
self.window.addEventListener("beforeunload",x)
$.bSh=new B.bLI(x)},
bL4(){var x=$.bSh
if(x!=null)x.$0()
$.bSh=null},
bLJ:function bLJ(d){this.a=d},
bLI:function bLI(d){this.a=d},
av0(d){var x,w,v=new B.av1(),u=J.L(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.a4(u.h(d,"appele_id"))
A.a4(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.av_(t,x,w)},
bQT(d){var x,w,v,u=J.L(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.me(t,y.N,y.z):C.aB
if(u.h(d,"cree_le")!=null)A.bQ(J.o(u.h(d,"cree_le")))
return new B.IS(s,x,w,v)},
caL(d){var x,w,v,u,t,s,r=J.L(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a12
x=A.a([],y.t)
for(r=J.a7(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.me(s,u,t))}return new B.a4P(x)},
c3S(d){var x=J.L(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.p9(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.amA(w,v)},
cp5(d){var x,w,v=J.L(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.amD(u,A.jq(w)?w:null,v)},
av_:function av_(d,e,f){this.a=d
this.c=e
this.w=f},
av1:function av1(){},
IS:function IS(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a4P:function a4P(d){this.a=d},
asv(d){return B.cpZ(d)},
cpZ(d){var x=0,w=A.i(y.y),v
var $async$asv=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$asv,w)},
bWE(d,e,f,g,h,i,j,k,l,m){return new B.vv(f,m,h,l,i,d,j,k,e,g,null)},
c0p(d,e,f,g,h,i,j,k,l,m,n){return new B.agQ(e,g,f,d,n,k,j,i,h,l,m,null)},
c27(d,e){var x=null
return new A.a1(C.mb,A.l(d.toUpperCase(),x,2,C.a_,x,x,A.bD(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.Q,x,x,!0,x,1.2,x,x,x,x,x,x),C.al,x,x),x)},
vv:function vv(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
X7:function X7(d,e){var _=this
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
b8W:function b8W(d){this.a=d},
b8V:function b8V(){},
b8I:function b8I(d){this.a=d},
b8J:function b8J(d){this.a=d},
b8H:function b8H(d){this.a=d},
b8K:function b8K(d){this.a=d},
b8L:function b8L(){},
b8M:function b8M(d){this.a=d},
b8G:function b8G(d,e){this.a=d
this.b=e},
b8N:function b8N(){},
b8O:function b8O(d){this.a=d},
b8l:function b8l(d){this.a=d},
b8o:function b8o(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8q:function b8q(d){this.a=d},
b8n:function b8n(d){this.a=d},
b8r:function b8r(d){this.a=d},
b8s:function b8s(d){this.a=d},
b8t:function b8t(d){this.a=d},
b8m:function b8m(d,e){this.a=d
this.b=e},
b8u:function b8u(){},
b8v:function b8v(d){this.a=d},
b8Q:function b8Q(d){this.a=d},
b8R:function b8R(d){this.a=d},
b8S:function b8S(d){this.a=d},
b8T:function b8T(d){this.a=d},
b8F:function b8F(d){this.a=d},
b8C:function b8C(d,e){this.a=d
this.b=e},
b8D:function b8D(d){this.a=d},
b8E:function b8E(d){this.a=d},
b8P:function b8P(){},
b8h:function b8h(d,e){this.a=d
this.b=e},
b8f:function b8f(d,e){this.a=d
this.b=e},
b8g:function b8g(d,e){this.a=d
this.b=e},
b8k:function b8k(d){this.a=d},
b8e:function b8e(d){this.a=d},
b8c:function b8c(d){this.a=d},
b8d:function b8d(d,e){this.a=d
this.b=e},
b8i:function b8i(){},
b8j:function b8j(){},
b8x:function b8x(d){this.a=d},
b8y:function b8y(d){this.a=d},
b8z:function b8z(d){this.a=d},
b8A:function b8A(d){this.a=d},
b8w:function b8w(d){this.a=d},
b8B:function b8B(d){this.a=d},
b8U:function b8U(d){this.a=d},
agQ:function agQ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wa:function Wa(d,e){this.c=d
this.a=e},
xO:function xO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
L0:function L0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alm:function alm(d,e){var _=this
_.d=$
_.eg$=d
_.bk$=e
_.c=_.a=null},
bzC:function bzC(d,e){this.a=d
this.b=e},
a1N:function a1N(){},
csL(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a7(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.c.bn(j,"video/"))m=C.c.c7(j,6)}else if(l==="outbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.ba(k.h(0,"bytesSent"))
n=l==null?d:C.e.u(l)
l=A.ba(k.h(0,"packetsSent"))
o=l==null?d:C.e.u(l)
u=A.ba(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.ba(k.h(0,"frameWidth"))
v=l==null?d:C.e.u(l)
l=A.ba(k.h(0,"frameHeight"))
w=l==null?d:C.e.u(l)}else if(l==="remote-inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.ba(k.h(0,a2))
p=l==null?d:C.e.u(l)
r=A.ba(k.h(0,"jitter"))
if(r==null)r=d
i=A.ba(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.p(k.h(0,a0),a1)){l=A.ba(k.h(0,a2))
q=l==null?d:C.e.u(l)
s=A.ba(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.p(k.h(0,"state"),"succeeded")){i=A.ba(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.ba(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.u(l)
l=A.ba(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.u(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.N(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c3b(d){var x=new B.bM8(),w=J.L(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aL(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bM8:function bM8(){},
aWO:function aWO(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWQ:function aWQ(d){this.a=d},
aWR:function aWR(d){this.a=d},
aWS:function aWS(d){this.a=d},
aWP:function aWP(d){this.a=d},
a4v:function a4v(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
ayf:function ayf(d){this.a=d},
ayg:function ayg(d){this.a=d},
c3q(d){var x=y.U,w=A.G(new A.ak(A.a(d.split(" "),y.s),new B.bMB(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gS(w),0).toUpperCase()
return(J.q(C.b.gS(w),0)+J.q(C.b.gaD(w),0)).toUpperCase()},
bMB:function bMB(){},
a8d:function a8d(){this.a=null},
aRM:function aRM(){},
od:function od(d,e){this.e=d
this.b=e},
aMP:function aMP(d){this.a=d},
aMQ:function aMQ(d){this.a=d},
bQ7(d){var x=new B.a8K(d)
x.aEO(d)
return x},
a8K:function a8K(d){this.d=d
this.c=null},
aMM:function aMM(d){this.a=d},
aMN:function aMN(d){this.a=d},
aMO:function aMO(d){this.a=d},
Qw:function Qw(){},
aMB:function aMB(){},
aMC:function aMC(){},
aMD:function aMD(d){this.a=d},
aMA:function aMA(d){this.a=d},
cgc(d,e){var x=y.N
x=new B.aaN(d,e,A.A(x,y.E),A.A(x,y.z))
x.aEY(d,e)
return x},
aaN:function aaN(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRO:function aRO(d){this.a=d},
aRP:function aRP(d){this.a=d},
aRQ:function aRQ(d){this.a=d},
aRR:function aRR(d){this.a=d},
aRS:function aRS(d){this.a=d},
aRT:function aRT(d){this.a=d},
aRU:function aRU(d){this.a=d},
aRV:function aRV(d){this.a=d},
aRN:function aRN(d){this.a=d},
aRW:function aRW(d){this.a=d},
cgf(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.cZ(x,A.a0(x).i("cZ<1,ap>"))
x=J.cC(x,new B.aS_(),y.W)
return A.G(x,!0,x.$ti.i("au.E"))},
cge(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aG(x,new B.aRZ(w))
return w},
cgd(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aG(x,new B.aRY(w))
return w},
aS_:function aS_(){},
aRZ:function aRZ(d){this.a=d},
aRY:function aRY(d){this.a=d},
aaP:function aaP(d){this.a=d},
aS0:function aS0(){},
bQJ:function bQJ(d){this.a=d},
crf(){return C.b.lP(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bMJ())!==-1},
bMJ:function bMJ(){},
bZl(){var x=A.a([],y.d),w=$.bZm
$.bZm=w+1
return new B.Sq(w,x,D.aBC,$.af())},
Sq:function Sq(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aS6:function aS6(d){this.a=d},
aS2:function aS2(d){this.a=d},
aS3:function aS3(d){this.a=d},
aS4:function aS4(d){this.a=d},
aS5:function aS5(){},
bQK(d,e,f){return new B.Ss(d,f,e,null)},
Ss:function Ss(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
St:function St(){this.c=this.a=null},
aS7:function aS7(){},
aS9:function aS9(d){this.a=d},
aS8:function aS8(d){this.a=d},
bXj(d,e,f,g){var x,w={}
w.a=d
x=new B.a6W(g.i("a6W<0>"))
x.aEw(e,f,w,g)
return x},
a6W:function a6W(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aFU:function aFU(d,e){this.a=d
this.b=e},
aFT:function aFT(d){this.a=d},
XK:function XK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bbM:function bbM(){},
adl:function adl(d){this.b=this.a=$
this.$ti=d},
adm:function adm(){},
bOR(d,e){return B.c9L(d,e)},
c9L(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bOR=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.Xd("ws")&&!d.Xd("wss"))throw A.j(A.fj(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yO(r,A.hC(null,null,null,!1,y.D))
u=new A.as($.az,y.cF)
p=new A.b5(u,y.V)
if(J.p(r.readyState,1))p.cT(0,q)
else if(J.p(r.readyState,2)||J.p(r.readyState,3))p.hx(new B.JL("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.oW(r,"open",!1,y.C).gS(0).ba(0,new B.ax8(p,q),y.H)
t=y.C
s=y.H
new A.oW(r,"error",!1,t).gS(0).ba(0,new B.ax9(p,q),s)
A.hq(r,"message",new B.axa(q),!1,y.m)
new A.oW(r,"close",!1,t).gS(0).ba(0,new B.axb(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bOR,w)},
yO:function yO(d,e){this.a=d
this.b=e},
ax8:function ax8(d,e){this.a=d
this.b=e},
ax9:function ax9(d,e){this.a=d
this.b=e},
axa:function axa(d){this.a=d},
axb:function axb(d,e){this.a=d
this.b=e},
bRo(){return new B.JK("Connection Closed")},
u8:function u8(){},
Jg:function Jg(d){this.a=d},
EQ:function EQ(d){this.a=d},
Ff:function Ff(d,e){this.a=d
this.b=e},
JL:function JL(d){this.a=d},
JK:function JK(d){this.a=d},
c9a(d){var x=null,w=$.az,v=new B.adl(y.Z),u=y.X,t=A.hC(x,x,x,!0,u),s=A.hC(x,x,x,!0,u)
v.a=B.bXj(new A.cH(s,A.y(s).i("cH<1>")),new A.Lu(t),!0,u)
v.b=B.bXj(new A.cH(t,A.y(t).i("cH<1>")),new A.Lu(s),!1,u)
v=new B.atF(new A.b5(new A.as(w,y.d4),y.w),v)
v.aEg(d)
return v},
atF:function atF(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
atJ:function atJ(d){this.a=d},
atG:function atG(d){this.a=d},
atH:function atH(d){this.a=d},
atI:function atI(d,e){this.a=d
this.b=e},
atK:function atK(d){this.a=d},
aqu:function aqu(d,e){this.b=d
this.a=e},
aeS:function aeS(d){this.a=d},
cqQ(d){switch(d){case"new":return D.aBp
case"checking":return D.aBq
case"connected":return D.aBs
case"completed":return D.aBr
case"failed":return D.NX
case"disconnected":return D.aBu
case"closed":return D.NY
case"count":return D.aBt}return D.NY},
cqR(d){switch(d){case"new":return D.NZ
case"gathering":return D.aBv
case"complete":return D.aBw}return D.NZ},
ct0(d){switch(d){case"stable":return D.aBx
case"have-local-offer":return D.aBy
case"have-local-pranswer":return D.aBA
case"have-remote-offer":return D.aBz
case"have-remote-pranswer":return D.aBB
case"closed":return D.O7}return D.O7},
csA(d){switch(d){case"new":return D.O1
case"connecting":return D.O2
case"connected":return D.O3
case"closed":return D.uc
case"disconnected":return D.O0
case"failed":return D.O_}return D.uc},
c4f(d){if(d==null)return null
return $.ctn.h(0,d)},
wX:function wX(d,e){this.a=d
this.b=e},
Sm:function Sm(d,e){this.a=d
this.b=e},
wV:function wV(d,e){this.a=d
this.b=e},
n3:function n3(d,e){this.a=d
this.b=e},
aaQ:function aaQ(d,e){this.a=d
this.b=e},
wW:function wW(d,e){this.a=d
this.b=e},
aRL:function aRL(){},
Qx:function Qx(){},
H8:function H8(){},
aMz:function aMz(){},
I8:function I8(d,e,f){this.a=d
this.b=e
this.c=f},
Sn:function Sn(){},
bQI:function bQI(){},
aaO:function aaO(){},
I9:function I9(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
I7:function I7(){},
aRX:function aRX(d){this.d=d},
So:function So(){},
aS1:function aS1(){},
C4:function C4(d,e){this.a=d
this.b=e},
Un:function Un(d,e){this.b=d
this.d=e},
Sp:function Sp(d,e){this.b=d
this.c=e},
Sr:function Sr(d,e,f){this.a=d
this.b=e
this.c=f},
bSB(){var x=0,w=A.i(y.H),v
var $async$bSB=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bSB,w)},
bPL(d){var x=0,w=A.i(y.y)
var $async$bPL=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.j("The is not a video track => "+d.k(0))
throw A.j("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bPL,w)},
a93(d){var x=0,w=A.i(y.H),v
var $async$a93=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b1z("enableSpeakerphone",A.N(["enable",d],y.N,v),v,v),$async$a93)
case 2:return A.f(null,w)}})
return A.h($async$a93,w)},
aOE(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aOE=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.me(y.f.a(A.Eg(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.b(e.TQ(0,u),$async$aOE)
case 5:case 4:v=A.dl(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aOE,w)},
b1z(d,e,f,g){return B.cjD(d,e,f,g,f.i("0?"))},
cjD(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b1z=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b1y(),$async$b1z)
case 3:v=D.Jy.c_(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b1z,w)},
b1y(){var x=0,w=A.i(y.H),v,u
var $async$b1y=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.c0e?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.Jy.c_("initialize",A.N(["options",A.A(v,u)],v,u),!1,y.H),$async$b1y)
case 4:$.c0e=!0
case 3:return A.f(null,w)}})
return A.h($async$b1y,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.FR.prototype={
D(d,e){this.a.D(0,e)},
dH(d,e){this.a.dH(d,e)},
aq(d){return this.a.aq(0)},
$ieb:1}
B.TZ.prototype={
hH(d){var x=A.co("subscription"),w=A.hC(new B.aXW(x),null,null,!0,this.$ti.y[1])
x.b=d.hS(new B.aXX(this,w),w.gos(w),w.grb())
return new A.cH(w,A.y(w).i("cH<1>"))}}
B.av_.prototype={}
B.IS.prototype={}
B.a4P.prototype={}
B.vv.prototype={
P(){return new B.X7(A.b6(y.N),C.R)}}
B.X7.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.X()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWO(B.bZl(),B.bZl())
o.d!==$&&A.aH()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4v(new A.cY(n,n,y.g),new A.cY(n,n,y.n))
o.e!==$&&A.aH()
o.e=v
x.ch=new B.b8W(o)
o.fx=!0
u=new B.a8d()
o.fr!==$&&A.aH()
o.fr=u
t=w.x
if(t!=null){s=$.jr()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jr()
s=o.r
r=w.e
p=w.d
t.beq(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.SA()
return}if(x.f)u.rR("assets/audio/tonalite-appel.wav")
o.qL()},
n(){var x=this,w=x.cx
if(w!=null)w.a_(0)
w=x.cy
if(w!=null)w.a_(0)
w=x.db
if(w!=null)w.a_(0)
w=x.dx
if(w!=null)w.a_(0)
w=x.dy
if(w!=null)w.a_(0)
w=x.fr
w===$&&A.c()
w.e3()
if(x.fx)w.hB()
w=$.jr()
if(!(w.r&&w.a===x.r&&!x.y)){B.bL4()
w=x.d
w===$&&A.c()
w.hB()
w=x.e
w===$&&A.c()
w.KI()}x.aa()},
SA(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$SA=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.b_()
s.w=o.gMb()
o=$.jr()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aN(o,0,!1).eE(n)}B.c31(s.r)
u=4
s.a.toString
o=$.b_()
x=7
return A.b(o.cp("/messagerie/appels/"+s.r+"/signaux"),$async$SA)
case 7:r=e
for(o=J.a7(r),n=s.f;o.t();){q=o.gH(o)
p=B.bQT(q)
n.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lA(A.v("Appel termin\xe9"))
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
n.f=new B.b8I(s)
n.r=new B.b8J(s)
n.w=new B.b8K(s)
s.z=!0
if(o)s.p(new B.b8L())
s.db=A.kw(C.cD,new B.b8M(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.bG(n,A.y(n).i("bG<1>")).d8(s.gamy())
o=o.w
s.dy=new A.bG(o,A.y(o).i("bG<1>")).d8(new B.b8N())
s.cx=A.kw(C.es,new B.b8O(s))
s.wt()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$SA,w)},
aLF(){var x=this.cy
if(x!=null)x.a_(0)
this.cy=A.dg(C.dB,new B.b8l(this))},
qL(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qL=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qL)
case 10:r=a0
j=s.r=B.av0(r).a
x=8
break
case 9:i=$.b_()
x=11
return A.b(i.CN(j.c),$async$qL)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jr()
i.be8(j)
B.c31(s.r)
if(s.a.f)i.Vg()
q=B.av0(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lA(A.v("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.b_()
s.w=j.gMb()
f="ice"
s.a.toString
j=$.b_()
p=j.W3()
o=s.Hp()
x=12
return A.b(p,$async$qL)
case 12:n=a0
m=B.caL(n)
x=15
return A.b(o,$async$qL)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b8o(s))
x=16
return A.b(A.im(C.jM,null,y.z),$async$qL)
case 16:if(s.c==null){x=1
break}s.lA(null)
x=1
break
case 14:s.aLF()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vn(A.N(["iceServers",m.a],y.N,y.z),h),$async$qL)
case 17:j.f=new B.b8p(s)
j.r=new B.b8q(s)
j.w=new B.b8r(s)
if(s.c==null){x=1
break}s.p(new B.b8s(s))
i.bkV()
s.db=A.kw(C.cD,new B.b8t(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.bG(i,A.y(i).i("bG<1>")).d8(s.gamy())
i=j.w
s.dy=new A.bG(i,A.y(i).i("bG<1>")).d8(new B.b8u())
s.a.toString
i=$.b_()
l=i.b
if(l!=null&&J.ay(l)!==0){s.a.toString
$.b_()
j.UI(C.c.t6("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.kw(C.es,new B.b8v(s))
s.wt()
u=2
x=6
break
case 4:u=3
e=t
k=A.ac(e)
if(s.c==null){x=1
break}A.nA().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.axf(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eO?k.a:s.aVM(f)
j.E(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.l(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.lA(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qL,w)},
aVM(d){if(d==="ice")return A.v("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.v("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.v("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hp(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$Hp=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a0A(),$async$Hp)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.DG(s.a.d==="video"||s.at),$async$Hp)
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
return A.h($async$Hp,w)},
a0A(){var x=0,w=A.i(y.y),v,u=this
var $async$a0A=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.asv(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a0A,w)},
wt(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wt=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.b_()
x=7
return A.b(p.cp("/messagerie/appels/"+s.r+"/signaux"),$async$wt)
case 7:r=e
for(p=J.a7(r);p.t();){q=p.gH(p)
s.amz(B.bQT(q))}u=2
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
return A.h($async$wt,w)},
amz(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.If(d)
break
case"reponse":if(!t.a.f)return
v=B.c3S(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.TP(A.N(["sdp",v.a,"type",v.b],y.N,y.z)).ba(0,new B.b8Q(t),y.a).fD(new B.b8R(t))
break
case"candidat_ice":u=B.cp5(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.TI(A.N(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.Ch().ba(0,new B.b8S(t),y.a).fD(new B.b8T(t))
break
case"refuse":t.lA(A.v("Appel refus\xe9"))
break
case"annule":t.lA(A.v("Appel annul\xe9"))
break
case"termine":t.lA(A.v("Appel termin\xe9"))
break}},
If(d){return this.b1V(d)},
b1V(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$If=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c3S(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rd(),$async$If)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8F(s))
$.jr().asq("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.Ci(A.N(["sdp",o.a,"type",o.b],y.N,y.z)),$async$If)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.S8()
s.a1D("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lA(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$If,w)},
S8(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$S8=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.a_(0)
t=u.fr
t===$&&A.c()
t.e3()
u.p(new B.b8C(u,!1))
t=$.jr()
t.bn4()
s=u.Q
t.a8r(u.as,s)
B.bSB()
case 1:return A.f(v,w)}})
return A.h($async$S8,w)},
wn(d,e,f){return this.aNf(d,e,f)},
a1D(d,e){return this.wn(d,e,!0)},
aNf(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wn=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.b_()
x=6
return A.b(s.aqr(t.r,e,d),$async$wn)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lA(A.v("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wn,w)},
I5(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$I5=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.a_(0)
r=s.fr
r===$&&A.c()
r.e3()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.b_()
x=9
return A.b(q.L6(r,"termine"),$async$I5)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bL4()
$.jr().Ni()
r=s.c
if(r!=null)A.U(r,!1).c4()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$I5,w)},
akk(){var x=this
if(!x.x||x.y)return
$.jr().boC()
x.p(new B.b8D(x))
$.aQ.aU$.push(new B.b8E(x))},
lA(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.a_(0)
x=v.fr
x===$&&A.c()
x.e3()
x=v.r
if(x.length!==0){v.a.toString
w=$.b_()
w.L6(x,"termine").fD(new B.b8P())}if(d!=null&&v.c!=null)v.c.E(y.q).f.N(A.ag(u,u,u,u,u,C.i,u,A.l(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.bL4()
$.jr().Ni()
x=v.c
if(x!=null)A.U(x,!1).c4()},
Pv(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pv=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_D(u),$async$Pv)
case 2:if(v.c!=null)v.p(new B.b8h(v,u))
$.jr().a8r(v.as,u)
return A.f(null,w)}})
return A.h($async$Pv,w)},
Pu(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Pu=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.Po(!v.as),$async$Pu)
case 2:u=$.jr()
t=v.Q
u.a8r(v.as,t)
return A.f(null,w)}})
return A.h($async$Pu,w)},
Po(d){return this.aGu(d)},
aGu(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Po=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.EQ(d),$async$Po)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ac(o)
A.nA().$1("Appel : haut-parleur impossible : "+A.axf(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8f(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Po,w)},
Ps(){var x=0,w=A.i(y.H),v=this,u,t
var $async$Ps=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_z(u),$async$Ps)
case 2:if(v.c!=null)v.p(new B.b8g(v,u))
$.jr().bl5(u)
return A.f(null,w)}})
return A.h($async$Ps,w)},
FF(){var x=0,w=A.i(y.H),v=this,u
var $async$FF=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.TZ(),$async$FF)
case 2:return A.f(null,w)}})
return A.h($async$FF,w)},
alU(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jr()
if(w.x){u=A.v(v)
x=C.d.az(w.CW.a,1e6)
return u+" "+(C.c.c3(C.d.k(C.d.az(x,60)),2,"0")+":"+C.c.c3(C.d.k(C.d.au(x,60)),2,"0"))}if(w.z)return w.a.f?A.v("\xc7a sonne\u2026"):A.v(v)
return A.v("Connexion\u2026")},
Pw(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Pw=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.v("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.E(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.l(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Jg(),$async$Pw)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.v("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.E(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.l(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8k(u))
$.jr().asq("video")
u.a1D("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$Pw,w)},
Fo(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$Fo=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.OP(),$async$Fo)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cL(s)?A.v("Statistiques indisponibles pour cet appel."):B.c3b(s)
t=u.c
t.toString
x=4
return A.b(A.c5(null,null,!0,null,new B.b8e(r),t,null,!0,y.H),$async$Fo)
case 4:case 1:return A.f(v,w)}})
return A.h($async$Fo,w)},
FI(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$FI=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.BG(),$async$FI)
case 5:if(u.c!=null)u.p(new B.b8i())
x=1
break
case 4:x=6
return A.b(t.yx(),$async$FI)
case 6:if(!e){t=u.c
if(t!=null){s=A.v("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.E(y.q).f.N(A.ag(null,null,null,null,null,C.i,null,A.l(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8j())
case 1:return A.f(v,w)}})
return A.h($async$FI,w)},
aYk(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.a9Z,u,new B.b8x(v),!1,u,u,u,u,u,A.l(A.v("Basculer"),u,u,u,u,u,C.dg,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.c1(x?D.a7e:D.a7a,C.f,u,u)
t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b8y(v),!1,u,u,u,u,u,A.l(x?A.v("Arr\xeater le partage"):A.v("Partager l\u2019\xe9cran"),u,u,u,u,u,C.dg,u,u,u),u,u))}if(v.x){t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.a9W,u,new B.b8z(v),!1,u,u,u,u,u,A.l(A.v("Statistiques"),u,u,u,u,u,C.dg,u,u,u),u,u))
t.push(A.b7(!1,u,u,u,!0,u,u,!0,!1,D.a9N,u,new B.b8A(v),!1,u,u,u,u,u,A.l(A.v("R\xe9duire"),u,u,u,u,u,C.dg,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.fi(D.pN,new B.b8B(t),x,!1,u,y.H)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qw(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eo(p,B.bQK(o.e,!1,D.O8),C.r,!1,p,q.gadr(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.cy(A.S(A.a([new B.L0(x,v,u,56,p),C.K,B.c27(x,22),C.o,A.l(q.alU(),p,p,p,p,p,D.vA,p,p,p)],y.p),C.m,C.h,C.I),p,p)}o=A.a([A.S9(0,x),A.h6(p,A.rj(A.a6(12),B.bQK(o.d,!0,D.O8),C.bn),160,p,p,16,16,110),A.h6(p,new A.aw(36,36,A.aX(!1,D.a9Y,C.j,p,C.n,p,p,p,p,q.gadr(),p,A.cX(C.a0p,p,p,C.P,C.dl,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.h6(p,new B.Wa(q.gakj(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.h6(24,B.c0p(q.ay,!0,v,x,q.gadu(),q.gadq(),q.gads(),q.gadt(),q.gaj8(),q.gajZ(),!0),p,p,0,0,p,p))
o=A.eX(C.bs,o,C.i,C.bh,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.h6(p,A.tg(B.bQK(o.e,!1,D.ue),0),1,p,0,p,0,1))
if(q.x)v.push(A.h6(p,new B.Wa(q.gakj(),p),p,p,16,p,16,p))
o=B.c27(q.a.e,24)
u=A.l(q.alU(),p,p,p,p,p,D.vA,C.al,p,p)
t=q.a
s=t.e
t=t.r
t=A.aB(A.cy(new B.L0(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.S(A.a([C.K,o,C.o,new A.a1(C.mb,u,p),t,B.c0p(q.ay,!1,r,s,q.gadu(),q.gadq(),q.gads(),q.gadt(),q.gaj8(),q.gajZ(),q.x),C.K],x),C.m,C.h,C.k))
v=A.eX(C.bs,v,C.i,C.bh,p)
o=v}return A.aR1(w,A.dP(p,C.l,A.fB(!0,o,C.P,!0),p,p,p),new B.b8U(q),y.K)}}
B.agQ.prototype={
A(d){var x,w,v=this,u=null,t=A.a6(28),s=A.aB(new B.xO(C.r8,v.e,A.v("Haut-parleur"),v.x,u,u),1),r=v.f?D.a7h:D.a7i,q=A.v("Appel vid\xe9o")
r=A.aB(new B.xO(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a73:D.a72
w=y.p
q=A.aq(A.a([s,r,A.aB(new B.xO(x,q,A.v("Muet"),v.w,u,u),1)],w),C.m,C.h,C.k)
x=A.v("Plus")
return A.ah(u,A.S(A.a([q,C.K,A.aq(A.a([A.aB(new B.xO(C.AS,!1,x,v.r?v.Q:u,u,u),1),A.aB(new B.xO(D.AL,!1,A.v("Terminer"),v.as,C.ep,u),1),D.a5p],w),C.m,C.h,C.k)],w),C.m,C.h,C.I),C.j,u,u,new A.ar(D.pN,u,u,t,u,u,C.A),u,u,u,C.qA,D.a54,u,u,u)}}
B.Wa.prototype={
A(d){var x=null
return A.S(A.a([new A.aw(48,48,A.aX(!1,D.a9M,C.j,x,C.n,x,x,x,x,this.c,x,A.cX(C.lL,x,x,C.P,C.dl,x)),x),C.a6,A.l(A.v("R\xe9duire"),x,x,x,x,x,C.Q3,x,x,x)],y.p),C.m,C.h,C.I)}}
B.xO.prototype={
A(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lL
if(!r)x=C.f
else x=u.d?C.l:C.f
r=u.f
w=r==null?0.4:1
v=A.cX(s,t,t,C.P,C.dl,t)
return A.tg(A.S(A.a([new A.aw(72,72,A.aX(!1,A.c1(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.o,A.l(u.e,t,t,t,t,t,D.aL3,C.al,t,t)],y.p),C.m,C.h,C.I),w)}}
B.L0.prototype={
P(){return new B.alm(null,null)}}
B.alm.prototype={
V(){var x,w=this
w.X()
x=A.bZ(null,A.cz(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Z8(0,!0)
w.d!==$&&A.aH()
w.d=x},
aZ(d){var x,w
this.bb(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cz(0,0,x?1100:2400,0)
w.Z8(0,!0)}},
n(){var x=this.d
x===$&&A.c()
x.n()
this.aDy()},
A(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.mn(v,x,v,t):A.mn(C.t,v,A.l(B.c3q(u.c),v,v,v,v,v,A.bD(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.Q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.aw(r,r,A.id(q,new B.bzC(w,s),u),v)}}
B.a1N.prototype={
n(){var x=this,w=x.bk$
if(w!=null)w.R(0,x.gfA())
x.bk$=null
x.aa()},
bP(){this.cJ()
this.cz()
this.fB()}}
B.aWO.prototype={
DG(d){return this.bmM(d)},
bmM(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$DG=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.jd(0),$async$DG)
case 3:$.at2()
s=y.N
r=A.N(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.N(["facingMode","user","width",A.N(["ideal",640],s,q),"height",A.N(["ideal",480],s,q),"frameRate",A.N(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.Qw().z4(0,A.N(["audio",r,"video",q],s,y.z)),$async$DG)
case 4:p=f
u.b=p
t.szi(0,p)
case 1:return A.f(v,w)}})
return A.h($async$DG,w)},
vn(d,e){return this.bnA(d,e)},
bnA(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vn=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.jd(0),$async$vn)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.DG(e),$async$vn)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.at2().a6m(d,A.A(y.N,y.z)),$async$vn)
case 6:t=v.a=g
s=u.EF(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.TF(0,p,u),$async$vn)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.H)(s),++q
x=7
break
case 9:x=11
return A.b(v.AM(),$async$vn)
case 11:t.e=new B.aWQ(v)
t.Q=new B.aWR(v)
t.d=new B.aWS(v)
return A.f(null,w)}})
return A.h($async$vn,w)},
aLu(d){var x,w,v,u=this
u.c=d
x=d.qw(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szi(0,d)
u.FA()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szi(0,d)
v=u.r
if(v!=null)v.$0()}}},
FA(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$FA=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.NX(0)
if(m==null)m=C.V
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aOE(n,s),$async$FA)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ac(l)
A.nA().$1("Appel : volume distant impossible : "+A.axf(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.H)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$FA,w)},
AM(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AM=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.N(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cgf(o)
m=B.cge(o)
B.cgd(o)
r=new B.aRX(m)
q=r.d
if(q==null||J.ay(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.EU(r),$async$AM)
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
return A.h($async$AM,w)},
Ch(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Ch=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.aa("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.UU(0),$async$Ch)
case 3:t=e
x=4
return A.b(s.ES(0,t),$async$Ch)
case 4:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Ch,w)},
Ci(d){return this.bdz(d)},
bdz(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$Ci=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.j(A.aa("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.EV(0,new B.C4(d.h(0,"sdp"),d.h(0,"type"))),$async$Ci)
case 3:x=4
return A.b(s.UR(0),$async$Ci)
case 4:t=f
x=5
return A.b(s.ES(0,t),$async$Ci)
case 5:v=A.N(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Ci,w)},
TP(d){return this.b9o(d)},
b9o(d){var x=0,w=A.i(y.H),v=this,u
var $async$TP=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.j(A.aa("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.EV(0,new B.C4(d.h(0,"sdp"),d.h(0,"type"))),$async$TP)
case 2:return A.f(null,w)}})
return A.h($async$TP,w)},
TI(d){return this.b93(d)},
b93(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$TI=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.Ty(new B.I8(A.a4(d.h(0,"candidate")),A.a4(d.h(0,"sdpMid")),A.dI(d.h(0,"sdpMLineIndex")))),$async$TI)
case 3:case 1:return A.f(v,w)}})
return A.h($async$TI,w)},
a_D(d){return this.axS(d)},
axS(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_D=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.NX(0)
if(r==null)r=C.V
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.H)(r),++s)r[s].skT(0,t)
return A.f(null,w)}})
return A.h($async$a_D,w)},
EQ(d){return this.axH(d)},
axH(d){var x=0,w=A.i(y.H),v=this
var $async$EQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a93(d),$async$EQ)
case 2:v.CW=d
x=3
return A.b(v.FA(),$async$EQ)
case 3:return A.f(null,w)}})
return A.h($async$EQ,w)},
a_z(d){return this.axz(d)},
axz(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a_z=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qw(0)
if(s==null)s=C.V
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.H)(s),++t)s[t].skT(0,d)
return A.f(null,w)}})
return A.h($async$a_z,w)},
TZ(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$TZ=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qw(0)
if(s==null)s=D.DR
if(s.length===0){x=1
break}x=3
return A.b(B.bPL(C.b.gS(s)),$async$TZ)
case 3:case 1:return A.f(v,w)}})
return A.h($async$TZ,w)},
rd(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rd=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qw(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.at2()
m=y.N
l=y.S
x=7
return A.b(new B.Qw().z4(0,A.N(["audio",!1,"video",A.N(["facingMode","user","width",A.N(["ideal",640],m,l),"height",A.N(["ideal",480],m,l),"frameRate",A.N(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rd)
case 7:r=a2
q=J.bUD(r)
if(J.ay(q)===0){v=!1
x=1
break}p=J.h1(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dl(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cK(m,y.H),$async$rd)
case 8:s.d.szi(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.c8m(e,p,m),$async$rd)
case 9:o=a2
s.as=o
x=10
return A.b(s.AM(),$async$rd)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bUC(m)
if(m==null)m=C.V
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a2S(n)
if(!i.b(g)){f=new A.as($.az,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rd)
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
return A.h($async$rd,w)},
Jg(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$Jg=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rd(),$async$Jg)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.Ch(),$async$Jg)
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
return A.h($async$Jg,w)},
yx(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yx=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bJ()===C.aF){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.at2()
x=7
return A.b(new B.Qw().Et(A.N(["video",!0,"audio",!1],y.N,y.z)),$async$yx)
case 7:q=a3
p=J.bUD(q)
if(J.ay(p)===0){v=!1
x=1
break}o=J.h1(p)
l=s.b
k=l==null?null:l.qw(0)
n=k==null?D.DR:k
s.ax=J.ay(n)!==0?J.h1(n):null
x=8
return A.b(r.Z9(o),$async$yx)
case 8:s.at=q
s.ay=!0
s.d.szi(0,q)
x=9
return A.b(s.AM(),$async$yx)
case 9:o.c=new B.aWP(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bUC(l)
if(l==null)l=C.V
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a2S(m)
if(!g.b(e)){d=new A.as($.az,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$yx)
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
return A.h($async$yx,w)},
BG(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BG=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.Z9(q),$async$BG)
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
o=o==null?null:o.EF(0)
if(o==null)o=C.V
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a2S(p)
if(!k.b(i)){h=new A.as($.az,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$BG)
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
s.d.szi(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$BG,w)},
OP(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$OP=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aB
x=1
break}u=4
x=7
return A.b(J.c8K(o),$async$OP)
case 7:r=e
q=B.csL(r,s.Q)
s.Q=q
A.nA().$1("Appel : statistiques : "+B.c3b(q))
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
return A.h($async$OP,w)},
hB(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hB=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EF(0)
if(p==null)p=C.V
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a2S(r)
if(!m.b(k)){j=new A.as($.az,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$hB)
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
return A.b(B.a93(!1),$async$hB)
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
return A.b(y.x.b(p)?p:A.cK(p,y.H),$async$hB)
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
p=p==null?null:p.EF(0)
if(p==null)p=C.V
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a2S(q)
if(!m.b(k)){j=new A.as($.az,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$hB)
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
return A.b(s.d.n(),$async$hB)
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
return A.b(s.e.n(),$async$hB)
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
return A.h($async$hB,w)}}
B.a4v.prototype={
gbbJ(){return this.b!=null&&!this.e},
UI(d,e){return this.bbK(d,e)},
bbK(d,e){var x=0,w=A.i(y.H),v=this
var $async$UI=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.Fy(),$async$UI)
case 2:return A.f(null,w)}})
return A.h($async$UI,w)},
Fy(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Fy=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.ay(r)===0){x=1
break}u=4
q=B.c9a(B.bOR(A.ce(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$Fy)
case 7:s.f=0
p=s.y
if(p!=null&&J.ay(p)!==0)try{o=y.N
q.gk6().a.D(0,C.a2.f4(A.N(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cH(o,A.y(o).i("cH<1>")).bd(s.gb19(),!0,s.gb_y(),new B.ayf(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3n()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fy,w)},
b1a(d){var x,w,v,u
try{x=C.a2.dd(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.p(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bQT(w))}catch(u){}},
a3n(){var x,w=this,v=w.c
if(v!=null)v.a_(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.akL[v]
w.f=v+1
v=w.d
if(v!=null)v.a_(0)
w.d=A.dg(A.cz(0,0,0,x),new B.ayg(w))},
KI(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$KI=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.a_(0)
s=t.c
s=s==null?null:s.a_(0)
x=2
return A.b(y.x.b(s)?s:A.cK(s,y.H),$async$KI)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk6().aq(0)
x=7
return A.b(y._.b(s)?s:A.cK(s,y.z),$async$KI)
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
return A.h($async$KI,w)}}
B.a8d.prototype={
rR(d){return this.bk3(d)},
bk3(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$rR=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.MO():r).aR(0),$async$rR)
case 6:x=7
return A.b(t.a.ab2(d),$async$rR)
case 7:x=8
return A.b(t.a.iE(C.Jh),$async$rR)
case 8:x=9
return A.b(t.a.hZ(1),$async$rR)
case 9:x=10
return A.b(t.a.dX(0),$async$rR)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ac(p)
A.nA().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$rR,w)},
e3(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$e3=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.b(y.x.b(s)?s:A.cK(s,y.H),$async$e3)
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
return A.h($async$e3,w)},
hB(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$hB=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.n()
x=6
return A.b(y.x.b(s)?s:A.cK(s,y.H),$async$hB)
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
return A.h($async$hB,w)}}
B.aRM.prototype={
a6m(d,e){return this.bdb(d,e)},
bdb(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a6m=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.N(["mandatory",A.A(r,r),"optional",A.a([A.N(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.iP(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bE(t)))
t=J.o(s)
v=B.cgc(C.dj.goB().bj(new A.eR(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a6m,w)}}
B.od.prototype={
NX(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.cZ(w,A.a0(w).i("cZ<1,ap>"))
J.fw(w,new B.aMP(x))
return x},
qw(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.cZ(w,A.a0(w).i("cZ<1,ap>"))
J.fw(w,new B.aMQ(x))
return x},
EF(d){var x=A.G(this.NX(0),!0,y.G)
C.b.B(x,this.qw(0))
return x}}
B.a8K.prototype={
aEO(d){var x=this,w=x.d
w.addEventListener("ended",A.bC(new B.aMM(x)))
w.addEventListener("mute",A.bC(new B.aMN(x)))
w.addEventListener("unmute",A.bC(new B.aMO(x)))},
skT(d,e){this.d.enabled=e},
TQ(d,e){return this.b9r(0,e)},
b9r(d,e){var x=0,w=A.i(y.H),v=this
var $async$TQ=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.di(v.d.applyConstraints(y.m.a(A.bE(e))),y.X),$async$TQ)
case 2:return A.f(null,w)}})
return A.h($async$TQ,w)},
aR(d){var x=0,w=A.i(y.H),v=this
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aR,w)}}
B.Qw.prototype={
z4(d,e){return this.awK(0,e)},
awK(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$z4=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.crf())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.ic(e.h(0,"video"),"facingMode")
e.c6(0,"video",new B.aMB())
e.c6(0,"audio",new B.aMC())}catch(a0){A.pa("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fL(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.fw(s,new B.aMD(r))
J.ic(e.h(0,"audio"),"optional")
J.nC(e.h(0,"audio"),r)}}catch(a0){q=A.ac(a0)
p=A.b9(a0)
A.pa("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bE(e)
x=10
return A.b(A.di(o.getUserMedia(h.a(n)),h),$async$z4)
case 10:m=a2
v=new B.od(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.di(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$z4)
case 11:l=a2
v=new B.od(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ac(f)
i=J.o(k)
throw A.j("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$z4,w)},
Et(d){return this.aw6(d)},
aw6(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Et=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bE(d)
n=y.m
x=10
return A.b(A.di(s.getDisplayMedia(n.a(r)),n),$async$Et)
case 10:q=f
v=new B.od(q,"local")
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
return A.b(A.di(n.getUserMedia({video:m,audio:l}),y.m),$async$Et)
case 11:p=f
v=new B.od(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ac(j)
n=J.o(o)
throw A.j("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Et,w)}}
B.aaN.prototype={
aEY(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bC(new B.aRO(x)))
w.addEventListener("icecandidate",A.bC(new B.aRP(x)))
w.addEventListener("iceconnectionstatechange",A.bC(new B.aRQ(x)))
w.onicegatheringstatechange=A.bC(new B.aRR(x))
w.addEventListener("signalingstatechange",A.bC(new B.aRS(x)))
if(!$.bTn())w.addEventListener("connectionstatechange",A.bC(new B.aRT(x)))
w.addEventListener("negotiationneeded",A.bC(new B.aRU(x)))
w.addEventListener("track",A.bC(new B.aRV(x)))},
UU(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$UU=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.di(s.createOffer(y.m.a(A.bE(A.A(y.N,y.z)))),y.A),$async$UU)
case 3:t=f
v=new B.C4(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UU,w)},
UR(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$UR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.di(s.createAnswer(y.m.a(A.bE(A.A(y.N,y.z)))),y.A),$async$UR)
case 3:t=f
v=new B.C4(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$UR,w)},
ES(d,e){return this.axM(0,e)},
axM(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$ES=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.di(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$ES)
case 2:return A.f(null,w)}})
return A.h($async$ES,w)},
EV(d,e){return this.ay2(0,e)},
ay2(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$EV=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.di(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$EV)
case 2:return A.f(null,w)}})
return A.h($async$EV,w)},
Ty(d){return this.b8C(d)},
b8C(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$Ty=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.di(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Ty)
case 2:return A.f(null,w)}})
return A.h($async$Ty,w)},
O9(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$O9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.di(r.getStats(),y.m),$async$O9)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a26(new B.aRW(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$O9,w)},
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
TF(d,e,f){return this.b8Z(0,e,f)},
b8Z(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$TF=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.aaP(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$TF,w)}}
B.aaP.prototype={
Z9(d){return this.bp3(d)},
bp3(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$Z9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ac(q)
if(y.L.b(s)){t=s
throw A.j("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.f(null,w)}})
return A.h($async$Z9,w)},
EU(d){return this.axU(d)},
axU(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$EU=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a0(o).i("ab<1,al<m,@>>")
n=A.bE(A.G(new A.ab(o,new B.aS0(),n),!0,n.i("au.E")))
o=n==null?A.bE([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.di(p.setParameters(r),y.X),$async$EU)
case 7:x=8
return A.b(A.dl(!0,y.y),$async$EU)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ac(l)
if(y.L.b(p)){q=p
throw A.j("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$EU,w)}}
B.bQJ.prototype={
aR(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ac(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.j("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.f(null,w)}})
return A.h($async$aR,w)}}
B.Sq.prototype={
sasD(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.D_()
if(x!=null)x.style.objectFit=e},
amH(){var x=this,w=x.D_(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.apx(u,x.z!=null,0,t))},
szi(d,e){var x,w,v,u,t=this
if(e==null){x=t.D_()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qw(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a7(y.l.b(x)?x:new A.cZ(x,A.a0(x).i("cZ<1,ap>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.NX(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a7(y.l.b(x)?x:new A.cZ(x,A.a0(x).i("cZ<1,ap>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNa()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.D_()
if(u!=null){u.srcObject=t.x
x=t.D_()
x.toString
t.ad8(x)}t.sl(0,t.a.bcb(t.z!=null))},
aNa(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
D_(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
n(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$n=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.H)(t),++r)t[r].a_(0)
q=u.D_()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.ew()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$n,w)},
jd(d){var x=0,w=A.i(y.H),v=this
var $async$jd=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.Mc()
$.r_().vr("RTCVideoRenderer-"+v.Q,new B.aS6(v),!0)
return A.f(null,w)}})
return A.h($async$jd,w)},
ad8(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Ss.prototype={
P(){return new B.St()}}
B.St.prototype={
V(){var x,w,v=this
v.X()
v.a.c.ac(0,v.gaXl())
x=v.a
w=x.c
w.as=x.e
w.sasD(0,x.d===D.ue?"contain":"cover")},
aXm(){if(this.c!=null)this.p(new B.aS7())},
n(){if(this.c!=null)this.aa()},
aZ(d){var x,w
this.bb(d)
A.dg(A.cz(0,0,10,0),new B.aS9(this))
x=this.a
w=x.c
w.sasD(0,x.d===D.ue?"contain":"cover")},
A(d){return new A.o8(new B.aS8(this),null)}}
B.a6W.prototype={
aEw(d,e,f,g){var x=this,w=$.az
x.a!==$&&A.aH()
x.a=new B.XK(d,x,new A.b5(new A.as(w,y.c),y.u),e)
if(f.a.gix())f.a=new B.TZ(g.i("@<0>").aQ(g).i("TZ<1,2>")).hH(f.a)
w=A.hC(null,new B.aFU(f,x),null,!0,g)
x.b!==$&&A.aH()
x.b=w},
aj_(){var x,w
this.d=!0
x=this.c
if(x!=null)x.a_(0)
w=this.b
w===$&&A.c()
w.aq(0)}}
B.XK.prototype={
D(d,e){if(this.e)throw A.j(A.aa("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dH(d,e){if(this.e)throw A.j(A.aa("Cannot add event after closing."))
if(this.d)return
this.aPO(d,e)},
fU(d){return this.dH(d,null)},
aPO(d,e){var x=this
if(x.w){x.a.a.dH(d,e)
return}x.c.jD(d,e)
x.aj0()
x.b.aj_()
x.a.a.aq(0).fD(new B.bbM())},
aq(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aj_()
x.c.cT(0,x.a.a.aq(0))}return x.c.a},
aj0(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.d7(0)
return},
$ieb:1}
B.adl.prototype={}
B.adm.prototype={}
B.yO.prototype={
aep(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.Ff(d,e))
x.aq(0)},
ab1(d){var x
if((this.b.b&4)!==0)throw A.j(B.bRo())
x=A.bE(d)
x.toString
this.a.send(x)},
xy(d,e,f){return this.bbn(0,e,f)},
bbn(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xy=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.j(B.bRo())
u.aq(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xy,w)},
$ibRn:1}
B.u8.prototype={}
B.Jg.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Jg&&e.a===this.a},
gC(d){return C.c.gC(this.a)}}
B.EQ.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EQ&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gC(d){return A.fW(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Ff.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Ff&&e.a===this.a&&e.b===this.b},
gC(d){return A.fW([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JL.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibv:1}
B.JK.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.atF.prototype={
gk6(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aM()
v=w.w=new B.aqu(w,x)}return v},
aEg(d){d.ik(0,new B.atJ(this),new B.atK(this),y.a)}}
B.aqu.prototype={
aq(d){var x=this.b
x.e=x.d=null
return this.azR(0)}}
B.aeS.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibv:1}
B.wX.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Sm.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.wV.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.n3.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.aaQ.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.wW.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aRL.prototype={}
B.Qx.prototype={}
B.H8.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aMz.prototype={}
B.I8.prototype={}
B.Sn.prototype={}
B.bQI.prototype={}
B.aaO.prototype={}
B.I9.prototype={}
B.I7.prototype={}
B.aRX.prototype={}
B.So.prototype={}
B.aS1.prototype={}
B.C4.prototype={}
B.Un.prototype={}
B.Sp.prototype={}
B.Sr.prototype={
apx(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Sr(x,w,v)},
bcb(d){return this.apx(null,d,null,null)},
k(d){var x=this
return A.X(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["an<~>()","~()","~(IS)","bl(I8)","bl(Sp)","bl(n3)","~(@)","od(@)","I7(ap)","al<m,@>(I9)","bl(bRn)","~(u8)"])
B.aXW.prototype={
$0(){return J.c8p(this.a.bc())},
$S:1}
B.aXX.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ac(v)
if(y.i.b(u)){x=u
w=A.b9(v)
this.b.dH(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bLJ.prototype={
$1(d){var x,w,v,u=$.b_().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a2.f4(A.N(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:17}
B.bLI.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.av1.prototype={
$1(d){if(d==null)return null
return A.bQ(J.o(d))},
$S:152}
B.b8W.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8V())},
$S:0}
B.b8V.prototype={
$0(){},
$S:0}
B.b8I.prototype={
$1(d){this.a.wn("candidat_ice",d,!1)},
$S:119}
B.b8J.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8H(x))},
$S:0}
B.b8H.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8K.prototype={
$0(){this.a.lA(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8L.prototype={
$0(){},
$S:0}
B.b8M.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8G(x,w))},
$S:41}
B.b8G.prototype={
$0(){return this.a.CW=new A.aN(Date.now(),0,!1).eE(this.b)},
$S:0}
B.b8N.prototype={
$1(d){},
$S:211}
B.b8O.prototype={
$1(d){this.a.wt()},
$S:41}
B.b8l.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wn("annule",C.aB,!1)
x.lA(A.v("Pas de r\xe9ponse"))}},
$S:0}
B.b8o.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.v("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.v("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b8p.prototype={
$1(d){this.a.wn("candidat_ice",d,!1)},
$S:119}
B.b8q.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8n(x))},
$S:0}
B.b8n.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8r.prototype={
$0(){this.a.lA(A.v("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8s.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8t.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8m(x,w))},
$S:41}
B.b8m.prototype={
$0(){return this.a.CW=new A.aN(Date.now(),0,!1).eE(this.b)},
$S:0}
B.b8u.prototype={
$1(d){},
$S:211}
B.b8v.prototype={
$1(d){this.a.wt()},
$S:41}
B.b8Q.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.S8()},
$S:34}
B.b8R.prototype={
$1(d){this.a.lA(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.b8S.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1D("offre",d)},
$S:1079}
B.b8T.prototype={
$1(d){this.a.lA(A.v("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.b8F.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8C.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aN(Date.now(),0,!1)
x.CW=C.R},
$S:0}
B.b8D.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8E.prototype={
$1(d){var x=this.a.c
if(x!=null)A.U(x,!1).c4()},
$S:5}
B.b8P.prototype={
$1(d){return A.A(y.N,y.z)},
$S:182}
B.b8h.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8f.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b8g.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8k.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8e.prototype={
$1(d){var x=null,w=A.l(A.v("Statistiques de l\u2019appel"),x,x,x,x,x,C.dg,x,x,x),v=this.a,u=A.eh(A.l(v,x,x,x,x,x,C.dg,x,x,x),x,C.r,x,x,C.x)
return A.ca(A.a([A.b1(!1,A.l(A.v("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8c(d),x,x),A.b1(!1,A.l(A.v("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b8d(v,d),x,x)],y.p),D.pN,u,x,w)},
$S:8}
B.b8c.prototype={
$0(){return A.U(this.a,!1).c4()},
$S:0}
B.b8d.prototype={
$0(){var x,w,v=null
A.yZ(new A.rk(this.a))
x=this.b
A.U(x,!1).c4()
w=A.v("Statistiques copi\xe9es.")
x.E(y.q).f.N(A.ag(v,v,v,v,v,C.i,v,A.l(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b8i.prototype={
$0(){},
$S:0}
B.b8j.prototype={
$0(){},
$S:0}
B.b8x.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).c4()
x.FF()},
$S:0}
B.b8y.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).c4()
x.FI()},
$S:0}
B.b8z.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).c4()
x.Fo()},
$S:0}
B.b8A.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.U(w,!1).XC().ba(0,new B.b8w(x),y.H)},
$S:0}
B.b8w.prototype={
$1(d){return this.a.akk()},
$S:11}
B.b8B.prototype={
$1(d){return A.fB(!0,A.S(this.a,C.m,C.h,C.I),C.P,!0)},
$S:264}
B.b8U.prototype={
$2(d,e){if(!d)this.a.I5()},
$S:371}
B.bzC.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c_M(A.ah(u,u,C.j,u,u,new A.ar(u,u,A.d7(C.t.bK(t*(1-s)),3),u,u,u,C.bt),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.ah(u,u,C.j,u,u,new A.ar(u,u,A.d7(C.t,2),u,u,u,C.bt),u,w,u,u,u,u,u,w)
e.toString
return A.eX(C.T,A.a([s,w,e],y.p),C.i,C.bh,u)},
$S:1080}
B.bM8.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1081}
B.aWQ.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.N(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWR.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aLu(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWS.prototype={
$1(d){var x
if(d===D.NX){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWP.prototype={
$0(){var x=this.a
if(x.ay){x.BG()
x=x.ch
if(x!=null)x.$0()}},
$S:23}
B.ayf.prototype={
$1(d){return this.a.a3n()},
$S:18}
B.ayg.prototype={
$0(){var x=this.a
if(!x.e)x.Fy()},
$S:0}
B.bMB.prototype={
$1(d){return d.length!==0},
$S:13}
B.aMP.prototype={
$1(d){return this.a.push(B.bQ7(d))},
$S:18}
B.aMQ.prototype={
$1(d){return this.a.push(B.bQ7(d))},
$S:18}
B.aMM.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:24}
B.aMN.prototype={
$1(d){},
$S:24}
B.aMO.prototype={
$1(d){},
$S:24}
B.aMB.prototype={
$0(){return!1},
$S:50}
B.aMC.prototype={
$0(){return!1},
$S:50}
B.aMD.prototype={
$1(d){J.fw(d,new B.aMA(this.a))},
$S:119}
B.aMA.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:44}
B.aRO.prototype={
$1(d){},
$S:24}
B.aRP.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.I8(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:24}
B.aRQ.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.cqQ(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bTn())switch(w.cx.a){case 0:w.cy=D.O1
break
case 1:w.cy=D.O2
break
case 3:w.cy=D.O3
break
case 5:w.cy=D.O_
break
case 6:w.cy=D.O0
break
case 7:w.cy=D.uc
break
default:break}},
$S:31}
B.aRR.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.cqR(w.iceGatheringState)},
$S:31}
B.aRS.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.ct0(w.signalingState)},
$S:31}
B.aRT.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.csA(w.connectionState)},
$S:31}
B.aRU.prototype={
$1(d){},
$S:31}
B.aRV.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bQ7(d.track)
w=d.streams
w=y.l.b(w)?w:new A.cZ(w,A.a0(w).i("cZ<1,ap>"))
v=J.cC(w,new B.aRN(v),y.h)
u.$1(new B.Sp(A.G(v,!0,v.$ti.i("au.E")),x))}},
$S:24}
B.aRN.prototype={
$1(d){return new B.od(d,this.a.as)},
$S:z+7}
B.aRW.prototype={
$2(d,e){var x,w,v=y.M.a(A.Eg(d)),u=A.A(y.N,y.z)
for(x=v.gef(v),x=x.ga1(x);x.t();){w=x.gH(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Un(d.type,u))},
$S:1082}
B.aS_.prototype={
$1(d){var x="id",w=y.f.a(A.Eg(d)),v=J.d4(w)
if(v.ag(w,x))v.j(w,x,C.e.u(A.iB(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I7()},
$S:z+8}
B.aRZ.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Eg(d.rid),k=d.active,j=d.maxBitrate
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
k=B.c4f(p.h(0,"priority"))
l=k==null?D.ud:k
this.a.push(new B.I9(q,r,s,u,t,v,w,x,j,l,B.c4f(p.h(0,"networkPriority"))))},
$S:18}
B.aRY.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.b8(v)
u=d.parameters
u=u==null?s:A.Eg(u)
t=y.z
t=A.N(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aaO())},
$S:18}
B.aS0.prototype={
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
x=$.c8d()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bMJ.prototype={
$1(d){return J.js(self.window.navigator.userAgent,A.bL(d,!1,!1))},
$S:13}
B.aS6.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.H)(w),++u)w[u].a_(0)
C.b.ae(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ad8(t)
v=y.bU.c
w.push(A.hq(t,"canplay",new B.aS2(x),!1,v))
w.push(A.hq(t,"resize",new B.aS3(x),!1,v))
w.push(A.hq(t,"error",new B.aS4(t),!1,v))
w.push(A.hq(t,"ended",new B.aS5(),!1,v))
return t},
$S:151}
B.aS2.prototype={
$1(d){this.a.amH()},
$S:18}
B.aS3.prototype={
$1(d){this.a.amH()},
$S:18}
B.aS4.prototype={
$1(d){var x,w,v=this.a.error
A.pa("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.Jl.h(0,A.aj(v,"code"))
x.toString
w=!J.p(A.aj(v,"message"),"")?A.aj(v,"message"):"No further diagnostic information can be determined or provided."
throw A.j(A.mX(x,C.Jk.h(0,A.aj(v,"code")),w,null))},
$S:17}
B.aS5.prototype={
$1(d){},
$S:18}
B.aS7.prototype={
$0(){},
$S:0}
B.aS9.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aS8.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aGI("RTCVideoRenderer-"+w.Q)
else w=A.ah(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.cy(A.ah(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1083}
B.aFU.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.hS(w.gkN(w),new B.aFT(v),w.grb())},
$S:0}
B.aFT.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.aj0()
x=x.b
x===$&&A.c()
x.aq(0)},
$S:0}
B.bbM.prototype={
$1(d){},
$S:19}
B.ax8.prototype={
$1(d){this.a.cT(0,this.b)},
$S:24}
B.ax9.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hx(new B.JL("Failed to connect WebSocket"))
else this.b.aep(1006,"error")},
$S:24}
B.axa.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.co("data")
if(typeof x==="string")w.b=new B.Jg(A.bf(x))
else if(typeof x==="object"&&A.bXS(y.m.a(x),"ArrayBuffer"))w.b=new B.EQ(A.Hh(y.R.a(x),0,null))
else throw A.j(A.aa("unexpected message type: "+J.ax(x).k(0)))
v.D(0,w.bc())},
$S:17}
B.axb.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.cT(0,this.b)
this.b.aep(d.code,d.reason)},
$S:24}
B.atJ.prototype={
$1(d){var x=d.b,w=this.a
new A.cH(x,A.y(x).i("cH<1>")).d8(new B.atG(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cH(x,A.y(x).i("cH<1>")).bkm(new B.atH(d),new B.atI(w,d))
w.f.d7(0)},
$S:z+10}
B.atG.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jg
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,w)
break $label0$0}x=d instanceof B.EQ
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,v)
break $label0$0}if(d instanceof B.Ff){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.aq(0)}}},
$S:z+11}
B.atH.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.at(B.bRo())
s=A.bE(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ab1(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ab1(new Uint8Array(A.bs(u)))
break $label1$1}t=A.aU("Cannot send "+J.ax(d).k(0))
throw A.j(t)}}catch(r){if(!(A.ac(r) instanceof B.JK))throw r}},
$S:14}
B.atI.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xy(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ac(q) instanceof B.JK))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.atK.prototype={
$1(d){var x,w=d instanceof A.V4?d:new B.aeS(J.o(d)),v=this.a
v.f.hx(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.fU(w)
v=v.a
v===$&&A.c()
v.aq(0)},
$S:31};(function aliases(){var x=B.FR.prototype
x.azR=x.aq
x=B.a1N.prototype
x.aDy=x.n})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.X7.prototype,"gamy","amz",2)
w(v,"gajZ","I5",0)
w(v,"gakj","akk",1)
w(v,"gadt","Pv",0)
w(v,"gads","Pu",0)
w(v,"gadq","Ps",0)
w(v,"gadr","FF",0)
w(v,"gadu","Pw",0)
w(v,"gaj8","aYk",1)
x(v=B.a4v.prototype,"gb19","b1a",6)
w(v,"gb_y","a3n",1)
w(B.Sq.prototype,"gdV","n",0)
w(B.St.prototype,"gaXl","aXm",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.W,[B.FR,B.av_,B.IS,B.a4P,B.aWO,B.a4v,B.a8d,B.aRL,B.Qx,B.H8,B.aMz,B.Sn,B.So,B.aS1,B.adm,B.XK,B.adl,B.yO,B.u8,B.JL,B.aeS,B.I8,B.bQI,B.aaO,B.I9,B.I7,B.aRX,B.C4,B.Un,B.Sp,B.Sr])
v(B.TZ,A.fC)
w(A.z_,[B.aXW,B.bLI,B.b8W,B.b8V,B.b8J,B.b8H,B.b8K,B.b8L,B.b8G,B.b8l,B.b8o,B.b8q,B.b8n,B.b8r,B.b8s,B.b8m,B.b8F,B.b8C,B.b8D,B.b8h,B.b8f,B.b8g,B.b8k,B.b8c,B.b8d,B.b8i,B.b8j,B.b8x,B.b8y,B.b8z,B.b8A,B.aWP,B.ayg,B.aMB,B.aMC,B.aS7,B.aS9,B.aFU,B.aFT,B.atI])
w(A.pr,[B.aXX,B.bLJ,B.av1,B.b8I,B.b8M,B.b8N,B.b8O,B.b8p,B.b8t,B.b8u,B.b8v,B.b8Q,B.b8R,B.b8S,B.b8T,B.b8E,B.b8P,B.b8e,B.b8w,B.b8B,B.bM8,B.aWQ,B.aWR,B.aWS,B.ayf,B.bMB,B.aMP,B.aMQ,B.aMM,B.aMN,B.aMO,B.aMD,B.aRO,B.aRP,B.aRQ,B.aRR,B.aRS,B.aRT,B.aRU,B.aRV,B.aRN,B.aS_,B.aRZ,B.aRY,B.aS0,B.bMJ,B.aS6,B.aS2,B.aS3,B.aS4,B.aS5,B.bbM,B.ax8,B.ax9,B.axa,B.axb,B.atJ,B.atG,B.atH,B.atK])
w(A.Q,[B.vv,B.L0,B.Ss])
w(A.T,[B.X7,B.a1N,B.St])
w(A.NG,[B.b8U,B.bzC,B.aMA,B.aRW,B.aS8])
w(A.a2,[B.agQ,B.Wa,B.xO])
v(B.alm,B.a1N)
v(B.aRM,B.aRL)
v(B.od,B.Qx)
v(B.a8K,B.H8)
v(B.Qw,B.aMz)
v(B.aaN,B.Sn)
v(B.aaP,B.So)
v(B.bQJ,B.aS1)
v(B.Sq,A.dv)
w(B.adm,[B.a6W,B.atF])
w(B.u8,[B.Jg,B.EQ,B.Ff])
v(B.JK,B.JL)
v(B.aqu,B.FR)
w(A.aip,[B.wX,B.Sm,B.wV,B.n3,B.aaQ,B.wW])
x(B.a1N,A.fe)})()
A.aq8(b.typeUniverse,JSON.parse('{"FR":{"eb":["1"]},"TZ":{"fC":["1","2"],"fC.S":"1","fC.T":"2"},"L0":{"Q":[],"k":[]},"vv":{"Q":[],"k":[]},"X7":{"T":["vv"]},"agQ":{"a2":[],"k":[]},"Wa":{"a2":[],"k":[]},"xO":{"a2":[],"k":[]},"alm":{"T":["L0"]},"od":{"Qx":[]},"a8K":{"H8":[]},"aaN":{"Sn":[]},"aaP":{"So":[]},"Sq":{"dv":["Sr"],"aT":[]},"Ss":{"Q":[],"k":[]},"St":{"T":["Ss"]},"XK":{"eb":["1"]},"yO":{"bRn":[]},"Jg":{"u8":[]},"EQ":{"u8":[]},"Ff":{"u8":[]},"JL":{"bv":[]},"JK":{"bv":[]},"aqu":{"eb":["@"]},"aeS":{"bv":[]}}'))
A.c12(b.typeUniverse,JSON.parse('{"FR":1,"XK":1,"adm":1}'))
var y=(function rtii(){var x=A.ao
return{b:x("yO"),L:x("bv"),_:x("an<@>"),x:x("an<~>"),T:x("C<al<m,J>>"),t:x("C<al<m,@>>"),Q:x("C<H8>"),B:x("C<aaO>"),O:x("C<I9>"),o:x("C<Un>"),d:x("C<jg<@>>"),s:x("C<m>"),p:x("C<k>"),r:x("C<W?>"),m:x("ap"),M:x("Qe<W?,W?>"),l:x("E<ap>"),F:x("E<al<m,@>>"),J:x("E<Un>"),j:x("E<@>"),I:x("E<u>"),P:x("al<m,@>"),f:x("al<@,@>"),E:x("Qx"),G:x("H8"),h:x("od"),R:x("pY"),a:x("bl"),K:x("W"),W:x("I7"),Y:x("Sn"),e:x("So"),v:x("C4"),Z:x("adl<W?>"),N:x("m"),i:x("qz"),k:x("fs"),D:x("u8"),U:x("ak<m>"),g:x("cY<IS>"),n:x("cY<~>"),V:x("b5<yO>"),u:x("b5<@>"),w:x("b5<~>"),bU:x("Xe<ap>"),C:x("oW<ap>"),cF:x("as<yO>"),c:x("as<@>"),d4:x("as<~>"),q:x("DV"),y:x("J"),z:x("@"),S:x("u"),A:x("ap?"),cO:x("al<m,@>?"),X:x("W?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.pN=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.a12=new B.a4P(C.bK)
D.a54=new A.Z(8,20,8,20)
D.a5p=new A.ev(1,C.b0,C.v1,null)
D.AL=new A.a3(57639,"MaterialIcons",null,!1)
D.a72=new A.a3(58337,"MaterialIcons",null,!1)
D.a73=new A.a3(58341,"MaterialIcons",null,!1)
D.a7a=new A.a3(58721,"MaterialIcons",null,!0)
D.a7e=new A.a3(58888,"MaterialIcons",null,!1)
D.a7h=new A.a3(59048,"MaterialIcons",null,!1)
D.a7i=new A.a3(59049,"MaterialIcons",null,!1)
D.a9N=new A.ae(C.r6,null,C.f,null,null)
D.a9M=new A.ae(C.r6,28,C.f,null,null)
D.a7l=new A.a3(61044,"MaterialIcons",null,!1)
D.a9W=new A.ae(D.a7l,null,C.f,null,null)
D.B_=new A.a3(58923,"MaterialIcons",null,!1)
D.a9Z=new A.ae(D.B_,null,C.f,null,null)
D.a9Y=new A.ae(D.B_,20,C.f,null,null)
D.akL=A.a(x([1,2,4,8,16]),A.ao("C<u>"))
D.DR=A.a(x([]),y.Q)
D.Jy=new A.fn("FlutterWebRTC.Method",C.aZ,null)
D.aBp=new B.n3(0,"RTCIceConnectionStateNew")
D.aBq=new B.n3(1,"RTCIceConnectionStateChecking")
D.aBr=new B.n3(2,"RTCIceConnectionStateCompleted")
D.aBs=new B.n3(3,"RTCIceConnectionStateConnected")
D.aBt=new B.n3(4,"RTCIceConnectionStateCount")
D.NX=new B.n3(5,"RTCIceConnectionStateFailed")
D.aBu=new B.n3(6,"RTCIceConnectionStateDisconnected")
D.NY=new B.n3(7,"RTCIceConnectionStateClosed")
D.NZ=new B.Sm(0,"RTCIceGatheringStateNew")
D.aBv=new B.Sm(1,"RTCIceGatheringStateGathering")
D.aBw=new B.Sm(2,"RTCIceGatheringStateComplete")
D.uc=new B.wV(0,"RTCPeerConnectionStateClosed")
D.O_=new B.wV(1,"RTCPeerConnectionStateFailed")
D.O0=new B.wV(2,"RTCPeerConnectionStateDisconnected")
D.O1=new B.wV(3,"RTCPeerConnectionStateNew")
D.O2=new B.wV(4,"RTCPeerConnectionStateConnecting")
D.O3=new B.wV(5,"RTCPeerConnectionStateConnected")
D.O4=new B.wW(0,"veryLow")
D.ud=new B.wW(1,"low")
D.O5=new B.wW(2,"medium")
D.O6=new B.wW(3,"high")
D.aBx=new B.wX(0,"RTCSignalingStateStable")
D.aBy=new B.wX(1,"RTCSignalingStateHaveLocalOffer")
D.aBz=new B.wX(2,"RTCSignalingStateHaveRemoteOffer")
D.aBA=new B.wX(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aBB=new B.wX(4,"RTCSignalingStateHaveRemotePrAnswer")
D.O7=new B.wX(5,"RTCSignalingStateClosed")
D.aBC=new B.Sr(0,0,0)
D.ue=new B.aaQ(0,"RTCVideoViewObjectFitContain")
D.O8=new B.aaQ(1,"RTCVideoViewObjectFitCover")
D.vA=new A.z(!0,C.ay,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aL3=new A.z(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bSh=null
$.c0e=!1
$.bZm=1
$.ctn=A.N(["very-low",D.O4,"low",D.ud,"medium",D.O5,"high",D.O6],y.N,A.ao("wW"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cx1","at2",()=>new B.aRM())
x($,"cv5","bTn",()=>C.c.q(A.aj(A.aj(A.aj(A.bT3(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cBS","c8d",()=>A.N([D.O4,"very-low",D.ud,"low",D.O5,"medium",D.O6,"high"],A.ao("wW"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"zeCswHHPn7e8B+btT+BFWhQj/WQ=");