((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={I6:function I6(){},Xk:function Xk(d){this.$ti=d},b4D:function b4D(d){this.a=d},b4E:function b4E(d,e){this.a=d
this.b=e},
cuk(d){var x
B.c9e()
if(d.length===0)return
x=A.c4(new B.ca1(d))
self.window.addEventListener("beforeunload",x)
$.chs=new B.ca0(x)},
c9e(){var x=$.chs
if(x!=null)x.$0()
$.chs=null},
ca1:function ca1(d){this.a=d},
ca0:function ca0(d){this.a=d},
aC1(d){var x,w,v=new B.aC2(),u=J.O(d),t=u.h(d,"id")
t=J.n(t==null?"":t)
x=u.h(d,"conversation_id")
J.n(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.n(x==null?"":x)
w=u.h(d,"appelant_nom")
J.n(w==null?"":w)
A.aj(u.h(d,"appele_id"))
A.aj(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.n(w==null?"audio":w)
w=u.h(d,"statut")
w=J.n(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aC0(t,x,w)},
cfO(d){var x,w,v,u=J.O(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.n(s==null?"":s)
x=u.h(d,"appel_id")
J.n(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.n(x==null?"":x)
w=u.h(d,"type")
w=J.n(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.kO(t,y.N,y.z):C.aX
if(u.h(d,"cree_le")!=null)A.bP(J.n(u.h(d,"cree_le")))
return new B.Lc(s,x,w,v)},
cCG(d){var x,w,v,u,t,s,r=J.O(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ah4
x=A.a([],y.t)
for(r=J.ad(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gG(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.kO(s,u,t))}return new B.a9B(x)},
cve(d){var x=J.O(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oY(v)
if(!x.p(v,"offer")&&!x.p(v,"answer"))return null
return new A.asO(w,v)},
cSE(d){var x,w,v=J.O(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.asT(u,A.j9(w)?w:null,v)},
aC0:function aC0(d,e,f){this.a=d
this.c=e
this.w=f},
aC2:function aC2(){},
Lc:function Lc(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a9B:function a9B(d){this.a=d},
azi(d){return B.cTC(d)},
cTC(d){var x=0,w=A.k(y.y),v
var $async$azi=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$azi,w)},
cmf(d,e,f,g,h,i,j,k,l,m){return new B.xf(f,m,h,l,i,d,j,k,e,g,null)},
crg(d,e,f,g,h,i,j,k,l,m,n){return new B.amk(e,g,f,d,n,k,j,i,h,l,m,null)},
ctd(d,e){var x=null
return new A.J(C.ot,A.c(d.toUpperCase(),x,2,C.Z,x,x,A.D(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.z,x,x,!0,x,1.2,x,x,x,x,x,x),C.a5,x,x),x)},
xf:function xf(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bix:function bix(d){this.a=d},
biw:function biw(){},
bil:function bil(d){this.a=d},
bim:function bim(d){this.a=d},
bik:function bik(d){this.a=d},
bin:function bin(d){this.a=d},
bio:function bio(){},
bip:function bip(d){this.a=d},
bij:function bij(d,e){this.a=d
this.b=e},
biq:function biq(){},
bir:function bir(d){this.a=d},
bhY:function bhY(d){this.a=d},
bi0:function bi0(d){this.a=d},
bi1:function bi1(d){this.a=d},
bi2:function bi2(d){this.a=d},
bi_:function bi_(d){this.a=d},
bi3:function bi3(d){this.a=d},
bi4:function bi4(d){this.a=d},
bi5:function bi5(d){this.a=d},
bhZ:function bhZ(d,e){this.a=d
this.b=e},
bi6:function bi6(){},
bi7:function bi7(d){this.a=d},
bit:function bit(d){this.a=d},
biu:function biu(d){this.a=d},
bhX:function bhX(d){this.a=d},
bih:function bih(d){this.a=d},
bii:function bii(d){this.a=d},
bie:function bie(d,e){this.a=d
this.b=e},
bif:function bif(d){this.a=d},
big:function big(d){this.a=d},
bis:function bis(){},
bhT:function bhT(d,e){this.a=d
this.b=e},
bhQ:function bhQ(d,e){this.a=d
this.b=e},
bhR:function bhR(d){this.a=d},
bhS:function bhS(d,e){this.a=d
this.b=e},
bhW:function bhW(d){this.a=d},
bhP:function bhP(d){this.a=d},
bhN:function bhN(d){this.a=d},
bhO:function bhO(d,e){this.a=d
this.b=e},
bhU:function bhU(){},
bhV:function bhV(){},
bi9:function bi9(d){this.a=d},
bia:function bia(d){this.a=d},
bib:function bib(d){this.a=d},
bic:function bic(d){this.a=d},
bi8:function bi8(d){this.a=d},
bid:function bid(d){this.a=d},
biv:function biv(d){this.a=d},
amk:function amk(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
zP:function zP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
NF:function NF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aru:function aru(d,e){var _=this
_.d=$
_.dm$=d
_.b3$=e
_.c=_.a=null},
bWd:function bWd(d,e){this.a=d
this.b=e},
a6s:function a6s(){},
cWL(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ad(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gG(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.n(l==null?"":l)
if(C.c.bx(j,"video/"))m=C.c.c2(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.be(k.h(0,"bytesSent"))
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
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cuu(d){var x=new B.cau(),w=J.O(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aw(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cau:function cau(){},
b3k:function b3k(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b3m:function b3m(d){this.a=d},
b3n:function b3n(d){this.a=d},
b3o:function b3o(d){this.a=d},
b3l:function b3l(d){this.a=d},
a9h:function a9h(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aFk:function aFk(d){this.a=d},
aFl:function aFl(d){this.a=d},
cuJ(d){var x=y.U,w=A.G(new A.ag(A.a(d.split(" "),y.s),new B.cba(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.b.gP(w),0).toUpperCase()
return(J.q(C.b.gP(w),0)+J.q(C.b.gaB(w),0)).toUpperCase()},
cba:function cba(){},
ade:function ade(){this.a=null},
aZ4:function aZ4(){},
pD:function pD(d,e,f){this.e=d
this.a=e
this.b=f},
aUj:function aUj(d){this.a=d},
aUk:function aUk(d){this.a=d},
cf7(d){var x=new B.adJ(d)
x.aNQ(d)
return x},
adJ:function adJ(d){this.d=d
this.c=null},
aUg:function aUg(d){this.a=d},
aUh:function aUh(d){this.a=d},
aUi:function aUi(d){this.a=d},
Tq:function Tq(){},
aU5:function aU5(){},
aU6:function aU6(){},
aU7:function aU7(d){this.a=d},
aU4:function aU4(d){this.a=d},
cIb(d,e){var x=y.N
x=new B.afK(d,e,A.z(x,y.E),A.z(x,y.z))
x.aO_(d,e)
return x},
afK:function afK(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aZ6:function aZ6(d){this.a=d},
aZ7:function aZ7(d){this.a=d},
aZ8:function aZ8(d){this.a=d},
aZ9:function aZ9(d){this.a=d},
aZa:function aZa(d){this.a=d},
aZb:function aZb(d){this.a=d},
aZc:function aZc(d){this.a=d},
aZd:function aZd(d){this.a=d},
aZ5:function aZ5(d){this.a=d},
aZe:function aZe(d){this.a=d},
cIe(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>"))
x=J.cw(x,new B.aZi(),y.W)
return A.G(x,!0,x.$ti.i("aC.E"))},
cId(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aF(x,new B.aZh(w))
return w},
cIc(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aF(x,new B.aZg(w))
return w},
aZi:function aZi(){},
aZh:function aZh(d){this.a=d},
aZg:function aZg(d){this.a=d},
afM:function afM(d){this.a=d},
aZj:function aZj(){},
cfF:function cfF(d){this.a=d},
cV3(){return C.b.lN(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cbi())!==-1},
cbi:function cbi(){},
cp4(){var x=A.a([],y.d),w=$.cp5
$.cp5=w+1
return new B.VC(w,x,D.b8B,$.ab())},
VC:function VC(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
aZp:function aZp(d){this.a=d},
aZl:function aZl(d){this.a=d},
aZm:function aZm(d){this.a=d},
aZn:function aZn(d){this.a=d},
aZo:function aZo(){},
cfG(d,e,f){return new B.VE(d,f,e,null)},
VE:function VE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VF:function VF(){this.c=this.a=null},
aZq:function aZq(){},
aZs:function aZs(d){this.a=d},
aZr:function aZr(d){this.a=d},
cmV(d,e,f,g){var x,w={}
w.a=d
x=new B.abU(g.i("abU<0>"))
x.aNw(e,f,w,g)
return x},
abU:function abU(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aNg:function aNg(d,e){this.a=d
this.b=e},
aNf:function aNf(d){this.a=d},
a0I:function a0I(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bmb:function bmb(){},
aij:function aij(d){this.b=this.a=$
this.$ti=d},
aik:function aik(){},
cdO(d,e){return B.cBF(d,e)},
cBF(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$cdO=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.a1o("ws")&&!d.a1o("wss"))throw A.m(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.AX(r,A.ie(null,null,null,!1,y.D))
u=new A.aJ($.aN,y.cF)
p=new A.bn(u,y.V)
if(J.r(r.readyState,1))p.d9(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i2(new B.Mb("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.ql(r,"open",!1,y.C).gP(0).bn(0,new B.aEe(p,q),y.H)
t=y.C
s=y.H
new A.ql(r,"error",!1,t).gP(0).bn(0,new B.aEf(p,q),s)
A.i_(r,"message",new B.aEg(q),!1,y.m)
new A.ql(r,"close",!1,t).gP(0).bn(0,new B.aEh(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$cdO,w)},
AX:function AX(d,e){this.a=d
this.b=e},
aEe:function aEe(d,e){this.a=d
this.b=e},
aEf:function aEf(d,e){this.a=d
this.b=e},
aEg:function aEg(d){this.a=d},
aEh:function aEh(d,e){this.a=d
this.b=e},
cgi(){return new B.Ma("Connection Closed")},
vI:function vI(){},
LE:function LE(d){this.a=d},
H6:function H6(d){this.a=d},
Hv:function Hv(d,e){this.a=d
this.b=e},
Mb:function Mb(d){this.a=d},
Ma:function Ma(d){this.a=d},
cAZ(d){var x=null,w=$.aN,v=new B.aij(y.Z),u=y.X,t=A.ie(x,x,x,!0,u),s=A.ie(x,x,x,!0,u)
v.a=B.cmV(new A.d7(s,A.x(s).i("d7<1>")),new A.Oa(t),!0,u)
v.b=B.cmV(new A.d7(t,A.x(t).i("d7<1>")),new A.Oa(s),!1,u)
v=new B.aAy(new A.bn(new A.aJ(w,y.d4),y.w),v)
v.aNg(d)
return v},
aAy:function aAy(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aAC:function aAC(d){this.a=d},
aAz:function aAz(d){this.a=d},
aAA:function aAA(d){this.a=d},
aAB:function aAB(d,e){this.a=d
this.b=e},
aAD:function aAD(d){this.a=d},
awO:function awO(d,e){this.b=d
this.a=e},
ajT:function ajT(d){this.a=d},
cUz(d){switch(d){case"new":return D.b8o
case"checking":return D.b8p
case"connected":return D.b8r
case"completed":return D.b8q
case"failed":return D.RR
case"disconnected":return D.b8t
case"closed":return D.RS
case"count":return D.b8s}return D.RS},
cUA(d){switch(d){case"new":return D.RT
case"gathering":return D.b8u
case"complete":return D.b8v}return D.RT},
cX3(d){switch(d){case"stable":return D.b8w
case"have-local-offer":return D.b8x
case"have-local-pranswer":return D.b8z
case"have-remote-offer":return D.b8y
case"have-remote-pranswer":return D.b8A
case"closed":return D.S1}return D.S1},
cWu(d){switch(d){case"new":return D.RW
case"connecting":return D.RX
case"connected":return D.RY
case"closed":return D.x_
case"disconnected":return D.RV
case"failed":return D.RU}return D.x_},
cvF(d){if(d==null)return null
return $.cXt.h(0,d)},
yP:function yP(d,e){this.a=d
this.b=e},
Vy:function Vy(d,e){this.a=d
this.b=e},
yN:function yN(d,e){this.a=d
this.b=e},
ot:function ot(d,e){this.a=d
this.b=e},
afN:function afN(d,e){this.a=d
this.b=e},
yO:function yO(d,e){this.a=d
this.b=e},
aZ3:function aZ3(){},
Tr:function Tr(){},
Ju:function Ju(){},
aU3:function aU3(){},
Kt:function Kt(d,e,f){this.a=d
this.b=e
this.c=f},
Vz:function Vz(){},
cfE:function cfE(){},
afL:function afL(){},
Ku:function Ku(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ks:function Ks(d){this.b=d},
aZf:function aZf(d){this.d=d},
VA:function VA(){},
aZk:function aZk(){},
Ef:function Ef(d,e){this.a=d
this.b=e},
XJ:function XJ(d,e,f){this.a=d
this.b=e
this.d=f},
VB:function VB(d,e){this.b=d
this.c=e},
VD:function VD(d,e,f){this.a=d
this.b=e
this.c=f},
chO(){var x=0,w=A.k(y.H),v
var $async$chO=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$chO,w)},
ceK(d){var x=0,w=A.k(y.y)
var $async$ceK=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.k(0))
throw A.m("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$ceK,w)},
ae2(d){var x=0,w=A.k(y.H),v
var $async$ae2=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.d(B.b9f("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$ae2)
case 2:return A.i(null,w)}})
return A.j($async$ae2,w)},
aWb(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aWb=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.kO(y.f.a(A.Gv(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.d(e.YK(0,u),$async$aWb)
case 5:case 4:v=A.dM(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aWb,w)},
b9f(d,e,f,g){return B.cLI(d,e,f,g,f.i("0?"))},
cLI(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b9f=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.d(B.b9e(),$async$b9f)
case 3:v=D.No.cg(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b9f,w)},
b9e(){var x=0,w=A.k(y.H),v,u
var $async$b9e=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.cqW?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.d(D.No.cg("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$b9e)
case 4:$.cqW=!0
case 3:return A.i(null,w)}})
return A.j($async$b9e,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.I6.prototype={
E(d,e){this.a.E(0,e)},
e6(d,e){this.a.e6(d,e)},
am(d){return this.a.am(0)},
$ieE:1}
B.Xk.prototype={
ib(d){var x=A.cL("subscription"),w=A.ie(new B.b4D(x),null,null,!0,this.$ti.y[1])
x.b=d.iq(new B.b4E(this,w),w.gpv(w),w.gtF())
return new A.d7(w,A.x(w).i("d7<1>"))}}
B.aC0.prototype={}
B.Lc.prototype={}
B.a9B.prototype={}
B.xf.prototype={
R(){return new B.a_Z(A.b9(y.N),C.W)}}
B.a_Z.prototype={
X(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b3k(B.cp4(),B.cp4())
p.d!==$&&A.aQ()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.a9h(new A.dl(o,o,y.g),new A.dl(o,o,y.n))
p.e!==$&&A.aQ()
p.e=v
x.ch=new B.bix(p)
p.fy=!0
p.fx!==$&&A.aQ()
p.fx=new B.ade()
u=w.x
if(u!=null){t=$.jA()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jA()
t=p.r
s=w.e
q=w.d
u.buW(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Tt()
return}if(x.f)p.UH()
p.t6()},
UH(){var x=0,w=A.k(y.H),v,u=this,t
var $async$UH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.d(t.ue("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$UH)
case 3:case 1:return A.i(v,w)}})
return A.j($async$UH,w)},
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
w.d4()
if(x.fy)w.hw()
w=$.jA()
if(!(w.r&&w.a===x.r&&!x.y)){B.c9e()
w=x.d
w===$&&A.e()
w.hw()
w=x.e
w===$&&A.e()
w.Ol()}x.a6()},
Tt(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Tt=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.goH()
o=$.jA()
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
s.cx=new A.aK(o,0,!1).ep(m)}B.cuk(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.d(o.bc("/messagerie/appels/"+s.r+"/signaux"),$async$Tt)
case 7:r=e
for(o=J.ad(r),m=s.f;o.u();){q=o.gG(o)
p=B.cfO(q)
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
break}n.f=new B.bil(s)
n.r=new B.bim(s)
n.w=new B.bin(s)
s.z=!0
if(o)s.l(new B.bio())
s.dx=A.ih(C.ck,new B.bip(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cc(n,A.x(n).i("cc<1>")).de(s.gaup())
o=o.w
s.fr=new A.cc(o,A.x(o).i("cc<1>")).de(new B.biq())
s.cy=A.ih(C.ek,new B.bir(s))
s.y9()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Tt,w)},
aX4(){var x=this.db
if(x!=null)x.Z(0)
this.db=A.dk(C.el,new B.bhY(this))},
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
j=s.r=B.aC1(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.d(i.Fz(j.c),$async$t6)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jA()
i.buE(j)
B.cuk(s.r)
if(s.a.f)i.a_d()
q=B.aC1(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mp(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.goH()
g="ice"
s.a.toString
j=$.ao()
p=j.a05()
o=s.KF()
x=12
return A.d(p,$async$t6)
case 12:n=e
m=B.cCG(n)
x=15
return A.d(o,$async$t6)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.l(new B.bi0(s))
x=16
return A.d(A.fV(C.oh,null,y.z),$async$t6)
case 16:if(s.c==null){x=1
break}s.mp(null)
x=1
break
case 14:s.aX4()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.d(j.wS(A.X(["iceServers",m.a],y.N,y.z),!1),$async$t6)
case 17:j.f=new B.bi1(s)
j.r=new B.bi2(s)
j.w=new B.bi3(s)
if(s.c==null){x=1
break}s.l(new B.bi4(s))
i.bBQ()
s.dx=A.ih(C.ck,new B.bi5(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cc(i,A.x(i).i("cc<1>")).de(s.gaup())
i=j.w
s.fr=new A.cc(i,A.x(i).i("cc<1>")).de(new B.bi6())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.aw(l)!==0){s.a.toString
$.ao()
j.ZH(C.c.kA("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.ih(C.ek,new B.bi7(s))
s.y9()
u=2
x=6
break
case 4:u=3
f=t
k=A.ac(f)
if(s.c==null){x=1
break}A.qx().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(g)+" : "+A.aEl(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cd?k.a:s.b7F(g)
j.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.c(i,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
s.mp(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$t6,w)},
b7F(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
KF(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$KF=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.d(s.a60(),$async$KF)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.d(r.Gu(!1),$async$KF)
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
return A.j($async$KF,w)},
a60(){var x=0,w=A.k(y.y),v,u=this
var $async$a60=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.azi(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a60,w)},
y9(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$y9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.d(p.bc("/messagerie/appels/"+s.r+"/signaux"),$async$y9)
case 7:r=e
for(p=J.ad(r);p.u();){q=p.gG(p)
s.auq(B.cfO(q))}u=2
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
return A.j($async$y9,w)},
auq(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.LE(d)
break
case"reponse":if(!t.a.f)return
v=B.cve(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.YJ(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bn(0,new B.bit(t),y.a).hm(new B.biu(t))
break
case"candidat_ice":u=B.cSE(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.YB(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Jf()
break
case"refuse":t.mp(A.b("Appel refus\xe9"))
break
case"annule":t.mp(A.b("Appel annul\xe9"))
break
case"termine":t.mp(A.b("Appel termin\xe9"))
break}},
Jf(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Jf=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qM(),$async$Jf)
case 9:if(e)if(s.c!=null&&!s.y)s.l(new B.bhX(s))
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
return A.d(q.F_(),$async$Jf)
case 14:r=e
if(s.c!=null&&!s.y)s.UZ("offre",r)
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
return A.j($async$Jf,w)},
LE(d){return this.bgs(d)},
bgs(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$LE=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cve(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.c.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.d(q.qM(),$async$LE)
case 9:if(f)if(s.c!=null&&!s.y)s.l(new B.bih(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.l(new B.bii(s))
$.jA().aAE("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.d(q.F0(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$LE)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.WV()
s.UZ("reponse",r)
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
return A.j($async$LE,w)},
WV(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$WV=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Z(0)
t=u.fx
t===$&&A.e()
t.d4()
u.l(new B.bie(u,!1))
t=$.jA()
t.bE1()
s=u.Q
t.aeF(u.as,s)
B.chO()
case 1:return A.i(v,w)}})
return A.j($async$WV,w)},
y3(d,e,f){return this.aYW(d,e,f)},
UZ(d,e){return this.y3(d,e,!0)},
aYW(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$y3=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.d(s.ayy(t.r,e,d),$async$y3)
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
return A.j($async$y3,w)},
Lt(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Lt=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.Z(0)
r=s.fx
r===$&&A.e()
r.d4()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ao()
x=9
return A.d(q.OQ(r,"termine"),$async$Lt)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.c9e()
$.jA().Rk()
r=s.c
if(r!=null)A.N(r,!1).bH()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Lt,w)},
as_(){var x=this
if(!x.x||x.y)return
$.jA().bFK()
x.l(new B.bif(x))
$.aX.aZ$.push(new B.big(x))},
mp(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Z(0)
x=v.fx
x===$&&A.e()
x.d4()
x=v.r
if(x.length!==0){v.a.toString
w=$.ao()
w.OQ(x,"termine").hm(new B.bis())}if(d!=null&&v.c!=null)v.c.A(y.q).f.F(A.L(u,u,u,u,u,C.j,u,A.c(d,u,u,u,u,u,u,u,u,u),u,C.p,u,u,u,u,u,u,u,u,u))
B.c9e()
$.jA().Rk()
x=v.c
if(x!=null)A.N(x,!1).bH()},
TB(){var x=0,w=A.k(y.H),v=this,u,t
var $async$TB=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.d(t.a4Z(u),$async$TB)
case 2:if(v.c!=null)v.l(new B.bhT(v,u))
$.jA().aeF(v.as,u)
return A.i(null,w)}})
return A.j($async$TB,w)},
TA(){var x=0,w=A.k(y.H),v=this,u,t
var $async$TA=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.d(v.Tu(!v.as),$async$TA)
case 2:u=$.jA()
t=v.Q
u.aeF(v.as,t)
return A.i(null,w)}})
return A.j($async$TA,w)},
Tu(d){return this.aQ3(d)},
aQ3(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Tu=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.d(r.HM(d),$async$Tu)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ac(o)
A.qx().$1("Appel : haut-parleur impossible : "+A.aEl(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.l(new B.bhQ(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Tu,w)},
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
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.c(r,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.d(t.Sv(!0),$async$BY)
case 6:if(u.c==null||u.y){x=1
break}u.l(new B.bhR(u))
$.jA().aAD(!0)
u.UZ("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.d(t.Sv(q),$async$BY)
case 7:if(u.c!=null)u.l(new B.bhS(u,q))
$.jA().aAD(q)
case 1:return A.i(v,w)}})
return A.j($async$BY,w)},
IE(){var x=0,w=A.k(y.H),v=this,u
var $async$IE=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.d(u.YS(),$async$IE)
case 2:return A.i(null,w)}})
return A.j($async$IE,w)},
atz(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jA()
if(w.x){u=A.b(v)
x=C.d.aq(w.cx.a,1e6)
return u+" "+(C.c.bd(C.d.k(C.d.aq(x,60)),2,"0")+":"+C.c.bd(C.d.k(C.d.a3(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
TC(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$TC=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.El(),$async$TC)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.l(new B.bhW(u))
$.jA().aAE("video")
u.UZ("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$TC,w)},
Ih(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Ih=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.d(t.SS(),$async$Ih)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bY(s)?A.b("Statistiques indisponibles pour cet appel."):B.cuu(s)
t=u.c
t.toString
x=4
return A.d(A.bl(null,null,!0,null,new B.bhP(r),t,null,!0,y.H),$async$Ih)
case 4:case 1:return A.i(v,w)}})
return A.j($async$Ih,w)},
IH(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$IH=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.d(t.Er(),$async$IH)
case 5:if(u.c!=null)u.l(new B.bhU())
x=1
break
case 4:x=6
return A.d(t.AA(),$async$IH)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.F(A.L(null,null,null,null,null,C.j,null,A.c(s,null,null,null,null,null,null,null,null,null),null,C.p,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.l(new B.bhV())
case 1:return A.i(v,w)}})
return A.j($async$IH,w)},
baQ(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.awM,u,u,new B.bi9(v),!1,u,u,u,u,u,A.c(A.b("Basculer"),u,u,u,u,u,C.eF,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.aR(x?D.atU:D.atP,C.f,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,w,u,u,new B.bia(v),!1,u,u,u,u,u,A.c(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.eF,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.awJ,u,u,new B.bib(v),!1,u,u,u,u,u,A.c(A.b("Statistiques"),u,u,u,u,u,C.eF,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,D.awr,u,u,new B.bic(v),!1,u,u,u,u,u,A.c(A.b("R\xe9duire"),u,u,u,u,u,C.eF,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.ed(D.t9,new B.bid(t),x,!1,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.q4(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.e4(p,B.cfG(o.e,!1,D.S2),C.u,!1,p,q.gak4(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aY)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bt(A.C(A.a([new B.NF(x,v,u,56,p),C.T,B.ctd(x,22),C.v,A.c(q.atz(),p,p,p,p,p,D.yn,p,p,p)],y.p),C.n,C.i,C.I),p,p)}x=A.a([A.Kg(0,x)],y.p)
if(q.ch)x.push(A.fg(p,A.kc(A.U(12),B.cfG(o.d,!0,D.S2),C.aP),160,p,p,16,16,110))
if(q.ch)x.push(A.fg(p,new A.ak(36,36,A.aF(!1,D.awL,C.l,p,C.o,p,p,p,p,q.gak4(),p,A.cf(C.ah0,p,p,p,p,C.Q,C.cD,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.fg(p,new B.ZK(q.garZ(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.fg(24,B.crg(q.ay,!0,v,o,q.gak8(),q.gak3(),q.gak5(),q.gak6(),q.gaqE(),q.garD(),!0),p,p,0,0,p,p))
x=A.er(C.bp,x,C.j,C.bf,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.fg(p,A.ok(B.cfG(o.e,!1,D.x1),0),1,p,0,p,0,1))
if(q.x)v.push(A.fg(p,new B.ZK(q.garZ(),p),p,p,16,p,16,p))
o=B.ctd(q.a.e,24)
u=A.c(q.atz(),p,p,p,p,p,D.yn,C.a5,p,p)
t=q.a
s=t.e
t=t.r
t=A.a5(A.bt(new B.NF(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.C(A.a([C.T,o,C.v,new A.J(C.ot,u,p),t,B.crg(q.ay,!1,r,s,q.gak8(),q.gak3(),q.gak5(),q.gak6(),q.gaqE(),q.garD(),q.x),C.T],x),C.n,C.i,C.k))
v=A.er(C.bp,v,C.j,C.bf,p)
o=v}return A.af6(w,A.dB(p,C.m,A.fh(!0,o,C.Q,!0),p,p,p),new B.biv(q),y.K)}}
B.amk.prototype={
v(d){var x,w,v=this,u=null,t=A.U(28),s=A.a5(new B.zP(C.uC,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.atV:D.atW,q=A.b("Appel vid\xe9o")
r=A.a5(new B.zP(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.atI:D.atH
w=y.p
q=A.W(A.a([s,r,A.a5(new B.zP(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.i,C.k,u,u)
x=A.b("Plus")
return A.V(u,A.C(A.a([q,C.T,A.W(A.a([A.a5(new B.zP(C.E5,!1,x,v.r?v.Q:u,u,u),1),A.a5(new B.zP(D.E1,!1,A.b("Terminer"),v.as,C.dC,u),1),D.aqy],w),C.n,C.i,C.k,u,u)],w),C.n,C.i,C.I),C.l,u,u,new A.a3(D.t9,u,u,t,u,u,C.x),u,u,u,C.De,D.akN,u,u,u)}}
B.ZK.prototype={
v(d){var x=null
return A.C(A.a([new A.ak(48,48,A.aF(!1,D.awq,C.l,x,C.o,x,x,x,x,this.c,x,A.cf(C.lq,x,x,x,x,C.Q,C.cD,x,x)),x),C.a1,A.c(A.b("R\xe9duire"),x,x,x,x,x,C.VR,x,x,x)],y.p),C.n,C.i,C.I)}}
B.zP.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.lq
if(!r)x=C.f
else x=u.d?C.m:C.f
r=u.f
w=r==null?0.4:1
v=A.cf(s,t,t,t,t,C.Q,C.cD,t,t)
return A.ok(A.C(A.a([new A.ak(72,72,A.aF(!1,A.aR(u.c,x,t,30),C.l,t,C.o,t,t,t,t,r,t,v),t),C.v,A.c(u.e,t,t,t,t,t,D.bhj,C.a5,t,t)],y.p),C.n,C.i,C.I),w)}}
B.NF.prototype={
R(){return new B.aru(null,null)}}
B.aru.prototype={
X(){var x,w=this
w.a_()
x=A.cl(null,A.cH(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.R0(0,!0)
w.d!==$&&A.aQ()
w.d=x},
aY(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cH(0,0,x?1100:2400,0)
w.R0(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aMq()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.ka(v,x,v,v,t):A.ka(C.t,v,A.c(B.cuJ(u.c),v,v,v,v,v,A.D(v,v,C.m,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.z,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ak(r,r,A.hM(q,new B.bWd(w,s),u),v)}}
B.a6s.prototype={
m(){var x=this,w=x.b3$
if(w!=null)w.T(0,x.gex())
x.b3$=null
x.a6()},
bJ(){this.cp()
this.cb()
this.ey()}}
B.b3k.prototype={
Gu(d){return this.bDJ(!1)},
bDJ(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q
var $async$Gu=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.d(t.iF(0),$async$Gu)
case 3:$.azV()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.d(new B.Tq().B8(0,A.X(["audio",r,"video",!1],s,y.z)),$async$Gu)
case 4:q=f
u.b=q
t.sBl(0,q)
case 1:return A.i(v,w)}})
return A.j($async$Gu,w)},
wS(d,e){return this.bEz(d,!1)},
bEz(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$wS=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(v.e.iF(0),$async$wS)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.d(v.Gu(!1),$async$wS)
case 5:case 4:u=v.b
u.toString
x=6
return A.d($.azV().acB(d,A.z(y.N,y.z)),$async$wS)
case 6:t=v.a=g
s=u.Hz(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.d(t.Yy(0,p,u),$async$wS)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.F)(s),++q
x=7
break
case 9:x=11
return A.d(v.Dp(),$async$wS)
case 11:t.e=new B.b3m(v)
t.Q=new B.b3n(v)
t.d=new B.b3o(v)
return A.i(null,w)}})
return A.j($async$wS,w)},
aWS(d){var x,w,v,u=this
u.c=d
x=d.q4(0)
w=x.length!==0?C.b.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBl(0,d)
u.Ix()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBl(0,d)
v=u.r
if(v!=null)v.$0()}}},
Ix(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Ix=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.S_(0)
if(m==null)m=C.a7
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.d(B.aWb(n,s),$async$Ix)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ac(l)
A.qx().$1("Appel : volume distant impossible : "+A.aEl(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.F)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ix,w)},
Dp(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Dp=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cIe(o)
m=B.cId(o)
B.cIc(o)
r=new B.aZf(m)
q=r.d
if(q==null||J.aw(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.d(i.HQ(r),$async$Dp)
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
F_(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F_=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.ZU(0),$async$F_)
case 3:t=e
x=4
return A.d(s.HO(0,t),$async$F_)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F_,w)},
F0(d){return this.btP(d)},
btP(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$F0=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.d(s.HR(0,new B.Ef(d.h(0,"sdp"),d.h(0,"type"))),$async$F0)
case 3:x=4
return A.d(s.ZR(0),$async$F0)
case 4:t=f
x=5
return A.d(s.HO(0,t),$async$F0)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$F0,w)},
YJ(d){return this.bpq(d)},
bpq(d){var x=0,w=A.k(y.H),v=this,u
var $async$YJ=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.d(u.HR(0,new B.Ef(d.h(0,"sdp"),d.h(0,"type"))),$async$YJ)
case 2:return A.i(null,w)}})
return A.j($async$YJ,w)},
YB(d){return this.bp6(d)},
bp6(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$YB=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.d(t.Ys(new B.Kt(A.aj(d.h(0,"candidate")),A.aj(d.h(0,"sdpMid")),A.ec(d.h(0,"sdpMLineIndex")))),$async$YB)
case 3:case 1:return A.i(v,w)}})
return A.j($async$YB,w)},
a4Z(d){return this.aGi(d)},
aGi(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a4Z=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.S_(0)
if(r==null)r=C.a7
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.F)(r),++s)r[s].slH(0,t)
return A.i(null,w)}})
return A.j($async$a4Z,w)},
HM(d){return this.aG7(d)},
aG7(d){var x=0,w=A.k(y.H),v=this
var $async$HM=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.d(B.ae2(d),$async$HM)
case 2:v.CW=d
x=3
return A.d(v.Ix(),$async$HM)
case 3:return A.i(null,w)}})
return A.j($async$HM,w)},
Sv(d){return this.aFZ(d)},
aFZ(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$Sv=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.q4(0)
if(s==null)s=C.a7
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.F)(s),++t)s[t].slH(0,d)
return A.i(null,w)}})
return A.j($async$Sv,w)},
YS(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$YS=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.q4(0)
if(s==null)s=D.Hr
if(s.length===0){x=1
break}x=3
return A.d(B.ceK(C.b.gP(s)),$async$YS)
case 3:case 1:return A.i(v,w)}})
return A.j($async$YS,w)},
qM(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$qM=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.q4(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.azV()
m=y.N
l=y.S
x=7
return A.d(new B.Tq().B8(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$qM)
case 7:r=a2
q=J.ck7(r)
if(J.aw(q)===0){v=!1
x=1
break}p=J.f7(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dM(null,y.H)}x=8
return A.d(y.x.b(m)?m:A.cX(m,y.H),$async$qM)
case 8:s.d.sBl(0,s.b)
m=s.b
m.toString
x=9
return A.d(J.cA9(e,p,m),$async$qM)
case 9:o=a2
s.as=o
x=10
return A.d(s.Dp(),$async$qM)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.ck6(m)
if(m==null)m=C.a7
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a7D(n)
if(!i.b(g)){f=new A.aJ($.aN,j)
f.a=8
f.c=g
g=f}x=18
return A.d(g,$async$qM)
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
return A.j($async$qM,w)},
El(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$El=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.d(s.qM(),$async$El)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.d(s.F_(),$async$El)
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
break}if(A.cj()===C.b2){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.azV()
x=7
return A.d(new B.Tq().Hm(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$AA)
case 7:q=a3
p=J.ck7(q)
if(J.aw(p)===0){v=!1
x=1
break}o=J.f7(p)
l=s.b
k=l==null?null:l.q4(0)
n=k==null?D.Hr:k
s.ax=J.aw(n)!==0?J.f7(n):null
x=8
return A.d(r.a3j(o),$async$AA)
case 8:s.at=q
s.ay=!0
s.d.sBl(0,q)
x=9
return A.d(s.Dp(),$async$AA)
case 9:o.c=new B.b3l(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.ck6(l)
if(l==null)l=C.a7
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a7D(m)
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
return A.d(r.a3j(q),$async$Er)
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
o=o==null?null:o.Hz(0)
if(o==null)o=C.a7
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a7D(p)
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
case 16:case 11:o.length===m||(0,A.F)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.sBl(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Er,w)},
SS(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$SS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aX
x=1
break}u=4
x=7
return A.d(J.cAy(o),$async$SS)
case 7:r=e
q=B.cWL(r,s.Q)
s.Q=q
A.qx().$1("Appel : statistiques : "+B.cuu(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aX
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$SS,w)},
hw(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hw=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Hz(0)
if(p==null)p=C.a7
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a7D(r)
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
case 9:case 4:p.length===o||(0,A.F)(p),++l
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
p=p==null?null:p.Hz(0)
if(p==null)p=C.a7
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a7D(q)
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
case 27:case 22:p.length===o||(0,A.F)(p),++l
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
B.a9h.prototype={
gbrR(){return this.b!=null&&!this.e},
ZH(d,e){return this.brS(d,e)},
brS(d,e){var x=0,w=A.k(y.H),v=this
var $async$ZH=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.d(v.Iv(),$async$ZH)
case 2:return A.i(null,w)}})
return A.j($async$ZH,w)},
Iv(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$Iv=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.aw(r)===0){x=1
break}u=4
q=B.cAZ(B.cdO(A.cv(r,0,null),null))
s.b=q
x=7
return A.d(q.f.a,$async$Iv)
case 7:s.f=0
p=s.y
if(p!=null&&J.aw(p)!==0)try{o=y.N
q.gkJ().a.E(0,C.ae.f9(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d7(o,A.x(o).i("d7<1>")).bt(s.gbfx(),!0,s.gbdy(),new B.aFk(s))
u=2
x=6
break
case 4:u=3
m=t
s.a9j()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Iv,w)},
bfy(d){var x,w,v,u
try{x=C.ae.d6(0,J.n(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.cfO(w))}catch(u){}},
a9j(){var x,w=this,v=w.c
if(v!=null)v.Z(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aLA[v]
w.f=v+1
v=w.d
if(v!=null)v.Z(0)
w.d=A.dk(A.cH(0,0,0,x),new B.aFl(w))},
Ol(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Ol=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Z(0)
s=t.c
s=s==null?null:s.Z(0)
x=2
return A.d(y.x.b(s)?s:A.cX(s,y.H),$async$Ol)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkJ().am(0)
x=7
return A.d(y._.b(s)?s:A.cX(s,y.z),$async$Ol)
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
return A.j($async$Ol,w)}}
B.ade.prototype={
ue(d){return this.bAW(d)},
bAW(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$ue=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.d((r==null?t.a=A.PB():r).aT(0),$async$ue)
case 6:r=t.a
r.toString
x=7
return A.d(r.xo(A.wG(A.cv("asset:///"+d,0,null),null,null),null,!0),$async$ue)
case 7:x=8
return A.d(t.a.jB(C.MV),$async$ue)
case 8:x=9
return A.d(t.a.iS(1),$async$ue)
case 9:x=10
return A.d(t.a.ek(0),$async$ue)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ac(p)
A.qx().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$ue,w)},
d4(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$d4=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aT(0)
x=6
return A.d(y.x.b(s)?s:A.cX(s,y.H),$async$d4)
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
return A.j($async$d4,w)},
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
B.aZ4.prototype={
acB(d,e){return this.btp(d,e)},
btp(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$acB=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.hT(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.c7(t)))
t=J.n(s)
v=B.cIb(C.di.gnu().bu(new A.fu(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$acB,w)}}
B.pD.prototype={
S_(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fT(w,new B.aUj(x))
return x},
q4(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
J.fT(w,new B.aUk(x))
return x},
Hz(d){var x=A.G(this.S_(0),!0,y.G)
C.b.t(x,this.q4(0))
return x}}
B.adJ.prototype={
aNQ(d){var x=this,w=x.d
w.addEventListener("ended",A.c4(new B.aUg(x)))
w.addEventListener("mute",A.c4(new B.aUh(x)))
w.addEventListener("unmute",A.c4(new B.aUi(x)))},
slH(d,e){this.d.enabled=e},
YK(d,e){return this.bpt(0,e)},
bpt(d,e){var x=0,w=A.k(y.H),v=this
var $async$YK=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.d(A.dH(v.d.applyConstraints(y.m.a(A.c7(e))),y.X),$async$YK)
case 2:return A.i(null,w)}})
return A.j($async$YK,w)},
aT(d){var x=0,w=A.k(y.H),v=this
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aT,w)}}
B.Tq.prototype={
B8(d,e){return this.aF9(0,e)},
aF9(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$B8=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cV3())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.hf(e.h(0,"video"),"facingMode")
e.cd(0,"video",new B.aU5())
e.cd(0,"audio",new B.aU6())}catch(a0){A.qw("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fb(e.h(0,"audio"),i,i).ae(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fT(s,new B.aU7(r))
J.hf(e.h(0,"audio"),"optional")
J.nE(e.h(0,"audio"),r)}}catch(a0){q=A.ac(a0)
p=A.by(a0)
A.qw("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.c7(e)
x=10
return A.d(A.dH(o.getUserMedia(h.a(n)),h),$async$B8)
case 10:m=a2
i=m
h=i.id
v=new B.pD(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.d(A.dH(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$B8)
case 11:l=a2
h=l
g=h.id
v=new B.pD(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ac(f)
i=J.n(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$B8,w)},
Hm(d){return this.aEy(d)},
aEy(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Hm=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.c7(d)
n=y.m
x=10
return A.d(A.dH(s.getDisplayMedia(n.a(r)),n),$async$Hm)
case 10:q=f
n=q
m=n.id
v=new B.pD(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.c7(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.d(A.dH(n.getUserMedia({video:m,audio:l}),y.m),$async$Hm)
case 11:p=f
l=p
m=l.id
v=new B.pD(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ac(j)
n=J.n(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Hm,w)}}
B.afK.prototype={
aO_(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c4(new B.aZ6(x)))
w.addEventListener("icecandidate",A.c4(new B.aZ7(x)))
w.addEventListener("iceconnectionstatechange",A.c4(new B.aZ8(x)))
w.onicegatheringstatechange=A.c4(new B.aZ9(x))
w.addEventListener("signalingstatechange",A.c4(new B.aZa(x)))
if(!$.ciE())w.addEventListener("connectionstatechange",A.c4(new B.aZb(x)))
w.addEventListener("negotiationneeded",A.c4(new B.aZc(x)))
w.addEventListener("track",A.c4(new B.aZd(x)))},
ZU(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$ZU=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dH(s.createOffer(y.m.a(A.c7(A.z(y.N,y.z)))),y.A),$async$ZU)
case 3:t=f
v=new B.Ef(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ZU,w)},
ZR(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$ZR=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.d(A.dH(s.createAnswer(y.m.a(A.c7(A.z(y.N,y.z)))),y.A),$async$ZR)
case 3:t=f
v=new B.Ef(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ZR,w)},
HO(d,e){return this.aGc(0,e)},
aGc(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HO=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dH(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$HO)
case 2:return A.i(null,w)}})
return A.j($async$HO,w)},
HR(d,e){return this.aGs(0,e)},
aGs(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$HR=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.d(A.dH(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$HR)
case 2:return A.i(null,w)}})
return A.j($async$HR,w)},
Ys(d){return this.boF(d)},
boF(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$Ys=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.d(A.dH(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$Ys)
case 2:return A.i(null,w)}})
return A.j($async$Ys,w)},
Sb(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Sb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.d(A.dH(r.getStats(),y.m),$async$Sb)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a6Q(new B.aZe(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Sb,w)},
am(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$am=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dM(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$am,w)},
Yy(d,e,f){return this.bp1(0,e,f)},
bp1(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$Yy=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.afM(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Yy,w)}}
B.afM.prototype={
a3j(d){return this.bGd(d)},
bGd(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a3j=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ac(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.n(t))}else throw q}return A.i(null,w)}})
return A.j($async$a3j,w)},
HQ(d){return this.aGk(d)},
aGk(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$HQ=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.Y(o).i("a9<1,at<o,@>>")
n=A.c7(A.G(new A.a9(o,new B.aZj(),n),!0,n.i("aC.E")))
o=n==null?A.c7([]):n
r.encodings=y.r.a(o)
x=7
return A.d(A.dH(p.setParameters(r),y.X),$async$HQ)
case 7:x=8
return A.d(A.dM(!0,y.y),$async$HQ)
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
throw A.m("Unable to RTCRtpSender::setParameters: "+J.n(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$HQ,w)}}
B.cfF.prototype={
aT(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aT=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ac(r)
if(y.L.b(s)){u=s
s=u
J.n(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aT,w)}}
B.VC.prototype={
saAR(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.FO()
if(x!=null)x.style.objectFit=e},
auy(){var x=this,w=x.FO(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.axx(u,x.z!=null,0,t))},
sBl(d,e){var x,w,v,u,t=this
if(e==null){x=t.FO()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.q4(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ad(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.x.addTrack(w)}}if(e.S_(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ad(y.l.b(x)?x:new A.df(x,A.Y(x).i("df<1,aH>")))
for(;x.u();){w=x.gG(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aYQ()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.FO()
if(u!=null){u.srcObject=t.x
x=t.FO()
x.toString
t.ajN(x)}t.sn(0,t.a.bsn(t.z!=null))},
aYQ(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
FO(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$m=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.F)(t),++r)t[r].Z(0)
q=u.FO()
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
while(true)switch(x){case 0:$.OX()
$.tz().wX("RTCVideoRenderer-"+v.Q,new B.aZp(v),!0)
return A.i(null,w)}})
return A.j($async$iF,w)},
ajN(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.VE.prototype={
R(){return new B.VF()}}
B.VF.prototype={
X(){var x,w,v=this
v.a_()
v.a.c.ab(0,v.gb9n())
x=v.a
w=x.c
w.as=x.e
w.saAR(0,x.d===D.x1?"contain":"cover")},
b9o(){if(this.c!=null)this.l(new B.aZq())},
m(){if(this.c!=null)this.a6()},
aY(d){var x,w
this.ba(d)
A.dk(A.cH(0,0,10,0),new B.aZs(this))
x=this.a
w=x.c
w.saAR(0,x.d===D.x1?"contain":"cover")},
v(d){return new A.iW(new B.aZr(this),null)}}
B.abU.prototype={
aNw(d,e,f,g){var x=this,w=$.aN
x.a!==$&&A.aQ()
x.a=new B.a0I(d,x,new A.bn(new A.aJ(w,y.c),y.u),e)
if(f.a.gj3())f.a=new B.Xk(g.i("@<0>").aV(g).i("Xk<1,2>")).ib(f.a)
w=A.ie(null,new B.aNg(f,x),null,!0,g)
x.b!==$&&A.aQ()
x.b=w},
aqt(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Z(0)
w=this.b
w===$&&A.e()
w.am(0)}}
B.a0I.prototype={
E(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
e6(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.b0K(d,e)},
hk(d){return this.e6(d,null)},
b0K(d,e){var x=this
if(x.w){x.a.a.e6(d,e)
return}x.c.kl(d,e)
x.aqu()
x.b.aqt()
x.a.a.am(0).hm(new B.bmb())},
am(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.aqt()
x.c.d9(0,x.a.a.am(0))}return x.c.a},
aqu(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.ds(0)
return},
$ieE:1}
B.aij.prototype={}
B.aik.prototype={}
B.AX.prototype={
al9(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Hv(d,e))
x.am(0)},
ahx(d){var x
if((this.b.b&4)!==0)throw A.m(B.cgi())
x=A.c7(d)
x.toString
this.a.send(x)},
zq(d,e,f){return this.bru(0,e,f)},
bru(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$zq=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cgi())
u.am(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$zq,w)},
$icgh:1}
B.vI.prototype={}
B.LE.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.LE&&e.a===this.a},
gH(d){return C.c.gH(this.a)}}
B.H6.prototype={
p(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.H6&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.ht(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Hv.prototype={
p(d,e){if(e==null)return!1
return e instanceof B.Hv&&e.a===this.a&&e.b===this.b},
gH(d){return A.ht([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Mb.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibD:1}
B.Ma.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aAy.prototype={
gkJ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.awO(w,x)}return v},
aNg(d){d.iM(0,new B.aAC(this),new B.aAD(this),y.a)}}
B.awO.prototype={
am(d){var x=this.b
x.e=x.d=null
return this.aIs(0)}}
B.ajT.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibD:1}
B.yP.prototype={
K(){return"RTCSignalingState."+this.b}}
B.Vy.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.yN.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.ot.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.afN.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.yO.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aZ3.prototype={}
B.Tr.prototype={}
B.Ju.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aU3.prototype={}
B.Kt.prototype={}
B.Vz.prototype={}
B.cfE.prototype={}
B.afL.prototype={}
B.Ku.prototype={}
B.Ks.prototype={}
B.aZf.prototype={}
B.VA.prototype={}
B.aZk.prototype={}
B.Ef.prototype={}
B.XJ.prototype={}
B.VB.prototype={}
B.VD.prototype={
axx(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.VD(x,w,v)},
bsn(d){return this.axx(null,d,null,null)},
k(d){var x=this
return A.af(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aB<~>()","~()","~(Lc)","bT(Kt)","bT(VB)","bT(ot)","~(@)","pD(@)","Ks(aH)","at<o,@>(Ku)","bT(cgh)","~(vI)"])
B.b4D.prototype={
$0(){return J.cAc(this.a.bg())},
$S:1}
B.b4E.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ac(v)
if(y.i.b(u)){x=u
w=A.by(v)
this.b.e6(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.ca1.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ae.f9(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.ca0.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aC2.prototype={
$1(d){if(d==null)return null
return A.bP(J.n(d))},
$S:120}
B.bix.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.biw())},
$S:0}
B.biw.prototype={
$0(){},
$S:0}
B.bil.prototype={
$1(d){this.a.y3("candidat_ice",d,!1)},
$S:158}
B.bim.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bik(x))},
$S:0}
B.bik.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bin.prototype={
$0(){this.a.mp(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bio.prototype={
$0(){},
$S:0}
B.bip.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bij(x,w))},
$S:34}
B.bij.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).ep(this.b)},
$S:0}
B.biq.prototype={
$1(d){},
$S:227}
B.bir.prototype={
$1(d){this.a.y9()},
$S:34}
B.bhY.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.y3("annule",C.aX,!1)
x.mp(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bi0.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bi1.prototype={
$1(d){this.a.y3("candidat_ice",d,!1)},
$S:158}
B.bi2.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.bi_(x))},
$S:0}
B.bi_.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bi3.prototype={
$0(){this.a.mp(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bi4.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bi5.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.l(new B.bhZ(x,w))},
$S:34}
B.bhZ.prototype={
$0(){return this.a.cx=new A.aK(Date.now(),0,!1).ep(this.b)},
$S:0}
B.bi6.prototype={
$1(d){},
$S:227}
B.bi7.prototype={
$1(d){this.a.y9()},
$S:34}
B.bit.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.WV()},
$S:39}
B.biu.prototype={
$1(d){this.a.mp(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bhX.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bih.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bii.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bie.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aK(Date.now(),0,!1)
x.cx=C.W},
$S:0}
B.bif.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.big.prototype={
$1(d){var x=this.a.c
if(x!=null)A.N(x,!1).bH()},
$S:8}
B.bis.prototype={
$1(d){return A.z(y.N,y.z)},
$S:246}
B.bhT.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bhQ.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bhR.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bhS.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bhW.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bhP.prototype={
$1(d){var x=null,w=A.c(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.eF,x,x,x),v=this.a,u=A.cW(A.c(v,x,x,x,x,x,C.eF,x,x,x),x,C.u,x,x,x,C.F)
return A.bx(A.a([A.aI(!1,A.c(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bhN(d),x,x),A.aI(!1,A.c(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.o,x,x,x,x,new B.bhO(v,d),x,x)],y.p),D.t9,u,x,w)},
$S:5}
B.bhN.prototype={
$0(){return A.N(this.a,!1).bH()},
$S:0}
B.bhO.prototype={
$0(){var x,w,v=null
A.x_(new A.qP(this.a))
x=this.b
A.N(x,!1).bH()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.F(A.L(v,v,v,v,v,C.j,v,A.c(w,v,v,v,v,v,v,v,v,v),v,C.p,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bhU.prototype={
$0(){},
$S:0}
B.bhV.prototype={
$0(){},
$S:0}
B.bi9.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bH()
x.IE()},
$S:0}
B.bia.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bH()
x.IH()},
$S:0}
B.bib.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).bH()
x.Ih()},
$S:0}
B.bic.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.N(w,!1).Q1().bn(0,new B.bi8(x),y.H)},
$S:0}
B.bi8.prototype={
$1(d){return this.a.as_()},
$S:9}
B.bid.prototype={
$1(d){return A.fh(!0,A.C(this.a,C.n,C.i,C.I),C.Q,!0)},
$S:93}
B.biv.prototype={
$2(d,e){if(!d)this.a.Lt()},
$S:245}
B.bWd.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cqs(A.V(u,u,C.l,u,u,new A.a3(u,u,A.bq(C.t.aO(t*(1-s)),C.y,3),u,u,u,C.aO),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.V(u,u,C.l,u,u,new A.a3(u,u,A.bq(C.t,C.y,2),u,u,u,C.aO),u,w,u,u,u,u,u,w)
e.toString
return A.er(C.Y,A.a([s,w,e],y.p),C.j,C.bf,u)},
$S:1197}
B.cau.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aD(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1198}
B.b3m.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b3n.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gP(x):null
if(w!=null)this.a.aWS(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b3o.prototype={
$1(d){var x
if(d===D.RR){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b3l.prototype={
$0(){var x=this.a
if(x.ay){x.Er()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aFk.prototype={
$1(d){return this.a.a9j()},
$S:24}
B.aFl.prototype={
$0(){var x=this.a
if(!x.e)x.Iv()},
$S:0}
B.cba.prototype={
$1(d){return d.length!==0},
$S:7}
B.aUj.prototype={
$1(d){return this.a.push(B.cf7(d))},
$S:24}
B.aUk.prototype={
$1(d){return this.a.push(B.cf7(d))},
$S:24}
B.aUg.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aUh.prototype={
$1(d){},
$S:28}
B.aUi.prototype={
$1(d){},
$S:28}
B.aU5.prototype={
$0(){return!1},
$S:37}
B.aU6.prototype={
$0(){return!1},
$S:37}
B.aU7.prototype={
$1(d){J.fT(d,new B.aU4(this.a))},
$S:158}
B.aU4.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:49}
B.aZ6.prototype={
$1(d){},
$S:28}
B.aZ7.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Kt(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.aZ8.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.cUz(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.ciE())switch(w.cx.a){case 0:w.cy=D.RW
break
case 1:w.cy=D.RX
break
case 3:w.cy=D.RY
break
case 5:w.cy=D.RU
break
case 6:w.cy=D.RV
break
case 7:w.cy=D.x_
break
default:break}},
$S:33}
B.aZ9.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.cUA(w.iceGatheringState)},
$S:33}
B.aZa.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cX3(w.signalingState)},
$S:33}
B.aZb.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cWu(w.connectionState)},
$S:33}
B.aZc.prototype={
$1(d){},
$S:33}
B.aZd.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cf7(d.track)
w=d.streams
w=y.l.b(w)?w:new A.df(w,A.Y(w).i("df<1,aH>"))
v=J.cw(w,new B.aZ5(v),y.h)
u.$1(new B.VB(A.G(v,!0,v.$ti.i("aC.E")),x))}},
$S:28}
B.aZ5.prototype={
$1(d){return new B.pD(d,d.id,this.a.as)},
$S:z+7}
B.aZe.prototype={
$2(d,e){var x,w,v=y.M.a(A.Gv(d)),u=A.z(y.N,y.z)
for(x=v.gdt(v),x=x.ga2(x);x.u();){w=x.gG(x)
u.j(0,J.n(w.a),w.b)}this.a.push(new B.XJ(d.id,d.type,u))},
$S:1199}
B.aZi.prototype={
$1(d){var x,w="id",v=y.f.a(A.Gv(d)),u=J.dq(v)
if(u.ae(v,w))u.j(v,w,C.e.C(A.im(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Ks(x)},
$S:z+8}
B.aZh.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Gv(d.rid),k=d.active,j=d.maxBitrate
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
k=B.cvF(p.h(0,"priority"))
l=k==null?D.x0:k
this.a.push(new B.Ku(q,r,s,u,t,v,w,x,j,l,B.cvF(p.h(0,"networkPriority"))))},
$S:24}
B.aZg.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bv(v)
u=d.parameters
u=u==null?s:A.Gv(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.afL())},
$S:24}
B.aZj.prototype={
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
x=$.czR()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cbi.prototype={
$1(d){return J.i3(self.window.navigator.userAgent,A.bU(d,!1,!1))},
$S:7}
B.aZp.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.F)(w),++u)w[u].Z(0)
C.b.a9(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.ajN(t)
v=y.bU.c
w.push(A.i_(t,"canplay",new B.aZl(x),!1,v))
w.push(A.i_(t,"resize",new B.aZm(x),!1,v))
w.push(A.i_(t,"error",new B.aZn(t),!1,v))
w.push(A.i_(t,"ended",new B.aZo(),!1,v))
return t},
$S:163}
B.aZl.prototype={
$1(d){this.a.auy()},
$S:24}
B.aZm.prototype={
$1(d){this.a.auy()},
$S:24}
B.aZn.prototype={
$1(d){var x,w,v=this.a.error
A.qw("RTCVideoRenderer: videoElement.onError, "+J.n(v))
v.toString
x=C.MZ.h(0,A.aA(v,"code"))
x.toString
w=!J.r(A.aA(v,"message"),"")?A.aA(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.on(x,C.MY.h(0,A.aA(v,"code")),w,null))},
$S:23}
B.aZo.prototype={
$1(d){},
$S:24}
B.aZq.prototype={
$0(){},
$S:0}
B.aZs.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aZr.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aO7("RTCVideoRenderer-"+w.Q)
else w=A.V(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bt(A.V(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1200}
B.aNg.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iq(w.glA(w),new B.aNf(v),w.gtF())},
$S:0}
B.aNf.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aqu()
x=x.b
x===$&&A.e()
x.am(0)},
$S:0}
B.bmb.prototype={
$1(d){},
$S:25}
B.aEe.prototype={
$1(d){this.a.d9(0,this.b)},
$S:28}
B.aEf.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i2(new B.Mb("Failed to connect WebSocket"))
else this.b.al9(1006,"error")},
$S:28}
B.aEg.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cL("data")
if(typeof x==="string")w.b=new B.LE(A.bH(x))
else if(typeof x==="object"&&A.cnu(y.m.a(x),"ArrayBuffer"))w.b=new B.H6(A.JE(y.R.a(x),0,null))
else throw A.m(A.aq("unexpected message type: "+J.aM(x).k(0)))
v.E(0,w.bg())},
$S:23}
B.aEh.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d9(0,this.b)
this.b.al9(d.code,d.reason)},
$S:28}
B.aAC.prototype={
$1(d){var x=d.b,w=this.a
new A.d7(x,A.x(x).i("d7<1>")).de(new B.aAz(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d7(x,A.x(x).i("d7<1>")).bBh(new B.aAA(d),new B.aAB(w,d))
w.f.ds(0)},
$S:z+10}
B.aAz.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.LE
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.H6
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.Hv){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.am(0)}}},
$S:z+11}
B.aAA.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cgi())
s=A.c7(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.ahx(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.ahx(new Uint8Array(A.bC(u)))
break $label1$1}t=A.b4("Cannot send "+J.aM(d).k(0))
throw A.m(t)}}catch(r){if(!(A.ac(r) instanceof B.Ma))throw r}},
$S:18}
B.aAB.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.d(t.b.zq(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ac(q) instanceof B.Ma))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.aAD.prototype={
$1(d){var x,w=d instanceof A.Yw?d:new B.ajT(J.n(d)),v=this.a
v.f.i2(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hk(w)
v=v.a
v===$&&A.e()
v.am(0)},
$S:33};(function aliases(){var x=B.I6.prototype
x.aIs=x.am
x=B.a6s.prototype
x.aMq=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a_Z.prototype,"gaup","auq",2)
w(v,"garD","Lt",0)
w(v,"garZ","as_",1)
w(v,"gak6","TB",0)
w(v,"gak5","TA",0)
w(v,"gak3","BY",0)
w(v,"gak4","IE",0)
w(v,"gak8","TC",0)
w(v,"gaqE","baQ",1)
x(v=B.a9h.prototype,"gbfx","bfy",6)
w(v,"gbdy","a9j",1)
w(B.VC.prototype,"gdG","m",0)
w(B.VF.prototype,"gb9n","b9o",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ae,[B.I6,B.aC0,B.Lc,B.a9B,B.b3k,B.a9h,B.ade,B.aZ3,B.Tr,B.Ju,B.aU3,B.Vz,B.VA,B.aZk,B.aik,B.a0I,B.aij,B.AX,B.vI,B.Mb,B.ajT,B.Kt,B.cfE,B.afL,B.Ku,B.Ks,B.aZf,B.Ef,B.XJ,B.VB,B.VD])
v(B.Xk,A.h9)
w(A.B7,[B.b4D,B.ca0,B.bix,B.biw,B.bim,B.bik,B.bin,B.bio,B.bij,B.bhY,B.bi0,B.bi2,B.bi_,B.bi3,B.bi4,B.bhZ,B.bhX,B.bih,B.bii,B.bie,B.bif,B.bhT,B.bhQ,B.bhR,B.bhS,B.bhW,B.bhN,B.bhO,B.bhU,B.bhV,B.bi9,B.bia,B.bib,B.bic,B.b3l,B.aFl,B.aU5,B.aU6,B.aZq,B.aZs,B.aNg,B.aNf,B.aAB])
w(A.qQ,[B.b4E,B.ca1,B.aC2,B.bil,B.bip,B.biq,B.bir,B.bi1,B.bi5,B.bi6,B.bi7,B.bit,B.biu,B.big,B.bis,B.bhP,B.bi8,B.bid,B.cau,B.b3m,B.b3n,B.b3o,B.aFk,B.cba,B.aUj,B.aUk,B.aUg,B.aUh,B.aUi,B.aU7,B.aZ6,B.aZ7,B.aZ8,B.aZ9,B.aZa,B.aZb,B.aZc,B.aZd,B.aZ5,B.aZi,B.aZh,B.aZg,B.aZj,B.cbi,B.aZp,B.aZl,B.aZm,B.aZn,B.aZo,B.bmb,B.aEe,B.aEf,B.aEg,B.aEh,B.aAC,B.aAz,B.aAA,B.aAD])
w(A.Z,[B.xf,B.NF,B.VE])
w(A.a2,[B.a_Z,B.a6s,B.VF])
w(A.Qr,[B.biv,B.bWd,B.aU4,B.aZe,B.aZr])
w(A.a_,[B.amk,B.ZK,B.zP])
v(B.aru,B.a6s)
v(B.aZ4,B.aZ3)
v(B.pD,B.Tr)
v(B.adJ,B.Ju)
v(B.Tq,B.aU3)
v(B.afK,B.Vz)
v(B.afM,B.VA)
v(B.cfF,B.aZk)
v(B.VC,A.dJ)
w(B.aik,[B.abU,B.aAy])
w(B.vI,[B.LE,B.H6,B.Hv])
v(B.Ma,B.Mb)
v(B.awO,B.I6)
w(A.ao2,[B.yP,B.Vy,B.yN,B.ot,B.afN,B.yO])
x(B.a6s,A.eA)})()
A.awr(b.typeUniverse,JSON.parse('{"I6":{"eE":["1"]},"Xk":{"h9":["1","2"],"h9.S":"1","h9.T":"2"},"NF":{"Z":[],"p":[]},"xf":{"Z":[],"p":[]},"a_Z":{"a2":["xf"]},"amk":{"a_":[],"p":[]},"ZK":{"a_":[],"p":[]},"zP":{"a_":[],"p":[]},"aru":{"a2":["NF"]},"pD":{"Tr":[]},"adJ":{"Ju":[]},"afK":{"Vz":[]},"afM":{"VA":[]},"VC":{"dJ":["VD"],"b_":[]},"VE":{"Z":[],"p":[]},"VF":{"a2":["VE"]},"a0I":{"eE":["1"]},"AX":{"cgh":[]},"LE":{"vI":[]},"H6":{"vI":[]},"Hv":{"vI":[]},"Mb":{"bD":[]},"Ma":{"bD":[]},"awO":{"eE":["@"]},"ajT":{"bD":[]}}'))
A.cs0(b.typeUniverse,JSON.parse('{"I6":1,"a0I":1,"aik":1}'))
var y=(function rtii(){var x=A.ay
return{b:x("AX"),L:x("bD"),_:x("aB<@>"),x:x("aB<~>"),T:x("A<at<o,R>>"),t:x("A<at<o,@>>"),Q:x("A<Ju>"),B:x("A<afL>"),O:x("A<Ku>"),o:x("A<XJ>"),d:x("A<jV<@>>"),s:x("A<o>"),p:x("A<p>"),r:x("A<ae?>"),m:x("aH"),M:x("T6<ae?,ae?>"),l:x("I<aH>"),F:x("I<at<o,@>>"),J:x("I<XJ>"),j:x("I<@>"),I:x("I<w>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("Tr"),G:x("Ju"),h:x("pD"),R:x("rm"),a:x("bT"),K:x("ae"),W:x("Ks"),Y:x("Vz"),e:x("VA"),v:x("Ef"),Z:x("aij<ae?>"),N:x("o"),i:x("t1"),k:x("fS"),D:x("vI"),U:x("ag<o>"),g:x("dl<Lc>"),n:x("dl<~>"),V:x("bn<AX>"),u:x("bn<@>"),w:x("bn<~>"),bU:x("a05<aH>"),C:x("ql<aH>"),cF:x("aJ<AX>"),c:x("aJ<@>"),d4:x("aJ<~>"),q:x("G6"),y:x("R"),z:x("@"),S:x("w"),A:x("aH?"),cO:x("at<o,@>?"),X:x("ae?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.t9=new A.P(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.q)
D.ah4=new B.a9B(C.c8)
D.akN=new A.S(8,20,8,20)
D.aqy=new A.dK(1,C.aV,C.xT,null)
D.E1=new A.aa(57639,"MaterialIcons",null,!1)
D.atH=new A.aa(58337,"MaterialIcons",null,!1)
D.atI=new A.aa(58341,"MaterialIcons",null,!1)
D.atP=new A.aa(58721,"MaterialIcons",null,!0)
D.atU=new A.aa(58888,"MaterialIcons",null,!1)
D.atV=new A.aa(59048,"MaterialIcons",null,!1)
D.atW=new A.aa(59049,"MaterialIcons",null,!1)
D.awr=new A.ap(C.uy,null,C.f,null,null)
D.awq=new A.ap(C.uy,28,C.f,null,null)
D.au0=new A.aa(61044,"MaterialIcons",null,!1)
D.awJ=new A.ap(D.au0,null,C.f,null,null)
D.Ed=new A.aa(58923,"MaterialIcons",null,!1)
D.awM=new A.ap(D.Ed,null,C.f,null,null)
D.awL=new A.ap(D.Ed,20,C.f,null,null)
D.aLA=A.a(x([1,2,4,8,16]),A.ay("A<w>"))
D.Hr=A.a(x([]),y.Q)
D.No=new A.fQ("FlutterWebRTC.Method",C.bv,null)
D.b8o=new B.ot(0,"RTCIceConnectionStateNew")
D.b8p=new B.ot(1,"RTCIceConnectionStateChecking")
D.b8q=new B.ot(2,"RTCIceConnectionStateCompleted")
D.b8r=new B.ot(3,"RTCIceConnectionStateConnected")
D.b8s=new B.ot(4,"RTCIceConnectionStateCount")
D.RR=new B.ot(5,"RTCIceConnectionStateFailed")
D.b8t=new B.ot(6,"RTCIceConnectionStateDisconnected")
D.RS=new B.ot(7,"RTCIceConnectionStateClosed")
D.RT=new B.Vy(0,"RTCIceGatheringStateNew")
D.b8u=new B.Vy(1,"RTCIceGatheringStateGathering")
D.b8v=new B.Vy(2,"RTCIceGatheringStateComplete")
D.x_=new B.yN(0,"RTCPeerConnectionStateClosed")
D.RU=new B.yN(1,"RTCPeerConnectionStateFailed")
D.RV=new B.yN(2,"RTCPeerConnectionStateDisconnected")
D.RW=new B.yN(3,"RTCPeerConnectionStateNew")
D.RX=new B.yN(4,"RTCPeerConnectionStateConnecting")
D.RY=new B.yN(5,"RTCPeerConnectionStateConnected")
D.RZ=new B.yO(0,"veryLow")
D.x0=new B.yO(1,"low")
D.S_=new B.yO(2,"medium")
D.S0=new B.yO(3,"high")
D.b8w=new B.yP(0,"RTCSignalingStateStable")
D.b8x=new B.yP(1,"RTCSignalingStateHaveLocalOffer")
D.b8y=new B.yP(2,"RTCSignalingStateHaveRemoteOffer")
D.b8z=new B.yP(3,"RTCSignalingStateHaveLocalPrAnswer")
D.b8A=new B.yP(4,"RTCSignalingStateHaveRemotePrAnswer")
D.S1=new B.yP(5,"RTCSignalingStateClosed")
D.b8B=new B.VD(0,0,0)
D.x1=new B.afN(0,"RTCVideoViewObjectFitContain")
D.S2=new B.afN(1,"RTCVideoViewObjectFitCover")
D.yn=new A.y(!0,C.aU,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bhj=new A.y(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.chs=null
$.cqW=!1
$.cp5=1
$.cXt=A.X(["very-low",D.RZ,"low",D.x0,"medium",D.S_,"high",D.S0],y.N,A.ay("yO"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d0j","azV",()=>new B.aZ4())
x($,"cZm","ciE",()=>C.c.q(A.aA(A.aA(A.aA(A.cii(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"d5u","czR",()=>A.X([D.RZ,"very-low",D.x0,"low",D.S_,"medium",D.S0,"high"],A.ay("yO"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"LZcMzCPwmGkWgYqTkvdfPaVTLO0=");