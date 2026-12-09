((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={I5:function I5(){},Xl:function Xl(d){this.$ti=d},b4z:function b4z(d){this.a=d},b4A:function b4A(d,e){this.a=d
this.b=e},
ctM(d){var x
B.c8G()
if(d.length===0)return
x=A.c5(new B.c9t(d))
self.window.addEventListener("beforeunload",x)
$.cgV=new B.c9s(x)},
c8G(){var x=$.cgV
if(x!=null)x.$0()
$.cgV=null},
c9t:function c9t(d){this.a=d},
c9s:function c9s(d){this.a=d},
aBZ(d){var x,w,v=new B.aC_(),u=J.O(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.ai(u.h(d,"appele_id"))
A.ai(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aBY(t,x,w)},
cfg(d){var x,w,v,u=J.O(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kM(t,y.N,y.z):C.aW
if(u.h(d,"cree_le")!=null)A.bP(J.n(u.h(d,"cree_le")))
return new B.Lb(s,x,w,v)},
cC7(d){var x,w,v,u,t,s,r=J.O(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.agK
x=A.a([],y.t)
for(r=J.ag(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kM(s,u,t))}return new B.a9A(x)},
cuG(d){var x=J.O(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oW(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.asM(w,v)},
cS4(d){var x,w,v=J.O(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.asR(u,A.j9(w)?w:null,v)},
aBY:function aBY(d,e,f){this.a=d
this.c=e
this.w=f},
aC_:function aC_(){},
Lb:function Lb(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a9A:function a9A(d){this.a=d},
azf(d){return B.cT2(d)},
cT2(d){var x=0,w=A.k(y.y),v
var $async$azf=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azf,w)},
clH(d,e,f,g,h,i,j,k,l,m){return new B.xe(f,m,h,l,i,d,j,k,e,g,null)},
cqI(d,e,f,g,h,i,j,k,l,m,n){return new B.amj(e,g,f,d,n,k,j,i,h,l,m,null)},
csF(d,e){var x=null
return new A.J(C.ok,A.c(d.toUpperCase(),x,2,C.Z,x,x,A.E(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.z,x,x,!0,x,1.2,x,x,x,x,x,x),C.a9,x,x),x)},
xe:function xe(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a_Z:function a_Z(d,e){var _=this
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
bit:function bit(d){this.a=d},
bis:function bis(){},
bih:function bih(d){this.a=d},
bii:function bii(d){this.a=d},
big:function big(d){this.a=d},
bij:function bij(d){this.a=d},
bik:function bik(){},
bil:function bil(d){this.a=d},
bif:function bif(d,e){this.a=d
this.b=e},
bim:function bim(){},
bin:function bin(d){this.a=d},
bhU:function bhU(d){this.a=d},
bhX:function bhX(d){this.a=d},
bhY:function bhY(d){this.a=d},
bhZ:function bhZ(d){this.a=d},
bhW:function bhW(d){this.a=d},
bi_:function bi_(d){this.a=d},
bi0:function bi0(d){this.a=d},
bi1:function bi1(d){this.a=d},
bhV:function bhV(d,e){this.a=d
this.b=e},
bi2:function bi2(){},
bi3:function bi3(d){this.a=d},
bip:function bip(d){this.a=d},
biq:function biq(d){this.a=d},
bhT:function bhT(d){this.a=d},
bid:function bid(d){this.a=d},
bie:function bie(d){this.a=d},
bia:function bia(d,e){this.a=d
this.b=e},
bib:function bib(d){this.a=d},
bic:function bic(d){this.a=d},
bio:function bio(){},
bhP:function bhP(d,e){this.a=d
this.b=e},
bhM:function bhM(d,e){this.a=d
this.b=e},
bhN:function bhN(d){this.a=d},
bhO:function bhO(d,e){this.a=d
this.b=e},
bhS:function bhS(d){this.a=d},
bhL:function bhL(d){this.a=d},
bhJ:function bhJ(d){this.a=d},
bhK:function bhK(d,e){this.a=d
this.b=e},
bhQ:function bhQ(){},
bhR:function bhR(){},
bi5:function bi5(d){this.a=d},
bi6:function bi6(d){this.a=d},
bi7:function bi7(d){this.a=d},
bi8:function bi8(d){this.a=d},
bi4:function bi4(d){this.a=d},
bi9:function bi9(d){this.a=d},
bir:function bir(d){this.a=d},
amj:function amj(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ZK:function ZK(d,e){this.c=d
this.a=e},
zR:function zR(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
NH:function NH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
art:function art(d,e){var _=this
_.d=$
_.ds$=d
_.b5$=e
_.c=_.a=null},
bVJ:function bVJ(d,e){this.a=d
this.b=e},
a6r:function a6r(){},
cWb(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ag(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bw(j,"video/"))m=C.c.c2(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
n=l==null?d:C.e.C(l)
l=A.be(k.h(0,"packetsSent"))
o=l==null?d:C.e.C(l)
u=A.be(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.be(k.h(0,"frameWidth"))
v=l==null?d:C.e.C(l)
l=A.be(k.h(0,"frameHeight"))
w=l==null?d:C.e.C(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
p=l==null?d:C.e.C(l)
r=A.be(k.h(0,"jitter"))
if(r==null)r=d
i=A.be(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,a2))
q=l==null?d:C.e.C(l)
s=A.be(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.be(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.be(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.C(l)
l=A.be(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.C(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.W(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
ctW(d){var x=new B.c9W(),w=J.O(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
c9W:function c9W(){},
b3h:function b3h(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b3j:function b3j(d){this.a=d},
b3k:function b3k(d){this.a=d},
b3l:function b3l(d){this.a=d},
b3i:function b3i(d){this.a=d},
a9g:function a9g(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFi:function aFi(d){this.a=d},
aFj:function aFj(d){this.a=d},
cua(d){var x=y.U,w=A.F(new A.ah(A.a(d.split(" "),y.s),new B.caC(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gR(w),0).toUpperCase()
return(J.q(C.b.gR(w),0)+J.q(C.b.gaB(w),0)).toUpperCase()},
caC:function caC(){},
ade:function ade(){this.a=null},
aZ2:function aZ2(){},
pA:function pA(d,e,f){this.e=d
this.a=e
this.b=f},
aUg:function aUg(d){this.a=d},
aUh:function aUh(d){this.a=d},
ceA(d){var x=new B.adJ(d)
x.aND(d)
return x},
adJ:function adJ(d){this.d=d
this.c=null},
aUd:function aUd(d){this.a=d},
aUe:function aUe(d){this.a=d},
aUf:function aUf(d){this.a=d},
Tr:function Tr(){},
aU2:function aU2(){},
aU3:function aU3(){},
aU4:function aU4(d){this.a=d},
aU1:function aU1(d){this.a=d},
cHD(d,e){var x=y.N
x=new B.afK(d,e,A.z(x,y.E),A.z(x,y.z))
x.aNN(d,e)
return x},
afK:function afK(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZ4:function aZ4(d){this.a=d},
aZ5:function aZ5(d){this.a=d},
aZ6:function aZ6(d){this.a=d},
aZ7:function aZ7(d){this.a=d},
aZ8:function aZ8(d){this.a=d},
aZ9:function aZ9(d){this.a=d},
aZa:function aZa(d){this.a=d},
aZb:function aZb(d){this.a=d},
aZ3:function aZ3(d){this.a=d},
aZc:function aZc(d){this.a=d},
cHG(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aG>"))
x=J.cw(x,new B.aZg(),y.W)
return A.F(x,!0,x.$ti.i("aC.E"))},
cHF(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aE(x,new B.aZf(w))
return w},
cHE(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aE(x,new B.aZe(w))
return w},
aZg:function aZg(){},
aZf:function aZf(d){this.a=d},
aZe:function aZe(d){this.a=d},
afM:function afM(d){this.a=d},
aZh:function aZh(){},
cf7:function cf7(d){this.a=d},
cUu(){return C.b.lN(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.caK())!==-1},
caK:function caK(){},
cow(){var x=A.a([],y.d),w=$.cox
$.cox=w+1
return new B.VD(w,x,D.b7N,$.ac())},
VD:function VD(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aZn:function aZn(d){this.a=d},
aZj:function aZj(d){this.a=d},
aZk:function aZk(d){this.a=d},
aZl:function aZl(d){this.a=d},
aZm:function aZm(){},
cf8(d,e,f){return new B.VF(d,f,e,null)},
VF:function VF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VG:function VG(){this.c=this.a=null},
aZo:function aZo(){},
aZq:function aZq(d){this.a=d},
aZp:function aZp(d){this.a=d},
cmn(d,e,f,g){var x,w={}
w.a=d
x=new B.abU(g.i("abU<0>"))
x.aNj(e,f,w,g)
return x},
abU:function abU(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNd:function aNd(d,e){this.a=d
this.b=e},
aNc:function aNc(d){this.a=d},
a0I:function a0I(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bm7:function bm7(){},
aii:function aii(d){this.b=this.a=$
this.$ti=d},
aij:function aij(){},
cdg(d,e){return B.cB6(d,e)},
cB6(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cdg=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a1i("ws")&&!d.a1i("wss"))throw A.l(A.fs(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.AY(r,A.id(null,null,null,!1,y.D))
u=new A.aJ($.aN,y.cF)
p=new A.bn(u,y.V)
if(J.r(r.readyState,1))p.d9(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i2(new B.Md("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qi(r,"open",!1,y.C).gR(0).bn(0,new B.aEc(p,q),y.H)
t=y.C
s=y.H
new A.qi(r,"error",!1,t).gR(0).bn(0,new B.aEd(p,q),s)
A.hZ(r,"message",new B.aEe(q),!1,y.m)
new A.qi(r,"close",!1,t).gR(0).bn(0,new B.aEf(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cdg,w)},
AY:function AY(d,e){this.a=d
this.b=e},
aEc:function aEc(d,e){this.a=d
this.b=e},
aEd:function aEd(d,e){this.a=d
this.b=e},
aEe:function aEe(d){this.a=d},
aEf:function aEf(d,e){this.a=d
this.b=e},
cfL(){return new B.Mc("Connection Closed")},
vF:function vF(){},
LG:function LG(d){this.a=d},
H5:function H5(d){this.a=d},
Hu:function Hu(d,e){this.a=d
this.b=e},
Md:function Md(d){this.a=d},
Mc:function Mc(d){this.a=d},
cAq(d){var x=null,w=$.aN,v=new B.aii(y.Z),u=y.X,t=A.id(x,x,x,!0,u),s=A.id(x,x,x,!0,u)
v.a=B.cmn(new A.d7(s,A.x(s).i("d7<1>")),new A.Oc(t),!0,u)
v.b=B.cmn(new A.d7(t,A.x(t).i("d7<1>")),new A.Oc(s),!1,u)
v=new B.aAv(new A.bn(new A.aJ(w,y.d4),y.w),v)
v.aN3(d)
return v},
aAv:function aAv(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aAz:function aAz(d){this.a=d},
aAw:function aAw(d){this.a=d},
aAx:function aAx(d){this.a=d},
aAy:function aAy(d,e){this.a=d
this.b=e},
aAA:function aAA(d){this.a=d},
awM:function awM(d,e){this.b=d
this.a=e},
ajS:function ajS(d){this.a=d},
cU_(d){switch(d){case"new":return D.b7A
case"checking":return D.b7B
case"connected":return D.b7D
case"completed":return D.b7C
case"failed":return D.Rq
case"disconnected":return D.b7F
case"closed":return D.Rr
case"count":return D.b7E}return D.Rr},
cU0(d){switch(d){case"new":return D.Rs
case"gathering":return D.b7G
case"complete":return D.b7H}return D.Rs},
cWu(d){switch(d){case"stable":return D.b7I
case"have-local-offer":return D.b7J
case"have-local-pranswer":return D.b7L
case"have-remote-offer":return D.b7K
case"have-remote-pranswer":return D.b7M
case"closed":return D.RB}return D.RB},
cVV(d){switch(d){case"new":return D.Rv
case"connecting":return D.Rw
case"connected":return D.Rx
case"closed":return D.wH
case"disconnected":return D.Ru
case"failed":return D.Rt}return D.wH},
cv6(d){if(d==null)return null
return $.cWU.h(0,d)},
yO:function yO(d,e){this.a=d
this.b=e},
Vz:function Vz(d,e){this.a=d
this.b=e},
yM:function yM(d,e){this.a=d
this.b=e},
or:function or(d,e){this.a=d
this.b=e},
afN:function afN(d,e){this.a=d
this.b=e},
yN:function yN(d,e){this.a=d
this.b=e},
aZ1:function aZ1(){},
Ts:function Ts(){},
Jt:function Jt(){},
aU0:function aU0(){},
Ks:function Ks(d,e,f){this.a=d
this.b=e
this.c=f},
VA:function VA(){},
cf6:function cf6(){},
afL:function afL(){},
Kt:function Kt(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Kr:function Kr(d){this.b=d},
aZd:function aZd(d){this.d=d},
VB:function VB(){},
aZi:function aZi(){},
Eg:function Eg(d,e){this.a=d
this.b=e},
XK:function XK(d,e,f){this.a=d
this.b=e
this.d=f},
VC:function VC(d,e){this.b=d
this.c=e},
VE:function VE(d,e,f){this.a=d
this.b=e
this.c=f},
chg(){var x=0,w=A.k(y.H),v
var $async$chg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$chg,w)},
cec(d){var x=0,w=A.k(y.y)
var $async$cec=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.l("The is not a video track => "+d.k(0))
throw A.l("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$cec,w)},
ae2(d){var x=0,w=A.k(y.H),v
var $async$ae2=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.b9b("enableSpeakerphone",A.W(["enable",d],y.N,v),v,v),$async$ae2)
case 2:return A.i(null,w)}})
return A.j($async$ae2,w)},
aW8(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aW8=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kM(y.f.a(A.Gu(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.YE(0,u),$async$aW8)
case 5:case 4:v=A.dK(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aW8,w)},
b9b(d,e,f,g){return B.cL9(d,e,f,g,f.i("0?"))},
cL9(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b9b=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.b9a(),$async$b9b)
case 3:v=D.MY.cf(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b9b,w)},
b9a(){var x=0,w=A.k(y.H),v,u
var $async$b9a=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cqn?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.MY.cf("initialize",A.W(["options",A.z(v,u)],v,u),!1,y.H),$async$b9a)
case 4:$.cqn=!0
case 3:return A.i(null,w)}})
return A.j($async$b9a,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.I5.prototype={
E(d,e){this.a.E(0,e)},
e5(d,e){this.a.e5(d,e)},
am(d){return this.a.am(0)},
$ieD:1}
B.Xl.prototype={
ib(d){var x=A.cM("subscription"),w=A.id(new B.b4z(x),null,null,!0,this.$ti.y[1])
x.b=d.iq(new B.b4A(this,w),w.gpv(w),w.gtF())
return new A.d7(w,A.x(w).i("d7<1>"))}}
B.aBY.prototype={}
B.Lb.prototype={}
B.a9A.prototype={}
B.xe.prototype={
P(){return new B.a_Z(A.b9(y.N),C.W)}}
B.a_Z.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b3h(B.cow(),B.cow())
p.d!==$&&A.aQ()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a9g(new A.dk(o,o,y.g),new A.dk(o,o,y.n))
p.e!==$&&A.aQ()
p.e=v
x.ch=new B.bit(p)
p.fy=!0
p.fx!==$&&A.aQ()
p.fx=new B.ade()
u=w.x
if(u!=null){t=$.jy()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jy()
t=p.r
s=w.e
q=w.d
u.but(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Xh()
return}if(x.f)p.Uy()
p.t6()},
Uy(){var x=0,w=A.k(y.H),v,u=this,t
var $async$Uy=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.ue("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Uy)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Uy,w)},
m(){var x=this,w=x.cy
if(w!=null)w.Z(0)
w=x.db
if(w!=null)w.Z(0)
w=x.dx
if(w!=null)w.Z(0)
w=x.dy
if(w!=null)w.Z(0)
w=x.fr
if(w!=null)w.Z(0)
w=x.fx
w===$&&A.e()
w.d5()
if(x.fy)w.hw()
w=$.jy()
if(!(w.r&&w.a===x.r&&!x.y)){B.c8G()
w=x.d
w===$&&A.e()
w.hw()
w=x.e
w===$&&A.e()
w.Of()}x.a6()},
Xh(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Xh=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.an()
s.w=o.goH()
o=$.jy()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.q4(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aK(o,0,!1).eo(m)}B.ctM(s.r)
u=4
s.a.toString
o=$.an()
x=7
return A.d(o.be("/messagerie/appels/"+s.r+"/signaux"),$async$Xh)
case 7:r=e
for(o=J.ag(r),m=s.f;o.u();){q=o.gG(o)
p=B.cfg(q)
m.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mp(A.b("Appel termin\xe9"))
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
break}n.f=new B.bih(s)
n.r=new B.bii(s)
n.w=new B.bij(s)
s.z=!0
if(o)s.l(new B.bik())
s.dx=A.ig(C.ck,new B.bil(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cc(n,A.x(n).i("cc<1>")).de(s.gaud())
o=o.w
s.fr=new A.cc(o,A.x(o).i("cc<1>")).de(new B.bim())
s.cy=A.ig(C.ei,new B.bin(s))
s.y8()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Xh,w)},
aWO(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dj(C.ej,new B.bhU(this))},
t6(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$t6=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.d(i,$async$t6)
case 10:r=e
j=s.r=B.aBZ(r).a
x=8
break
case 9:i=$.an()
x=11
return A.d(i.Fx(j.c),$async$t6)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jy()
i.bub(j)
B.ctM(s.r)
if(s.a.f)i.a_7()
q=B.aBZ(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mp(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.an()
s.w=j.goH()
g="ice"
s.a.toString
j=$.an()
p=j.a0_()
o=s.KA()
x=12
return A.d(p,$async$t6)
case 12:n=e
m=B.cC7(n)
x=15
return A.d(o,$async$t6)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.bhX(s))
x=16
return A.d(A.fU(C.o8,null,y.z),$async$t6)
case 16:if(s.c==null){x=1
break}s.mp(null)
x=1
break
case 14:s.aWO()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.wR(A.W(["iceServers",m.a],y.N,y.z),!1),$async$t6)
case 17:j.f=new B.bhY(s)
j.r=new B.bhZ(s)
j.w=new B.bi_(s)
if(s.c==null){x=1
break}s.l(new B.bi0(s))
i.bBn()
s.dx=A.ig(C.ck,new B.bi1(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cc(i,A.x(i).i("cc<1>")).de(s.gaud())
i=j.w
s.fr=new A.cc(i,A.x(i).i("cc<1>")).de(new B.bi2())
s.a.toString
i=$.an()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.an()
j.ZB(C.c.kA("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ig(C.ei,new B.bi3(s))
s.y8()
u=2
x=6
break
case 4:u=3
f=t
k=A.ab(f)
if(s.c==null){x=1
break}A.qu().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aEj(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cd?k.a:s.b7m(g)
j.A(y.q).f.F(A.M(null,null,null,null,null,C.j,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mp(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t6,w)},
b7m(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
KA(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$KA=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a5V(),$async$KA)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.Gr(!1),$async$KA)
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
return A.j($async$KA,w)},
a5V(){var x=0,w=A.k(y.y),v,u=this
var $async$a5V=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azf(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a5V,w)},
y8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$y8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.an()
x=7
return A.d(p.be("/messagerie/appels/"+s.r+"/signaux"),$async$y8)
case 7:r=e
for(p=J.ag(r);p.u();){q=p.gG(p)
s.aue(B.cfg(q))}u=2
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
return A.j($async$y8,w)},
aue(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Lz(d)
break
case"reponse":if(!t.a.f)return
v=B.cuG(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.YD(A.W(["sdp",v.a,"type",v.b],y.N,y.z)).bn(0,new B.bip(t),y.a).hm(new B.biq(t))
break
case"candidat_ice":u=B.cS4(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.Yv(A.W(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Jb()
break
case"refuse":t.mp(A.b("Appel refus\xe9"))
break
case"annule":t.mp(A.b("Appel annul\xe9"))
break
case"termine":t.mp(A.b("Appel termin\xe9"))
break}},
Jb(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jb=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qL(),$async$Jb)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bhT(s))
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
return A.d(q.EZ(),$async$Jb)
case 14:r=e
if(s.c!=null&&!s.y)s.UQ("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mp(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Jb,w)},
Lz(d){return this.bg5(d)},
bg5(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Lz=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cuG(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qL(),$async$Lz)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bid(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bie(s))
$.jy().aAs("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.F_(A.W(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Lz)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.WN()
s.UQ("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mp(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Lz,w)},
WN(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$WN=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d5()
u.l(new B.bia(u,!1))
t=$.jy()
t.bDz()
s=u.Q
t.aet(u.as,s)
B.chg()
case 1:return A.i(v,w)}})
return A.j($async$WN,w)},
y0(d,e,f){return this.aYF(d,e,f)},
UQ(d,e){return this.y0(d,e,!0)},
aYF(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$y0=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.an()
x=6
return A.d(s.aym(t.r,e,d),$async$y0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mp(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$y0,w)},
Lo(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Lo=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.d5()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.an()
x=9
return A.d(q.OK(r,"termine"),$async$Lo)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c8G()
$.jy().Re()
r=s.c
if(r!=null)A.N(r,!1).bH()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Lo,w)},
arO(){var x=this
if(!x.x||x.y)return
$.jy().bFg()
x.l(new B.bib(x))
$.aX.aZ$.push(new B.bic(x))},
mp(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d5()
x=v.r
if(x.length!==0){v.a.toString
w=$.an()
w.OK(x,"termine").hm(new B.bio())}if(d!=null&&v.c!=null)v.c.A(y.q).f.F(A.M(u,u,u,u,u,C.j,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c8G()
$.jy().Re()
x=v.c
if(x!=null)A.N(x,!1).bH()},
Tt(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Tt=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a4T(u),$async$Tt)
case 2:if(v.c!=null)v.l(new B.bhP(v,u))
$.jy().aet(v.as,u)
return A.i(null,w)}})
return A.j($async$Tt,w)},
Ts(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Ts=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.Tn(!v.as),$async$Ts)
case 2:u=$.jy()
t=v.Q
u.aet(v.as,t)
return A.i(null,w)}})
return A.j($async$Ts,w)},
Tn(d){return this.aPQ(d)},
aPQ(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Tn=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.HJ(d),$async$Tn)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ab(o)
A.qu().$1("Appel : haut-parleur impossible : "+A.aEj(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bhM(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Tn,w)},
BY(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$BY=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.d(t.El(),$async$BY)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.M(null,null,null,null,null,C.j,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.Sp(!0),$async$BY)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.bhN(u))
$.jy().aAr(!0)
u.UQ("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.Sp(q),$async$BY)
case 7:if(u.c!=null)u.l(new B.bhO(u,q))
$.jy().aAr(q)
case 1:return A.i(v,w)}})
return A.j($async$BY,w)},
IA(){var x=0,w=A.k(y.H),v=this,u
var $async$IA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.YM(),$async$IA)
case 2:return A.i(null,w)}})
return A.j($async$IA,w)},
atn(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jy()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bc(C.d.k(C.d.aq(x,60)),2,"0")+":"+C.c.bc(C.d.k(C.d.a5(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Tu(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Tu=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.F(A.M(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.El(),$async$Tu)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.M(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bhS(u))
$.jy().aAs("video")
u.UQ("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Tu,w)},
Ie(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Ie=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.SM(),$async$Ie)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bY(s)?A.b("Statistiques indisponibles pour cet appel."):B.ctW(s)
t=u.c
t.toString
x=4
return A.d(A.bl(null,null,!0,null,new B.bhL(r),t,null,!0,y.H),$async$Ie)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Ie,w)},
ID(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$ID=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.Er(),$async$ID)
case 5:if(u.c!=null)u.l(new B.bhQ())
x=1
break
case 4:x=6
return A.d(t.AA(),$async$ID)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.F(A.M(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bhR())
case 1:return A.i(v,w)}})
return A.j($async$ID,w)},
baw(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.aws,u,u,new B.bi5(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.eD,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aR(x?D.atx:D.ats,C.f,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bi6(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eD,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.awp,u,u,new B.bi7(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.eD,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.aw7,u,u,new B.bi8(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.eD,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.e7(D.rZ,new B.bi9(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q4(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e4(p,B.cf8(o.e,!1,D.RC),C.t,!1,p,q.gajT(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aX)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.br(A.C(A.a([new B.NH(x,v,u,56,p),C.T,B.csF(x,22),C.v,A.c(q.atn(),p,p,p,p,p,D.y3,p,p,p)],y.p),C.n,C.h,C.H),p,p)}x=A.a([A.Kf(0,x)],y.p)
if(q.ch)x.push(A.f5(p,A.ka(A.T(12),B.cf8(o.d,!0,D.RC),C.aO),160,p,p,16,16,110))
if(q.ch)x.push(A.f5(p,new A.ak(36,36,A.aF(!1,D.awr,C.l,p,C.o,p,p,p,p,q.gajT(),p,A.ce(C.agG,p,p,p,p,C.Q,C.cv,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.f5(p,new B.ZK(q.garN(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.f5(24,B.cqI(q.ay,!0,v,o,q.gajX(),q.gajS(),q.gajU(),q.gajV(),q.gaqq(),q.garr(),!0),p,p,0,0,p,p))
x=A.ej(C.bl,x,C.j,C.bb,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.f5(p,A.oi(B.cf8(o.e,!1,D.wJ),0),1,p,0,p,0,1))
if(q.x)v.push(A.f5(p,new B.ZK(q.garN(),p),p,p,16,p,16,p))
o=B.csF(q.a.e,24)
u=A.c(q.atn(),p,p,p,p,p,D.y3,C.a9,p,p)
t=q.a
s=t.e
t=t.r
t=A.a8(A.br(new B.NH(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.C(A.a([C.T,o,C.v,new A.J(C.ok,u,p),t,B.cqI(q.ay,!1,r,s,q.gajX(),q.gajS(),q.gajU(),q.gajV(),q.gaqq(),q.garr(),q.x),C.T],x),C.n,C.h,C.k))
v=A.ej(C.bl,v,C.j,C.bb,p)
o=v}return A.af6(w,A.dA(p,C.m,A.fg(!0,o,C.Q,!0),p,p,p),new B.bir(q),y.K)}}
B.amj.prototype={
v(d){var x,w,v=this,u=null,t=A.T(28),s=A.a8(new B.zR(C.uq,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.aty:D.atz,q=A.b("Appel vid\xe9o")
r=A.a8(new B.zR(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.atl:D.atk
w=y.p
q=A.X(A.a([s,r,A.a8(new B.zR(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.h,C.k,u,u)
x=A.b("Plus")
return A.V(u,A.C(A.a([q,C.T,A.X(A.a([A.a8(new B.zR(C.DR,!1,x,v.r?v.Q:u,u,u),1),A.a8(new B.zR(D.DN,!1,A.b("Terminer"),v.as,C.dB,u),1),D.aqb],w),C.n,C.h,C.k,u,u)],w),C.n,C.h,C.H),C.l,u,u,new A.a3(D.rZ,u,u,t,u,u,C.x),u,u,u,C.CY,D.aks,u,u,u)}}
B.ZK.prototype={
v(d){var x=null
return A.C(A.a([new A.ak(48,48,A.aF(!1,D.aw6,C.l,x,C.o,x,x,x,x,this.c,x,A.ce(C.lh,x,x,x,x,C.Q,C.cv,x,x)),x),C.a5,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.Vr,x,x,x)],y.p),C.n,C.h,C.H)}}
B.zR.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lh
if(!r)x=C.f
else x=u.d?C.m:C.f
r=u.f
w=r==null?0.4:1
v=A.ce(s,t,t,t,t,C.Q,C.cv,t,t)
return A.oi(A.C(A.a([new A.ak(72,72,A.aF(!1,A.aR(u.c,x,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.bgq,C.a9,t,t)],y.p),C.n,C.h,C.H),w)}}
B.NH.prototype={
P(){return new B.art(null,null)}}
B.art.prototype={
X(){var x,w=this
w.a_()
x=A.cl(null,A.cH(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.QV(0,!0)
w.d!==$&&A.aQ()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cH(0,0,x?1100:2400,0)
w.QV(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aMd()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.k8(v,x,v,v,t):A.k8(C.r,v,A.c(B.cua(u.c),v,v,v,v,v,A.E(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.z,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ak(r,r,A.hL(q,new B.bVJ(w,s),u),v)}}
B.a6r.prototype={
m(){var x=this,w=x.b5$
if(w!=null)w.T(0,x.geF())
x.b5$=null
x.a6()},
bM(){this.cs()
this.cg()
this.eG()}}
B.b3h.prototype={
Gr(d){return this.bDg(!1)},
bDg(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gr=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iF(0),$async$Gr)
case 3:$.azS()
s=y.N
r=A.W(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.Tr().B8(0,A.W(["audio",r,"video",!1],s,y.z)),$async$Gr)
case 4:q=f
u.b=q
t.sBl(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gr,w)},
wR(d,e){return this.bE6(d,!1)},
bE6(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wR=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iF(0),$async$wR)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.Gr(!1),$async$wR)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.azS().acp(d,A.z(y.N,y.z)),$async$wR)
case 6:t=v.a=g
s=u.Hw(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.Ys(0,p,u),$async$wR)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.G)(s),++q
x=7
break
case 9:x=11
return A.d(v.Dp(),$async$wR)
case 11:t.e=new B.b3j(v)
t.Q=new B.b3k(v)
t.d=new B.b3l(v)
return A.i(null,w)}})
return A.j($async$wR,w)},
aWB(d){var x,w,v,u=this
u.c=d
x=d.q4(0)
w=x.length!==0?C.b.gR(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBl(0,d)
u.It()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBl(0,d)
v=u.r
if(v!=null)v.$0()}}},
It(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$It=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.RU(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aW8(n,s),$async$It)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ab(l)
A.qu().$1("Appel : volume distant impossible : "+A.aEj(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.G)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$It,w)},
Dp(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dp=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.W(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cHG(o)
m=B.cHF(o)
B.cHE(o)
r=new B.aZd(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.HN(r),$async$Dp)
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
return A.j($async$Dp,w)},
EZ(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$EZ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.ZO(0),$async$EZ)
case 3:t=e
x=4
return A.d(s.HL(0,t),$async$EZ)
case 4:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$EZ,w)},
F_(d){return this.btm(d)},
btm(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F_=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.l(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.HO(0,new B.Eg(d.h(0,"sdp"),d.h(0,"type"))),$async$F_)
case 3:x=4
return A.d(s.ZL(0),$async$F_)
case 4:t=f
x=5
return A.d(s.HL(0,t),$async$F_)
case 5:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F_,w)},
YD(d){return this.boZ(d)},
boZ(d){var x=0,w=A.k(y.H),v=this,u
var $async$YD=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.l(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.HO(0,new B.Eg(d.h(0,"sdp"),d.h(0,"type"))),$async$YD)
case 2:return A.i(null,w)}})
return A.j($async$YD,w)},
Yv(d){return this.boF(d)},
boF(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$Yv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.Ym(new B.Ks(A.ai(d.h(0,"candidate")),A.ai(d.h(0,"sdpMid")),A.ec(d.h(0,"sdpMLineIndex")))),$async$Yv)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Yv,w)},
a4T(d){return this.aG6(d)},
aG6(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4T=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.RU(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.G)(r),++s)r[s].slH(0,t)
return A.i(null,w)}})
return A.j($async$a4T,w)},
HJ(d){return this.aFW(d)},
aFW(d){var x=0,w=A.k(y.H),v=this
var $async$HJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.ae2(d),$async$HJ)
case 2:v.CW=d
x=3
return A.d(v.It(),$async$HJ)
case 3:return A.i(null,w)}})
return A.j($async$HJ,w)},
Sp(d){return this.aFN(d)},
aFN(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Sp=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q4(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.G)(s),++t)s[t].slH(0,d)
return A.i(null,w)}})
return A.j($async$Sp,w)},
YM(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$YM=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q4(0)
if(s==null)s=D.H4
if(s.length===0){x=1
break}x=3
return A.d(B.cec(C.b.gR(s)),$async$YM)
case 3:case 1:return A.i(v,w)}})
return A.j($async$YM,w)},
qL(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qL=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.q4(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.azS()
m=y.N
l=y.S
x=7
return A.d(new B.Tr().B8(0,A.W(["audio",!1,"video",A.W(["facingMode","user","width",A.W(["ideal",640],m,l),"height",A.W(["ideal",480],m,l),"frameRate",A.W(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qL)
case 7:r=a2
q=J.cjz(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.f8(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dK(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.cX(m,y.H),$async$qL)
case 8:s.d.sBl(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.czB(e,p,m),$async$qL)
case 9:o=a2
s.as=o
x=10
return A.d(s.Dp(),$async$qL)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cjy(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a7C(n)
if(!i.b(g)){f=new A.aJ($.aN,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$qL)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$qL,w)},
El(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$El=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qL(),$async$El)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.EZ(),$async$El)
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
return A.j($async$El,w)},
AA(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$AA=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.ci()===C.b2){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.azS()
x=7
return A.d(new B.Tr().Hj(A.W(["video",!0,"audio",!1],y.N,y.z)),$async$AA)
case 7:q=a3
p=J.cjz(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.f8(p)
l=s.b
k=l==null?null:l.q4(0)
n=k==null?D.H4:k
s.ax=J.av(n)!==0?J.f8(n):null
x=8
return A.d(r.a3d(o),$async$AA)
case 8:s.at=q
s.ay=!0
s.d.sBl(0,q)
x=9
return A.d(s.Dp(),$async$AA)
case 9:o.c=new B.b3i(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cjy(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a7C(m)
if(!g.b(e)){d=new A.aJ($.aN,h)
d.a=8
d.c=e
e=d}x=17
return A.d(e,$async$AA)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$AA,w)},
Er(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Er=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.d(r.a3d(q),$async$Er)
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
o=o==null?null:o.Hw(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a7C(p)
if(!k.b(i)){h=new A.aJ($.aN,l)
h.a=8
h.c=i
i=h}x=17
return A.d(i,$async$Er)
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
s.d.sBl(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Er,w)},
SM(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$SM=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aW
x=1
break}u=4
x=7
return A.d(J.cA_(o),$async$SM)
case 7:r=e
q=B.cWb(r,s.Q)
s.Q=q
A.qu().$1("Appel : statistiques : "+B.ctW(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aW
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$SM,w)},
hw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Hw(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a7C(r)
if(!m.b(k)){j=new A.aJ($.aN,n)
j.a=8
j.c=k
k=j}x=10
return A.d(k,$async$hw)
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
return A.d(B.ae2(!1),$async$hw)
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
return A.d(y.x.b(p)?p:A.cX(p,y.H),$async$hw)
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
p=p==null?null:p.Hw(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a7C(q)
if(!m.b(k)){j=new A.aJ($.aN,n)
j.a=8
j.c=k
k=j}x=28
return A.d(k,$async$hw)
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
return A.d(s.d.m(),$async$hw)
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
return A.d(s.e.m(),$async$hw)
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
return A.j($async$hw,w)}}
B.a9g.prototype={
gbro(){return this.b!=null&&!this.e},
ZB(d,e){return this.brp(d,e)},
brp(d,e){var x=0,w=A.k(y.H),v=this
var $async$ZB=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.Ir(),$async$ZB)
case 2:return A.i(null,w)}})
return A.j($async$ZB,w)},
Ir(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Ir=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cAq(B.cdg(A.cv(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$Ir)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkJ().a.E(0,C.ad.f9(A.W(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d7(o,A.x(o).i("d7<1>")).bs(s.gbfb(),!0,s.gbde(),new B.aFi(s))
u=2
x=6
break
case 4:u=3
m=t
s.a99()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ir,w)},
bfc(d){var x,w,v,u
try{x=C.ad.d6(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cfg(w))}catch(u){}},
a99(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aL5[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dj(A.cH(0,0,0,x),new B.aFj(w))},
Of(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Of=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.cX(s,y.H),$async$Of)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkJ().am(0)
x=7
return A.d(y._.b(s)?s:A.cX(s,y.z),$async$Of)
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
return A.j($async$Of,w)}}
B.ade.prototype={
ue(d){return this.bAt(d)},
bAt(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$ue=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.PD():r).aT(0),$async$ue)
case 6:r=t.a
r.toString
x=7
return A.d(r.xn(A.wE(A.cv("asset:///"+d,0,null),null,null),null,!0),$async$ue)
case 7:x=8
return A.d(t.a.jC(C.MB),$async$ue)
case 8:x=9
return A.d(t.a.iS(1),$async$ue)
case 9:x=10
return A.d(t.a.ek(0),$async$ue)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ab(p)
A.qu().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$ue,w)},
d5(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d5=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aT(0)
x=6
return A.d(y.x.b(s)?s:A.cX(s,y.H),$async$d5)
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
return A.j($async$d5,w)},
hw(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hw=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.d(y.x.b(s)?s:A.cX(s,y.H),$async$hw)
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
return A.j($async$hw,w)}}
B.aZ2.prototype={
acp(d,e){return this.bsX(d,e)},
bsX(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$acp=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.W(["mandatory",A.z(r,r),"optional",A.a([A.W(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hS(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.c7(t)))
t=J.n(s)
v=B.cHD(C.dg.gnt().bt(new A.ft(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$acp,w)}}
B.pA.prototype={
RU(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aG>"))
J.fS(w,new B.aUg(x))
return x},
q4(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aG>"))
J.fS(w,new B.aUh(x))
return x},
Hw(d){var x=A.F(this.RU(0),!0,y.G)
C.b.t(x,this.q4(0))
return x}}
B.adJ.prototype={
aND(d){var x=this,w=x.d
w.addEventListener("ended",A.c5(new B.aUd(x)))
w.addEventListener("mute",A.c5(new B.aUe(x)))
w.addEventListener("unmute",A.c5(new B.aUf(x)))},
slH(d,e){this.d.enabled=e},
YE(d,e){return this.bp1(0,e)},
bp1(d,e){var x=0,w=A.k(y.H),v=this
var $async$YE=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dF(v.d.applyConstraints(y.m.a(A.c7(e))),y.X),$async$YE)
case 2:return A.i(null,w)}})
return A.j($async$YE,w)},
aT(d){var x=0,w=A.k(y.H),v=this
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aT,w)}}
B.Tr.prototype={
B8(d,e){return this.aEY(0,e)},
aEY(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B8=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cUu())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hd(e.h(0,"video"),"facingMode")
e.cc(0,"video",new B.aU2())
e.cc(0,"audio",new B.aU3())}catch(a0){A.qt("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fc(e.h(0,"audio"),i,i).ae(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fS(s,new B.aU4(r))
J.hd(e.h(0,"audio"),"optional")
J.nC(e.h(0,"audio"),r)}}catch(a0){q=A.ab(a0)
p=A.bx(a0)
A.qt("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c7(e)
x=10
return A.d(A.dF(o.getUserMedia(h.a(n)),h),$async$B8)
case 10:m=a2
i=m
h=i.id
v=new B.pA(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dF(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B8)
case 11:l=a2
h=l
g=h.id
v=new B.pA(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ab(f)
i=J.n(k)
throw A.l("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$B8,w)},
Hj(d){return this.aEm(d)},
aEm(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Hj=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c7(d)
n=y.m
x=10
return A.d(A.dF(s.getDisplayMedia(n.a(r)),n),$async$Hj)
case 10:q=f
n=q
m=n.id
v=new B.pA(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c7(A.W(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dF(n.getUserMedia({video:m,audio:l}),y.m),$async$Hj)
case 11:p=f
l=p
m=l.id
v=new B.pA(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ab(j)
n=J.n(o)
throw A.l("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hj,w)}}
B.afK.prototype={
aNN(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c5(new B.aZ4(x)))
w.addEventListener("icecandidate",A.c5(new B.aZ5(x)))
w.addEventListener("iceconnectionstatechange",A.c5(new B.aZ6(x)))
w.onicegatheringstatechange=A.c5(new B.aZ7(x))
w.addEventListener("signalingstatechange",A.c5(new B.aZ8(x)))
if(!$.ci5())w.addEventListener("connectionstatechange",A.c5(new B.aZ9(x)))
w.addEventListener("negotiationneeded",A.c5(new B.aZa(x)))
w.addEventListener("track",A.c5(new B.aZb(x)))},
ZO(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$ZO=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dF(s.createOffer(y.m.a(A.c7(A.z(y.N,y.z)))),y.A),$async$ZO)
case 3:t=f
v=new B.Eg(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ZO,w)},
ZL(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$ZL=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dF(s.createAnswer(y.m.a(A.c7(A.z(y.N,y.z)))),y.A),$async$ZL)
case 3:t=f
v=new B.Eg(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ZL,w)},
HL(d,e){return this.aG0(0,e)},
aG0(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HL=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dF(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$HL)
case 2:return A.i(null,w)}})
return A.j($async$HL,w)},
HO(d,e){return this.aGg(0,e)},
aGg(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HO=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dF(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HO)
case 2:return A.i(null,w)}})
return A.j($async$HO,w)},
Ym(d){return this.bod(d)},
bod(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Ym=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dF(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Ym)
case 2:return A.i(null,w)}})
return A.j($async$Ym,w)},
S5(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$S5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dF(r.getStats(),y.m),$async$S5)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a6P(new B.aZc(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$S5,w)},
am(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$am=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dK(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$am,w)},
Ys(d,e,f){return this.boA(0,e,f)},
boA(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Ys=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.afM(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Ys,w)}}
B.afM.prototype={
a3d(d){return this.bFK(d)},
bFK(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3d=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ab(q)
if(y.L.b(s)){t=s
throw A.l("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a3d,w)},
HN(d){return this.aG8(d)},
aG8(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HN=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("aa<1,at<o,@>>")
n=A.c7(A.F(new A.aa(o,new B.aZh(),n),!0,n.i("aC.E")))
o=n==null?A.c7([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dF(p.setParameters(r),y.X),$async$HN)
case 7:x=8
return A.d(A.dK(!0,y.y),$async$HN)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ab(l)
if(y.L.b(p)){q=p
throw A.l("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HN,w)}}
B.cf7.prototype={
aT(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ab(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.l("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aT,w)}}
B.VD.prototype={
saAF(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FM()
if(x!=null)x.style.objectFit=e},
aum(){var x=this,w=x.FM(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.axl(u,x.z!=null,0,t))},
sBl(d,e){var x,w,v,u,t=this
if(e==null){x=t.FM()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q4(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ag(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aG>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.RU(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ag(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aG>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aYz()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FM()
if(u!=null){u.srcObject=t.x
x=t.FM()
x.toString
t.ajB(x)}t.sn(0,t.a.brV(t.z!=null))},
aYz(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FM(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.G)(t),++r)t[r].Z(0)
q=u.FM()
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
case 1:return A.i(v,w)}})
return A.j($async$m,w)},
iF(d){var x=0,w=A.k(y.H),v=this
var $async$iF=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.OZ()
$.tx().wW("RTCVideoRenderer-"+v.Q,new B.aZn(v),!0)
return A.i(null,w)}})
return A.j($async$iF,w)},
ajB(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.VF.prototype={
P(){return new B.VG()}}
B.VG.prototype={
X(){var x,w,v=this
v.a_()
v.a.c.ab(0,v.gb93())
x=v.a
w=x.c
w.as=x.e
w.saAF(0,x.d===D.wJ?"contain":"cover")},
b94(){if(this.c!=null)this.l(new B.aZo())},
m(){if(this.c!=null)this.a6()},
aY(d){var x,w
this.ba(d)
A.dj(A.cH(0,0,10,0),new B.aZq(this))
x=this.a
w=x.c
w.saAF(0,x.d===D.wJ?"contain":"cover")},
v(d){return new A.iV(new B.aZp(this),null)}}
B.abU.prototype={
aNj(d,e,f,g){var x=this,w=$.aN
x.a!==$&&A.aQ()
x.a=new B.a0I(d,x,new A.bn(new A.aJ(w,y.c),y.u),e)
if(f.a.gj3())f.a=new B.Xl(g.i("@<0>").aV(g).i("Xl<1,2>")).ib(f.a)
w=A.id(null,new B.aNd(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
aqf(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a0I.prototype={
E(d,e){if(this.e)throw A.l(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e5(d,e){if(this.e)throw A.l(A.aq("Cannot add event after closing."))
if(this.d)return
this.b0r(d,e)},
hk(d){return this.e5(d,null)},
b0r(d,e){var x=this
if(x.w){x.a.a.e5(d,e)
return}x.c.kl(d,e)
x.aqg()
x.b.aqf()
x.a.a.am(0).hm(new B.bm7())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aqf()
x.c.d9(0,x.a.a.am(0))}return x.c.a},
aqg(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dr(0)
return},
$ieD:1}
B.aii.prototype={}
B.aij.prototype={}
B.AY.prototype={
akZ(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Hu(d,e))
x.am(0)},
ahl(d){var x
if((this.b.b&4)!==0)throw A.l(B.cfL())
x=A.c7(d)
x.toString
this.a.send(x)},
zp(d,e,f){return this.br1(0,e,f)},
br1(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zp=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.l(B.cfL())
u.am(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zp,w)},
$icfK:1}
B.vF.prototype={}
B.LG.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.LG&&e.a===this.a},
gH(d){return C.c.gH(this.a)}}
B.H5.prototype={
p(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.H5&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hs(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Hu.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.Hu&&e.a===this.a&&e.b===this.b},
gH(d){return A.hs([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Md.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibD:1}
B.Mc.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aAv.prototype={
gkJ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.awM(w,x)}return v},
aN3(d){d.iM(0,new B.aAz(this),new B.aAA(this),y.a)}}
B.awM.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aIg(0)}}
B.ajS.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibD:1}
B.yO.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Vz.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yM.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.or.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.afN.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yN.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZ1.prototype={}
B.Ts.prototype={}
B.Jt.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aU0.prototype={}
B.Ks.prototype={}
B.VA.prototype={}
B.cf6.prototype={}
B.afL.prototype={}
B.Kt.prototype={}
B.Kr.prototype={}
B.aZd.prototype={}
B.VB.prototype={}
B.aZi.prototype={}
B.Eg.prototype={}
B.XK.prototype={}
B.VC.prototype={}
B.VE.prototype={
axl(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VE(x,w,v)},
brV(d){return this.axl(null,d,null,null)},
k(d){var x=this
return A.ae(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(Lb)","bT(Ks)","bT(VC)","bT(or)","~(@)","pA(@)","Kr(aG)","at<o,@>(Kt)","bT(cfK)","~(vF)"])
B.b4z.prototype={
$0(){return J.czE(this.a.bg())},
$S:1}
B.b4A.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ab(v)
if(y.i.b(u)){x=u
w=A.bx(v)
this.b.e5(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.c9t.prototype={
$1(d){var x,w,v,u=$.an().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ad.f9(A.W(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:22}
B.c9s.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aC_.prototype={
$1(d){if(d==null)return null
return A.bP(J.n(d))},
$S:136}
B.bit.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bis())},
$S:0}
B.bis.prototype={
$0(){},
$S:0}
B.bih.prototype={
$1(d){this.a.y0("candidat_ice",d,!1)},
$S:149}
B.bii.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.big(x))},
$S:0}
B.big.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bij.prototype={
$0(){this.a.mp(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bik.prototype={
$0(){},
$S:0}
B.bil.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bif(x,w))},
$S:34}
B.bif.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eo(this.b)},
$S:0}
B.bim.prototype={
$1(d){},
$S:227}
B.bin.prototype={
$1(d){this.a.y8()},
$S:34}
B.bhU.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.y0("annule",C.aW,!1)
x.mp(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bhX.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bhY.prototype={
$1(d){this.a.y0("candidat_ice",d,!1)},
$S:149}
B.bhZ.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bhW(x))},
$S:0}
B.bhW.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bi_.prototype={
$0(){this.a.mp(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bi0.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bi1.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bhV(x,w))},
$S:34}
B.bhV.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).eo(this.b)},
$S:0}
B.bi2.prototype={
$1(d){},
$S:227}
B.bi3.prototype={
$1(d){this.a.y8()},
$S:34}
B.bip.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.WN()},
$S:39}
B.biq.prototype={
$1(d){this.a.mp(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:24}
B.bhT.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bid.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bie.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bia.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.bib.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bic.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bH()},
$S:7}
B.bio.prototype={
$1(d){return A.z(y.N,y.z)},
$S:197}
B.bhP.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bhM.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bhN.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bhO.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bhS.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bhL.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eD,x,x,x),v=this.a,u=A.cW(A.c(v,x,x,x,x,x,C.eD,x,x,x),x,C.t,x,x,x,C.E)
return A.bw(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bhJ(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bhK(v,d),x,x)],y.p),D.rZ,u,x,w)},
$S:6}
B.bhJ.prototype={
$0(){return A.N(this.a,!1).bH()},
$S:0}
B.bhK.prototype={
$0(){var x,w,v=null
A.wZ(new A.qM(this.a))
x=this.b
A.N(x,!1).bH()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.F(A.M(v,v,v,v,v,C.j,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bhQ.prototype={
$0(){},
$S:0}
B.bhR.prototype={
$0(){},
$S:0}
B.bi5.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bH()
x.IA()},
$S:0}
B.bi6.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bH()
x.ID()},
$S:0}
B.bi7.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bH()
x.Ie()},
$S:0}
B.bi8.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).PW().bn(0,new B.bi4(x),y.H)},
$S:0}
B.bi4.prototype={
$1(d){return this.a.arO()},
$S:9}
B.bi9.prototype={
$1(d){return A.fg(!0,A.C(this.a,C.n,C.h,C.H),C.Q,!0)},
$S:85}
B.bir.prototype={
$2(d,e){if(!d)this.a.Lo()},
$S:215}
B.bVJ.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cpU(A.V(u,u,C.l,u,u,new A.a3(u,u,A.bq(C.r.aO(t*(1-s)),C.y,3),u,u,u,C.aM),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.l,u,u,new A.a3(u,u,A.bq(C.r,C.y,2),u,u,u,C.aM),u,w,u,u,u,u,u,w)
e.toString
return A.ej(C.Y,A.a([s,w,e],y.p),C.j,C.bb,u)},
$S:1194}
B.c9W.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aN(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1195}
B.b3j.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.W(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b3k.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gR(x):null
if(w!=null)this.a.aWB(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b3l.prototype={
$1(d){var x
if(d===D.Rq){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b3i.prototype={
$0(){var x=this.a
if(x.ay){x.Er()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.aFi.prototype={
$1(d){return this.a.a99()},
$S:23}
B.aFj.prototype={
$0(){var x=this.a
if(!x.e)x.Ir()},
$S:0}
B.caC.prototype={
$1(d){return d.length!==0},
$S:8}
B.aUg.prototype={
$1(d){return this.a.push(B.ceA(d))},
$S:23}
B.aUh.prototype={
$1(d){return this.a.push(B.ceA(d))},
$S:23}
B.aUd.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aUe.prototype={
$1(d){},
$S:27}
B.aUf.prototype={
$1(d){},
$S:27}
B.aU2.prototype={
$0(){return!1},
$S:37}
B.aU3.prototype={
$0(){return!1},
$S:37}
B.aU4.prototype={
$1(d){J.fS(d,new B.aU1(this.a))},
$S:149}
B.aU1.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:48}
B.aZ4.prototype={
$1(d){},
$S:27}
B.aZ5.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ks(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.aZ6.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cU_(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ci5())switch(w.cx.a){case 0:w.cy=D.Rv
break
case 1:w.cy=D.Rw
break
case 3:w.cy=D.Rx
break
case 5:w.cy=D.Rt
break
case 6:w.cy=D.Ru
break
case 7:w.cy=D.wH
break
default:break}},
$S:33}
B.aZ7.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cU0(w.iceGatheringState)},
$S:33}
B.aZ8.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cWu(w.signalingState)},
$S:33}
B.aZ9.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cVV(w.connectionState)},
$S:33}
B.aZa.prototype={
$1(d){},
$S:33}
B.aZb.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.ceA(d.track)
w=d.streams
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aG>"))
v=J.cw(w,new B.aZ3(v),y.h)
u.$1(new B.VC(A.F(v,!0,v.$ti.i("aC.E")),x))}},
$S:27}
B.aZ3.prototype={
$1(d){return new B.pA(d,d.id,this.a.as)},
$S:z+7}
B.aZc.prototype={
$2(d,e){var x,w,v=y.M.a(A.Gu(d)),u=A.z(y.N,y.z)
for(x=v.gdF(v),x=x.ga2(x);x.u();){w=x.gG(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.XK(d.id,d.type,u))},
$S:1196}
B.aZg.prototype={
$1(d){var x,w="id",v=y.f.a(A.Gu(d)),u=J.dp(v)
if(u.ae(v,w))u.j(v,w,C.e.C(A.il(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Kr(x)},
$S:z+8}
B.aZf.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Gu(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bv(j)
x=d.maxFramerate
x=x==null?o:A.bv(x)
w=d.minBitrate
w=w==null?o:A.bv(w)
v=d.numTemporalLayers
v=v==null?o:A.bv(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bv(t)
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
k=B.cv6(p.h(0,"priority"))
l=k==null?D.wI:k
this.a.push(new B.Kt(q,r,s,u,t,v,w,x,j,l,B.cv6(p.h(0,"networkPriority"))))},
$S:23}
B.aZe.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bv(v)
u=d.parameters
u=u==null?s:A.Gu(u)
t=y.z
t=A.W(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.afL())},
$S:23}
B.aZh.prototype={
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
x=$.czi()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.caK.prototype={
$1(d){return J.ip(self.window.navigator.userAgent,A.bW(d,!1,!1))},
$S:8}
B.aZn.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.G)(w),++u)w[u].Z(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ajB(t)
v=y.bU.c
w.push(A.hZ(t,"canplay",new B.aZj(x),!1,v))
w.push(A.hZ(t,"resize",new B.aZk(x),!1,v))
w.push(A.hZ(t,"error",new B.aZl(t),!1,v))
w.push(A.hZ(t,"ended",new B.aZm(),!1,v))
return t},
$S:168}
B.aZj.prototype={
$1(d){this.a.aum()},
$S:23}
B.aZk.prototype={
$1(d){this.a.aum()},
$S:23}
B.aZl.prototype={
$1(d){var x,w,v=this.a.error
A.qt("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.MF.h(0,A.aA(v,"code"))
x.toString
w=!J.r(A.aA(v,"message"),"")?A.aA(v,"message"):"No further diagnostic information can be determined or provided."
throw A.l(A.ol(x,C.ME.h(0,A.aA(v,"code")),w,null))},
$S:22}
B.aZm.prototype={
$1(d){},
$S:23}
B.aZo.prototype={
$0(){},
$S:0}
B.aZq.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aZp.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aO4("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.br(A.V(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1197}
B.aNd.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iq(w.glA(w),new B.aNc(v),w.gtF())},
$S:0}
B.aNc.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aqg()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bm7.prototype={
$1(d){},
$S:24}
B.aEc.prototype={
$1(d){this.a.d9(0,this.b)},
$S:27}
B.aEd.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i2(new B.Md("Failed to connect WebSocket"))
else this.b.akZ(1006,"error")},
$S:27}
B.aEe.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cM("data")
if(typeof x==="string")w.b=new B.LG(A.bH(x))
else if(typeof x==="object"&&A.cmX(y.m.a(x),"ArrayBuffer"))w.b=new B.H5(A.JD(y.R.a(x),0,null))
else throw A.l(A.aq("unexpected message type: "+J.aM(x).k(0)))
v.E(0,w.bg())},
$S:22}
B.aEf.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.akZ(d.code,d.reason)},
$S:27}
B.aAz.prototype={
$1(d){var x=d.b,w=this.a
new A.d7(x,A.x(x).i("d7<1>")).de(new B.aAw(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d7(x,A.x(x).i("d7<1>")).bAP(new B.aAx(d),new B.aAy(w,d))
w.f.dr(0)},
$S:z+10}
B.aAw.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LG
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.H5
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.Hu){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.aAx.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ao(B.cfL())
s=A.c7(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ahl(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ahl(new Uint8Array(A.bC(u)))
break $label1$1}t=A.b4("Cannot send "+J.aM(d).k(0))
throw A.l(t)}}catch(r){if(!(A.ab(r) instanceof B.Mc))throw r}},
$S:18}
B.aAy.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zp(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ab(q) instanceof B.Mc))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aAA.prototype={
$1(d){var x,w=d instanceof A.Yw?d:new B.ajS(J.n(d)),v=this.a
v.f.i2(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hk(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:33};(function aliases(){var x=B.I5.prototype
x.aIg=x.am
x=B.a6r.prototype
x.aMd=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_Z.prototype,"gaud","aue",2)
w(v,"garr","Lo",0)
w(v,"garN","arO",1)
w(v,"gajV","Tt",0)
w(v,"gajU","Ts",0)
w(v,"gajS","BY",0)
w(v,"gajT","IA",0)
w(v,"gajX","Tu",0)
w(v,"gaqq","baw",1)
x(v=B.a9g.prototype,"gbfb","bfc",6)
w(v,"gbde","a99",1)
w(B.VD.prototype,"gdE","m",0)
w(B.VG.prototype,"gb93","b94",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ad,[B.I5,B.aBY,B.Lb,B.a9A,B.b3h,B.a9g,B.ade,B.aZ1,B.Ts,B.Jt,B.aU0,B.VA,B.VB,B.aZi,B.aij,B.a0I,B.aii,B.AY,B.vF,B.Md,B.ajS,B.Ks,B.cf6,B.afL,B.Kt,B.Kr,B.aZd,B.Eg,B.XK,B.VC,B.VE])
v(B.Xl,A.h7)
w(A.B8,[B.b4z,B.c9s,B.bit,B.bis,B.bii,B.big,B.bij,B.bik,B.bif,B.bhU,B.bhX,B.bhZ,B.bhW,B.bi_,B.bi0,B.bhV,B.bhT,B.bid,B.bie,B.bia,B.bib,B.bhP,B.bhM,B.bhN,B.bhO,B.bhS,B.bhJ,B.bhK,B.bhQ,B.bhR,B.bi5,B.bi6,B.bi7,B.bi8,B.b3i,B.aFj,B.aU2,B.aU3,B.aZo,B.aZq,B.aNd,B.aNc,B.aAy])
w(A.qN,[B.b4A,B.c9t,B.aC_,B.bih,B.bil,B.bim,B.bin,B.bhY,B.bi1,B.bi2,B.bi3,B.bip,B.biq,B.bic,B.bio,B.bhL,B.bi4,B.bi9,B.c9W,B.b3j,B.b3k,B.b3l,B.aFi,B.caC,B.aUg,B.aUh,B.aUd,B.aUe,B.aUf,B.aU4,B.aZ4,B.aZ5,B.aZ6,B.aZ7,B.aZ8,B.aZ9,B.aZa,B.aZb,B.aZ3,B.aZg,B.aZf,B.aZe,B.aZh,B.caK,B.aZn,B.aZj,B.aZk,B.aZl,B.aZm,B.bm7,B.aEc,B.aEd,B.aEe,B.aEf,B.aAz,B.aAw,B.aAx,B.aAA])
w(A.a_,[B.xe,B.NH,B.VF])
w(A.a2,[B.a_Z,B.a6r,B.VG])
w(A.Qt,[B.bir,B.bVJ,B.aU1,B.aZc,B.aZp])
w(A.Z,[B.amj,B.ZK,B.zR])
v(B.art,B.a6r)
v(B.aZ2,B.aZ1)
v(B.pA,B.Ts)
v(B.adJ,B.Jt)
v(B.Tr,B.aU0)
v(B.afK,B.VA)
v(B.afM,B.VB)
v(B.cf7,B.aZi)
v(B.VD,A.dI)
w(B.aij,[B.abU,B.aAv])
w(B.vF,[B.LG,B.H5,B.Hu])
v(B.Mc,B.Md)
v(B.awM,B.I5)
w(A.ao1,[B.yO,B.Vz,B.yM,B.or,B.afN,B.yN])
x(B.a6r,A.eH)})()
A.awp(b.typeUniverse,JSON.parse('{"I5":{"eD":["1"]},"Xl":{"h7":["1","2"],"h7.S":"1","h7.T":"2"},"NH":{"a_":[],"p":[]},"xe":{"a_":[],"p":[]},"a_Z":{"a2":["xe"]},"amj":{"Z":[],"p":[]},"ZK":{"Z":[],"p":[]},"zR":{"Z":[],"p":[]},"art":{"a2":["NH"]},"pA":{"Ts":[]},"adJ":{"Jt":[]},"afK":{"VA":[]},"afM":{"VB":[]},"VD":{"dI":["VE"],"b_":[]},"VF":{"a_":[],"p":[]},"VG":{"a2":["VF"]},"a0I":{"eD":["1"]},"AY":{"cfK":[]},"LG":{"vF":[]},"H5":{"vF":[]},"Hu":{"vF":[]},"Md":{"bD":[]},"Mc":{"bD":[]},"awM":{"eD":["@"]},"ajS":{"bD":[]}}'))
A.crs(b.typeUniverse,JSON.parse('{"I5":1,"a0I":1,"aij":1}'))
var y=(function rtii(){var x=A.az
return{b:x("AY"),L:x("bD"),_:x("aB<@>"),x:x("aB<~>"),T:x("A<at<o,R>>"),t:x("A<at<o,@>>"),Q:x("A<Jt>"),B:x("A<afL>"),O:x("A<Kt>"),o:x("A<XK>"),d:x("A<jT<@>>"),s:x("A<o>"),p:x("A<p>"),r:x("A<ad?>"),m:x("aG"),M:x("T7<ad?,ad?>"),l:x("I<aG>"),F:x("I<at<o,@>>"),J:x("I<XK>"),j:x("I<@>"),I:x("I<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("Ts"),G:x("Jt"),h:x("pA"),R:x("rj"),a:x("bT"),K:x("ad"),W:x("Kr"),Y:x("VA"),e:x("VB"),v:x("Eg"),Z:x("aii<ad?>"),N:x("o"),i:x("rZ"),k:x("fR"),D:x("vF"),U:x("ah<o>"),g:x("dk<Lb>"),n:x("dk<~>"),V:x("bn<AY>"),u:x("bn<@>"),w:x("bn<~>"),bU:x("a05<aG>"),C:x("qi<aG>"),cF:x("aJ<AY>"),c:x("aJ<@>"),d4:x("aJ<~>"),q:x("G4"),y:x("R"),z:x("@"),S:x("w"),A:x("aG?"),cO:x("at<o,@>?"),X:x("ad?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.rZ=new A.P(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.agK=new B.a9A(C.c7)
D.aks=new A.S(8,20,8,20)
D.aqb=new A.e_(1,C.b0,C.xA,null)
D.DN=new A.a9(57639,"MaterialIcons",null,!1)
D.atk=new A.a9(58337,"MaterialIcons",null,!1)
D.atl=new A.a9(58341,"MaterialIcons",null,!1)
D.ats=new A.a9(58721,"MaterialIcons",null,!0)
D.atx=new A.a9(58888,"MaterialIcons",null,!1)
D.aty=new A.a9(59048,"MaterialIcons",null,!1)
D.atz=new A.a9(59049,"MaterialIcons",null,!1)
D.aw7=new A.ap(C.um,null,C.f,null,null)
D.aw6=new A.ap(C.um,28,C.f,null,null)
D.atE=new A.a9(61044,"MaterialIcons",null,!1)
D.awp=new A.ap(D.atE,null,C.f,null,null)
D.DZ=new A.a9(58923,"MaterialIcons",null,!1)
D.aws=new A.ap(D.DZ,null,C.f,null,null)
D.awr=new A.ap(D.DZ,20,C.f,null,null)
D.aL5=A.a(x([1,2,4,8,16]),A.az("A<w>"))
D.H4=A.a(x([]),y.Q)
D.MY=new A.fP("FlutterWebRTC.Method",C.bv,null)
D.b7A=new B.or(0,"RTCIceConnectionStateNew")
D.b7B=new B.or(1,"RTCIceConnectionStateChecking")
D.b7C=new B.or(2,"RTCIceConnectionStateCompleted")
D.b7D=new B.or(3,"RTCIceConnectionStateConnected")
D.b7E=new B.or(4,"RTCIceConnectionStateCount")
D.Rq=new B.or(5,"RTCIceConnectionStateFailed")
D.b7F=new B.or(6,"RTCIceConnectionStateDisconnected")
D.Rr=new B.or(7,"RTCIceConnectionStateClosed")
D.Rs=new B.Vz(0,"RTCIceGatheringStateNew")
D.b7G=new B.Vz(1,"RTCIceGatheringStateGathering")
D.b7H=new B.Vz(2,"RTCIceGatheringStateComplete")
D.wH=new B.yM(0,"RTCPeerConnectionStateClosed")
D.Rt=new B.yM(1,"RTCPeerConnectionStateFailed")
D.Ru=new B.yM(2,"RTCPeerConnectionStateDisconnected")
D.Rv=new B.yM(3,"RTCPeerConnectionStateNew")
D.Rw=new B.yM(4,"RTCPeerConnectionStateConnecting")
D.Rx=new B.yM(5,"RTCPeerConnectionStateConnected")
D.Ry=new B.yN(0,"veryLow")
D.wI=new B.yN(1,"low")
D.Rz=new B.yN(2,"medium")
D.RA=new B.yN(3,"high")
D.b7I=new B.yO(0,"RTCSignalingStateStable")
D.b7J=new B.yO(1,"RTCSignalingStateHaveLocalOffer")
D.b7K=new B.yO(2,"RTCSignalingStateHaveRemoteOffer")
D.b7L=new B.yO(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b7M=new B.yO(4,"RTCSignalingStateHaveRemotePrAnswer")
D.RB=new B.yO(5,"RTCSignalingStateClosed")
D.b7N=new B.VE(0,0,0)
D.wJ=new B.afN(0,"RTCVideoViewObjectFitContain")
D.RC=new B.afN(1,"RTCVideoViewObjectFitCover")
D.y3=new A.y(!0,C.aT,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bgq=new A.y(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cgV=null
$.cqn=!1
$.cox=1
$.cWU=A.W(["very-low",D.Ry,"low",D.wI,"medium",D.Rz,"high",D.RA],y.N,A.az("yN"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d_K","azS",()=>new B.aZ2())
x($,"cYN","ci5",()=>C.c.q(A.aA(A.aA(A.aA(A.chK(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d4V","czi",()=>A.W([D.Ry,"very-low",D.wI,"low",D.Rz,"medium",D.RA,"high"],A.az("yN"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"l+OENiGl0iAJEoPrB1+LMytUe2g=");