((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FH:function FH(){},TF:function TF(d){this.$ti=d},aX9:function aX9(d){this.a=d},aXa:function aXa(d,e){this.a=d
this.b=e},
c1r(d){var x
B.bJN()
if(d.length===0)return
x=A.bG(new B.bKp(d))
self.window.addEventListener("beforeunload",x)
$.bQV=new B.bKo(x)},
bJN(){var x=$.bQV
if(x!=null)x.$0()
$.bQV=null},
bKp:function bKp(d){this.a=d},
bKo:function bKo(d){this.a=d},
avo(d){var x,w,v=new B.avp(),u=J.W(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.av(u.h(d,"appele_id"))
A.av(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avn(t,x,w)},
bPy(d){var x,w,v,u=J.W(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.mp(t,y.N,y.z):C.aC
if(u.h(d,"cree_le")!=null)A.bX(J.p(u.h(d,"cree_le")))
return new B.Ix(s,x,w,v)},
c92(d){var x,w,v,u,t,s,r=J.W(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a1M
x=A.a([],y.t)
for(r=J.aa(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.mp(s,u,t))}return new B.a4M(x)},
c2g(d){var x=J.W(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nC(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.amY(w,v)},
cne(d){var x,w,v=J.W(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.an0(u,A.jn(w)?w:null,v)},
avn:function avn(d,e,f){this.a=d
this.c=e
this.w=f},
avp:function avp(){},
Ix:function Ix(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a4M:function a4M(d){this.a=d},
asY(d){return B.co6(d)},
co6(d){var x=0,w=A.i(y.y),v
var $async$asY=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$asY,w)},
bV9(d,e,f,g,h,i,j,k,l,m){return new B.vs(f,m,h,l,i,d,j,k,e,g,null)},
bZH(d,e,f,g,h,i,j,k,l,m,n){return new B.agW(e,g,f,d,n,k,j,i,h,l,m,null)},
c0u(d,e){var x=null
return new A.O(C.mP,A.j(d.toUpperCase(),x,2,C.U,x,x,A.b9(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.F,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
vs:function vs(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
WT:function WT(d,e){var _=this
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
b8b:function b8b(d){this.a=d},
b8a:function b8a(){},
b7Y:function b7Y(d){this.a=d},
b7Z:function b7Z(d){this.a=d},
b7X:function b7X(d){this.a=d},
b8_:function b8_(d){this.a=d},
b80:function b80(){},
b81:function b81(d){this.a=d},
b7W:function b7W(d,e){this.a=d
this.b=e},
b82:function b82(){},
b83:function b83(d){this.a=d},
b7B:function b7B(d){this.a=d},
b7E:function b7E(d){this.a=d},
b7F:function b7F(d){this.a=d},
b7G:function b7G(d){this.a=d},
b7D:function b7D(d){this.a=d},
b7H:function b7H(d){this.a=d},
b7I:function b7I(d){this.a=d},
b7J:function b7J(d){this.a=d},
b7C:function b7C(d,e){this.a=d
this.b=e},
b7K:function b7K(){},
b7L:function b7L(d){this.a=d},
b85:function b85(d){this.a=d},
b86:function b86(d){this.a=d},
b87:function b87(d){this.a=d},
b88:function b88(d){this.a=d},
b7V:function b7V(d){this.a=d},
b7S:function b7S(d,e){this.a=d
this.b=e},
b7T:function b7T(d){this.a=d},
b7U:function b7U(d){this.a=d},
b84:function b84(){},
b7x:function b7x(d,e){this.a=d
this.b=e},
b7v:function b7v(d,e){this.a=d
this.b=e},
b7w:function b7w(d,e){this.a=d
this.b=e},
b7A:function b7A(d){this.a=d},
b7u:function b7u(d){this.a=d},
b7s:function b7s(d){this.a=d},
b7t:function b7t(d,e){this.a=d
this.b=e},
b7y:function b7y(){},
b7z:function b7z(){},
b7N:function b7N(d){this.a=d},
b7O:function b7O(d){this.a=d},
b7P:function b7P(d){this.a=d},
b7Q:function b7Q(d){this.a=d},
b7M:function b7M(d){this.a=d},
b7R:function b7R(d){this.a=d},
b89:function b89(d){this.a=d},
agW:function agW(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
VP:function VP(d,e){this.c=d
this.a=e},
xN:function xN(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
KJ:function KJ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alK:function alK(d,e){var _=this
_.d=$
_.dN$=d
_.b6$=e
_.c=_.a=null},
bxY:function bxY(d,e){this.a=d
this.b=e},
a1K:function a1K(){},
cqQ(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.aa(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.d.bk(j,"video/"))m=C.d.c0(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bf(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bf(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bf(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bf(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bf(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bf(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bf(k.h(0,"jitter"))
if(r==null)r=d
i=A.bf(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bf(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bf(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.o(k.h(0,"state"),"succeeded")){i=A.bf(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bf(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bf(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c1A(d){var x=new B.bKQ(),w=J.W(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.b.aN(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bKQ:function bKQ(){},
aW2:function aW2(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aW4:function aW4(d){this.a=d},
aW5:function aW5(d){this.a=d},
aW6:function aW6(d){this.a=d},
aW3:function aW3(d){this.a=d},
a4s:function a4s(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
ayz:function ayz(d){this.a=d},
ayA:function ayA(d){this.a=d},
c1Q(d){var x=y.U,w=A.J(new A.am(A.a(d.split(" "),y.s),new B.bLh(),x),!0,x.i("t.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaE(w),0)).toUpperCase()},
bLh:function bLh(){},
a8a:function a8a(){this.a=null},
aQY:function aQY(){},
ok:function ok(d,e){this.e=d
this.b=e},
aMn:function aMn(d){this.a=d},
aMo:function aMo(d){this.a=d},
bOM(d){var x=new B.a8K(d)
x.aEq(d)
return x},
a8K:function a8K(d){this.d=d
this.c=null},
aMk:function aMk(d){this.a=d},
aMl:function aMl(d){this.a=d},
aMm:function aMm(d){this.a=d},
PY:function PY(){},
aM9:function aM9(){},
aMa:function aMa(){},
aMb:function aMb(d){this.a=d},
aM8:function aM8(d){this.a=d},
cej(d,e){var x=y.N
x=new B.aaL(d,e,A.D(x,y.E),A.D(x,y.z))
x.aEA(d,e)
return x},
aaL:function aaL(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aR_:function aR_(d){this.a=d},
aR0:function aR0(d){this.a=d},
aR1:function aR1(d){this.a=d},
aR2:function aR2(d){this.a=d},
aR3:function aR3(d){this.a=d},
aR4:function aR4(d){this.a=d},
aR5:function aR5(d){this.a=d},
aR6:function aR6(d){this.a=d},
aQZ:function aQZ(d){this.a=d},
aR7:function aR7(d){this.a=d},
cem(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,as>"))
x=J.dG(x,new B.aRb(),y.W)
return A.J(x,!0,x.$ti.i("aB.E"))},
cel(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aG(x,new B.aRa(w))
return w},
cek(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aG(x,new B.aR9(w))
return w},
aRb:function aRb(){},
aRa:function aRa(d){this.a=d},
aR9:function aR9(d){this.a=d},
aaN:function aaN(d){this.a=d},
aRc:function aRc(){},
bPn:function bPn(d){this.a=d},
cpk(){return C.b.lJ(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bLp())!==-1},
bLp:function bLp(){},
bXI(){var x=A.a([],y.d),w=$.bXJ
$.bXJ=w+1
return new B.S3(w,x,D.aB5,$.ae())},
S3:function S3(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aRi:function aRi(d){this.a=d},
aRe:function aRe(d){this.a=d},
aRf:function aRf(d){this.a=d},
aRg:function aRg(d){this.a=d},
aRh:function aRh(){},
bPo(d,e,f){return new B.S5(d,f,e,null)},
S5:function S5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
S6:function S6(){this.c=this.a=null},
aRj:function aRj(){},
aRl:function aRl(d){this.a=d},
aRk:function aRk(d){this.a=d},
bVL(d,e,f,g){var x,w={}
w.a=d
x=new B.a6S(g.i("a6S<0>"))
x.aE8(e,f,w,g)
return x},
a6S:function a6S(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aFC:function aFC(d,e){this.a=d
this.b=e},
aFB:function aFB(d){this.a=d},
Xt:function Xt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
baT:function baT(){},
adg:function adg(d){this.b=this.a=$
this.$ti=d},
adh:function adh(){},
bNw(d,e){return B.c86(d,e)},
c86(d,e){var x=0,w=A.i(y.b),v,u,t,s,r,q,p
var $async$bNw=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:if(!d.WQ("ws")&&!d.WQ("wss"))throw A.k(A.fr(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yO(r,A.iq(null,null,null,!1,y.D))
u=new A.aw($.aC,y.cF)
p=new A.b5(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hy(new B.Jq("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p3(r,"open",!1,y.C).gT(0).bh(0,new B.axv(p,q),y.H)
t=y.C
s=y.H
new A.p3(r,"error",!1,t).gT(0).bh(0,new B.axw(p,q),s)
A.hm(r,"message",new B.axx(q),!1,y.m)
new A.p3(r,"close",!1,t).gT(0).bh(0,new B.axy(p,q),s)
v=u
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bNw,w)},
yO:function yO(d,e){this.a=d
this.b=e},
axv:function axv(d,e){this.a=d
this.b=e},
axw:function axw(d,e){this.a=d
this.b=e},
axx:function axx(d){this.a=d},
axy:function axy(d,e){this.a=d
this.b=e},
bQ1(){return new B.Jp("Connection Closed")},
u0:function u0(){},
IW:function IW(d){this.a=d},
EI:function EI(d){this.a=d},
F7:function F7(d,e){this.a=d
this.b=e},
Jq:function Jq(d){this.a=d},
Jp:function Jp(d){this.a=d},
c7x(d){var x=null,w=$.aC,v=new B.adg(y.Z),u=y.X,t=A.iq(x,x,x,!0,u),s=A.iq(x,x,x,!0,u)
v.a=B.bVL(new A.cX(s,A.v(s).i("cX<1>")),new A.Lc(t),!0,u)
v.b=B.bVL(new A.cX(t,A.v(t).i("cX<1>")),new A.Lc(s),!1,u)
v=new B.au5(new A.b5(new A.aw(w,y.d4),y.w),v)
v.aDT(d)
return v},
au5:function au5(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
au9:function au9(d){this.a=d},
au6:function au6(d){this.a=d},
au7:function au7(d){this.a=d},
au8:function au8(d,e){this.a=d
this.b=e},
aua:function aua(d){this.a=d},
aqV:function aqV(d,e){this.b=d
this.a=e},
aeQ:function aeQ(d){this.a=d},
coW(d){switch(d){case"new":return D.aAT
case"checking":return D.aAU
case"connected":return D.aAW
case"completed":return D.aAV
case"failed":return D.OA
case"disconnected":return D.aAY
case"closed":return D.OB
case"count":return D.aAX}return D.OB},
coX(d){switch(d){case"new":return D.OC
case"gathering":return D.aAZ
case"complete":return D.aB_}return D.OC},
cr4(d){switch(d){case"stable":return D.aB0
case"have-local-offer":return D.aB1
case"have-local-pranswer":return D.aB3
case"have-remote-offer":return D.aB2
case"have-remote-pranswer":return D.aB4
case"closed":return D.OL}return D.OL},
cqE(d){switch(d){case"new":return D.OF
case"connecting":return D.OG
case"connected":return D.OH
case"closed":return D.uT
case"disconnected":return D.OE
case"failed":return D.OD}return D.uT},
c2E(d){if(d==null)return null
return $.crs.h(0,d)},
wS:function wS(d,e){this.a=d
this.b=e},
S_:function S_(d,e){this.a=d
this.b=e},
wQ:function wQ(d,e){this.a=d
this.b=e},
n7:function n7(d,e){this.a=d
this.b=e},
aaO:function aaO(d,e){this.a=d
this.b=e},
wR:function wR(d,e){this.a=d
this.b=e},
aQX:function aQX(){},
PZ:function PZ(){},
GV:function GV(){},
aM7:function aM7(){},
HP:function HP(d,e,f){this.a=d
this.b=e
this.c=f},
S0:function S0(){},
bPm:function bPm(){},
aaM:function aaM(){},
HQ:function HQ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
HO:function HO(){},
aR8:function aR8(d){this.d=d},
S1:function S1(){},
aRd:function aRd(){},
BQ:function BQ(d,e){this.a=d
this.b=e},
U3:function U3(d,e){this.b=d
this.d=e},
S2:function S2(d,e){this.b=d
this.c=e},
S4:function S4(d,e,f){this.a=d
this.b=e
this.c=f},
bRe(){var x=0,w=A.i(y.H),v
var $async$bRe=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.f(v,w)}})
return A.h($async$bRe,w)},
bOq(d){var x=0,w=A.i(y.y)
var $async$bOq=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.k("The is not a video track => "+d.j(0))
throw A.k("You need to specify the deviceId")
return A.f(null,w)}})
return A.h($async$bOq,w)},
a93(d){var x=0,w=A.i(y.H),v
var $async$a93=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.b(B.b0B("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$a93)
case 2:return A.f(null,w)}})
return A.h($async$a93,w)},
aO8(d,e){var x=0,w=A.i(y.H),v,u,t
var $async$aO8=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.mp(y.f.a(A.E5(t.getConstraints())),y.N,y.z)
u.l(0,"volume",d)
x=5
return A.b(e.TE(0,u),$async$aO8)
case 5:case 4:v=A.dk(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aO8,w)},
b0B(d,e,f,g){return B.chL(d,e,f,g,f.i("0?"))},
chL(d,e,f,g,h){var x=0,w=A.i(h),v
var $async$b0B=A.d(function(i,j){if(i===1)return A.e(j,w)
while(true)switch(x){case 0:x=3
return A.b(B.b0A(),$async$b0B)
case 3:v=D.K8.c8(d,e,!1,f)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$b0B,w)},
b0A(){var x=0,w=A.i(y.H),v,u
var $async$b0A=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:x=!$.bZw?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.b(D.K8.c8("initialize",A.X(["options",A.D(v,u)],v,u),!1,y.H),$async$b0A)
case 4:$.bZw=!0
case 3:return A.f(null,w)}})
return A.h($async$b0A,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[5],B)
D=c[8]
B.FH.prototype={
D(d,e){this.a.D(0,e)},
dR(d,e){this.a.dR(d,e)},
aw(d){return this.a.aw(0)},
$ie8:1}
B.TF.prototype={
kj(d){var x=A.cs("subscription"),w=A.iq(new B.aX9(x),null,null,!0,this.$ti.y[1])
x.b=d.hT(new B.aXa(this,w),w.gpJ(w),w.gra())
return new A.cX(w,A.v(w).i("cX<1>"))}}
B.avn.prototype={}
B.Ix.prototype={}
B.a4M.prototype={}
B.vs.prototype={
R(){return new B.WT(A.b_(y.N),C.Q)}}
B.WT.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.a0()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aW2(B.bXI(),B.bXI())
o.d!==$&&A.aN()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4s(new A.dg(n,n,y.g),new A.dg(n,n,y.n))
o.e!==$&&A.aN()
o.e=v
x.ch=new B.b8b(o)
o.fx=!0
u=new B.a8a()
o.fr!==$&&A.aN()
o.fr=u
t=w.x
if(t!=null){s=$.jp()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jp()
s=o.r
r=w.e
p=w.d
t.ber(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.OZ()
return}if(x.f)u.rP("assets/audio/tonalite-appel.wav")
o.qO()},
m(){var x=this,w=x.cx
if(w!=null)w.Y(0)
w=x.cy
if(w!=null)w.Y(0)
w=x.db
if(w!=null)w.Y(0)
w=x.dx
if(w!=null)w.Y(0)
w=x.dy
if(w!=null)w.Y(0)
w=x.fr
w===$&&A.c()
w.dZ()
if(x.fx)w.h0()
w=$.jp()
if(!(w.r&&w.a===x.r&&!x.y)){B.bJN()
w=x.d
w===$&&A.c()
w.h0()
w=x.e
w===$&&A.c()
w.Kg()}x.a9()},
OZ(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$OZ=A.d(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aS()
s.w=o.gLP()
o=$.jp()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aT(o,0,!1).eU(n)}B.c1r(s.r)
u=4
s.a.toString
o=$.aS()
x=7
return A.b(o.cj("/messagerie/appels/"+s.r+"/signaux"),$async$OZ)
case 7:r=e
for(o=J.aa(r),n=s.f;o.u();){q=o.gH(o)
p=B.bPy(q)
n.D(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lx(A.m("Appel termin\xe9"))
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
n.f=new B.b7Y(s)
n.r=new B.b7Z(s)
n.w=new B.b8_(s)
s.z=!0
if(o)s.p(new B.b80())
s.db=A.jN(C.cu,new B.b81(s))
o=s.e
o===$&&A.c()
n=o.r
s.dx=new A.c4(n,A.v(n).i("c4<1>")).dd(s.gamf())
o=o.w
s.dy=new A.c4(o,A.v(o).i("c4<1>")).dd(new B.b82())
s.cx=A.jN(C.eI,new B.b83(s))
s.wr()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$OZ,w)},
aLe(){var x=this.cy
if(x!=null)x.Y(0)
this.cy=A.d7(C.eb,new B.b7B(this))},
qO(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qO=A.d(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.b(i,$async$qO)
case 10:r=a0
j=s.r=B.avo(r).a
x=8
break
case 9:i=$.aS()
x=11
return A.b(i.CE(j.c),$async$qO)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jp()
i.bec(j)
B.c1r(s.r)
if(s.a.f)i.UT()
q=B.avo(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lx(A.m("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aS()
s.w=j.gLP()
f="ice"
s.a.toString
j=$.aS()
p=j.VF()
o=s.H6()
x=12
return A.b(p,$async$qO)
case 12:n=a0
m=B.c92(n)
x=15
return A.b(o,$async$qO)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b7E(s))
x=16
return A.b(A.iJ(C.ki,null,y.z),$async$qO)
case 16:if(s.c==null){x=1
break}s.lx(null)
x=1
break
case 14:s.aLe()
f="webrtc"
j=s.d
j===$&&A.c()
h=s.a.d==="video"||s.at
x=17
return A.b(j.vl(A.X(["iceServers",m.a],y.N,y.z),h),$async$qO)
case 17:j.f=new B.b7F(s)
j.r=new B.b7G(s)
j.w=new B.b7H(s)
if(s.c==null){x=1
break}s.p(new B.b7I(s))
i.bkR()
s.db=A.jN(C.cu,new B.b7J(s))
j=s.e
j===$&&A.c()
i=j.r
s.dx=new A.c4(i,A.v(i).i("c4<1>")).dd(s.gamf())
i=j.w
s.dy=new A.c4(i,A.v(i).i("c4<1>")).dd(new B.b7K())
s.a.toString
i=$.aS()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.aS()
j.Uo(C.d.t3("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jN(C.eI,new B.b7L(s))
s.wr()
u=2
x=6
break
case 4:u=3
e=t
k=A.ag(e)
if(s.c==null){x=1
break}A.pf().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(f)+" : "+A.axC(A.u(k)))
j=s.c
j.toString
i=k instanceof A.eL?k.a:s.aVH(f)
j.E(y.q).f.N(A.ai(null,null,null,null,null,C.k,null,A.j(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.lx(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$qO,w)},
aVH(d){if(d==="ice")return A.m("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.m("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.m("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
H6(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p
var $async$H6=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.b(s.a04(),$async$H6)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.c()
x=8
return A.b(r.Ds(s.a.d==="video"||s.at),$async$H6)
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
return A.h($async$H6,w)},
a04(){var x=0,w=A.i(y.y),v,u=this
var $async$a04=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v=B.asY(u.a.d==="video"||u.at)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a04,w)},
wr(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wr=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aS()
x=7
return A.b(p.cj("/messagerie/appels/"+s.r+"/signaux"),$async$wr)
case 7:r=e
for(p=J.aa(r);p.u();){q=p.gH(p)
s.amg(B.bPy(q))}u=2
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
return A.h($async$wr,w)},
amg(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.D(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.HV(d)
break
case"reponse":if(!t.a.f)return
v=B.c2g(d.e)
if(v==null)return
x=t.d
x===$&&A.c()
x.TD(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b85(t),y.a).hx(new B.b86(t))
break
case"candidat_ice":u=B.cne(d.e)
if(u==null)return
x=t.d
x===$&&A.c()
x.Ty(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.c()
x.C8().bh(0,new B.b87(t),y.a).hx(new B.b88(t))
break
case"refuse":t.lx(A.m("Appel refus\xe9"))
break
case"annule":t.lx(A.m("Appel annul\xe9"))
break
case"termine":t.lx(A.m("Appel termin\xe9"))
break}},
HV(d){return this.b1K(d)},
b1K(d){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$HV=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c2g(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.d.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.c()
x=5
return A.b(q.rb(),$async$HV)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b7V(s))
$.jp().as6("video")}case 4:u=7
q=s.d
q===$&&A.c()
x=10
return A.b(q.C9(A.X(["sdp",o.a,"type",o.b],y.N,y.z)),$async$HV)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.RV()
s.a17("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lx(A.m("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$HV,w)},
RV(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$RV=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.Y(0)
t=u.fr
t===$&&A.c()
t.dZ()
u.p(new B.b7S(u,!1))
t=$.jp()
t.bmZ()
s=u.Q
t.a86(u.as,s)
B.bRe()
case 1:return A.f(v,w)}})
return A.h($async$RV,w)},
wm(d,e,f){return this.aMM(d,e,f)},
a17(d,e){return this.wm(d,e,!0)},
aMM(d,e,f){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$wm=A.d(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aS()
x=6
return A.b(s.aq9(t.r,e,d),$async$wm)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lx(A.m("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$wm,w)},
HL(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o
var $async$HL=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.Y(0)
r=s.fr
r===$&&A.c()
r.dZ()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aS()
x=9
return A.b(q.KE(r,"termine"),$async$HL)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bJN()
$.jp().MZ()
r=s.c
if(r!=null)A.a1(r,!1).bY()
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$HL,w)},
ajX(){var x=this
if(!x.x||x.y)return
$.jp().boq()
x.p(new B.b7T(x))
$.aM.aQ$.push(new B.b7U(x))},
lx(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.Y(0)
x=v.fr
x===$&&A.c()
x.dZ()
x=v.r
if(x.length!==0){v.a.toString
w=$.aS()
w.KE(x,"termine").hx(new B.b84())}if(d!=null&&v.c!=null)v.c.E(y.q).f.N(A.ai(u,u,u,u,u,C.k,u,A.j(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.bJN()
$.jp().MZ()
x=v.c
if(x!=null)A.a1(x,!1).bY()},
P6(){var x=0,w=A.i(y.H),v=this,u,t
var $async$P6=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_9(u),$async$P6)
case 2:if(v.c!=null)v.p(new B.b7x(v,u))
$.jp().a86(v.as,u)
return A.f(null,w)}})
return A.h($async$P6,w)},
P5(){var x=0,w=A.i(y.H),v=this,u,t
var $async$P5=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.b(v.P_(!v.as),$async$P5)
case 2:u=$.jp()
t=v.Q
u.a86(v.as,t)
return A.f(null,w)}})
return A.h($async$P5,w)},
P_(d){return this.aG4(d)},
aG4(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o
var $async$P_=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.c()
x=6
return A.b(r.EC(d),$async$P_)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ag(o)
A.pf().$1("Appel : haut-parleur impossible : "+A.axC(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.c()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b7v(t,p))
return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$P_,w)},
P3(){var x=0,w=A.i(y.H),v=this,u,t
var $async$P3=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.c()
x=2
return A.b(t.a_5(u),$async$P3)
case 2:if(v.c!=null)v.p(new B.b7w(v,u))
$.jp().bl1(u)
return A.f(null,w)}})
return A.h($async$P3,w)},
Fn(){var x=0,w=A.i(y.H),v=this,u
var $async$Fn=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.c()
x=2
return A.b(u.TK(),$async$Fn)
case 2:return A.f(null,w)}})
return A.h($async$Fn,w)},
alx(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jp()
if(w.x){u=A.m(v)
x=C.c.aD(w.CW.a,1e6)
return u+" "+(C.d.ca(C.c.j(C.c.aD(x,60)),2,"0")+":"+C.d.ca(C.c.j(C.c.af(x,60)),2,"0"))}if(w.z)return w.a.f?A.m("\xc7a sonne\u2026"):A.m(v)
return A.m("Connexion\u2026")},
P7(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$P7=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.m("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.E(y.q).f.N(A.ai(null,null,null,null,null,C.k,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.IU(),$async$P7)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.m("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.E(y.q).f.N(A.ai(null,null,null,null,null,C.k,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b7A(u))
$.jp().as6("video")
u.a17("offre",r)
case 1:return A.f(v,w)}})
return A.h($async$P7,w)},
F6(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$F6=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.c()
x=3
return A.b(t.Ou(),$async$F6)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cJ(s)?A.m("Statistiques indisponibles pour cet appel."):B.c1A(s)
t=u.c
t.toString
x=4
return A.b(A.cz(null,null,!0,null,new B.b7u(r),t,null,!0,y.H),$async$F6)
case 4:case 1:return A.f(v,w)}})
return A.h($async$F6,w)},
Fq(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$Fq=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.c()
x=t.ay?3:4
break
case 3:x=5
return A.b(t.BC(),$async$Fq)
case 5:if(u.c!=null)u.p(new B.b7y())
x=1
break
case 4:x=6
return A.b(t.yy(),$async$Fq)
case 6:if(!e){t=u.c
if(t!=null){s=A.m("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.E(y.q).f.N(A.ai(null,null,null,null,null,C.k,null,A.j(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b7z())
case 1:return A.f(v,w)}})
return A.h($async$Fq,w)},
aYf(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.bl(!1,u,u,u,!0,u,u,!0,!1,D.aau,u,new B.b7N(v),!1,u,u,u,u,u,A.j(A.m("Basculer"),u,u,u,u,u,C.cR,u,u,u),u,u))
x=v.d
x===$&&A.c()
x=x.ay
w=A.bU(x?D.a7J:D.a7F,C.h,u,u)
t.push(A.bl(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b7O(v),!1,u,u,u,u,u,A.j(x?A.m("Arr\xeater le partage"):A.m("Partager l\u2019\xe9cran"),u,u,u,u,u,C.cR,u,u,u),u,u))}if(v.x){t.push(A.bl(!1,u,u,u,!0,u,u,!0,!1,D.aar,u,new B.b7P(v),!1,u,u,u,u,u,A.j(A.m("Statistiques"),u,u,u,u,u,C.cR,u,u,u),u,u))
t.push(A.bl(!1,u,u,u,!0,u,u,!0,!1,D.aaf,u,new B.b7Q(v),!1,u,u,u,u,u,A.j(A.m("R\xe9duire"),u,u,u,u,u,C.cR,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.eV(D.qr,new B.b7R(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.c()
x=o.c
x=x==null?p:x.qz(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e5(p,B.bPo(o.e,!1,D.OM),C.r,!1,p,q.gad2(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aI)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.ce(A.L(A.a([new B.KJ(x,v,u,56,p),C.R,B.c0u(x,22),C.q,A.j(q.alx(),p,p,p,p,p,D.wc,p,p,p)],y.p),C.m,C.f,C.D),p,p)}o=A.a([A.aab(0,x),A.fR(p,A.rg(A.R(12),B.bPo(o.d,!0,D.OM),C.aT),160,p,p,16,16,110),A.fR(p,new A.au(36,36,A.aZ(!1,D.aat,C.j,p,C.n,p,p,p,p,q.gad2(),p,A.cN(C.a1p,p,p,p,p,C.K,C.cU,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fR(p,new B.VP(q.gajW(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fR(24,B.bZH(q.ay,!0,v,x,q.gad5(),q.gad1(),q.gad3(),q.gad4(),q.gaiO(),q.gajC(),!0),p,p,0,0,p,p))
o=A.eG(C.br,o,C.k,C.bj,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fR(p,A.ta(B.bPo(o.e,!1,D.uV),0),1,p,0,p,0,1))
if(q.x)v.push(A.fR(p,new B.VP(q.gajW(),p),p,p,16,p,16,p))
o=B.c0u(q.a.e,24)
u=A.j(q.alx(),p,p,p,p,p,D.wc,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.an(A.ce(new B.KJ(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.L(A.a([C.R,o,C.q,new A.O(C.mP,u,p),t,B.bZH(q.ay,!1,r,s,q.gad5(),q.gad1(),q.gad3(),q.gad4(),q.gaiO(),q.gajC(),q.x),C.R],x),C.m,C.f,C.i))
v=A.eG(C.br,v,C.k,C.bj,p)
o=v}return A.aQc(w,A.dN(p,C.l,A.f8(!0,o,C.K,!0),p,p,p),new B.b89(q),y.K)}}
B.agW.prototype={
t(d){var x,w,v=this,u=null,t=A.R(28),s=A.an(new B.xN(C.rJ,v.e,A.m("Haut-parleur"),v.x,u,u),1),r=v.f?D.a7N:D.a7O,q=A.m("Appel vid\xe9o")
r=A.an(new B.xN(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a7y:D.a7x
w=y.p
q=A.ad(A.a([s,r,A.an(new B.xN(x,q,A.m("Muet"),v.w,u,u),1)],w),C.m,C.f,C.i,u)
x=A.m("Plus")
return A.a2(u,A.L(A.a([q,C.R,A.ad(A.a([A.an(new B.xN(C.BA,!1,x,v.r?v.Q:u,u,u),1),A.an(new B.xN(D.Bu,!1,A.m("Terminer"),v.as,C.eE,u),1),D.a5W],w),C.m,C.f,C.i,u)],w),C.m,C.f,C.D),C.j,u,u,new A.a8(D.qr,u,u,t,u,u,C.u),u,u,u,C.AJ,D.a5y,u,u,u)}}
B.VP.prototype={
t(d){var x=null
return A.L(A.a([new A.au(48,48,A.aZ(!1,D.aae,C.j,x,C.n,x,x,x,x,this.c,x,A.cN(C.mi,x,x,x,x,C.K,C.cU,x)),x),C.a3,A.j(A.m("R\xe9duire"),x,x,x,x,x,C.QM,x,x,x)],y.p),C.m,C.f,C.D)}}
B.xN.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.mi
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cN(s,t,t,t,t,C.K,C.cU,t)
return A.ta(A.L(A.a([new A.au(72,72,A.aZ(!1,A.bU(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.q,A.j(u.e,t,t,t,t,t,D.aKX,C.a9,t,t)],y.p),C.m,C.f,C.D),w)}}
B.KJ.prototype={
R(){return new B.alK(null,null)}}
B.alK.prototype={
V(){var x,w=this
w.a0()
x=A.ca(null,A.cu(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.MI(0,!0)
w.d!==$&&A.aN()
w.d=x},
aT(d){var x,w
this.b5(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.c()
w.e=A.cu(0,0,x?1100:2400,0)
w.MI(0,!0)}},
m(){var x=this.d
x===$&&A.c()
x.m()
this.aD7()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.c()
x=u.d
u=x!=null?A.pt(v,x,v,t):A.pt(C.v,v,A.j(B.c1Q(u.c),v,v,v,v,v,A.b9(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.au(r,r,A.hJ(q,new B.bxY(w,s),u),v)}}
B.a1K.prototype={
m(){var x=this,w=x.b6$
if(w!=null)w.O(0,x.gez())
x.b6$=null
x.a9()},
bF(){this.cB()
this.ct()
this.eA()}}
B.aW2.prototype={
Ds(d){return this.bmG(d)},
bmG(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$Ds=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.b(t.j9(0),$async$Ds)
case 3:$.att()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.X(["facingMode","user","width",A.X(["ideal",640],s,q),"height",A.X(["ideal",480],s,q),"frameRate",A.X(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.b(new B.PY().z5(0,A.X(["audio",r,"video",q],s,y.z)),$async$Ds)
case 4:p=f
u.b=p
t.szi(0,p)
case 1:return A.f(v,w)}})
return A.h($async$Ds,w)},
vl(d,e){return this.bnt(d,e)},
bnt(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o
var $async$vl=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(v.e.j9(0),$async$vl)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.b(v.Ds(e),$async$vl)
case 5:case 4:u=v.b
u.toString
x=6
return A.b($.att().a5Z(d,A.D(y.N,y.z)),$async$vl)
case 6:t=v.a=g
s=u.Eq(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.b(t.Tv(0,p,u),$async$vl)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.b(v.AK(),$async$vl)
case 11:t.e=new B.aW4(v)
t.Q=new B.aW5(v)
t.d=new B.aW6(v)
return A.f(null,w)}})
return A.h($async$vl,w)},
aL7(d){var x,w,v,u=this
u.c=d
x=d.qz(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szi(0,d)
u.Fh()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szi(0,d)
v=u.r
if(v!=null)v.$0()}}},
Fh(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Fh=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.ND(0)
if(m==null)m=C.X
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.b(B.aO8(n,s),$async$Fh)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ag(l)
A.pf().$1("Appel : volume distant impossible : "+A.axC(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$Fh,w)},
AK(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AK=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cem(o)
m=B.cel(o)
B.cek(o)
r=new B.aR8(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.b(i.EG(r),$async$AK)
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
return A.h($async$AK,w)},
C8(){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$C8=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.k(A.ac("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.Uz(0),$async$C8)
case 3:t=e
x=4
return A.b(s.EE(0,t),$async$C8)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$C8,w)},
C9(d){return this.bdB(d)},
bdB(d){var x=0,w=A.i(y.P),v,u=this,t,s
var $async$C9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.k(A.ac("Connexion non pr\xe9par\xe9e."))
x=3
return A.b(s.EH(0,new B.BQ(d.h(0,"sdp"),d.h(0,"type"))),$async$C9)
case 3:x=4
return A.b(s.Uw(0),$async$C9)
case 4:t=f
x=5
return A.b(s.EE(0,t),$async$C9)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$C9,w)},
TD(d){return this.b9v(d)},
b9v(d){var x=0,w=A.i(y.H),v=this,u
var $async$TD=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.k(A.ac("Connexion non pr\xe9par\xe9e."))
x=2
return A.b(u.EH(0,new B.BQ(d.h(0,"sdp"),d.h(0,"type"))),$async$TD)
case 2:return A.f(null,w)}})
return A.h($async$TD,w)},
Ty(d){return this.b9d(d)},
b9d(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$Ty=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.b(t.Tq(new B.HP(A.av(d.h(0,"candidate")),A.av(d.h(0,"sdpMid")),A.ez(d.h(0,"sdpMLineIndex")))),$async$Ty)
case 3:case 1:return A.f(v,w)}})
return A.h($async$Ty,w)},
a_9(d){return this.axt(d)},
axt(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$a_9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.ND(0)
if(r==null)r=C.X
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].skU(0,t)
return A.f(null,w)}})
return A.h($async$a_9,w)},
EC(d){return this.axi(d)},
axi(d){var x=0,w=A.i(y.H),v=this
var $async$EC=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:x=2
return A.b(B.a93(d),$async$EC)
case 2:v.CW=d
x=3
return A.b(v.Fh(),$async$EC)
case 3:return A.f(null,w)}})
return A.h($async$EC,w)},
a_5(d){return this.axa(d)},
axa(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$a_5=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qz(0)
if(s==null)s=C.X
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].skU(0,d)
return A.f(null,w)}})
return A.h($async$a_5,w)},
TK(){var x=0,w=A.i(y.H),v,u=this,t,s
var $async$TK=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qz(0)
if(s==null)s=D.Eo
if(s.length===0){x=1
break}x=3
return A.b(B.bOq(C.b.gT(s)),$async$TK)
case 3:case 1:return A.f(v,w)}})
return A.h($async$TK,w)},
rb(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rb=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qz(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.att()
m=y.N
l=y.S
x=7
return A.b(new B.PY().z5(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rb)
case 7:r=a2
q=J.bTd(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.iC(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dk(null,y.H)}x=8
return A.b(y.x.b(m)?m:A.cI(m,y.H),$async$rb)
case 8:s.d.szi(0,s.b)
m=s.b
m.toString
x=9
return A.b(J.c6K(e,p,m),$async$rb)
case 9:o=a2
s.as=o
x=10
return A.b(s.AK(),$async$rb)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bTc(m)
if(m==null)m=C.X
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a2M(n)
if(!i.b(g)){f=new A.aw($.aC,j)
f.a=8
f.c=g
g=f}x=18
return A.b(g,$async$rb)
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
return A.h($async$rb,w)},
IU(){var x=0,w=A.i(y.cO),v,u=2,t,s=this,r,q,p
var $async$IU=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.b(s.rb(),$async$IU)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.b(s.C8(),$async$IU)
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
return A.h($async$IU,w)},
yy(){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yy=A.d(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bN()===C.aH){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.att()
x=7
return A.b(new B.PY().Ef(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$yy)
case 7:q=a3
p=J.bTd(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.iC(p)
l=s.b
k=l==null?null:l.qz(0)
n=k==null?D.Eo:k
s.ax=J.az(n)!==0?J.iC(n):null
x=8
return A.b(r.YE(o),$async$yy)
case 8:s.at=q
s.ay=!0
s.d.szi(0,q)
x=9
return A.b(s.AK(),$async$yy)
case 9:o.c=new B.aW3(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bTc(l)
if(l==null)l=C.X
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a2M(m)
if(!g.b(e)){d=new A.aw($.aC,h)
d.a=8
d.c=e
e=d}x=17
return A.b(e,$async$yy)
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
return A.h($async$yy,w)},
BC(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BC=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.b(r.YE(q),$async$BC)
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
o=o==null?null:o.Eq(0)
if(o==null)o=C.X
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a2M(p)
if(!k.b(i)){h=new A.aw($.aC,l)
h.a=8
h.c=i
i=h}x=17
return A.b(i,$async$BC)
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
s.d.szi(0,s.b)
case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$BC,w)},
Ou(){var x=0,w=A.i(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$Ou=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aC
x=1
break}u=4
x=7
return A.b(J.c76(o),$async$Ou)
case 7:r=e
q=B.cqQ(r,s.Q)
s.Q=q
A.pf().$1("Appel : statistiques : "+B.c1A(q))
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
return A.h($async$Ou,w)},
h0(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h0=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Eq(0)
if(p==null)p=C.X
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a2M(r)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=10
return A.b(k,$async$h0)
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
return A.b(B.a93(!1),$async$h0)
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
p=p==null?null:p.aw(0)
x=20
return A.b(y.x.b(p)?p:A.cI(p,y.H),$async$h0)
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
p=p==null?null:p.Eq(0)
if(p==null)p=C.X
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a2M(q)
if(!m.b(k)){j=new A.aw($.aC,n)
j.a=8
j.c=k
k=j}x=28
return A.b(k,$async$h0)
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
return A.b(s.d.m(),$async$h0)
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
return A.b(s.e.m(),$async$h0)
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
return A.h($async$h0,w)}}
B.a4s.prototype={
gbbL(){return this.b!=null&&!this.e},
Uo(d,e){return this.bbM(d,e)},
bbM(d,e){var x=0,w=A.i(y.H),v=this
var $async$Uo=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.b(v.Fg(),$async$Uo)
case 2:return A.f(null,w)}})
return A.h($async$Uo,w)},
Fg(){var x=0,w=A.i(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Fg=A.d(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.c7x(B.bNw(A.cc(r,0,null),null))
s.b=q
x=7
return A.b(q.f.a,$async$Fg)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gjZ().a.D(0,C.ac.h_(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.c()
o=o.b
o===$&&A.c()
s.c=new A.cX(o,A.v(o).i("cX<1>")).bz(s.gb0V(),!0,s.gb_q(),new B.ayz(s))
u=2
x=6
break
case 4:u=3
m=t
s.a31()
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Fg,w)},
b0W(d){var x,w,v,u
try{x=C.ac.dw(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.D(0,B.bPy(w))}catch(u){}},
a31(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.D(0,null)
return}x=D.akQ[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.d7(A.cu(0,0,0,x),new B.ayA(w))},
Kg(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$Kg=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$Kg)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gjZ().aw(0)
x=7
return A.b(y._.b(s)?s:A.cI(s,y.z),$async$Kg)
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
return A.h($async$Kg,w)}}
B.a8a.prototype={
rP(d){return this.bk1(d)},
bk1(d){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q,p
var $async$rP=A.d(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.b((r==null?t.a=A.a3j():r).aR(0),$async$rP)
case 6:r=t.a
r.toString
x=7
return A.b(r.vK(A.uW(A.cc("asset:///"+d,0,null),null,null),null,!0),$async$rP)
case 7:x=8
return A.b(t.a.iY(C.JP),$async$rP)
case 8:x=9
return A.b(t.a.ik(1),$async$rP)
case 9:x=10
return A.b(t.a.e6(0),$async$rP)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ag(p)
A.pf().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$rP,w)},
dZ(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$dZ=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$dZ)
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
return A.h($async$dZ,w)},
h0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$h0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.b(y.x.b(s)?s:A.cI(s,y.H),$async$h0)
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
return A.h($async$h0,w)}}
B.aQY.prototype={
a5Z(d,e){return this.bdg(d,e)},
bdg(d,e){var x=0,w=A.i(y.Y),v,u,t,s,r
var $async$a5Z=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.D(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j5(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bB(t)))
t=J.p(s)
v=B.cej(C.ez.gpP().c5(new A.f3(t)),s)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$a5Z,w)}}
B.ok.prototype={
ND(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,as>"))
J.fq(w,new B.aMn(x))
return x},
qz(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,as>"))
J.fq(w,new B.aMo(x))
return x},
Eq(d){var x=A.J(this.ND(0),!0,y.G)
C.b.B(x,this.qz(0))
return x}}
B.a8K.prototype={
aEq(d){var x=this,w=x.d
w.addEventListener("ended",A.bG(new B.aMk(x)))
w.addEventListener("mute",A.bG(new B.aMl(x)))
w.addEventListener("unmute",A.bG(new B.aMm(x)))},
skU(d,e){this.d.enabled=e},
TE(d,e){return this.b9y(0,e)},
b9y(d,e){var x=0,w=A.i(y.H),v=this
var $async$TE=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:x=2
return A.b(A.de(v.d.applyConstraints(y.m.a(A.bB(e))),y.X),$async$TE)
case 2:return A.f(null,w)}})
return A.h($async$TE,w)},
aR(d){var x=0,w=A.i(y.H),v=this
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.f(null,w)}})
return A.h($async$aR,w)}}
B.PY.prototype={
z5(d,e){return this.awl(0,e)},
awl(d,e){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$z5=A.d(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cpk())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fC(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aM9())
e.cc(0,"audio",new B.aMa())}catch(a0){A.pe("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h2(e.h(0,"audio"),i,i).au(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.D(y.N,y.z)
J.fq(s,new B.aMb(r))
J.fC(e.h(0,"audio"),"optional")
J.nG(e.h(0,"audio"),r)}}catch(a0){q=A.ag(a0)
p=A.b7(a0)
A.pe("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bB(e)
x=10
return A.b(A.de(o.getUserMedia(h.a(n)),h),$async$z5)
case 10:m=a2
v=new B.ok(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.b(A.de(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$z5)
case 11:l=a2
v=new B.ok(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ag(f)
i=J.p(k)
throw A.k("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$z5,w)},
Ef(d){return this.avK(d)},
avK(d){var x=0,w=A.i(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Ef=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bB(d)
n=y.m
x=10
return A.b(A.de(s.getDisplayMedia(n.a(r)),n),$async$Ef)
case 10:q=f
v=new B.ok(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bB(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.b(A.de(n.getUserMedia({video:m,audio:l}),y.m),$async$Ef)
case 11:p=f
v=new B.ok(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ag(j)
n=J.p(o)
throw A.k("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$Ef,w)}}
B.aaL.prototype={
aEA(d,e){var x=this,w=x.at
w===$&&A.c()
w.addEventListener("datachannel",A.bG(new B.aR_(x)))
w.addEventListener("icecandidate",A.bG(new B.aR0(x)))
w.addEventListener("iceconnectionstatechange",A.bG(new B.aR1(x)))
w.onicegatheringstatechange=A.bG(new B.aR2(x))
w.addEventListener("signalingstatechange",A.bG(new B.aR3(x)))
if(!$.bS_())w.addEventListener("connectionstatechange",A.bG(new B.aR4(x)))
w.addEventListener("negotiationneeded",A.bG(new B.aR5(x)))
w.addEventListener("track",A.bG(new B.aR6(x)))},
Uz(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$Uz=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.de(s.createOffer(y.m.a(A.bB(A.D(y.N,y.z)))),y.A),$async$Uz)
case 3:t=f
v=new B.BQ(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Uz,w)},
Uw(d){var x=0,w=A.i(y.v),v,u=this,t,s
var $async$Uw=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.c()
x=3
return A.b(A.de(s.createAnswer(y.m.a(A.bB(A.D(y.N,y.z)))),y.A),$async$Uw)
case 3:t=f
v=new B.BQ(t.sdp,t.type)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Uw,w)},
EE(d,e){return this.axn(0,e)},
axn(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$EE=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.de(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$EE)
case 2:return A.f(null,w)}})
return A.h($async$EE,w)},
EH(d,e){return this.axE(0,e)},
axE(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$EH=A.d(function(f,g){if(f===1)return A.e(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.c()
x=2
return A.b(A.de(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$EH)
case 2:return A.f(null,w)}})
return A.h($async$EH,w)},
Tq(d){return this.b8M(d)},
b8M(d){var x=0,w=A.i(y.H),v=this,u,t
var $async$Tq=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.c()
u=d.b
u.toString
x=2
return A.b(A.de(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Tq)
case 2:return A.f(null,w)}})
return A.h($async$Tq,w)},
NQ(d){var x=0,w=A.i(y.J),v,u=this,t,s,r
var $async$NQ=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.c()
x=3
return A.b(A.de(r.getStats(),y.m),$async$NQ)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a27(new B.aR7(s))])
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$NQ,w)},
aw(d){var x=0,w=A.i(y.H),v,u=this,t
var $async$aw=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
t.close()
v=A.dk(null,y.H)
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$aw,w)},
Tv(d,e,f){return this.b98(0,e,f)},
b98(d,e,f){var x=0,w=A.i(y.e),v,u=this,t
var $async$Tv=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.c()
v=new B.aaN(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$Tv,w)}}
B.aaN.prototype={
YE(d){return this.boU(d)},
boU(d){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$YE=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ag(q)
if(y.L.b(s)){t=s
throw A.k("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.f(null,w)}})
return A.h($async$YE,w)},
EG(d){return this.axv(d)},
axv(d){var x=0,w=A.i(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$EG=A.d(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a4(o).i("ah<1,ap<n,@>>")
n=A.bB(A.J(new A.ah(o,new B.aRc(),n),!0,n.i("aB.E")))
o=n==null?A.bB([]):n
r.encodings=y.r.a(o)
x=7
return A.b(A.de(p.setParameters(r),y.X),$async$EG)
case 7:x=8
return A.b(A.dk(!0,y.y),$async$EG)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ag(l)
if(y.L.b(p)){q=p
throw A.k("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t,w)}})
return A.h($async$EG,w)}}
B.bPn.prototype={
aR(d){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$aR=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ag(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.k("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.f(null,w)}})
return A.h($async$aR,w)}}
B.S3.prototype={
sasj(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.CR()
if(x!=null)x.style.objectFit=e},
amo(){var x=this,w=x.CR(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sk(0,v.api(u,x.z!=null,0,t))},
szi(d,e){var x,w,v,u,t=this
if(e==null){x=t.CR()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qz(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.aa(y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,as>")))
for(;x.u();){w=x.gH(x)
t.x.addTrack(w)}}if(e.ND(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.aa(y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,as>")))
for(;x.u();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aMH()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.CR()
if(u!=null){u.srcObject=t.x
x=t.CR()
x.toString
t.acL(x)}t.sk(0,t.a.bcg(t.z!=null))},
aMH(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
CR(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$m=A.d(function(d,e){if(d===1)return A.e(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].Y(0)
q=u.CR()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.ex()
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$m,w)},
j9(d){var x=0,w=A.i(y.H),v=this
var $async$j9=A.d(function(e,f){if(e===1)return A.e(f,w)
while(true)switch(x){case 0:$.LO()
$.r_().vp("RTCVideoRenderer-"+v.Q,new B.aRi(v),!0)
return A.f(null,w)}})
return A.h($async$j9,w)},
acL(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.S5.prototype={
R(){return new B.S6()}}
B.S6.prototype={
V(){var x,w,v=this
v.a0()
v.a.c.a7(0,v.gaX6())
x=v.a
w=x.c
w.as=x.e
w.sasj(0,x.d===D.uV?"contain":"cover")},
aX7(){if(this.c!=null)this.p(new B.aRj())},
m(){if(this.c!=null)this.a9()},
aT(d){var x,w
this.b5(d)
A.d7(A.cu(0,0,10,0),new B.aRl(this))
x=this.a
w=x.c
w.sasj(0,x.d===D.uV?"contain":"cover")},
t(d){return new A.mQ(new B.aRk(this),null)}}
B.a6S.prototype={
aE8(d,e,f,g){var x=this,w=$.aC
x.a!==$&&A.aN()
x.a=new B.Xt(d,x,new A.b5(new A.aw(w,y.c),y.u),e)
if(f.a.git())f.a=new B.TF(g.i("@<0>").aS(g).i("TF<1,2>")).kj(f.a)
w=A.iq(null,new B.aFC(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
aiF(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.c()
w.aw(0)}}
B.Xt.prototype={
D(d,e){if(this.e)throw A.k(A.ac("Cannot add event after closing."))
if(this.d)return
this.a.a.D(0,e)},
dR(d,e){if(this.e)throw A.k(A.ac("Cannot add event after closing."))
if(this.d)return
this.aPc(d,e)},
iH(d){return this.dR(d,null)},
aPc(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jx(d,e)
x.aiG()
x.b.aiF()
x.a.a.aw(0).hx(new B.baT())},
aw(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aiF()
x.c.d1(0,x.a.a.aw(0))}return x.c.a},
aiG(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$ie8:1}
B.adg.prototype={}
B.adh.prototype={}
B.yO.prototype={
ae4(d,e){var x=this.b
if((x.b&4)!==0)return
x.D(0,new B.F7(d,e))
x.aw(0)},
aaB(d){var x
if((this.b.b&4)!==0)throw A.k(B.bQ1())
x=A.bB(d)
x.toString
this.a.send(x)},
xu(d,e,f){return this.bbp(0,e,f)},
bbp(d,e,f){var x=0,w=A.i(y.H),v=this,u
var $async$xu=A.d(function(g,h){if(g===1)return A.e(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.k(B.bQ1())
u.aw(0)
v.a.close()
return A.f(null,w)}})
return A.h($async$xu,w)},
$ibQ0:1}
B.u0.prototype={}
B.IW.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.IW&&e.a===this.a},
gC(d){return C.d.gC(this.a)}}
B.EI.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EI&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gC(d){return A.fS(this.a)},
j(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.F7.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.F7&&e.a===this.a&&e.b===this.b},
gC(d){return A.fS([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Jq.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibx:1}
B.Jp.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.au5.prototype={
gjZ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.c()
x=x.a
x===$&&A.c()
v!==$&&A.aH()
v=w.w=new B.aqV(w,x)}return v},
aDT(d){d.ig(0,new B.au9(this),new B.aua(this),y.a)}}
B.aqV.prototype={
aw(d){var x=this.b
x.e=x.d=null
return this.azm(0)}}
B.aeQ.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibx:1}
B.wS.prototype={
I(){return"RTCSignalingState."+this.b}}
B.S_.prototype={
I(){return"RTCIceGatheringState."+this.b}}
B.wQ.prototype={
I(){return"RTCPeerConnectionState."+this.b}}
B.n7.prototype={
I(){return"RTCIceConnectionState."+this.b}}
B.aaO.prototype={
I(){return"RTCVideoViewObjectFit."+this.b}}
B.wR.prototype={
I(){return"RTCPriorityType."+this.b}}
B.aQX.prototype={}
B.PZ.prototype={}
B.GV.prototype={
j(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aM7.prototype={}
B.HP.prototype={}
B.S0.prototype={}
B.bPm.prototype={}
B.aaM.prototype={}
B.HQ.prototype={}
B.HO.prototype={}
B.aR8.prototype={}
B.S1.prototype={}
B.aRd.prototype={}
B.BQ.prototype={}
B.U3.prototype={}
B.S2.prototype={}
B.S4.prototype={
api(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.S4(x,w,v)},
bcg(d){return this.api(null,d,null,null)},
j(d){var x=this
return A.a_(x).j(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["ar<~>()","~()","~(Ix)","bh(HP)","bh(S2)","bh(n7)","~(@)","ok(@)","HO(as)","ap<n,@>(HQ)","bh(bQ0)","~(u0)"])
B.aX9.prototype={
$0(){return J.c6N(this.a.bd())},
$S:1}
B.aXa.prototype={
$1(d){var x,w,v,u
try{this.b.D(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ag(v)
if(y.i.b(u)){x=u
w=A.b7(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bKp.prototype={
$1(d){var x,w,v,u=$.aS().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.h_(A.X(["type","termine","contenu",A.D(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bKo.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avp.prototype={
$1(d){if(d==null)return null
return A.bX(J.p(d))},
$S:197}
B.b8b.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8a())},
$S:0}
B.b8a.prototype={
$0(){},
$S:0}
B.b7Y.prototype={
$1(d){this.a.wm("candidat_ice",d,!1)},
$S:133}
B.b7Z.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b7X(x))},
$S:0}
B.b7X.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8_.prototype={
$0(){this.a.lx(A.m("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b80.prototype={
$0(){},
$S:0}
B.b81.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b7W(x,w))},
$S:41}
B.b7W.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eU(this.b)},
$S:0}
B.b82.prototype={
$1(d){},
$S:202}
B.b83.prototype={
$1(d){this.a.wr()},
$S:41}
B.b7B.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wm("annule",C.aC,!1)
x.lx(A.m("Pas de r\xe9ponse"))}},
$S:0}
B.b7E.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.m("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.m("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b7F.prototype={
$1(d){this.a.wm("candidat_ice",d,!1)},
$S:133}
B.b7G.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b7D(x))},
$S:0}
B.b7D.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b7H.prototype={
$0(){this.a.lx(A.m("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b7I.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b7J.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b7C(x,w))},
$S:41}
B.b7C.prototype={
$0(){return this.a.CW=new A.aT(Date.now(),0,!1).eU(this.b)},
$S:0}
B.b7K.prototype={
$1(d){},
$S:202}
B.b7L.prototype={
$1(d){this.a.wr()},
$S:41}
B.b85.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.RV()},
$S:35}
B.b86.prototype={
$1(d){this.a.lx(A.m("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.b87.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a17("offre",d)},
$S:1049}
B.b88.prototype={
$1(d){this.a.lx(A.m("L\u2019appel n\u2019a pas pu aboutir."))},
$S:19}
B.b7V.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b7S.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aT(Date.now(),0,!1)
x.CW=C.Q},
$S:0}
B.b7T.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b7U.prototype={
$1(d){var x=this.a.c
if(x!=null)A.a1(x,!1).bY()},
$S:6}
B.b84.prototype={
$1(d){return A.D(y.N,y.z)},
$S:239}
B.b7x.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b7v.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b7w.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b7A.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b7u.prototype={
$1(d){var x=null,w=A.j(A.m("Statistiques de l\u2019appel"),x,x,x,x,x,C.cR,x,x,x),v=this.a,u=A.e6(A.j(v,x,x,x,x,x,C.cR,x,x,x),x,C.r,x,x,x,C.y)
return A.cF(A.a([A.b1(!1,A.j(A.m("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7s(d),x,x),A.b1(!1,A.j(A.m("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b7t(v,d),x,x)],y.p),D.qr,u,x,w)},
$S:13}
B.b7s.prototype={
$0(){return A.a1(this.a,!1).bY()},
$S:0}
B.b7t.prototype={
$0(){var x,w,v=null
A.yZ(new A.rh(this.a))
x=this.b
A.a1(x,!1).bY()
w=A.m("Statistiques copi\xe9es.")
x.E(y.q).f.N(A.ai(v,v,v,v,v,C.k,v,A.j(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b7y.prototype={
$0(){},
$S:0}
B.b7z.prototype={
$0(){},
$S:0}
B.b7N.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.a1(w,!1).bY()
x.Fn()},
$S:0}
B.b7O.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.a1(w,!1).bY()
x.Fq()},
$S:0}
B.b7P.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.a1(w,!1).bY()
x.F6()},
$S:0}
B.b7Q.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.a1(w,!1).LM().bh(0,new B.b7M(x),y.H)},
$S:0}
B.b7M.prototype={
$1(d){return this.a.ajX()},
$S:11}
B.b7R.prototype={
$1(d){return A.f8(!0,A.L(this.a,C.m,C.f,C.D),C.K,!0)},
$S:128}
B.b89.prototype={
$2(d,e){if(!d)this.a.HL()},
$S:228}
B.bxY.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.c()
s=s.x
s===$&&A.c()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.bZ3(A.a2(u,u,C.j,u,u,new A.a8(u,u,A.bW(C.v.bI(t*(1-s)),3),u,u,u,C.b_),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a2(u,u,C.j,u,u,new A.a8(u,u,A.bW(C.v,2),u,u,u,C.b_),u,w,u,u,u,u,u,w)
e.toString
return A.eG(C.T,A.a([s,w,e],y.p),C.k,C.bj,u)},
$S:1050}
B.bKQ.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aM(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1051}
B.aW4.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aW5.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aL7(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aW6.prototype={
$1(d){var x
if(d===D.OA){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aW3.prototype={
$0(){var x=this.a
if(x.ay){x.BC()
x=x.ch
if(x!=null)x.$0()}},
$S:23}
B.ayz.prototype={
$1(d){return this.a.a31()},
$S:18}
B.ayA.prototype={
$0(){var x=this.a
if(!x.e)x.Fg()},
$S:0}
B.bLh.prototype={
$1(d){return d.length!==0},
$S:10}
B.aMn.prototype={
$1(d){return this.a.push(B.bOM(d))},
$S:18}
B.aMo.prototype={
$1(d){return this.a.push(B.bOM(d))},
$S:18}
B.aMk.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:20}
B.aMl.prototype={
$1(d){},
$S:20}
B.aMm.prototype={
$1(d){},
$S:20}
B.aM9.prototype={
$0(){return!1},
$S:50}
B.aMa.prototype={
$0(){return!1},
$S:50}
B.aMb.prototype={
$1(d){J.fq(d,new B.aM8(this.a))},
$S:133}
B.aM8.prototype={
$2(d,e){this.a.l(0,d,e)},
$S:43}
B.aR_.prototype={
$1(d){},
$S:20}
B.aR0.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.HP(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:20}
B.aR1.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.c()
v=B.coW(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bS_())switch(w.cx.a){case 0:w.cy=D.OF
break
case 1:w.cy=D.OG
break
case 3:w.cy=D.OH
break
case 5:w.cy=D.OD
break
case 6:w.cy=D.OE
break
case 7:w.cy=D.uT
break
default:break}},
$S:33}
B.aR2.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.CW=B.coX(w.iceGatheringState)},
$S:33}
B.aR3.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.ch=B.cr4(w.signalingState)},
$S:33}
B.aR4.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.c()
x.cy=B.cqE(w.connectionState)},
$S:33}
B.aR5.prototype={
$1(d){},
$S:33}
B.aR6.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bOM(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,as>"))
v=J.dG(w,new B.aQZ(v),y.h)
u.$1(new B.S2(A.J(v,!0,v.$ti.i("aB.E")),x))}},
$S:20}
B.aQZ.prototype={
$1(d){return new B.ok(d,this.a.as)},
$S:z+7}
B.aR7.prototype={
$2(d,e){var x,w,v=y.M.a(A.E5(d)),u=A.D(y.N,y.z)
for(x=v.geC(v),x=x.ga3(x);x.u();){w=x.gH(x)
u.l(0,J.p(w.a),w.b)}this.a.push(new B.U3(d.type,u))},
$S:1052}
B.aRb.prototype={
$1(d){var x="id",w=y.f.a(A.E5(d)),v=J.dh(w)
if(v.au(w,x))v.l(w,x,C.e.v(A.iU(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.HO()},
$S:z+8}
B.aRa.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.E5(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.b6(j)
x=d.maxFramerate
x=x==null?o:A.b6(x)
w=d.minBitrate
w=w==null?o:A.b6(w)
v=d.numTemporalLayers
v=v==null?o:A.b6(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.b6(t)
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
k=B.c2E(p.h(0,"priority"))
l=k==null?D.uU:k
this.a.push(new B.HQ(q,r,s,u,t,v,w,x,j,l,B.c2E(p.h(0,"networkPriority"))))},
$S:18}
B.aR9.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.b6(v)
u=d.parameters
u=u==null?s:A.E5(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.aaM())},
$S:18}
B.aRc.prototype={
$1(d){var x,w,v=A.D(y.N,y.z)
v.l(0,"active",d.b)
x=d.a
if(x!=null)v.l(0,"rid",x)
x=d.c
if(x!=null)v.l(0,"maxBitrate",x)
x=d.e
if(x!=null)v.l(0,"maxFramerate",x)
x=d.d
if(x!=null)v.l(0,"minBitrate",x)
x=d.f
if(x!=null)v.l(0,"numTemporalLayers",x)
x=d.r
if(x!=null)v.l(0,"scaleResolutionDownBy",x)
x=d.x
if(x!=null)v.l(0,"scalabilityMode",x)
x=d.w
if(x!=null)v.l(0,"ssrc",x)
x=$.c6B()
v.l(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.l(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bLp.prototype={
$1(d){return J.jq(self.window.navigator.userAgent,A.c0(d,!1,!1))},
$S:10}
B.aRi.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].Y(0)
C.b.ab(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.acL(t)
v=y.bU.c
w.push(A.hm(t,"canplay",new B.aRe(x),!1,v))
w.push(A.hm(t,"resize",new B.aRf(x),!1,v))
w.push(A.hm(t,"error",new B.aRg(t),!1,v))
w.push(A.hm(t,"ended",new B.aRh(),!1,v))
return t},
$S:151}
B.aRe.prototype={
$1(d){this.a.amo()},
$S:18}
B.aRf.prototype={
$1(d){this.a.amo()},
$S:18}
B.aRg.prototype={
$1(d){var x,w,v=this.a.error
A.pe("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.JT.h(0,A.aj(v,"code"))
x.toString
w=!J.o(A.aj(v,"message"),"")?A.aj(v,"message"):"No further diagnostic information can be determined or provided."
throw A.k(A.ou(x,C.JS.h(0,A.aj(v,"code")),w,null))},
$S:30}
B.aRh.prototype={
$1(d){},
$S:18}
B.aRj.prototype={
$0(){},
$S:0}
B.aRl.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aRk.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aGp("RTCVideoRenderer-"+w.Q)
else w=A.a2(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.ce(A.a2(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1053}
B.aFC.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.c()
v.c=x.hT(w.gly(w),new B.aFB(v),w.gra())},
$S:0}
B.aFB.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.c()
w.aiG()
x=x.b
x===$&&A.c()
x.aw(0)},
$S:0}
B.baT.prototype={
$1(d){},
$S:19}
B.axv.prototype={
$1(d){this.a.d1(0,this.b)},
$S:20}
B.axw.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hy(new B.Jq("Failed to connect WebSocket"))
else this.b.ae4(1006,"error")},
$S:20}
B.axx.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cs("data")
if(typeof x==="string")w.b=new B.IW(A.bF(x))
else if(typeof x==="object"&&A.bWj(y.m.a(x),"ArrayBuffer"))w.b=new B.EI(A.Ql(y.R.a(x),0,null))
else throw A.k(A.ac("unexpected message type: "+J.ax(x).j(0)))
v.D(0,w.bd())},
$S:30}
B.axy.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.ae4(d.code,d.reason)},
$S:20}
B.au9.prototype={
$1(d){var x=d.b,w=this.a
new A.cX(x,A.v(x).i("cX<1>")).dd(new B.au6(w))
x=w.r.a
x===$&&A.c()
x=x.b
x===$&&A.c()
new A.cX(x,A.v(x).i("cX<1>")).bki(new B.au7(d),new B.au8(w,d))
w.f.dh(0)},
$S:z+10}
B.au6.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.IW
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,w)
break $label0$0}x=d instanceof B.EI
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.D(0,v)
break $label0$0}if(d instanceof B.F7){x=this.a.r.a
x===$&&A.c()
x=x.a
x===$&&A.c()
x.aw(0)}}},
$S:z+11}
B.au7.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.at(B.bQ1())
s=A.bB(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.aaB(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.aaB(new Uint8Array(A.by(u)))
break $label1$1}t=A.aR("Cannot send "+J.ax(d).j(0))
throw A.k(t)}}catch(r){if(!(A.ag(r) instanceof B.Jp))throw r}},
$S:14}
B.au8.prototype={
$0(){var x=0,w=A.i(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.d(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.b(t.b.xu(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ag(q) instanceof B.Jp))throw q
x=5
break
case 2:x=1
break
case 5:return A.f(null,w)
case 1:return A.e(u,w)}})
return A.h($async$$0,w)},
$S:1}
B.aua.prototype={
$1(d){var x,w=d instanceof A.UN?d:new B.aeQ(J.p(d)),v=this.a
v.f.hy(w)
v=v.r.a
v===$&&A.c()
x=v.a
x===$&&A.c()
x.iH(w)
v=v.a
v===$&&A.c()
v.aw(0)},
$S:33};(function aliases(){var x=B.FH.prototype
x.azm=x.aw
x=B.a1K.prototype
x.aD7=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.WT.prototype,"gamf","amg",2)
w(v,"gajC","HL",0)
w(v,"gajW","ajX",1)
w(v,"gad4","P6",0)
w(v,"gad3","P5",0)
w(v,"gad1","P3",0)
w(v,"gad2","Fn",0)
w(v,"gad5","P7",0)
w(v,"gaiO","aYf",1)
x(v=B.a4s.prototype,"gb0V","b0W",6)
w(v,"gb_q","a31",1)
w(B.S3.prototype,"ge_","m",0)
w(B.S6.prototype,"gaX6","aX7",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Z,[B.FH,B.avn,B.Ix,B.a4M,B.aW2,B.a4s,B.a8a,B.aQX,B.PZ,B.GV,B.aM7,B.S0,B.S1,B.aRd,B.adh,B.Xt,B.adg,B.yO,B.u0,B.Jq,B.aeQ,B.HP,B.bPm,B.aaM,B.HQ,B.HO,B.aR8,B.BQ,B.U3,B.S2,B.S4])
v(B.TF,A.fx)
w(A.z_,[B.aX9,B.bKo,B.b8b,B.b8a,B.b7Z,B.b7X,B.b8_,B.b80,B.b7W,B.b7B,B.b7E,B.b7G,B.b7D,B.b7H,B.b7I,B.b7C,B.b7V,B.b7S,B.b7T,B.b7x,B.b7v,B.b7w,B.b7A,B.b7s,B.b7t,B.b7y,B.b7z,B.b7N,B.b7O,B.b7P,B.b7Q,B.aW3,B.ayA,B.aM9,B.aMa,B.aRj,B.aRl,B.aFC,B.aFB,B.au8])
w(A.pu,[B.aXa,B.bKp,B.avp,B.b7Y,B.b81,B.b82,B.b83,B.b7F,B.b7J,B.b7K,B.b7L,B.b85,B.b86,B.b87,B.b88,B.b7U,B.b84,B.b7u,B.b7M,B.b7R,B.bKQ,B.aW4,B.aW5,B.aW6,B.ayz,B.bLh,B.aMn,B.aMo,B.aMk,B.aMl,B.aMm,B.aMb,B.aR_,B.aR0,B.aR1,B.aR2,B.aR3,B.aR4,B.aR5,B.aR6,B.aQZ,B.aRb,B.aRa,B.aR9,B.aRc,B.bLp,B.aRi,B.aRe,B.aRf,B.aRg,B.aRh,B.baT,B.axv,B.axw,B.axx,B.axy,B.au9,B.au6,B.au7,B.aua])
w(A.T,[B.vs,B.KJ,B.S5])
w(A.Y,[B.WT,B.a1K,B.S6])
w(A.N6,[B.b89,B.bxY,B.aM8,B.aR7,B.aRk])
w(A.U,[B.agW,B.VP,B.xN])
v(B.alK,B.a1K)
v(B.aQY,B.aQX)
v(B.ok,B.PZ)
v(B.a8K,B.GV)
v(B.PY,B.aM7)
v(B.aaL,B.S0)
v(B.aaN,B.S1)
v(B.bPn,B.aRd)
v(B.S3,A.ds)
w(B.adh,[B.a6S,B.au5])
w(B.u0,[B.IW,B.EI,B.F7])
v(B.Jp,B.Jq)
v(B.aqV,B.FH)
w(A.aiA,[B.wS,B.S_,B.wQ,B.n7,B.aaO,B.wR])
x(B.a1K,A.ex)})()
A.aqx(b.typeUniverse,JSON.parse('{"FH":{"e8":["1"]},"TF":{"fx":["1","2"],"fx.S":"1","fx.T":"2"},"KJ":{"T":[],"l":[]},"vs":{"T":[],"l":[]},"WT":{"Y":["vs"]},"agW":{"U":[],"l":[]},"VP":{"U":[],"l":[]},"xN":{"U":[],"l":[]},"alK":{"Y":["KJ"]},"ok":{"PZ":[]},"a8K":{"GV":[]},"aaL":{"S0":[]},"aaN":{"S1":[]},"S3":{"ds":["S4"],"aO":[]},"S5":{"T":[],"l":[]},"S6":{"Y":["S5"]},"Xt":{"e8":["1"]},"yO":{"bQ0":[]},"IW":{"u0":[]},"EI":{"u0":[]},"F7":{"u0":[]},"Jq":{"bx":[]},"Jp":{"bx":[]},"aqV":{"e8":["@"]},"aeQ":{"bx":[]}}'))
A.c_o(b.typeUniverse,JSON.parse('{"FH":1,"Xt":1,"adh":1}'))
var y=(function rtii(){var x=A.aq
return{b:x("yO"),L:x("bx"),_:x("ar<@>"),x:x("ar<~>"),T:x("B<ap<n,K>>"),t:x("B<ap<n,@>>"),Q:x("B<GV>"),B:x("B<aaM>"),O:x("B<HQ>"),o:x("B<U3>"),d:x("B<jf<@>>"),s:x("B<n>"),p:x("B<l>"),r:x("B<Z?>"),m:x("as"),M:x("PI<Z?,Z?>"),l:x("F<as>"),F:x("F<ap<n,@>>"),J:x("F<U3>"),j:x("F<@>"),I:x("F<w>"),P:x("ap<n,@>"),f:x("ap<@,@>"),E:x("PZ"),G:x("GV"),h:x("ok"),R:x("pY"),a:x("bh"),K:x("Z"),W:x("HO"),Y:x("S0"),e:x("S1"),v:x("BQ"),Z:x("adg<Z?>"),N:x("n"),i:x("qy"),k:x("fL"),D:x("u0"),U:x("am<n>"),g:x("dg<Ix>"),n:x("dg<~>"),V:x("b5<yO>"),u:x("b5<@>"),w:x("b5<~>"),bU:x("X_<as>"),C:x("p3<as>"),cF:x("aw<yO>"),c:x("aw<@>"),d4:x("aw<~>"),q:x("DF"),y:x("K"),z:x("@"),S:x("w"),A:x("as?"),cO:x("ap<n,@>?"),X:x("Z?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qr=new A.M(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.o)
D.a1M=new B.a4M(C.bP)
D.a5y=new A.Q(8,20,8,20)
D.a5W=new A.e9(1,C.aZ,C.vG,null)
D.Bu=new A.a6(57639,"MaterialIcons",null,!1)
D.a7x=new A.a6(58337,"MaterialIcons",null,!1)
D.a7y=new A.a6(58341,"MaterialIcons",null,!1)
D.a7F=new A.a6(58721,"MaterialIcons",null,!0)
D.a7J=new A.a6(58888,"MaterialIcons",null,!1)
D.a7N=new A.a6(59048,"MaterialIcons",null,!1)
D.a7O=new A.a6(59049,"MaterialIcons",null,!1)
D.aaf=new A.ab(C.nd,null,C.h,null,null)
D.aae=new A.ab(C.nd,28,C.h,null,null)
D.a7T=new A.a6(61044,"MaterialIcons",null,!1)
D.aar=new A.ab(D.a7T,null,C.h,null,null)
D.BG=new A.a6(58923,"MaterialIcons",null,!1)
D.aau=new A.ab(D.BG,null,C.h,null,null)
D.aat=new A.ab(D.BG,20,C.h,null,null)
D.akQ=A.a(x([1,2,4,8,16]),A.aq("B<w>"))
D.Eo=A.a(x([]),y.Q)
D.K8=new A.fv("FlutterWebRTC.Method",C.bb,null)
D.aAT=new B.n7(0,"RTCIceConnectionStateNew")
D.aAU=new B.n7(1,"RTCIceConnectionStateChecking")
D.aAV=new B.n7(2,"RTCIceConnectionStateCompleted")
D.aAW=new B.n7(3,"RTCIceConnectionStateConnected")
D.aAX=new B.n7(4,"RTCIceConnectionStateCount")
D.OA=new B.n7(5,"RTCIceConnectionStateFailed")
D.aAY=new B.n7(6,"RTCIceConnectionStateDisconnected")
D.OB=new B.n7(7,"RTCIceConnectionStateClosed")
D.OC=new B.S_(0,"RTCIceGatheringStateNew")
D.aAZ=new B.S_(1,"RTCIceGatheringStateGathering")
D.aB_=new B.S_(2,"RTCIceGatheringStateComplete")
D.uT=new B.wQ(0,"RTCPeerConnectionStateClosed")
D.OD=new B.wQ(1,"RTCPeerConnectionStateFailed")
D.OE=new B.wQ(2,"RTCPeerConnectionStateDisconnected")
D.OF=new B.wQ(3,"RTCPeerConnectionStateNew")
D.OG=new B.wQ(4,"RTCPeerConnectionStateConnecting")
D.OH=new B.wQ(5,"RTCPeerConnectionStateConnected")
D.OI=new B.wR(0,"veryLow")
D.uU=new B.wR(1,"low")
D.OJ=new B.wR(2,"medium")
D.OK=new B.wR(3,"high")
D.aB0=new B.wS(0,"RTCSignalingStateStable")
D.aB1=new B.wS(1,"RTCSignalingStateHaveLocalOffer")
D.aB2=new B.wS(2,"RTCSignalingStateHaveRemoteOffer")
D.aB3=new B.wS(3,"RTCSignalingStateHaveLocalPrAnswer")
D.aB4=new B.wS(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OL=new B.wS(5,"RTCSignalingStateClosed")
D.aB5=new B.S4(0,0,0)
D.uV=new B.aaO(0,"RTCVideoViewObjectFitContain")
D.OM=new B.aaO(1,"RTCVideoViewObjectFitCover")
D.wc=new A.z(!0,C.av,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aKX=new A.z(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bQV=null
$.bZw=!1
$.bXJ=1
$.crs=A.X(["very-low",D.OI,"low",D.uU,"medium",D.OJ,"high",D.OK],y.N,A.aq("wR"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cv5","att",()=>new B.aQY())
x($,"ct9","bS_",()=>C.d.q(A.aj(A.aj(A.aj(A.bRF(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"czS","c6B",()=>A.X([D.OI,"very-low",D.uU,"low",D.OJ,"medium",D.OK,"high"],A.aq("wR"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"hedjAUF10oBlTKxgmVBDie2/Y3U=");