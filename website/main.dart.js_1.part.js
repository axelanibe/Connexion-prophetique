((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={FU:function FU(){},U0:function U0(d){this.$ti=d},aXL:function aXL(d){this.a=d},aXM:function aXM(d,e){this.a=d
this.b=e},
c4o(d){var x
B.bMy()
if(d.length===0)return
x=A.bI(new B.bNa(d))
self.window.addEventListener("beforeunload",x)
$.bTI=new B.bN9(x)},
bMy(){var x=$.bTI
if(x!=null)x.$0()
$.bTI=null},
bNa:function bNa(d){this.a=d},
bN9:function bN9(d){this.a=d},
avV(d){var x,w,v=new B.avW(),u=J.V(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.ay(u.h(d,"appele_id"))
A.ay(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.avU(t,x,w)},
bSl(d){var x,w,v,u=J.V(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.ml(t,y.N,y.z):C.aE
if(u.h(d,"cree_le")!=null)A.c_(J.p(u.h(d,"cree_le")))
return new B.IM(s,x,w,v)},
cc5(d){var x,w,v,u,t,s,r=J.V(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a_U
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gI(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.ml(s,u,t))}return new B.a5i(x)},
c5d(d){var x=J.V(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nA(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.anq(w,v)},
cqk(d){var x,w,v=J.V(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ant(u,A.jl(w)?w:null,v)},
avU:function avU(d,e,f){this.a=d
this.c=e
this.w=f},
avW:function avW(){},
IM:function IM(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5i:function a5i(d){this.a=d},
atr(d){return B.crc(d)},
crc(d){var x=0,w=A.k(y.y),v
var $async$atr=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$atr,w)},
bY0(d,e,f,g,h,i,j,k,l,m){return new B.vu(f,m,h,l,i,d,j,k,e,g,null)},
c1D(d,e,f,g,h,i,j,k,l,m,n){return new B.ahn(e,g,f,d,n,k,j,i,h,l,m,null)},
c3q(d,e){var x=null
return new A.N(C.mC,A.e(d.toUpperCase(),x,2,C.T,x,x,A.a6(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
vu:function vu(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Xg:function Xg(d,e){var _=this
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
b8N:function b8N(d){this.a=d},
b8M:function b8M(){},
b8z:function b8z(d){this.a=d},
b8A:function b8A(d){this.a=d},
b8y:function b8y(d){this.a=d},
b8B:function b8B(d){this.a=d},
b8C:function b8C(){},
b8D:function b8D(d){this.a=d},
b8x:function b8x(d,e){this.a=d
this.b=e},
b8E:function b8E(){},
b8F:function b8F(d){this.a=d},
b8c:function b8c(d){this.a=d},
b8f:function b8f(d){this.a=d},
b8g:function b8g(d){this.a=d},
b8h:function b8h(d){this.a=d},
b8e:function b8e(d){this.a=d},
b8i:function b8i(d){this.a=d},
b8j:function b8j(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8d:function b8d(d,e){this.a=d
this.b=e},
b8l:function b8l(){},
b8m:function b8m(d){this.a=d},
b8H:function b8H(d){this.a=d},
b8I:function b8I(d){this.a=d},
b8J:function b8J(d){this.a=d},
b8K:function b8K(d){this.a=d},
b8w:function b8w(d){this.a=d},
b8t:function b8t(d,e){this.a=d
this.b=e},
b8u:function b8u(d){this.a=d},
b8v:function b8v(d){this.a=d},
b8G:function b8G(){},
b88:function b88(d,e){this.a=d
this.b=e},
b86:function b86(d,e){this.a=d
this.b=e},
b87:function b87(d,e){this.a=d
this.b=e},
b8b:function b8b(d){this.a=d},
b85:function b85(d){this.a=d},
b83:function b83(d){this.a=d},
b84:function b84(d,e){this.a=d
this.b=e},
b89:function b89(){},
b8a:function b8a(){},
b8o:function b8o(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8q:function b8q(d){this.a=d},
b8r:function b8r(d){this.a=d},
b8n:function b8n(d){this.a=d},
b8s:function b8s(d){this.a=d},
b8L:function b8L(d){this.a=d},
ahn:function ahn(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Wc:function Wc(d,e){this.c=d
this.a=e},
xT:function xT(d,e,f,g,h,i){var _=this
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
amc:function amc(d,e){var _=this
_.d=$
_.dN$=d
_.b7$=e
_.c=_.a=null},
bAk:function bAk(d,e){this.a=d
this.b=e},
a2h:function a2h(){},
ctX(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ab(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gI(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.c.bl(j,"video/"))m=C.c.c1(j,6)}else if(l==="outbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bi(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bi(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bi(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bi(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bi(k.h(0,"jitter"))
if(r==null)r=d
i=A.bi(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.o(k.h(0,a0),a1)){l=A.bi(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bi(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.o(k.h(0,"state"),"succeeded")){i=A.bi(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bi(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bi(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.T(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
c4x(d){var x=new B.bNA(),w=J.V(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aJ(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bNA:function bNA(){},
aWD:function aWD(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
aWF:function aWF(d){this.a=d},
aWG:function aWG(d){this.a=d},
aWH:function aWH(d){this.a=d},
aWE:function aWE(d){this.a=d},
a4Z:function a4Z(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
az6:function az6(d){this.a=d},
az7:function az7(d){this.a=d},
c4N(d){var x=y.U,w=A.G(new A.am(A.a(d.split(" "),y.s),new B.bO1(),x),!0,x.i("r.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gT(w),0).toUpperCase()
return(J.q(C.b.gT(w),0)+J.q(C.b.gaF(w),0)).toUpperCase()},
bO1:function bO1(){},
a8G:function a8G(){this.a=null},
aRx:function aRx(){},
oj:function oj(d,e){this.e=d
this.b=e},
aMV:function aMV(d){this.a=d},
aMW:function aMW(d){this.a=d},
bRB(d){var x=new B.a9e(d)
x.aFj(d)
return x},
a9e:function a9e(d){this.d=d
this.c=null},
aMS:function aMS(d){this.a=d},
aMT:function aMT(d){this.a=d},
aMU:function aMU(d){this.a=d},
Qg:function Qg(){},
aMH:function aMH(){},
aMI:function aMI(){},
aMJ:function aMJ(d){this.a=d},
aMG:function aMG(d){this.a=d},
chm(d,e){var x=y.N
x=new B.abe(d,e,A.B(x,y.E),A.B(x,y.z))
x.aFt(d,e)
return x},
abe:function abe(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aRz:function aRz(d){this.a=d},
aRA:function aRA(d){this.a=d},
aRB:function aRB(d){this.a=d},
aRC:function aRC(d){this.a=d},
aRD:function aRD(d){this.a=d},
aRE:function aRE(d){this.a=d},
aRF:function aRF(d){this.a=d},
aRG:function aRG(d){this.a=d},
aRy:function aRy(d){this.a=d},
aRH:function aRH(d){this.a=d},
chp(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,av>"))
x=J.dv(x,new B.aRL(),y.W)
return A.G(x,!0,x.$ti.i("aD.E"))},
cho(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aH(x,new B.aRK(w))
return w},
chn(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aH(x,new B.aRJ(w))
return w},
aRL:function aRL(){},
aRK:function aRK(d){this.a=d},
aRJ:function aRJ(d){this.a=d},
abg:function abg(d){this.a=d},
aRM:function aRM(){},
bSb:function bSb(d){this.a=d},
csq(){return C.b.lN(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bO9())!==-1},
bO9:function bO9(){},
c_D(){var x=A.a([],y.d),w=$.c_E
$.c_E=w+1
return new B.Sp(w,x,D.awl,$.ad())},
Sp:function Sp(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aRS:function aRS(d){this.a=d},
aRO:function aRO(d){this.a=d},
aRP:function aRP(d){this.a=d},
aRQ:function aRQ(d){this.a=d},
aRR:function aRR(){},
bSc(d,e,f){return new B.Sr(d,f,e,null)},
Sr:function Sr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ss:function Ss(){this.c=this.a=null},
aRT:function aRT(){},
aRV:function aRV(d){this.a=d},
aRU:function aRU(d){this.a=d},
bYE(d,e,f,g){var x,w={}
w.a=d
x=new B.a7n(g.i("a7n<0>"))
x.aF1(e,f,w,g)
return x},
a7n:function a7n(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aG9:function aG9(d,e){this.a=d
this.b=e},
aG8:function aG8(d){this.a=d},
XW:function XW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bbW:function bbW(){},
adL:function adL(d){this.b=this.a=$
this.$ti=d},
adM:function adM(){},
bQj(d,e){return B.cb9(d,e)},
cb9(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bQj=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.Xw("ws")&&!d.Xw("wss"))throw A.l(A.fr(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.j(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.yW(r,A.it(null,null,null,!1,y.D))
u=new A.az($.aE,y.cF)
p=new A.b9(u,y.V)
if(J.o(r.readyState,1))p.d1(0,q)
else if(J.o(r.readyState,2)||J.o(r.readyState,3))p.hA(new B.JH("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.p3(r,"open",!1,y.C).gT(0).bh(0,new B.ay2(p,q),y.H)
t=y.C
s=y.H
new A.p3(r,"error",!1,t).gT(0).bh(0,new B.ay3(p,q),s)
A.ho(r,"message",new B.ay4(q),!1,y.m)
new A.p3(r,"close",!1,t).gT(0).bh(0,new B.ay5(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bQj,w)},
yW:function yW(d,e){this.a=d
this.b=e},
ay2:function ay2(d,e){this.a=d
this.b=e},
ay3:function ay3(d,e){this.a=d
this.b=e},
ay4:function ay4(d){this.a=d},
ay5:function ay5(d,e){this.a=d
this.b=e},
bSP(){return new B.JG("Connection Closed")},
u2:function u2(){},
Jc:function Jc(d){this.a=d},
EV:function EV(d){this.a=d},
Fk:function Fk(d,e){this.a=d
this.b=e},
JH:function JH(d){this.a=d},
JG:function JG(d){this.a=d},
cay(d){var x=null,w=$.aE,v=new B.adL(y.Z),u=y.X,t=A.it(x,x,x,!0,u),s=A.it(x,x,x,!0,u)
v.a=B.bYE(new A.cW(s,A.u(s).i("cW<1>")),new A.Lu(t),!0,u)
v.b=B.bYE(new A.cW(t,A.u(t).i("cW<1>")),new A.Lu(s),!1,u)
v=new B.auA(new A.b9(new A.az(w,y.d4),y.w),v)
v.aEM(d)
return v},
auA:function auA(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
auE:function auE(d){this.a=d},
auB:function auB(d){this.a=d},
auC:function auC(d){this.a=d},
auD:function auD(d,e){this.a=d
this.b=e},
auF:function auF(d){this.a=d},
aro:function aro(d,e){this.b=d
this.a=e},
afi:function afi(d){this.a=d},
cs1(d){switch(d){case"new":return D.aw8
case"checking":return D.aw9
case"connected":return D.awb
case"completed":return D.awa
case"failed":return D.NZ
case"disconnected":return D.awd
case"closed":return D.O_
case"count":return D.awc}return D.O_},
cs2(d){switch(d){case"new":return D.O0
case"gathering":return D.awe
case"complete":return D.awf}return D.O0},
cub(d){switch(d){case"stable":return D.awg
case"have-local-offer":return D.awh
case"have-local-pranswer":return D.awj
case"have-remote-offer":return D.awi
case"have-remote-pranswer":return D.awk
case"closed":return D.O9}return D.O9},
ctL(d){switch(d){case"new":return D.O3
case"connecting":return D.O4
case"connected":return D.O5
case"closed":return D.uv
case"disconnected":return D.O2
case"failed":return D.O1}return D.uv},
c5B(d){if(d==null)return null
return $.cuz.h(0,d)},
wX:function wX(d,e){this.a=d
this.b=e},
Sl:function Sl(d,e){this.a=d
this.b=e},
wV:function wV(d,e){this.a=d
this.b=e},
n4:function n4(d,e){this.a=d
this.b=e},
abh:function abh(d,e){this.a=d
this.b=e},
wW:function wW(d,e){this.a=d
this.b=e},
aRw:function aRw(){},
Qh:function Qh(){},
H9:function H9(){},
aMF:function aMF(){},
I3:function I3(d,e,f){this.a=d
this.b=e
this.c=f},
Sm:function Sm(){},
bSa:function bSa(){},
abf:function abf(){},
I4:function I4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
I2:function I2(){},
aRI:function aRI(d){this.d=d},
Sn:function Sn(){},
aRN:function aRN(){},
C_:function C_(d,e){this.a=d
this.b=e},
Up:function Up(d,e){this.b=d
this.d=e},
So:function So(d,e){this.b=d
this.c=e},
Sq:function Sq(d,e,f){this.a=d
this.b=e
this.c=f},
bU0(){var x=0,w=A.k(y.H),v
var $async$bU0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bU0,w)},
bRe(d){var x=0,w=A.k(y.y)
var $async$bRe=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.j(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bRe,w)},
a9y(d){var x=0,w=A.k(y.H),v
var $async$a9y=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1c("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$a9y)
case 2:return A.i(null,w)}})
return A.j($async$a9y,w)},
aOI(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aOI=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.ml(y.f.a(A.Ei(t.getConstraints())),y.N,y.z)
u.k(0,"volume",d)
x=5
return A.c(e.Ub(0,u),$async$aOI)
case 5:case 4:v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aOI,w)},
b1c(d,e,f,g){return B.ckO(d,e,f,g,f.i("0?"))},
ckO(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1c=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1b(),$async$b1c)
case 3:v=D.Jy.ca(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1c,w)},
b1b(){var x=0,w=A.k(y.H),v,u
var $async$b1b=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c1s?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Jy.ca("initialize",A.T(["options",A.B(v,u)],v,u),!1,y.H),$async$b1b)
case 4:$.c1s=!0
case 3:return A.i(null,w)}})
return A.j($async$b1b,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.FU.prototype={
E(d,e){this.a.E(0,e)},
dR(d,e){this.a.dR(d,e)},
az(d){return this.a.az(0)},
$ie8:1}
B.U0.prototype={
ko(d){var x=A.ct("subscription"),w=A.it(new B.aXL(x),null,null,!0,this.$ti.y[1])
x.b=d.hW(new B.aXM(this,w),w.gpM(w),w.grh())
return new A.cW(w,A.u(w).i("cW<1>"))}}
B.avU.prototype={}
B.IM.prototype={}
B.a5i.prototype={}
B.vu.prototype={
P(){return new B.Xg(A.b4(y.N),C.S)}}
B.Xg.prototype={
U(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aWD(B.c_D(),B.c_D())
o.d!==$&&A.aP()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a4Z(new A.di(n,n,y.g),new A.di(n,n,y.n))
o.e!==$&&A.aP()
o.e=v
x.ch=new B.b8N(o)
o.fx=!0
u=new B.a8G()
o.fr!==$&&A.aP()
o.fr=u
t=w.x
if(t!=null){s=$.jp()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jp()
s=o.r
r=w.e
p=w.d
t.bfZ(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.Pr()
return}if(x.f)u.rW("assets/audio/tonalite-appel.wav")
o.qR()},
m(){var x=this,w=x.cx
if(w!=null)w.X(0)
w=x.cy
if(w!=null)w.X(0)
w=x.db
if(w!=null)w.X(0)
w=x.dx
if(w!=null)w.X(0)
w=x.dy
if(w!=null)w.X(0)
w=x.fr
w===$&&A.d()
w.dZ()
if(x.fx)w.h2()
w=$.jp()
if(!(w.r&&w.a===x.r&&!x.y)){B.bMy()
w=x.d
w===$&&A.d()
w.h2()
w=x.e
w===$&&A.d()
w.KG()}x.a5()},
Pr(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Pr=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.aU()
s.w=o.gMg()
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
s.CW=new A.aR(o,0,!1).eJ(n)}B.c4o(s.r)
u=4
s.a.toString
o=$.aU()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$Pr)
case 7:r=e
for(o=J.ab(r),n=s.f;o.u();){q=o.gI(o)
p=B.bSl(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lC(A.b("Appel termin\xe9"))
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
n===$&&A.d()
n.f=new B.b8z(s)
n.r=new B.b8A(s)
n.w=new B.b8B(s)
s.z=!0
if(o)s.p(new B.b8C())
s.db=A.jN(C.cu,new B.b8D(s))
o=s.e
o===$&&A.d()
n=o.r
s.dx=new A.c9(n,A.u(n).i("c9<1>")).dd(s.gan6())
o=o.w
s.dy=new A.c9(o,A.u(o).i("c9<1>")).dd(new B.b8E())
s.cx=A.jN(C.eF,new B.b8F(s))
s.wD()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Pr,w)},
aMe(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.d4(C.dL,new B.b8c(this))},
qR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$qR=A.f(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$qR)
case 10:r=a0
j=s.r=B.avV(r).a
x=8
break
case 9:i=$.aU()
x=11
return A.c(i.CU(j.c),$async$qR)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jp()
i.bfJ(j)
B.c4o(s.r)
if(s.a.f)i.Vw()
q=B.avV(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lC(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.aU()
s.w=j.gMg()
f="ice"
s.a.toString
j=$.aU()
p=j.Wm()
o=s.Hq()
x=12
return A.c(p,$async$qR)
case 12:n=a0
m=B.cc5(n)
x=15
return A.c(o,$async$qR)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b8f(s))
x=16
return A.c(A.iJ(C.k4,null,y.z),$async$qR)
case 16:if(s.c==null){x=1
break}s.lC(null)
x=1
break
case 14:s.aMe()
f="webrtc"
j=s.d
j===$&&A.d()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vv(A.T(["iceServers",m.a],y.N,y.z),h),$async$qR)
case 17:j.f=new B.b8g(s)
j.r=new B.b8h(s)
j.w=new B.b8i(s)
if(s.c==null){x=1
break}s.p(new B.b8j(s))
i.bmt()
s.db=A.jN(C.cu,new B.b8k(s))
j=s.e
j===$&&A.d()
i=j.r
s.dx=new A.c9(i,A.u(i).i("c9<1>")).dd(s.gan6())
i=j.w
s.dy=new A.c9(i,A.u(i).i("c9<1>")).dd(new B.b8l())
s.a.toString
i=$.aU()
l=i.b
if(l!=null&&J.aB(l)!==0){s.a.toString
$.aU()
j.V0(C.c.tb("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.jN(C.eF,new B.b8m(s))
s.wD()
u=2
x=6
break
case 4:u=3
e=t
k=A.aj(e)
if(s.c==null){x=1
break}A.pf().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ay9(A.t(k)))
j=s.c
j.toString
i=k instanceof A.eL?k.a:s.aWQ(f)
j.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lC(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qR,w)},
aWQ(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Hq(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$Hq=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a0Q(),$async$Hq)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.d()
x=8
return A.c(r.DJ(s.a.d==="video"||s.at),$async$Hq)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hq,w)},
a0Q(){var x=0,w=A.k(y.y),v,u=this
var $async$a0Q=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.atr(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a0Q,w)},
wD(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wD=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.aU()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$wD)
case 7:r=e
for(p=J.ab(r);p.u();){q=p.gI(p)
s.an7(B.bSl(q))}u=2
x=6
break
case 4:u=3
n=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$wD,w)},
an7(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ig(d)
break
case"reponse":if(!t.a.f)return
v=B.c5d(d.e)
if(v==null)return
x=t.d
x===$&&A.d()
x.Ua(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bh(0,new B.b8H(t),y.a).hf(new B.b8I(t))
break
case"candidat_ice":u=B.cqk(d.e)
if(u==null)return
x=t.d
x===$&&A.d()
x.U3(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.d()
x.Cn().bh(0,new B.b8J(t),y.a).hf(new B.b8K(t))
break
case"refuse":t.lC(A.b("Appel refus\xe9"))
break
case"annule":t.lC(A.b("Appel annul\xe9"))
break
case"termine":t.lC(A.b("Appel termin\xe9"))
break}},
Ig(d){return this.b36(d)},
b36(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Ig=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.c5d(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.d()
x=5
return A.c(q.ri(),$async$Ig)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b8w(s))
$.jp().asZ("video")}case 4:u=7
q=s.d
q===$&&A.d()
x=10
return A.c(q.Co(A.T(["sdp",o.a,"type",o.b],y.N,y.z)),$async$Ig)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.Sp()
s.a1T("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ig,w)},
Sp(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Sp=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.d()
t.dZ()
u.p(new B.b8t(u,!1))
t=$.jp()
t.boC()
s=u.Q
t.a8S(u.as,s)
B.bU0()
case 1:return A.i(v,w)}})
return A.j($async$Sp,w)},
wx(d,e,f){return this.aNP(d,e,f)},
a1T(d,e){return this.wx(d,e,!0)},
aNP(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wx=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.aU()
x=6
return A.c(s.ar0(t.r,e,d),$async$wx)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wx,w)},
I5(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$I5=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.X(0)
r=s.fr
r===$&&A.d()
r.dZ()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.aU()
x=9
return A.c(q.L4(r,"termine"),$async$I5)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bMy()
$.jp().Nr()
r=s.c
if(r!=null)A.Z(r,!1).bZ()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$I5,w)},
akP(){var x=this
if(!x.x||x.y)return
$.jp().bq4()
x.p(new B.b8u(x))
$.aO.aQ$.push(new B.b8v(x))},
lC(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.d()
x.dZ()
x=v.r
if(x.length!==0){v.a.toString
w=$.aU()
w.L4(x,"termine").hf(new B.b8G())}if(d!=null&&v.c!=null)v.c.C(y.q).f.N(A.Y(u,u,u,u,u,C.i,u,A.e(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bMy()
$.jp().Nr()
x=v.c
if(x!=null)A.Z(x,!1).bZ()},
Pz(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Pz=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.d()
x=2
return A.c(t.a_V(u),$async$Pz)
case 2:if(v.c!=null)v.p(new B.b88(v,u))
$.jp().a8S(v.as,u)
return A.i(null,w)}})
return A.j($async$Pz,w)},
Py(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Py=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Ps(!v.as),$async$Py)
case 2:u=$.jp()
t=v.Q
u.a8S(v.as,t)
return A.i(null,w)}})
return A.j($async$Py,w)},
Ps(d){return this.aH_(d)},
aH_(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Ps=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.d()
x=6
return A.c(r.ET(d),$async$Ps)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.aj(o)
A.pf().$1("Appel : haut-parleur impossible : "+A.ay9(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.d()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b86(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ps,w)},
Pw(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Pw=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.d()
x=2
return A.c(t.a_R(u),$async$Pw)
case 2:if(v.c!=null)v.p(new B.b87(v,u))
$.jp().bmE(u)
return A.i(null,w)}})
return A.j($async$Pw,w)},
FF(){var x=0,w=A.k(y.H),v=this,u
var $async$FF=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.d()
x=2
return A.c(u.Uh(),$async$FF)
case 2:return A.i(null,w)}})
return A.j($async$FF,w)},
amo(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jp()
if(w.x){u=A.b(v)
x=C.d.aD(w.CW.a,1e6)
return u+" "+(C.c.bU(C.d.j(C.d.aD(x,60)),2,"0")+":"+C.c.bU(C.d.j(C.d.ag(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
PA(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$PA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.Jh(),$async$PA)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b8b(u))
$.jp().asZ("video")
u.a1T("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$PA,w)},
Fn(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Fn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.d()
x=3
return A.c(t.OX(),$async$Fn)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.cw(s)?A.b("Statistiques indisponibles pour cet appel."):B.c4x(s)
t=u.c
t.toString
x=4
return A.c(A.ck(null,null,!0,null,new B.b85(r),t,null,!0,y.H),$async$Fn)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Fn,w)},
FI(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$FI=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.d()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.BR(),$async$FI)
case 5:if(u.c!=null)u.p(new B.b89())
x=1
break
case 4:x=6
return A.c(t.yK(),$async$FI)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.N(A.Y(null,null,null,null,null,C.i,null,A.e(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b8a())
case 1:return A.i(v,w)}})
return A.j($async$FI,w)},
aZt(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7Z,u,new B.b8o(v),!1,u,u,u,u,u,A.e(A.b("Basculer"),u,u,u,u,u,C.e0,u,u,u),u,u))
x=v.d
x===$&&A.d()
x=x.ay
w=A.bv(x?D.a5d:D.a59,C.h,u,u)
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b8p(v),!1,u,u,u,u,u,A.e(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e0,u,u,u),u,u))}if(v.x){t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7W,u,new B.b8q(v),!1,u,u,u,u,u,A.e(A.b("Statistiques"),u,u,u,u,u,C.e0,u,u,u),u,u))
t.push(A.b8(!1,u,u,u,!0,u,u,!0,!1,D.a7J,u,new B.b8r(v),!1,u,u,u,u,u,A.e(A.b("R\xe9duire"),u,u,u,u,u,C.e0,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e4(D.qe,new B.b8s(t),x,!1,u,y.H)},
t(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.d()
x=o.c
x=x==null?p:x.qB(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e6(p,B.bSc(o.e,!1,D.Oa),C.r,!1,p,q.gadQ(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aJ)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bC(A.K(A.a([new B.L0(x,v,u,56,p),C.Q,B.c3q(x,22),C.q,A.e(q.amo(),p,p,p,p,p,D.vP,p,p,p)],y.p),C.m,C.f,C.D),p,p)}o=A.a([A.aaF(0,x),A.fK(p,A.rj(A.P(12),B.bSc(o.d,!0,D.Oa),C.aT),160,p,p,16,16,110),A.fK(p,new A.au(36,36,A.aY(!1,D.a7Y,C.j,p,C.n,p,p,p,p,q.gadQ(),p,A.cM(C.a_R,p,p,p,p,C.M,C.cS,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fK(p,new B.Wc(q.gakO(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fK(24,B.c1D(q.ay,!0,v,x,q.gadT(),q.gadP(),q.gadR(),q.gadS(),q.gajE(),q.gaku(),!0),p,p,0,0,p,p))
o=A.ey(C.br,o,C.i,C.bh,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fK(p,A.tc(B.bSc(o.e,!1,D.ux),0),1,p,0,p,0,1))
if(q.x)v.push(A.fK(p,new B.Wc(q.gakO(),p),p,p,16,p,16,p))
o=B.c3q(q.a.e,24)
u=A.e(q.amo(),p,p,p,p,p,D.vP,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.ai(A.bC(new B.L0(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.K(A.a([C.Q,o,C.q,new A.N(C.mC,u,p),t,B.c1D(q.ay,!1,r,s,q.gadT(),q.gadP(),q.gadR(),q.gadS(),q.gajE(),q.gaku(),q.x),C.Q],x),C.m,C.f,C.k))
v=A.ey(C.br,v,C.i,C.bh,p)
o=v}return A.aQM(w,A.dL(p,C.l,A.eX(!0,o,C.M,!0),p,p,p),new B.b8L(q),y.K)}}
B.ahn.prototype={
t(d){var x,w,v=this,u=null,t=A.P(28),s=A.ai(new B.xT(C.rv,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a5h:D.a5i,q=A.b("Appel vid\xe9o")
r=A.ai(new B.xT(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a52:D.a51
w=y.p
q=A.a9(A.a([s,r,A.ai(new B.xT(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,C.f,C.k,u)
x=A.b("Plus")
return A.a0(u,A.K(A.a([q,C.Q,A.a9(A.a([A.ai(new B.xT(C.B3,!1,x,v.r?v.Q:u,u,u),1),A.ai(new B.xT(D.AY,!1,A.b("Terminer"),v.as,C.eB,u),1),D.a3G],w),C.m,C.f,C.k,u)],w),C.m,C.f,C.D),C.j,u,u,new A.aa(D.qe,u,u,t,u,u,C.u),u,u,u,C.Ab,D.a3l,u,u,u)}}
B.Wc.prototype={
t(d){var x=null
return A.K(A.a([new A.au(48,48,A.aY(!1,D.a7I,C.j,x,C.n,x,x,x,x,this.c,x,A.cM(C.m8,x,x,x,x,C.M,C.cS,x)),x),C.a4,A.e(A.b("R\xe9duire"),x,x,x,x,x,C.Q6,x,x,x)],y.p),C.m,C.f,C.D)}}
B.xT.prototype={
t(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.m8
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cM(s,t,t,t,t,C.M,C.cS,t)
return A.tc(A.K(A.a([new A.au(72,72,A.aY(!1,A.bv(u.c,x,t,30),C.j,t,C.n,t,t,t,t,r,t,v),t),C.q,A.e(u.e,t,t,t,t,t,D.aEr,C.a9,t,t)],y.p),C.m,C.f,C.D),w)}}
B.L0.prototype={
P(){return new B.amc(null,null)}}
B.amc.prototype={
U(){var x,w=this
w.Z()
x=A.cc(null,A.cx(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Na(0,!0)
w.d!==$&&A.aP()
w.d=x},
aT(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.d()
w.e=A.cx(0,0,x?1100:2400,0)
w.Na(0,!0)}},
m(){var x=this.d
x===$&&A.d()
x.m()
this.aE0()},
t(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.d()
x=u.d
u=x!=null?A.mv(v,x,v,t):A.mv(C.w,v,A.e(B.c4N(u.c),v,v,v,v,v,A.a6(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.au(r,r,A.hL(q,new B.bAk(w,s),u),v)}}
B.a2h.prototype={
m(){var x=this,w=x.b7$
if(w!=null)w.O(0,x.geA())
x.b7$=null
x.a5()},
bG(){this.cB()
this.ct()
this.eB()}}
B.aWD.prototype={
DJ(d){return this.boj(d)},
boj(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$DJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jc(0),$async$DJ)
case 3:$.atY()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.T(["facingMode","user","width",A.T(["ideal",640],s,q),"height",A.T(["ideal",480],s,q),"frameRate",A.T(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.Qg().zh(0,A.T(["audio",r,"video",q],s,y.z)),$async$DJ)
case 4:p=f
u.b=p
t.szu(0,p)
case 1:return A.i(v,w)}})
return A.j($async$DJ,w)},
vv(d,e){return this.bp6(d,e)},
bp6(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vv=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jc(0),$async$vv)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.DJ(e),$async$vv)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.atY().a6L(d,A.B(y.N,y.z)),$async$vv)
case 6:t=v.a=g
s=u.EH(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.U0(0,p,u),$async$vv)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.c(v.AY(),$async$vv)
case 11:t.e=new B.aWF(v)
t.Q=new B.aWG(v)
t.d=new B.aWH(v)
return A.i(null,w)}})
return A.j($async$vv,w)},
aM5(d){var x,w,v,u=this
u.c=d
x=d.qB(0)
w=x.length!==0?C.b.gT(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szu(0,d)
u.Fz()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szu(0,d)
v=u.r
if(v!=null)v.$0()}}},
Fz(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Fz=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.O5(0)
if(m==null)m=C.W
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aOI(n,s),$async$Fz)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.aj(l)
A.pf().$1("Appel : volume distant impossible : "+A.ay9(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Fz,w)},
AY(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$AY=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.T(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.chp(o)
m=B.cho(o)
B.chn(o)
r=new B.aRI(m)
q=r.d
if(q==null||J.aB(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.EX(r),$async$AY)
case 7:u=2
x=6
break
case 4:u=3
h=t
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$AY,w)},
Cn(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Cn=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ag("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Vb(0),$async$Cn)
case 3:t=e
x=4
return A.c(s.EV(0,t),$async$Cn)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Cn,w)},
Co(d){return this.bf6(d)},
bf6(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$Co=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.ag("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.EY(0,new B.C_(d.h(0,"sdp"),d.h(0,"type"))),$async$Co)
case 3:x=4
return A.c(s.V8(0),$async$Co)
case 4:t=f
x=5
return A.c(s.EV(0,t),$async$Co)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Co,w)},
Ua(d){return this.baV(d)},
baV(d){var x=0,w=A.k(y.H),v=this,u
var $async$Ua=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.ag("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.EY(0,new B.C_(d.h(0,"sdp"),d.h(0,"type"))),$async$Ua)
case 2:return A.i(null,w)}})
return A.j($async$Ua,w)},
U3(d){return this.baC(d)},
baC(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$U3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.TW(new B.I3(A.ay(d.h(0,"candidate")),A.ay(d.h(0,"sdpMid")),A.eA(d.h(0,"sdpMLineIndex")))),$async$U3)
case 3:case 1:return A.i(v,w)}})
return A.j($async$U3,w)},
a_V(d){return this.aym(d)},
aym(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_V=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.O5(0)
if(r==null)r=C.W
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].skZ(0,t)
return A.i(null,w)}})
return A.j($async$a_V,w)},
ET(d){return this.ayb(d)},
ayb(d){var x=0,w=A.k(y.H),v=this
var $async$ET=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.a9y(d),$async$ET)
case 2:v.CW=d
x=3
return A.c(v.Fz(),$async$ET)
case 3:return A.i(null,w)}})
return A.j($async$ET,w)},
a_R(d){return this.ay3(d)},
ay3(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a_R=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qB(0)
if(s==null)s=C.W
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].skZ(0,d)
return A.i(null,w)}})
return A.j($async$a_R,w)},
Uh(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Uh=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qB(0)
if(s==null)s=D.DN
if(s.length===0){x=1
break}x=3
return A.c(B.bRe(C.b.gT(s)),$async$Uh)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uh,w)},
ri(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ri=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qB(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.atY()
m=y.N
l=y.S
x=7
return A.c(new B.Qg().zh(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$ri)
case 7:r=a2
q=J.bW3(r)
if(J.aB(q)===0){v=!1
x=1
break}p=J.iC(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dm(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cK(m,y.H),$async$ri)
case 8:s.d.szu(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.c9L(e,p,m),$async$ri)
case 9:o=a2
s.as=o
x=10
return A.c(s.AY(),$async$ri)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.bW2(m)
if(m==null)m=C.W
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3k(n)
if(!i.b(g)){f=new A.az($.aE,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$ri)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.F)(m),++h
x=11
break
case 13:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$ri,w)},
Jh(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$Jh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.ri(),$async$Jh)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Cn(),$async$Jh)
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
case 7:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Jh,w)},
yK(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$yK=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.bS()===C.aH){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.atY()
x=7
return A.c(new B.Qg().Ew(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$yK)
case 7:q=a3
p=J.bW3(q)
if(J.aB(p)===0){v=!1
x=1
break}o=J.iC(p)
l=s.b
k=l==null?null:l.qB(0)
n=k==null?D.DN:k
s.ax=J.aB(n)!==0?J.iC(n):null
x=8
return A.c(r.Zk(o),$async$yK)
case 8:s.at=q
s.ay=!0
s.d.szu(0,q)
x=9
return A.c(s.AY(),$async$yK)
case 9:o.c=new B.aWE(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.bW2(l)
if(l==null)l=C.W
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3k(m)
if(!g.b(e)){d=new A.az($.aE,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$yK)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.F)(l),++f
x=10
break
case 12:v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$yK,w)},
BR(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BR=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.Zk(q),$async$BR)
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
o=o==null?null:o.EH(0)
if(o==null)o=C.W
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3k(p)
if(!k.b(i)){h=new A.az($.aE,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$BR)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.F)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.szu(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$BR,w)},
OX(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$OX=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aE
x=1
break}u=4
x=7
return A.c(J.ca7(o),$async$OX)
case 7:r=e
q=B.ctX(r,s.Q)
s.Q=q
A.pf().$1("Appel : statistiques : "+B.c4x(q))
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$OX,w)},
h2(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$h2=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.EH(0)
if(p==null)p=C.W
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3k(r)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$h2)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.F)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.a9y(!1),$async$h2)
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
p=p==null?null:p.az(0)
x=20
return A.c(y.x.b(p)?p:A.cK(p,y.H),$async$h2)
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
p=p==null?null:p.EH(0)
if(p==null)p=C.W
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3k(q)
if(!m.b(k)){j=new A.az($.aE,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$h2)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.F)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.m(),$async$h2)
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
return A.c(s.e.m(),$async$h2)
case 38:u=2
x=37
break
case 35:u=34
a0=t
x=37
break
case 34:x=2
break
case 37:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$h2,w)}}
B.a4Z.prototype={
gbde(){return this.b!=null&&!this.e},
V0(d,e){return this.bdf(d,e)},
bdf(d,e){var x=0,w=A.k(y.H),v=this
var $async$V0=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.Fy(),$async$V0)
case 2:return A.i(null,w)}})
return A.j($async$V0,w)},
Fy(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Fy=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aB(r)===0){x=1
break}u=4
q=B.cay(B.bQj(A.cd(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$Fy)
case 7:s.f=0
p=s.y
if(p!=null&&J.aB(p)!==0)try{o=y.N
q.gk6().a.E(0,C.a7.fn(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.d()
o=o.b
o===$&&A.d()
s.c=new A.cW(o,A.u(o).i("cW<1>")).bC(s.gb2f(),!0,s.gb0H(),new B.az6(s))
u=2
x=6
break
case 4:u=3
m=t
s.a3O()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Fy,w)},
b2g(d){var x,w,v,u
try{x=C.a7.dj(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.o(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bSl(w))}catch(u){}},
a3O(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.ah4[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.d4(A.cx(0,0,0,x),new B.az7(w))},
KG(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$KG=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$KG)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gk6().az(0)
x=7
return A.c(y._.b(s)?s:A.cK(s,y.z),$async$KG)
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
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$KG,w)}}
B.a8G.prototype={
rW(d){return this.blD(d)},
blD(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$rW=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a3R():r).aR(0),$async$rW)
case 6:r=t.a
r.toString
x=7
return A.c(r.vU(A.uY(A.cd("asset:///"+d,0,null),null,null),null,!0),$async$rW)
case 7:x=8
return A.c(t.a.j0(C.Je),$async$rW)
case 8:x=9
return A.c(t.a.im(1),$async$rW)
case 9:x=10
return A.c(t.a.e6(0),$async$rW)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.aj(p)
A.pf().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$rW,w)},
dZ(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$dZ=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aR(0)
x=6
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$dZ)
case 6:v=1
x=5
break
case 3:v=2
q=u
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$dZ,w)},
h2(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$h2=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cK(s,y.H),$async$h2)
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
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$h2,w)}}
B.aRx.prototype={
a6L(d,e){return this.beL(d,e)},
beL(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a6L=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.B(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.j4(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bF(t)))
t=J.p(s)
v=B.chm(C.ew.gpR().c5(new A.f1(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a6L,w)}}
B.oj.prototype={
O5(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,av>"))
J.fq(w,new B.aMV(x))
return x},
qB(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,av>"))
J.fq(w,new B.aMW(x))
return x},
EH(d){var x=A.G(this.O5(0),!0,y.G)
C.b.B(x,this.qB(0))
return x}}
B.a9e.prototype={
aFj(d){var x=this,w=x.d
w.addEventListener("ended",A.bI(new B.aMS(x)))
w.addEventListener("mute",A.bI(new B.aMT(x)))
w.addEventListener("unmute",A.bI(new B.aMU(x)))},
skZ(d,e){this.d.enabled=e},
Ub(d,e){return this.baY(0,e)},
baY(d,e){var x=0,w=A.k(y.H),v=this
var $async$Ub=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dh(v.d.applyConstraints(y.m.a(A.bF(e))),y.X),$async$Ub)
case 2:return A.i(null,w)}})
return A.j($async$Ub,w)},
aR(d){var x=0,w=A.k(y.H),v=this
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Qg.prototype={
zh(d,e){return this.axe(0,e)},
axe(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zh=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.csq())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fD(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aMH())
e.ce(0,"audio",new B.aMI())}catch(a0){A.pe("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.h4(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.B(y.N,y.z)
J.fq(s,new B.aMJ(r))
J.fD(e.h(0,"audio"),"optional")
J.nE(e.h(0,"audio"),r)}}catch(a0){q=A.aj(a0)
p=A.bc(a0)
A.pe("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bF(e)
x=10
return A.c(A.dh(o.getUserMedia(h.a(n)),h),$async$zh)
case 10:m=a2
v=new B.oj(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dh(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zh)
case 11:l=a2
v=new B.oj(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.aj(f)
i=J.p(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zh,w)},
Ew(d){return this.awD(d)},
awD(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Ew=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bF(d)
n=y.m
x=10
return A.c(A.dh(s.getDisplayMedia(n.a(r)),n),$async$Ew)
case 10:q=f
v=new B.oj(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bF(A.T(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dh(n.getUserMedia({video:m,audio:l}),y.m),$async$Ew)
case 11:p=f
v=new B.oj(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.aj(j)
n=J.p(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ew,w)}}
B.abe.prototype={
aFt(d,e){var x=this,w=x.at
w===$&&A.d()
w.addEventListener("datachannel",A.bI(new B.aRz(x)))
w.addEventListener("icecandidate",A.bI(new B.aRA(x)))
w.addEventListener("iceconnectionstatechange",A.bI(new B.aRB(x)))
w.onicegatheringstatechange=A.bI(new B.aRC(x))
w.addEventListener("signalingstatechange",A.bI(new B.aRD(x)))
if(!$.bUN())w.addEventListener("connectionstatechange",A.bI(new B.aRE(x)))
w.addEventListener("negotiationneeded",A.bI(new B.aRF(x)))
w.addEventListener("track",A.bI(new B.aRG(x)))},
Vb(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Vb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createOffer(y.m.a(A.bF(A.B(y.N,y.z)))),y.A),$async$Vb)
case 3:t=f
v=new B.C_(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Vb,w)},
V8(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$V8=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.d()
x=3
return A.c(A.dh(s.createAnswer(y.m.a(A.bF(A.B(y.N,y.z)))),y.A),$async$V8)
case 3:t=f
v=new B.C_(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$V8,w)},
EV(d,e){return this.ayg(0,e)},
ayg(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$EV=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$EV)
case 2:return A.i(null,w)}})
return A.j($async$EV,w)},
EY(d,e){return this.ayx(0,e)},
ayx(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$EY=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.d()
x=2
return A.c(A.dh(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$EY)
case 2:return A.i(null,w)}})
return A.j($async$EY,w)},
TW(d){return this.baa(d)},
baa(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$TW=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.d()
u=d.b
u.toString
x=2
return A.c(A.dh(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$TW)
case 2:return A.i(null,w)}})
return A.j($async$TW,w)},
Oi(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Oi=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.d()
x=3
return A.c(A.dh(r.getStats(),y.m),$async$Oi)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a2F(new B.aRH(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Oi,w)},
az(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$az=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
t.close()
v=A.dm(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$az,w)},
U0(d,e,f){return this.bax(0,e,f)},
bax(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$U0=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.d()
v=new B.abg(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$U0,w)}}
B.abg.prototype={
Zk(d){return this.bqy(d)},
bqy(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$Zk=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.aj(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.i(null,w)}})
return A.j($async$Zk,w)},
EX(d){return this.ayo(d)},
ayo(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$EX=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a4(o).i("ak<1,aq<n,@>>")
n=A.bF(A.G(new A.ak(o,new B.aRM(),n),!0,n.i("aD.E")))
o=n==null?A.bF([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dh(p.setParameters(r),y.X),$async$EX)
case 7:x=8
return A.c(A.dm(!0,y.y),$async$EX)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.aj(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$EX,w)}}
B.bSb.prototype={
aR(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.aj(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aR,w)}}
B.Sp.prototype={
satb(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.D7()
if(x!=null)x.style.objectFit=e},
anf(){var x=this,w=x.D7(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sl(0,v.aq9(u,x.z!=null,0,t))},
szu(d,e){var x,w,v,u,t=this
if(e==null){x=t.D7()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qB(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.x.addTrack(w)}}if(e.O5(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d_(x,A.a4(x).i("d_<1,av>")))
for(;x.u();){w=x.gI(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aNK()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.D7()
if(u!=null){u.srcObject=t.x
x=t.D7()
x.toString
t.ady(x)}t.sl(0,t.a.bdK(t.z!=null))},
aNK(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
D7(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].X(0)
q=u.D7()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.ez()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
jc(d){var x=0,w=A.k(y.H),v=this
var $async$jc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.M5()
$.r2().vz("RTCVideoRenderer-"+v.Q,new B.aRS(v),!0)
return A.i(null,w)}})
return A.j($async$jc,w)},
ady(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.Sr.prototype={
P(){return new B.Ss()}}
B.Ss.prototype={
U(){var x,w,v=this
v.Z()
v.a.c.a8(0,v.gaYj())
x=v.a
w=x.c
w.as=x.e
w.satb(0,x.d===D.ux?"contain":"cover")},
aYk(){if(this.c!=null)this.p(new B.aRT())},
m(){if(this.c!=null)this.a5()},
aT(d){var x,w
this.b6(d)
A.d4(A.cx(0,0,10,0),new B.aRV(this))
x=this.a
w=x.c
w.satb(0,x.d===D.ux?"contain":"cover")},
t(d){return new A.mN(new B.aRU(this),null)}}
B.a7n.prototype={
aF1(d,e,f,g){var x=this,w=$.aE
x.a!==$&&A.aP()
x.a=new B.XW(d,x,new A.b9(new A.az(w,y.c),y.u),e)
if(f.a.gix())f.a=new B.U0(g.i("@<0>").aS(g).i("U0<1,2>")).ko(f.a)
w=A.it(null,new B.aG9(f,x),null,!0,g)
x.b!==$&&A.aP()
x.b=w},
ajv(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.d()
w.az(0)}}
B.XW.prototype={
E(d,e){if(this.e)throw A.l(A.ag("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dR(d,e){if(this.e)throw A.l(A.ag("Cannot add event after closing."))
if(this.d)return
this.aQj(d,e)},
iK(d){return this.dR(d,null)},
aQj(d,e){var x=this
if(x.w){x.a.a.dR(d,e)
return}x.c.jB(d,e)
x.ajw()
x.b.ajv()
x.a.a.az(0).hf(new B.bbW())},
az(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.ajv()
x.c.d1(0,x.a.a.az(0))}return x.c.a},
ajw(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dh(0)
return},
$ie8:1}
B.adL.prototype={}
B.adM.prototype={}
B.yW.prototype={
aeS(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fk(d,e))
x.az(0)},
abn(d){var x
if((this.b.b&4)!==0)throw A.l(B.bSP())
x=A.bF(d)
x.toString
this.a.send(x)},
xI(d,e,f){return this.bcT(0,e,f)},
bcT(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$xI=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.bSP())
u.az(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$xI,w)},
$ibSO:1}
B.u2.prototype={}
B.Jc.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Jc&&e.a===this.a},
gD(d){return C.c.gD(this.a)}}
B.EV.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.EV&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gD(d){return A.fT(this.a)},
j(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fk.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Fk&&e.a===this.a&&e.b===this.b},
gD(d){return A.fT([this.a,this.b])},
j(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JH.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibB:1}
B.JG.prototype={
j(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.auA.prototype={
gk6(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.d()
x=x.a
x===$&&A.d()
v!==$&&A.aJ()
v=w.w=new B.aro(w,x)}return v},
aEM(d){d.ii(0,new B.auE(this),new B.auF(this),y.a)}}
B.aro.prototype={
az(d){var x=this.b
x.e=x.d=null
return this.aAf(0)}}
B.afi.prototype={
j(d){return"WebSocketChannelException: "+this.a},
$ibB:1}
B.wX.prototype={
J(){return"RTCSignalingState."+this.b}}
B.Sl.prototype={
J(){return"RTCIceGatheringState."+this.b}}
B.wV.prototype={
J(){return"RTCPeerConnectionState."+this.b}}
B.n4.prototype={
J(){return"RTCIceConnectionState."+this.b}}
B.abh.prototype={
J(){return"RTCVideoViewObjectFit."+this.b}}
B.wW.prototype={
J(){return"RTCPriorityType."+this.b}}
B.aRw.prototype={}
B.Qh.prototype={}
B.H9.prototype={
j(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aMF.prototype={}
B.I3.prototype={}
B.Sm.prototype={}
B.bSa.prototype={}
B.abf.prototype={}
B.I4.prototype={}
B.I2.prototype={}
B.aRI.prototype={}
B.Sn.prototype={}
B.aRN.prototype={}
B.C_.prototype={}
B.Up.prototype={}
B.So.prototype={}
B.Sq.prototype={
aq9(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.Sq(x,w,v)},
bdK(d){return this.aq9(null,d,null,null)},
j(d){var x=this
return A.a2(x).j(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["at<~>()","~()","~(IM)","bk(I3)","bk(So)","bk(n4)","~(@)","oj(@)","I2(av)","aq<n,@>(I4)","bk(bSO)","~(u2)"])
B.aXL.prototype={
$0(){return J.c9O(this.a.bd())},
$S:1}
B.aXM.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.aj(v)
if(y.i.b(u)){x=u
w=A.bc(v)
this.b.dR(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bNa.prototype={
$1(d){var x,w,v,u=$.aU().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.a7.fn(A.T(["type","termine","contenu",A.B(v,y.z)],v,y.K),null),keepalive:!0})},
$S:30}
B.bN9.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.avW.prototype={
$1(d){if(d==null)return null
return A.c_(J.p(d))},
$S:152}
B.b8N.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8M())},
$S:0}
B.b8M.prototype={
$0(){},
$S:0}
B.b8z.prototype={
$1(d){this.a.wx("candidat_ice",d,!1)},
$S:142}
B.b8A.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8y(x))},
$S:0}
B.b8y.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8B.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8C.prototype={
$0(){},
$S:0}
B.b8D.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8x(x,w))},
$S:42}
B.b8x.prototype={
$0(){return this.a.CW=new A.aR(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8E.prototype={
$1(d){},
$S:204}
B.b8F.prototype={
$1(d){this.a.wD()},
$S:42}
B.b8c.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wx("annule",C.aE,!1)
x.lC(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b8f.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b8g.prototype={
$1(d){this.a.wx("candidat_ice",d,!1)},
$S:142}
B.b8h.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b8e(x))},
$S:0}
B.b8e.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b8i.prototype={
$0(){this.a.lC(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b8j.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b8k.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b8d(x,w))},
$S:42}
B.b8d.prototype={
$0(){return this.a.CW=new A.aR(Date.now(),0,!1).eJ(this.b)},
$S:0}
B.b8l.prototype={
$1(d){},
$S:204}
B.b8m.prototype={
$1(d){this.a.wD()},
$S:42}
B.b8H.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Sp()},
$S:34}
B.b8I.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8J.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a1T("offre",d)},
$S:1063}
B.b8K.prototype={
$1(d){this.a.lC(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:20}
B.b8w.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8t.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aR(Date.now(),0,!1)
x.CW=C.S},
$S:0}
B.b8u.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b8v.prototype={
$1(d){var x=this.a.c
if(x!=null)A.Z(x,!1).bZ()},
$S:5}
B.b8G.prototype={
$1(d){return A.B(y.N,y.z)},
$S:193}
B.b88.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b86.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b87.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b8b.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b85.prototype={
$1(d){var x=null,w=A.e(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e0,x,x,x),v=this.a,u=A.dS(A.e(v,x,x,x,x,x,C.e0,x,x,x),x,C.r,x,x,x,C.z)
return A.cu(A.a([A.b0(!1,A.e(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b83(d),x,x),A.b0(!1,A.e(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.n,x,x,x,x,new B.b84(v,d),x,x)],y.p),D.qe,u,x,w)},
$S:13}
B.b83.prototype={
$0(){return A.Z(this.a,!1).bZ()},
$S:0}
B.b84.prototype={
$0(){var x,w,v=null
A.z7(new A.rk(this.a))
x=this.b
A.Z(x,!1).bZ()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.N(A.Y(v,v,v,v,v,C.i,v,A.e(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b89.prototype={
$0(){},
$S:0}
B.b8a.prototype={
$0(){},
$S:0}
B.b8o.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FF()},
$S:0}
B.b8p.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.FI()},
$S:0}
B.b8q.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).bZ()
x.Fn()},
$S:0}
B.b8r.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.Z(w,!1).Md().bh(0,new B.b8n(x),y.H)},
$S:0}
B.b8n.prototype={
$1(d){return this.a.akP()},
$S:10}
B.b8s.prototype={
$1(d){return A.eX(!0,A.K(this.a,C.m,C.f,C.D),C.M,!0)},
$S:99}
B.b8L.prototype={
$2(d,e){if(!d)this.a.I5()},
$S:299}
B.bAk.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.d()
s=s.x
s===$&&A.d()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c1_(A.a0(u,u,C.j,u,u,new A.aa(u,u,A.bQ(C.w.bJ(t*(1-s)),3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a0(u,u,C.j,u,u,new A.aa(u,u,A.bQ(C.w,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.ey(C.Y,A.a([s,w,e],y.p),C.i,C.bh,u)},
$S:1064}
B.bNA.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1065}
B.aWF.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aWG.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gT(x):null
if(w!=null)this.a.aM5(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aWH.prototype={
$1(d){var x
if(d===D.NZ){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aWE.prototype={
$0(){var x=this.a
if(x.ay){x.BR()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.az6.prototype={
$1(d){return this.a.a3O()},
$S:16}
B.az7.prototype={
$0(){var x=this.a
if(!x.e)x.Fy()},
$S:0}
B.bO1.prototype={
$1(d){return d.length!==0},
$S:11}
B.aMV.prototype={
$1(d){return this.a.push(B.bRB(d))},
$S:16}
B.aMW.prototype={
$1(d){return this.a.push(B.bRB(d))},
$S:16}
B.aMS.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:23}
B.aMT.prototype={
$1(d){},
$S:23}
B.aMU.prototype={
$1(d){},
$S:23}
B.aMH.prototype={
$0(){return!1},
$S:50}
B.aMI.prototype={
$0(){return!1},
$S:50}
B.aMJ.prototype={
$1(d){J.fq(d,new B.aMG(this.a))},
$S:142}
B.aMG.prototype={
$2(d,e){this.a.k(0,d,e)},
$S:45}
B.aRz.prototype={
$1(d){},
$S:23}
B.aRA.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.I3(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:23}
B.aRB.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.d()
v=B.cs1(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.bUN())switch(w.cx.a){case 0:w.cy=D.O3
break
case 1:w.cy=D.O4
break
case 3:w.cy=D.O5
break
case 5:w.cy=D.O1
break
case 6:w.cy=D.O2
break
case 7:w.cy=D.uv
break
default:break}},
$S:33}
B.aRC.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.CW=B.cs2(w.iceGatheringState)},
$S:33}
B.aRD.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.ch=B.cub(w.signalingState)},
$S:33}
B.aRE.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.d()
x.cy=B.ctL(w.connectionState)},
$S:33}
B.aRF.prototype={
$1(d){},
$S:33}
B.aRG.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bRB(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d_(w,A.a4(w).i("d_<1,av>"))
v=J.dv(w,new B.aRy(v),y.h)
u.$1(new B.So(A.G(v,!0,v.$ti.i("aD.E")),x))}},
$S:23}
B.aRy.prototype={
$1(d){return new B.oj(d,this.a.as)},
$S:z+7}
B.aRH.prototype={
$2(d,e){var x,w,v=y.M.a(A.Ei(d)),u=A.B(y.N,y.z)
for(x=v.gev(v),x=x.ga3(x);x.u();){w=x.gI(x)
u.k(0,J.p(w.a),w.b)}this.a.push(new B.Up(d.type,u))},
$S:1066}
B.aRL.prototype={
$1(d){var x="id",w=y.f.a(A.Ei(d)),v=J.dj(w)
if(v.av(w,x))v.k(w,x,C.e.v(A.iU(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.I2()},
$S:z+8}
B.aRK.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Ei(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bb(j)
x=d.maxFramerate
x=x==null?o:A.bb(x)
w=d.minBitrate
w=w==null?o:A.bb(w)
v=d.numTemporalLayers
v=v==null?o:A.bb(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bb(t)
s=d.priority
if(s==null)s=o
r=d.networkPriority
if(r==null)r=o
q=d.scalabilityMode
if(q==null)q=o
p=y.z
p=A.T(["rid",l,"active",k,"maxBitrate",j,"maxFramerate",x,"minBitrate",w,n,v,m,u,"ssrc",t,"priority",s,"networkPriority",r,"scalabilityMode",q],p,p)
q=p.h(0,"rid")
r=p.h(0,"active")
s=p.h(0,"maxBitrate")
t=p.h(0,"maxFramerate")
u=p.h(0,"minBitrate")
v=p.h(0,n)
w=p.h(0,m)
x=p.h(0,"ssrc")
j=p.h(0,"scalabilityMode")
k=B.c5B(p.h(0,"priority"))
l=k==null?D.uw:k
this.a.push(new B.I4(q,r,s,u,t,v,w,x,j,l,B.c5B(p.h(0,"networkPriority"))))},
$S:16}
B.aRJ.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bb(v)
u=d.parameters
u=u==null?s:A.Ei(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abf())},
$S:16}
B.aRM.prototype={
$1(d){var x,w,v=A.B(y.N,y.z)
v.k(0,"active",d.b)
x=d.a
if(x!=null)v.k(0,"rid",x)
x=d.c
if(x!=null)v.k(0,"maxBitrate",x)
x=d.e
if(x!=null)v.k(0,"maxFramerate",x)
x=d.d
if(x!=null)v.k(0,"minBitrate",x)
x=d.f
if(x!=null)v.k(0,"numTemporalLayers",x)
x=d.r
if(x!=null)v.k(0,"scaleResolutionDownBy",x)
x=d.x
if(x!=null)v.k(0,"scalabilityMode",x)
x=d.w
if(x!=null)v.k(0,"ssrc",x)
x=$.c9C()
v.k(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.k(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bO9.prototype={
$1(d){return J.jq(self.window.navigator.userAgent,A.c1(d,!1,!1))},
$S:11}
B.aRS.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.F)(w),++u)w[u].X(0)
C.b.ac(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ady(t)
v=y.bU.c
w.push(A.ho(t,"canplay",new B.aRO(x),!1,v))
w.push(A.ho(t,"resize",new B.aRP(x),!1,v))
w.push(A.ho(t,"error",new B.aRQ(t),!1,v))
w.push(A.ho(t,"ended",new B.aRR(),!1,v))
return t},
$S:135}
B.aRO.prototype={
$1(d){this.a.anf()},
$S:16}
B.aRP.prototype={
$1(d){this.a.anf()},
$S:16}
B.aRQ.prototype={
$1(d){var x,w,v=this.a.error
A.pe("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.Ji.h(0,A.an(v,"code"))
x.toString
w=!J.o(A.an(v,"message"),"")?A.an(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ot(x,C.Jh.h(0,A.an(v,"code")),w,null))},
$S:30}
B.aRR.prototype={
$1(d){},
$S:16}
B.aRT.prototype={
$0(){},
$S:0}
B.aRV.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aRU.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aGX("RTCVideoRenderer-"+w.Q)
else w=A.a0(x,x,C.j,x,x,x,x,x,x,x,x,x,x,x)
return A.bC(A.a0(x,w,C.j,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1067}
B.aG9.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.d()
v.c=x.hW(w.glD(w),new B.aG8(v),w.grh())},
$S:0}
B.aG8.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.d()
w.ajw()
x=x.b
x===$&&A.d()
x.az(0)},
$S:0}
B.bbW.prototype={
$1(d){},
$S:20}
B.ay2.prototype={
$1(d){this.a.d1(0,this.b)},
$S:23}
B.ay3.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hA(new B.JH("Failed to connect WebSocket"))
else this.b.aeS(1006,"error")},
$S:23}
B.ay4.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.ct("data")
if(typeof x==="string")w.b=new B.Jc(A.bH(x))
else if(typeof x==="object"&&A.bZc(y.m.a(x),"ArrayBuffer"))w.b=new B.EV(A.QE(y.R.a(x),0,null))
else throw A.l(A.ag("unexpected message type: "+J.aA(x).j(0)))
v.E(0,w.bd())},
$S:30}
B.ay5.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d1(0,this.b)
this.b.aeS(d.code,d.reason)},
$S:23}
B.auE.prototype={
$1(d){var x=d.b,w=this.a
new A.cW(x,A.u(x).i("cW<1>")).dd(new B.auB(w))
x=w.r.a
x===$&&A.d()
x=x.b
x===$&&A.d()
new A.cW(x,A.u(x).i("cW<1>")).blV(new B.auC(d),new B.auD(w,d))
w.f.dh(0)},
$S:z+10}
B.auB.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jc
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,w)
break $label0$0}x=d instanceof B.EV
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.E(0,v)
break $label0$0}if(d instanceof B.Fk){x=this.a.r.a
x===$&&A.d()
x=x.a
x===$&&A.d()
x.az(0)}}},
$S:z+11}
B.auC.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aw(B.bSP())
s=A.bF(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.abn(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.abn(new Uint8Array(A.bD(u)))
break $label1$1}t=A.aV("Cannot send "+J.aA(d).j(0))
throw A.l(t)}}catch(r){if(!(A.aj(r) instanceof B.JG))throw r}},
$S:14}
B.auD.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.xI(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.aj(q) instanceof B.JG))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.auF.prototype={
$1(d){var x,w=d instanceof A.Va?d:new B.afi(J.p(d)),v=this.a
v.f.hA(w)
v=v.r.a
v===$&&A.d()
x=v.a
x===$&&A.d()
x.iK(w)
v=v.a
v===$&&A.d()
v.az(0)},
$S:33};(function aliases(){var x=B.FU.prototype
x.aAf=x.az
x=B.a2h.prototype
x.aE0=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.Xg.prototype,"gan6","an7",2)
w(v,"gaku","I5",0)
w(v,"gakO","akP",1)
w(v,"gadS","Pz",0)
w(v,"gadR","Py",0)
w(v,"gadP","Pw",0)
w(v,"gadQ","FF",0)
w(v,"gadT","PA",0)
w(v,"gajE","aZt",1)
x(v=B.a4Z.prototype,"gb2f","b2g",6)
w(v,"gb0H","a3O",1)
w(B.Sp.prototype,"ge_","m",0)
w(B.Ss.prototype,"gaYj","aYk",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a1,[B.FU,B.avU,B.IM,B.a5i,B.aWD,B.a4Z,B.a8G,B.aRw,B.Qh,B.H9,B.aMF,B.Sm,B.Sn,B.aRN,B.adM,B.XW,B.adL,B.yW,B.u2,B.JH,B.afi,B.I3,B.bSa,B.abf,B.I4,B.I2,B.aRI,B.C_,B.Up,B.So,B.Sq])
v(B.U0,A.fx)
w(A.z8,[B.aXL,B.bN9,B.b8N,B.b8M,B.b8A,B.b8y,B.b8B,B.b8C,B.b8x,B.b8c,B.b8f,B.b8h,B.b8e,B.b8i,B.b8j,B.b8d,B.b8w,B.b8t,B.b8u,B.b88,B.b86,B.b87,B.b8b,B.b83,B.b84,B.b89,B.b8a,B.b8o,B.b8p,B.b8q,B.b8r,B.aWE,B.az7,B.aMH,B.aMI,B.aRT,B.aRV,B.aG9,B.aG8,B.auD])
w(A.ps,[B.aXM,B.bNa,B.avW,B.b8z,B.b8D,B.b8E,B.b8F,B.b8g,B.b8k,B.b8l,B.b8m,B.b8H,B.b8I,B.b8J,B.b8K,B.b8v,B.b8G,B.b85,B.b8n,B.b8s,B.bNA,B.aWF,B.aWG,B.aWH,B.az6,B.bO1,B.aMV,B.aMW,B.aMS,B.aMT,B.aMU,B.aMJ,B.aRz,B.aRA,B.aRB,B.aRC,B.aRD,B.aRE,B.aRF,B.aRG,B.aRy,B.aRL,B.aRK,B.aRJ,B.aRM,B.bO9,B.aRS,B.aRO,B.aRP,B.aRQ,B.aRR,B.bbW,B.ay2,B.ay3,B.ay4,B.ay5,B.auE,B.auB,B.auC,B.auF])
w(A.R,[B.vu,B.L0,B.Sr])
w(A.X,[B.Xg,B.a2h,B.Ss])
w(A.Np,[B.b8L,B.bAk,B.aMG,B.aRH,B.aRU])
w(A.U,[B.ahn,B.Wc,B.xT])
v(B.amc,B.a2h)
v(B.aRx,B.aRw)
v(B.oj,B.Qh)
v(B.a9e,B.H9)
v(B.Qg,B.aMF)
v(B.abe,B.Sm)
v(B.abg,B.Sn)
v(B.bSb,B.aRN)
v(B.Sp,A.ds)
w(B.adM,[B.a7n,B.auA])
w(B.u2,[B.Jc,B.EV,B.Fk])
v(B.JG,B.JH)
v(B.aro,B.FU)
w(A.aj2,[B.wX,B.Sl,B.wV,B.n4,B.abh,B.wW])
x(B.a2h,A.ex)})()
A.aqZ(b.typeUniverse,JSON.parse('{"FU":{"e8":["1"]},"U0":{"fx":["1","2"],"fx.S":"1","fx.T":"2"},"L0":{"R":[],"m":[]},"vu":{"R":[],"m":[]},"Xg":{"X":["vu"]},"ahn":{"U":[],"m":[]},"Wc":{"U":[],"m":[]},"xT":{"U":[],"m":[]},"amc":{"X":["L0"]},"oj":{"Qh":[]},"a9e":{"H9":[]},"abe":{"Sm":[]},"abg":{"Sn":[]},"Sp":{"ds":["Sq"],"aQ":[]},"Sr":{"R":[],"m":[]},"Ss":{"X":["Sr"]},"XW":{"e8":["1"]},"yW":{"bSO":[]},"Jc":{"u2":[]},"EV":{"u2":[]},"Fk":{"u2":[]},"JH":{"bB":[]},"JG":{"bB":[]},"aro":{"e8":["@"]},"afi":{"bB":[]}}'))
A.c2k(b.typeUniverse,JSON.parse('{"FU":1,"XW":1,"adM":1}'))
var y=(function rtii(){var x=A.as
return{b:x("yW"),L:x("bB"),_:x("at<@>"),x:x("at<~>"),T:x("A<aq<n,J>>"),t:x("A<aq<n,@>>"),Q:x("A<H9>"),B:x("A<abf>"),O:x("A<I4>"),o:x("A<Up>"),d:x("A<jd<@>>"),s:x("A<n>"),p:x("A<m>"),r:x("A<a1?>"),m:x("av"),M:x("Q_<a1?,a1?>"),l:x("E<av>"),F:x("E<aq<n,@>>"),J:x("E<Up>"),j:x("E<@>"),I:x("E<w>"),P:x("aq<n,@>"),f:x("aq<@,@>"),E:x("Qh"),G:x("H9"),h:x("oj"),R:x("pX"),a:x("bk"),K:x("a1"),W:x("I2"),Y:x("Sm"),e:x("Sn"),v:x("C_"),Z:x("adL<a1?>"),N:x("n"),i:x("qz"),k:x("fN"),D:x("u2"),U:x("am<n>"),g:x("di<IM>"),n:x("di<~>"),V:x("b9<yW>"),u:x("b9<@>"),w:x("b9<~>"),bU:x("Xn<av>"),C:x("p3<av>"),cF:x("az<yW>"),c:x("az<@>"),d4:x("az<~>"),q:x("DU"),y:x("J"),z:x("@"),S:x("w"),A:x("av?"),cO:x("aq<n,@>?"),X:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qe=new A.L(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.p)
D.a_U=new B.a5i(C.bR)
D.a3l=new A.M(8,20,8,20)
D.a3G=new A.f4(1,C.bt,C.vi,null)
D.AY=new A.a7(57639,"MaterialIcons",null,!1)
D.a51=new A.a7(58337,"MaterialIcons",null,!1)
D.a52=new A.a7(58341,"MaterialIcons",null,!1)
D.a59=new A.a7(58721,"MaterialIcons",null,!0)
D.a5d=new A.a7(58888,"MaterialIcons",null,!1)
D.a5h=new A.a7(59048,"MaterialIcons",null,!1)
D.a5i=new A.a7(59049,"MaterialIcons",null,!1)
D.a7J=new A.af(C.n_,null,C.h,null,null)
D.a7I=new A.af(C.n_,28,C.h,null,null)
D.a5n=new A.a7(61044,"MaterialIcons",null,!1)
D.a7W=new A.af(D.a5n,null,C.h,null,null)
D.B8=new A.a7(58923,"MaterialIcons",null,!1)
D.a7Z=new A.af(D.B8,null,C.h,null,null)
D.a7Y=new A.af(D.B8,20,C.h,null,null)
D.ah4=A.a(x([1,2,4,8,16]),A.as("A<w>"))
D.DN=A.a(x([]),y.Q)
D.Jy=new A.fu("FlutterWebRTC.Method",C.be,null)
D.aw8=new B.n4(0,"RTCIceConnectionStateNew")
D.aw9=new B.n4(1,"RTCIceConnectionStateChecking")
D.awa=new B.n4(2,"RTCIceConnectionStateCompleted")
D.awb=new B.n4(3,"RTCIceConnectionStateConnected")
D.awc=new B.n4(4,"RTCIceConnectionStateCount")
D.NZ=new B.n4(5,"RTCIceConnectionStateFailed")
D.awd=new B.n4(6,"RTCIceConnectionStateDisconnected")
D.O_=new B.n4(7,"RTCIceConnectionStateClosed")
D.O0=new B.Sl(0,"RTCIceGatheringStateNew")
D.awe=new B.Sl(1,"RTCIceGatheringStateGathering")
D.awf=new B.Sl(2,"RTCIceGatheringStateComplete")
D.uv=new B.wV(0,"RTCPeerConnectionStateClosed")
D.O1=new B.wV(1,"RTCPeerConnectionStateFailed")
D.O2=new B.wV(2,"RTCPeerConnectionStateDisconnected")
D.O3=new B.wV(3,"RTCPeerConnectionStateNew")
D.O4=new B.wV(4,"RTCPeerConnectionStateConnecting")
D.O5=new B.wV(5,"RTCPeerConnectionStateConnected")
D.O6=new B.wW(0,"veryLow")
D.uw=new B.wW(1,"low")
D.O7=new B.wW(2,"medium")
D.O8=new B.wW(3,"high")
D.awg=new B.wX(0,"RTCSignalingStateStable")
D.awh=new B.wX(1,"RTCSignalingStateHaveLocalOffer")
D.awi=new B.wX(2,"RTCSignalingStateHaveRemoteOffer")
D.awj=new B.wX(3,"RTCSignalingStateHaveLocalPrAnswer")
D.awk=new B.wX(4,"RTCSignalingStateHaveRemotePrAnswer")
D.O9=new B.wX(5,"RTCSignalingStateClosed")
D.awl=new B.Sq(0,0,0)
D.ux=new B.abh(0,"RTCVideoViewObjectFitContain")
D.Oa=new B.abh(1,"RTCVideoViewObjectFitCover")
D.vP=new A.y(!0,C.aw,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aEr=new A.y(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.bTI=null
$.c1s=!1
$.c_E=1
$.cuz=A.T(["very-low",D.O6,"low",D.uw,"medium",D.O7,"high",D.O8],y.N,A.as("wW"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cyc","atY",()=>new B.aRx())
x($,"cwg","bUN",()=>C.c.q(A.an(A.an(A.an(A.bUs(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cD8","c9C",()=>A.T([D.O6,"very-low",D.uw,"low",D.O7,"medium",D.O8,"high"],A.as("wW"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"GrL+kqkA5koHLRoyTzuP4HHQg44=");