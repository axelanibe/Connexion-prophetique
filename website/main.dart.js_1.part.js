((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={G6:function G6(){},Um:function Um(d){this.$ti=d},aYw:function aYw(d){this.a=d},aYx:function aYx(d,e){this.a=d
this.b=e},
cc_(d){var x
B.bTN()
if(d.length===0)return
x=A.bW(new B.bUr(d))
self.window.addEventListener("beforeunload",x)
$.c0c=new B.bUq(x)},
bTN(){var x=$.c0c
if(x!=null)x.$0()
$.c0c=null},
bUr:function bUr(d){this.a=d},
bUq:function bUq(d){this.a=d},
awx(d){var x,w,v=new B.awy(),u=J.O(d),t=u.h(d,"id")
t=J.l(t==null?"":t)
x=u.h(d,"conversation_id")
J.l(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.l(x==null?"":x)
w=u.h(d,"appelant_nom")
J.l(w==null?"":w)
A.az(u.h(d,"appele_id"))
A.az(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.l(w==null?"audio":w)
w=u.h(d,"statut")
w=J.l(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aww(t,x,w)},
bZO(d){var x,w,v,u=J.O(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.l(s==null?"":s)
x=u.h(d,"appel_id")
J.l(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.l(x==null?"":x)
w=u.h(d,"type")
w=J.l(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.k4(t,y.N,y.z):C.aK
if(u.h(d,"cree_le")!=null)A.bX(J.l(u.h(d,"cree_le")))
return new B.J2(s,x,w,v)},
cjK(d){var x,w,v,u,t,s,r=J.O(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.a0V
x=A.a([],y.t)
for(r=J.ab(q),w=y.f,v=y.P,u=y.N,t=y.z;r.t();){s=r.gH(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.k4(s,u,t))}return new B.a5Q(x)},
ccP(d){var x=J.O(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.nN(v)
if(!x.m(v,"offer")&&!x.m(v,"answer"))return null
return new A.ao2(w,v)},
cy_(d){var x,w,v=J.O(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.ao6(u,A.jt(w)?w:null,v)},
aww:function aww(d,e,f){this.a=d
this.c=e
this.w=f},
awy:function awy(){},
J2:function J2(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
a5Q:function a5Q(d){this.a=d},
au3(d){return B.cyV(d)},
cyV(d){var x=0,w=A.k(y.y),v
var $async$au3=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$au3,w)},
c4z(d,e,f,g,h,i,j,k,l,m){return new B.vK(f,m,h,l,i,d,j,k,e,g,null)},
c9e(d,e,f,g,h,i,j,k,l,m,n){return new B.ahV(e,g,f,d,n,k,j,i,h,l,m,null)},
cb0(d,e){var x=null
return new A.M(C.mO,A.d(d.toUpperCase(),x,2,C.W,x,x,A.S(x,x,C.h,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.H,x,x,!0,x,1.2,x,x,x,x,x,x),C.ab,x,x),x)},
vK:function vK(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
XD:function XD(d,e){var _=this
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
b9F:function b9F(d){this.a=d},
b9E:function b9E(){},
b9r:function b9r(d){this.a=d},
b9s:function b9s(d){this.a=d},
b9q:function b9q(d){this.a=d},
b9t:function b9t(d){this.a=d},
b9u:function b9u(){},
b9v:function b9v(d){this.a=d},
b9p:function b9p(d,e){this.a=d
this.b=e},
b9w:function b9w(){},
b9x:function b9x(d){this.a=d},
b94:function b94(d){this.a=d},
b97:function b97(d){this.a=d},
b98:function b98(d){this.a=d},
b99:function b99(d){this.a=d},
b96:function b96(d){this.a=d},
b9a:function b9a(d){this.a=d},
b9b:function b9b(d){this.a=d},
b9c:function b9c(d){this.a=d},
b95:function b95(d,e){this.a=d
this.b=e},
b9d:function b9d(){},
b9e:function b9e(d){this.a=d},
b9z:function b9z(d){this.a=d},
b9A:function b9A(d){this.a=d},
b9B:function b9B(d){this.a=d},
b9C:function b9C(d){this.a=d},
b9o:function b9o(d){this.a=d},
b9l:function b9l(d,e){this.a=d
this.b=e},
b9m:function b9m(d){this.a=d},
b9n:function b9n(d){this.a=d},
b9y:function b9y(){},
b90:function b90(d,e){this.a=d
this.b=e},
b8Z:function b8Z(d,e){this.a=d
this.b=e},
b9_:function b9_(d,e){this.a=d
this.b=e},
b93:function b93(d){this.a=d},
b8Y:function b8Y(d){this.a=d},
b8W:function b8W(d){this.a=d},
b8X:function b8X(d,e){this.a=d
this.b=e},
b91:function b91(){},
b92:function b92(){},
b9g:function b9g(d){this.a=d},
b9h:function b9h(d){this.a=d},
b9i:function b9i(d){this.a=d},
b9j:function b9j(d){this.a=d},
b9f:function b9f(d){this.a=d},
b9k:function b9k(d){this.a=d},
b9D:function b9D(d){this.a=d},
ahV:function ahV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
y9:function y9(d,e,f,g,h,i){var _=this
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
amL:function amL(d,e){var _=this
_.d=$
_.dP$=d
_.b9$=e
_.c=_.a=null},
bHy:function bHy(d,e){this.a=d
this.b=e},
a2K:function a2K(){},
cBJ(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.ab(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.t();){l=x.gH(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.l(l==null?"":l)
if(C.c.bo(j,"video/"))m=C.c.c3(j,6)}else if(l==="outbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bl(k.h(0,"bytesSent"))
n=l==null?d:C.e.v(l)
l=A.bl(k.h(0,"packetsSent"))
o=l==null?d:C.e.v(l)
u=A.bl(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bl(k.h(0,"frameWidth"))
v=l==null?d:C.e.v(l)
l=A.bl(k.h(0,"frameHeight"))
w=l==null?d:C.e.v(l)}else if(l==="remote-inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bl(k.h(0,a2))
p=l==null?d:C.e.v(l)
r=A.bl(k.h(0,"jitter"))
if(r==null)r=d
i=A.bl(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.q(k.h(0,a0),a1)){l=A.bl(k.h(0,a2))
q=l==null?d:C.e.v(l)
s=A.bl(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.q(k.h(0,"state"),"succeeded")){i=A.bl(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bl(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.e.v(l)
l=A.bl(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.e.v(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.T(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cc8(d){var x=new B.bUR(),w=J.O(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.t(w.h(d,"largeur"))+"x"+A.t(w.h(d,"hauteur")):null
return C.b.aF(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
bUR:function bUR(){},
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
a5w:function a5w(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
azK:function azK(d){this.a=d},
azL:function azL(d){this.a=d},
cco(d){var x=y.U,w=A.E(new A.an(A.a(d.split(" "),y.s),new B.bVv(),x),!0,x.i("u.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.p(C.b.gS(w),0).toUpperCase()
return(J.p(C.b.gS(w),0)+J.p(C.b.gaG(w),0)).toUpperCase()},
bVv:function bVv(){},
a9e:function a9e(){this.a=null},
aSh:function aSh(){},
ou:function ou(d,e){this.e=d
this.b=e},
aNB:function aNB(d){this.a=d},
aNC:function aNC(d){this.a=d},
bZ2(d){var x=new B.a9O(d)
x.aGU(d)
return x},
a9O:function a9O(d){this.d=d
this.c=null},
aNy:function aNy(d){this.a=d},
aNz:function aNz(d){this.a=d},
aNA:function aNA(d){this.a=d},
Qz:function Qz(){},
aNn:function aNn(){},
aNo:function aNo(){},
aNp:function aNp(d){this.a=d},
aNm:function aNm(d){this.a=d},
cp0(d,e){var x=y.N
x=new B.abM(d,e,A.A(x,y.E),A.A(x,y.z))
x.aH3(d,e)
return x},
abM:function abM(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
aSj:function aSj(d){this.a=d},
aSk:function aSk(d){this.a=d},
aSl:function aSl(d){this.a=d},
aSm:function aSm(d){this.a=d},
aSn:function aSn(d){this.a=d},
aSo:function aSo(d){this.a=d},
aSp:function aSp(d){this.a=d},
aSq:function aSq(d){this.a=d},
aSi:function aSi(d){this.a=d},
aSr:function aSr(d){this.a=d},
cp3(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.d6(x,A.a1(x).i("d6<1,ay>"))
x=J.d_(x,new B.aSv(),y.W)
return A.E(x,!0,x.$ti.i("aB.E"))},
cp2(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.b.aI(x,new B.aSu(w))
return w},
cp1(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.b.aI(x,new B.aSt(w))
return w},
aSv:function aSv(){},
aSu:function aSu(d){this.a=d},
aSt:function aSt(d){this.a=d},
abO:function abO(d){this.a=d},
aSw:function aSw(){},
bZE:function bZE(d){this.a=d},
cAa(){return C.b.nT(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.bVD())!==-1},
bVD:function bVD(){},
c7d(){var x=A.a([],y.d),w=$.c7e
$.c7e=w+1
return new B.SK(w,x,D.ay5,$.aa())},
SK:function SK(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.fy$=0
_.go$=g
_.k1$=_.id$=0},
aSC:function aSC(d){this.a=d},
aSy:function aSy(d){this.a=d},
aSz:function aSz(d){this.a=d},
aSA:function aSA(d){this.a=d},
aSB:function aSB(){},
bZF(d,e,f){return new B.SM(d,f,e,null)},
SM:function SM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
SN:function SN(){this.c=this.a=null},
aSD:function aSD(){},
aSF:function aSF(d){this.a=d},
aSE:function aSE(d){this.a=d},
c5c(d,e,f,g){var x,w={}
w.a=d
x=new B.a7V(g.i("a7V<0>"))
x.aGC(e,f,w,g)
return x},
a7V:function a7V(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aGQ:function aGQ(d,e){this.a=d
this.b=e},
aGP:function aGP(d){this.a=d},
Yk:function Yk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bcZ:function bcZ(){},
aeh:function aeh(d){this.b=this.a=$
this.$ti=d},
aei:function aei(){},
bXO(d,e){return B.ciO(d,e)},
ciO(d,e){var x=0,w=A.k(y.b),v,u,t,s,r,q,p
var $async$bXO=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:if(!d.YD("ws")&&!d.YD("wss"))throw A.m(A.fC(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.k(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.zb(r,A.iB(null,null,null,!1,y.D))
u=new A.aC($.aI,y.cF)
p=new A.bf(u,y.V)
if(J.q(r.readyState,1))p.d3(0,q)
else if(J.q(r.readyState,2)||J.q(r.readyState,3))p.hH(new B.JY("Unexpected WebSocket state: "+A.t(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.pe(r,"open",!1,y.C).gS(0).bm(0,new B.ayF(p,q),y.H)
t=y.C
s=y.H
new A.pe(r,"error",!1,t).gS(0).bm(0,new B.ayG(p,q),s)
A.hx(r,"message",new B.ayH(q),!1,y.m)
new A.pe(r,"close",!1,t).gS(0).bm(0,new B.ayI(p,q),s)
v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$bXO,w)},
zb:function zb(d,e){this.a=d
this.b=e},
ayF:function ayF(d,e){this.a=d
this.b=e},
ayG:function ayG(d,e){this.a=d
this.b=e},
ayH:function ayH(d){this.a=d},
ayI:function ayI(d,e){this.a=d
this.b=e},
c_h(){return new B.JX("Connection Closed")},
ui:function ui(){},
Jt:function Jt(d){this.a=d},
F5:function F5(d){this.a=d},
Fw:function Fw(d,e){this.a=d
this.b=e},
JY:function JY(d){this.a=d},
JX:function JX(d){this.a=d},
cic(d){var x=null,w=$.aI,v=new B.aeh(y.Z),u=y.X,t=A.iB(x,x,x,!0,u),s=A.iB(x,x,x,!0,u)
v.a=B.c5c(new A.d2(s,A.v(s).i("d2<1>")),new A.LM(t),!0,u)
v.b=B.c5c(new A.d2(t,A.v(t).i("d2<1>")),new A.LM(s),!1,u)
v=new B.av9(new A.bf(new A.aC(w,y.d4),y.w),v)
v.aGm(d)
return v},
av9:function av9(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
avd:function avd(d){this.a=d},
ava:function ava(d){this.a=d},
avb:function avb(d){this.a=d},
avc:function avc(d,e){this.a=d
this.b=e},
ave:function ave(d){this.a=d},
as1:function as1(d,e){this.b=d
this.a=e},
afQ:function afQ(d){this.a=d},
czM(d){switch(d){case"new":return D.axT
case"checking":return D.axU
case"connected":return D.axW
case"completed":return D.axV
case"failed":return D.Op
case"disconnected":return D.axY
case"closed":return D.Oq
case"count":return D.axX}return D.Oq},
czN(d){switch(d){case"new":return D.Or
case"gathering":return D.axZ
case"complete":return D.ay_}return D.Or},
cBY(d){switch(d){case"stable":return D.ay0
case"have-local-offer":return D.ay1
case"have-local-pranswer":return D.ay3
case"have-remote-offer":return D.ay2
case"have-remote-pranswer":return D.ay4
case"closed":return D.OA}return D.OA},
cBx(d){switch(d){case"new":return D.Ou
case"connecting":return D.Ov
case"connected":return D.Ow
case"closed":return D.uL
case"disconnected":return D.Ot
case"failed":return D.Os}return D.uL},
cdc(d){if(d==null)return null
return $.cCl.h(0,d)},
xd:function xd(d,e){this.a=d
this.b=e},
SG:function SG(d,e){this.a=d
this.b=e},
xb:function xb(d,e){this.a=d
this.b=e},
nj:function nj(d,e){this.a=d
this.b=e},
abP:function abP(d,e){this.a=d
this.b=e},
xc:function xc(d,e){this.a=d
this.b=e},
aSg:function aSg(){},
QA:function QA(){},
Ho:function Ho(){},
aNl:function aNl(){},
Ii:function Ii(d,e,f){this.a=d
this.b=e
this.c=f},
SH:function SH(){},
bZD:function bZD(){},
abN:function abN(){},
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
aSs:function aSs(d){this.d=d},
SI:function SI(){},
aSx:function aSx(){},
Cb:function Cb(d,e){this.a=d
this.b=e},
UL:function UL(d,e){this.b=d
this.d=e},
SJ:function SJ(d,e){this.b=d
this.c=e},
SL:function SL(d,e,f){this.a=d
this.b=e
this.c=f},
c0v(){var x=0,w=A.k(y.H),v
var $async$c0v=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.i(v,w)}})
return A.j($async$c0v,w)},
bYH(d){var x=0,w=A.k(y.y)
var $async$bYH=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.k(0))
throw A.m("You need to specify the deviceId")
return A.i(null,w)}})
return A.j($async$bYH,w)},
aa6(d){var x=0,w=A.k(y.H),v
var $async$aa6=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.b1W("enableSpeakerphone",A.T(["enable",d],y.N,v),v,v),$async$aa6)
case 2:return A.i(null,w)}})
return A.j($async$aa6,w)},
aPo(d,e){var x=0,w=A.k(y.H),v,u,t
var $async$aPo=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.k4(y.f.a(A.Es(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.Vc(0,u),$async$aPo)
case 5:case 4:v=A.ds(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aPo,w)},
b1W(d,e,f,g){return B.cst(d,e,f,g,f.i("0?"))},
cst(d,e,f,g,h){var x=0,w=A.k(h),v
var $async$b1W=A.f(function(i,j){if(i===1)return A.h(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.b1V(),$async$b1W)
case 3:v=D.JY.cc(d,e,!1,f)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b1W,w)},
b1V(){var x=0,w=A.k(y.H),v,u
var $async$b1V=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:x=!$.c93?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.JY.cc("initialize",A.T(["options",A.A(v,u)],v,u),!1,y.H),$async$b1V)
case 4:$.c93=!0
case 3:return A.i(null,w)}})
return A.j($async$b1V,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.G6.prototype={
E(d,e){this.a.E(0,e)},
dT(d,e){this.a.dT(d,e)},
aA(d){return this.a.aA(0)},
$ief:1}
B.Um.prototype={
kF(d){var x=A.cD("subscription"),w=A.iB(new B.aYw(x),null,null,!0,this.$ti.y[1])
x.b=d.i2(new B.aYx(this,w),w.gq0(w),w.grB())
return new A.d2(w,A.v(w).i("d2<1>"))}}
B.aww.prototype={}
B.J2.prototype={}
B.a5Q.prototype={}
B.vK.prototype={
O(){return new B.XD(A.b9(y.N),C.V)}}
B.XD.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.Z()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.aXo(B.c7d(),B.c7d())
o.d!==$&&A.aX()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.a5w(new A.dp(n,n,y.g),new A.dp(n,n,y.n))
o.e!==$&&A.aX()
o.e=v
x.ch=new B.b9F(o)
o.fx=!0
u=new B.a9e()
o.fr!==$&&A.aX()
o.fr=u
t=w.x
if(t!=null){s=$.jx()
r=s.a
q=r.length!==0&&s.as===t&&r===w.c&&s.w}else q=!1
t=$.jx()
s=o.r
r=w.e
p=w.d
t.biS(s,r,x,v,w.f,p)
x=o.a
if(x.as)t.ax=!0
if(q){o.TU()
return}if(x.f)u.t9("assets/audio/tonalite-appel.wav")
o.r8()},
l(){var x=this,w=x.cx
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
w===$&&A.e()
w.e0()
if(x.fx)w.hf()
w=$.jx()
if(!(w.r&&w.a===x.r&&!x.y)){B.bTN()
w=x.d
w===$&&A.e()
w.hf()
w=x.e
w===$&&A.e()
w.Lz()}x.a6()},
TU(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$TU=A.f(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ah()
s.w=o.gte()
o=$.jx()
s.Q=o.x
s.as=o.y
s.ay=o.Q
s.x=o.e
o=o.f
s.ch=o
if(o!=null){o=Date.now()
n=s.ch
n.toString
s.CW=new A.aR(o,0,!1).eD(n)}B.cc_(s.r)
u=4
s.a.toString
o=$.ah()
x=7
return A.c(o.be("/messagerie/appels/"+s.r+"/signaux"),$async$TU)
case 7:r=e
for(o=J.ab(r),n=s.f;o.t();){q=o.gH(o)
p=B.bZO(q)
n.E(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.lV(A.b("Appel termin\xe9"))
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
n===$&&A.e()
n.f=new B.b9r(s)
n.r=new B.b9s(s)
n.w=new B.b9t(s)
s.z=!0
if(o)s.p(new B.b9u())
s.db=A.iZ(C.cr,new B.b9v(s))
o=s.e
o===$&&A.e()
n=o.r
s.dx=new A.cg(n,A.v(n).i("cg<1>")).dg(s.gaoA())
o=o.w
s.dy=new A.cg(o,A.v(o).i("cg<1>")).dg(new B.b9w())
s.cx=A.iZ(C.eR,new B.b9x(s))
s.wT()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$TU,w)},
aOr(){var x=this.cy
if(x!=null)x.X(0)
this.cy=A.da(C.dQ,new B.b94(this))},
r8(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$r8=A.f(function(d,a0){if(d===1){t=a0
x=u}while(true)switch(x){case 0:f="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$r8)
case 10:r=a0
j=s.r=B.awx(r).a
x=8
break
case 9:i=$.ah()
x=11
return A.c(i.Dw(j.c),$async$r8)
case 11:r=a0
j=s.r=s.a.c
case 8:i=$.jx()
i.biC(j)
B.cc_(s.r)
if(s.a.f)i.Wx()
q=B.awx(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.lV(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ah()
s.w=j.gte()
f="ice"
s.a.toString
j=$.ah()
p=j.Xp()
o=s.I8()
x=12
return A.c(p,$async$r8)
case 12:n=a0
m=B.cjK(n)
x=15
return A.c(o,$async$r8)
case 15:x=!a0?13:14
break
case 13:if(s.c==null){x=1
break}s.p(new B.b97(s))
x=16
return A.c(A.iT(C.kb,null,y.z),$async$r8)
case 16:if(s.c==null){x=1
break}s.lV(null)
x=1
break
case 14:s.aOr()
f="webrtc"
j=s.d
j===$&&A.e()
h=s.a.d==="video"||s.at
x=17
return A.c(j.vL(A.T(["iceServers",m.a],y.N,y.z),h),$async$r8)
case 17:j.f=new B.b98(s)
j.r=new B.b99(s)
j.w=new B.b9a(s)
if(s.c==null){x=1
break}s.p(new B.b9b(s))
i.bpt()
s.db=A.iZ(C.cr,new B.b9c(s))
j=s.e
j===$&&A.e()
i=j.r
s.dx=new A.cg(i,A.v(i).i("cg<1>")).dg(s.gaoA())
i=j.w
s.dy=new A.cg(i,A.v(i).i("cg<1>")).dg(new B.b9d())
s.a.toString
i=$.ah()
l=i.b
if(l!=null&&J.av(l)!==0){s.a.toString
$.ah()
j.W1(C.c.pd("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cx=A.iZ(C.eR,new B.b9e(s))
s.wT()
u=2
x=6
break
case 4:u=3
e=t
k=A.a8(e)
if(s.c==null){x=1
break}A.pr().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.t(f)+" : "+A.ayM(A.t(k)))
j=s.c
j.toString
i=k instanceof A.cl?k.a:s.aZg(f)
j.A(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
s.lV(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$r8,w)},
aZg(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
I8(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p
var $async$I8=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a1Z(),$async$I8)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Ek(s.a.d==="video"||s.at),$async$I8)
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
return A.j($async$I8,w)},
a1Z(){var x=0,w=A.k(y.y),v,u=this
var $async$a1Z=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v=B.au3(u.a.d==="video"||u.at)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a1Z,w)},
wT(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$wT=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ah()
x=7
return A.c(p.be("/messagerie/appels/"+s.r+"/signaux"),$async$wT)
case 7:r=e
for(p=J.ab(r);p.t();){q=p.gH(p)
s.aoB(B.bZO(q))}u=2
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
return A.j($async$wT,w)},
aoB(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.E(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.J2(d)
break
case"reponse":if(!t.a.f)return
v=B.ccP(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.Vb(A.T(["sdp",v.a,"type",v.b],y.N,y.z)).bm(0,new B.b9z(t),y.a).hp(new B.b9A(t))
break
case"candidat_ice":u=B.cy_(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.V5(A.T(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
x=t.d
x===$&&A.e()
x.D0().bm(0,new B.b9B(t),y.a).hp(new B.b9C(t))
break
case"refuse":t.lV(A.b("Appel refus\xe9"))
break
case"annule":t.lV(A.b("Appel annul\xe9"))
break
case"termine":t.lV(A.b("Appel termin\xe9"))
break}},
J2(d){return this.b5R(d)},
b5R(d){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$J2=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:o=B.ccP(d.e)
if(o==null){x=1
break}x=!(s.a.d==="video"||s.at)&&C.c.q(o.a,"m=video")?3:4
break
case 3:q=s.d
q===$&&A.e()
x=5
return A.c(q.rC(),$async$J2)
case 5:if(f&&s.c!=null&&!s.y){s.p(new B.b9o(s))
$.jx().aut("video")}case 4:u=7
q=s.d
q===$&&A.e()
x=10
return A.c(q.D1(A.T(["sdp",o.a,"type",o.b],y.N,y.z)),$async$J2)
case 10:r=f
if(s.c==null||s.y){x=1
break}s.To()
s.a32("reponse",r)
u=2
x=9
break
case 7:u=6
n=t
s.lV(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=9
break
case 6:x=2
break
case 9:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$J2,w)},
To(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$To=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.cy
if(t!=null)t.X(0)
t=u.fr
t===$&&A.e()
t.e0()
u.p(new B.b9l(u,!1))
t=$.jx()
t.brF()
s=u.Q
t.aa4(u.as,s)
B.c0v()
case 1:return A.i(v,w)}})
return A.j($async$To,w)},
wN(d,e,f){return this.aQ3(d,e,f)},
a32(d,e){return this.wN(d,e,!0)},
aQ3(d,e,f){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$wN=A.f(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ah()
x=6
return A.c(s.asv(t.r,e,d),$async$wN)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.lV(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$wN,w)},
IS(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o
var $async$IS=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.cy
if(r!=null)r.X(0)
r=s.fr
r===$&&A.e()
r.e0()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ah()
x=9
return A.c(q.LZ(r,"termine"),$async$IS)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.bTN()
$.jx().Ok()
r=s.c
if(r!=null)A.P(r,!1).bY()
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$IS,w)},
ami(){var x=this
if(!x.x||x.y)return
$.jx().bt7()
x.p(new B.b9m(x))
$.aS.aR$.push(new B.b9n(x))},
lV(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.cy
if(x!=null)x.X(0)
x=v.fr
x===$&&A.e()
x.e0()
x=v.r
if(x.length!==0){v.a.toString
w=$.ah()
w.LZ(x,"termine").hp(new B.b9y())}if(d!=null&&v.c!=null)v.c.A(y.q).f.I(A.K(u,u,u,u,u,C.i,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.o,u,u,u,u,u,u,u,u,u))
B.bTN()
$.jx().Ok()
x=v.c
if(x!=null)A.P(x,!1).bY()},
Qs(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qs=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a12(u),$async$Qs)
case 2:if(v.c!=null)v.p(new B.b90(v,u))
$.jx().aa4(v.as,u)
return A.i(null,w)}})
return A.j($async$Qs,w)},
Qr(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qr=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Ql(!v.as),$async$Qr)
case 2:u=$.jx()
t=v.Q
u.aa4(v.as,t)
return A.i(null,w)}})
return A.j($async$Qr,w)},
Ql(d){return this.aII(d)},
aII(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Ql=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Fu(d),$async$Ql)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.a8(o)
A.pr().$1("Appel : haut-parleur impossible : "+A.ayM(A.t(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.p(new B.b8Z(t,p))
return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ql,w)},
Qp(){var x=0,w=A.k(y.H),v=this,u,t
var $async$Qp=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=!v.ay
t=v.d
t===$&&A.e()
x=2
return A.c(t.a0Z(u),$async$Qp)
case 2:if(v.c!=null)v.p(new B.b9_(v,u))
$.jx().bpE(u)
return A.i(null,w)}})
return A.j($async$Qp,w)},
Gg(){var x=0,w=A.k(y.H),v=this,u
var $async$Gg=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.Vi(),$async$Gg)
case 2:return A.i(null,w)}})
return A.j($async$Gg,w)},
anS(){var x,w=this,v="Appel en cours\u2026",u=w.fy
if(u!=null)return u
$.jx()
if(w.x){u=A.b(v)
x=C.d.az(w.CW.a,1e6)
return u+" "+(C.c.bB(C.d.k(C.d.az(x,60)),2,"0")+":"+C.c.bB(C.d.k(C.d.ai(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
Qt(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$Qt=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.A(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.K9(),$async$Qt)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.A(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.p(new B.b93(u))
$.jx().aut("video")
u.a32("offre",r)
case 1:return A.i(v,w)}})
return A.j($async$Qt,w)},
FZ(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$FZ=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.PQ(),$async$FZ)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.bQ(s)?A.b("Statistiques indisponibles pour cet appel."):B.cc8(s)
t=u.c
t.toString
x=4
return A.c(A.bz(null,null,!0,null,new B.b8Y(r),t,null,!0,y.H),$async$FZ)
case 4:case 1:return A.i(v,w)}})
return A.j($async$FZ,w)},
Gj(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Gj=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Ct(),$async$Gj)
case 5:if(u.c!=null)u.p(new B.b91())
x=1
break
case 4:x=6
return A.c(t.z7(),$async$Gj)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.A(y.q).f.I(A.K(null,null,null,null,null,C.i,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.o,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.p(new B.b92())
case 1:return A.i(v,w)}})
return A.j($async$Gj,w)},
b10(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.b0(!1,u,u,u,!0,u,u,!0,!1,D.a9e,u,new B.b9g(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.e6,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.b1(x?D.a6t:D.a6o,C.h,u,u)
t.push(A.b0(!1,u,u,u,!0,u,u,!0,!1,w,u,new B.b9h(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.e6,u,u,u),u,u))}if(v.x){t.push(A.b0(!1,u,u,u,!0,u,u,!0,!1,D.a9b,u,new B.b9i(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.e6,u,u,u),u,u))
t.push(A.b0(!1,u,u,u,!0,u,u,!0,!1,D.a90,u,new B.b9j(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.e6,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.ea(D.qq,new B.b9k(t),x,!1,u,y.H)},
u(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qQ(0).length!==0
w=q.id
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.eg(p,B.bZF(o.e,!1,D.OB),C.q,!1,p,q.gaf6(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aV)
else{x=v.e
v=v.r
u=q.go&&q.x
x=A.bA(A.H(A.a([new B.Lh(x,v,u,56,p),C.R,B.cb0(x,22),C.t,A.d(q.anS(),p,p,p,p,p,D.w6,p,p,p)],y.p),C.n,C.f,C.D),p,p)}o=A.a([A.abc(0,x),A.fW(p,A.o1(A.V(12),B.bZF(o.d,!0,D.OB),C.aT),160,p,p,16,16,110),A.fW(p,new A.at(36,36,A.aM(!1,D.a9d,C.k,p,C.p,p,p,p,p,q.gaf6(),p,A.cQ(C.a0S,p,p,p,p,C.N,C.cC,p)),p),p,p,p,20,20,p)],y.p)
if(q.x)o.push(A.fW(p,new B.Wz(q.gamh(),p),p,p,16,p,16,p))
x=q.Q
v=q.as
o.push(A.fW(24,B.c9e(q.ay,!0,v,x,q.gaf9(),q.gaf5(),q.gaf7(),q.gaf8(),q.gal2(),q.galW(),!0),p,p,0,0,p,p))
o=A.eE(C.bv,o,C.i,C.bn,p)}else{x=y.p
v=A.a([],x)
if(q.go)v.push(A.fW(p,A.tp(B.bZF(o.e,!1,D.uN),0),1,p,0,p,0,1))
if(q.x)v.push(A.fW(p,new B.Wz(q.gamh(),p),p,p,16,p,16,p))
o=B.cb0(q.a.e,24)
u=A.d(q.anS(),p,p,p,p,p,D.w6,C.ab,p,p)
t=q.a
s=t.e
t=t.r
t=A.aj(A.bA(new B.Lh(s,t,q.go&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.H(A.a([C.R,o,C.t,new A.M(C.mO,u,p),t,B.c9e(q.ay,!1,r,s,q.gaf9(),q.gaf5(),q.gaf7(),q.gaf8(),q.gal2(),q.galW(),q.x),C.R],x),C.n,C.f,C.j))
v=A.eE(C.bv,v,C.i,C.bn,p)
o=v}return A.aRv(w,A.dG(p,C.l,A.f_(!0,o,C.N,!0),p,p,p),new B.b9D(q),y.K)}}
B.ahV.prototype={
u(d){var x,w,v=this,u=null,t=A.V(28),s=A.aj(new B.y9(C.rI,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.a6v:D.a6w,q=A.b("Appel vid\xe9o")
r=A.aj(new B.y9(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.a6h:D.a6g
w=y.p
q=A.a9(A.a([s,r,A.aj(new B.y9(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,C.f,C.j,u)
x=A.b("Plus")
return A.a2(u,A.H(A.a([q,C.R,A.a9(A.a([A.aj(new B.y9(C.Bh,!1,x,v.r?v.Q:u,u,u),1),A.aj(new B.y9(D.Bb,!1,A.b("Terminer"),v.as,C.eO,u),1),D.a4W],w),C.n,C.f,C.j,u)],w),C.n,C.f,C.D),C.k,u,u,new A.ae(D.qq,u,u,t,u,u,C.y),u,u,u,C.Aq,D.a4C,u,u,u)}}
B.Wz.prototype={
u(d){var x=null
return A.H(A.a([new A.at(48,48,A.aM(!1,D.a9_,C.k,x,C.p,x,x,x,x,this.c,x,A.cQ(C.k_,x,x,x,x,C.N,C.cC,x)),x),C.a8,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.QA,x,x,x)],y.p),C.n,C.f,C.D)}}
B.y9.prototype={
u(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.h:C.k_
if(!r)x=C.h
else x=u.d?C.l:C.h
r=u.f
w=r==null?0.4:1
v=A.cQ(s,t,t,t,t,C.N,C.cC,t)
return A.tp(A.H(A.a([new A.at(72,72,A.aM(!1,A.b1(u.c,x,t,30),C.k,t,C.p,t,t,t,t,r,t,v),t),C.t,A.d(u.e,t,t,t,t,t,D.aFZ,C.ab,t,t)],y.p),C.n,C.f,C.D),w)}}
B.Lh.prototype={
O(){return new B.amL(null,null)}}
B.amL.prototype={
V(){var x,w=this
w.Z()
x=A.c5(null,A.cG(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.O3(0,!0)
w.d!==$&&A.aX()
w.d=x},
aU(d){var x,w
this.b6(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cG(0,0,x?1100:2400,0)
w.O3(0,!0)}},
l(){var x=this.d
x===$&&A.e()
x.l()
this.aFz()},
u(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.lM(v,x,v,t):A.lM(C.u,v,A.d(B.cco(u.c),v,v,v,v,v,A.S(v,v,C.l,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.H,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),t)
return new A.at(r,r,A.hV(q,new B.bHy(w,s),u),v)}}
B.a2K.prototype={
l(){var x=this,w=x.b9$
if(w!=null)w.P(0,x.geH())
x.b9$=null
x.a6()},
bJ(){this.cA()
this.ck()
this.eI()}}
B.aXo.prototype={
Ek(d){return this.brm(d)},
brm(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$Ek=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.jn(0),$async$Ek)
case 3:$.auA()
s=y.N
r=A.T(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
if(d){q=y.S
q=A.T(["facingMode","user","width",A.T(["ideal",640],s,q),"height",A.T(["ideal",480],s,q),"frameRate",A.T(["ideal",24],s,q)],s,y.K)}else q=!1
x=4
return A.c(new B.Qz().zG(0,A.T(["audio",r,"video",q],s,y.z)),$async$Ek)
case 4:p=f
u.b=p
t.szS(0,p)
case 1:return A.i(v,w)}})
return A.j($async$Ek,w)},
vL(d,e){return this.bs9(d,e)},
bs9(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p,o
var $async$vL=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.jn(0),$async$vL)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Ek(e),$async$vL)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.auA().a7Y(d,A.A(y.N,y.z)),$async$vL)
case 6:t=v.a=g
s=u.Fi(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.V2(0,p,u),$async$vL)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.I)(s),++q
x=7
break
case 9:x=11
return A.c(v.Bx(),$async$vL)
case 11:t.e=new B.aXq(v)
t.Q=new B.aXr(v)
t.d=new B.aXs(v)
return A.i(null,w)}})
return A.j($async$vL,w)},
aOh(d){var x,w,v,u=this
u.c=d
x=d.qQ(0)
w=x.length!==0?C.b.gS(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.szS(0,d)
u.Ga()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.szS(0,d)
v=u.r
if(v!=null)v.$0()}}},
Ga(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$Ga=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.OZ(0)
if(m==null)m=C.Z
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aPo(n,s),$async$Ga)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.a8(l)
A.pr().$1("Appel : volume distant impossible : "+A.ayM(A.t(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.I)(m),++p
x=2
break
case 4:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$Ga,w)},
Bx(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Bx=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.T(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cp3(o)
m=B.cp2(o)
B.cp1(o)
r=new B.aSs(m)
q=r.d
if(q==null||J.av(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Fy(r),$async$Bx)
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
return A.j($async$Bx,w)},
D0(){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$D0=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.am("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Wc(0),$async$D0)
case 3:t=e
x=4
return A.c(s.Fw(0,t),$async$D0)
case 4:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$D0,w)},
D1(d){return this.bhZ(d)},
bhZ(d){var x=0,w=A.k(y.P),v,u=this,t,s
var $async$D1=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.am("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Fz(0,new B.Cb(d.h(0,"sdp"),d.h(0,"type"))),$async$D1)
case 3:x=4
return A.c(s.W9(0),$async$D1)
case 4:t=f
x=5
return A.c(s.Fw(0,t),$async$D1)
case 5:v=A.T(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$D1,w)},
Vb(d){return this.bdN(d)},
bdN(d){var x=0,w=A.k(y.H),v=this,u
var $async$Vb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.am("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Fz(0,new B.Cb(d.h(0,"sdp"),d.h(0,"type"))),$async$Vb)
case 2:return A.i(null,w)}})
return A.j($async$Vb,w)},
V5(d){return this.bdu(d)},
bdu(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$V5=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.UY(new B.Ii(A.az(d.h(0,"candidate")),A.az(d.h(0,"sdpMid")),A.eI(d.h(0,"sdpMLineIndex")))),$async$V5)
case 3:case 1:return A.i(v,w)}})
return A.j($async$V5,w)},
a12(d){return this.azS(d)},
azS(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a12=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.OZ(0)
if(r==null)r=C.Z
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.I)(r),++s)r[s].slf(0,t)
return A.i(null,w)}})
return A.j($async$a12,w)},
Fu(d){return this.azH(d)},
azH(d){var x=0,w=A.k(y.H),v=this
var $async$Fu=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.aa6(d),$async$Fu)
case 2:v.CW=d
x=3
return A.c(v.Ga(),$async$Fu)
case 3:return A.i(null,w)}})
return A.j($async$Fu,w)},
a0Z(d){return this.azz(d)},
azz(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$a0Z=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qQ(0)
if(s==null)s=C.Z
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.I)(s),++t)s[t].slf(0,d)
return A.i(null,w)}})
return A.j($async$a0Z,w)},
Vi(){var x=0,w=A.k(y.H),v,u=this,t,s
var $async$Vi=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qQ(0)
if(s==null)s=D.E8
if(s.length===0){x=1
break}x=3
return A.c(B.bYH(C.b.gS(s)),$async$Vi)
case 3:case 1:return A.i(v,w)}})
return A.j($async$Vi,w)},
rC(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$rC=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qQ(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.auA()
m=y.N
l=y.S
x=7
return A.c(new B.Qz().zG(0,A.T(["audio",!1,"video",A.T(["facingMode","user","width",A.T(["ideal",640],m,l),"height",A.T(["ideal",480],m,l),"frameRate",A.T(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$rC)
case 7:r=a2
q=J.c2y(r)
if(J.av(q)===0){v=!1
x=1
break}p=J.fA(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.ds(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cU(m,y.H),$async$rC)
case 8:s.d.szS(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.chq(e,p,m),$async$rC)
case 9:o=a2
s.as=o
x=10
return A.c(s.Bx(),$async$rC)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.c2x(m)
if(m==null)m=C.Z
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a3R(n)
if(!i.b(g)){f=new A.aC($.aI,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$rC)
case 18:u=3
x=17
break
case 15:u=14
a0=t
x=17
break
case 14:x=3
break
case 17:case 12:m.length===l||(0,A.I)(m),++h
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
return A.j($async$rC,w)},
K9(){var x=0,w=A.k(y.cO),v,u=2,t,s=this,r,q,p
var $async$K9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.rC(),$async$K9)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.D0(),$async$K9)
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
return A.j($async$K9,w)},
z7(){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$z7=A.f(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.c0()===C.aP){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.auA()
x=7
return A.c(new B.Qz().F7(A.T(["video",!0,"audio",!1],y.N,y.z)),$async$z7)
case 7:q=a3
p=J.c2y(q)
if(J.av(p)===0){v=!1
x=1
break}o=J.fA(p)
l=s.b
k=l==null?null:l.qQ(0)
n=k==null?D.E8:k
s.ax=J.av(n)!==0?J.fA(n):null
x=8
return A.c(r.a_r(o),$async$z7)
case 8:s.at=q
s.ay=!0
s.d.szS(0,q)
x=9
return A.c(s.Bx(),$async$z7)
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
l=l==null?null:J.c2x(l)
if(l==null)l=C.Z
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a3R(m)
if(!g.b(e)){d=new A.aC($.aI,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$z7)
case 17:u=3
x=16
break
case 14:u=13
a1=t
x=16
break
case 13:x=3
break
case 16:case 11:l.length===i||(0,A.I)(l),++f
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
return A.j($async$z7,w)},
Ct(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Ct=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a_r(q),$async$Ct)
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
o=o==null?null:o.Fi(0)
if(o==null)o=C.Z
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a3R(p)
if(!k.b(i)){h=new A.aC($.aI,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Ct)
case 17:u=2
x=16
break
case 14:u=13
f=t
x=16
break
case 13:x=2
break
case 16:case 11:o.length===m||(0,A.I)(o),++j
x=10
break
case 12:s.ax=s.at=null
s.d.szS(0,s.b)
case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Ct,w)},
PQ(){var x=0,w=A.k(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$PQ=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aK
x=1
break}u=4
x=7
return A.c(J.chN(o),$async$PQ)
case 7:r=e
q=B.cBJ(r,s.Q)
s.Q=q
A.pr().$1("Appel : statistiques : "+B.cc8(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aK
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$PQ,w)},
hf(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hf=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.Fi(0)
if(p==null)p=C.Z
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a3R(r)
if(!m.b(k)){j=new A.aC($.aI,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hf)
case 10:u=2
x=9
break
case 7:u=6
h=t
x=9
break
case 6:x=2
break
case 9:case 4:p.length===o||(0,A.I)(p),++l
x=3
break
case 5:s.ch=s.as=s.ax=s.at=null
u=12
x=15
return A.c(B.aa6(!1),$async$hf)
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
p=p==null?null:p.aA(0)
x=20
return A.c(y.x.b(p)?p:A.cU(p,y.H),$async$hf)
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
p=p==null?null:p.Fi(0)
if(p==null)p=C.Z
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a3R(q)
if(!m.b(k)){j=new A.aC($.aI,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hf)
case 28:u=2
x=27
break
case 25:u=24
e=t
x=27
break
case 24:x=2
break
case 27:case 22:p.length===o||(0,A.I)(p),++l
x=21
break
case 23:s.b=null
u=30
x=33
return A.c(s.d.l(),$async$hf)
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
return A.c(s.e.l(),$async$hf)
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
return A.j($async$hf,w)}}
B.a5w.prototype={
gbg8(){return this.b!=null&&!this.e},
W1(d,e){return this.bg9(d,e)},
bg9(d,e){var x=0,w=A.k(y.H),v=this
var $async$W1=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.G9(),$async$W1)
case 2:return A.i(null,w)}})
return A.j($async$W1,w)},
G9(){var x=0,w=A.k(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$G9=A.f(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.av(r)===0){x=1
break}u=4
q=B.cic(B.bXO(A.cm(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$G9)
case 7:s.f=0
p=s.y
if(p!=null&&J.av(p)!==0)try{o=y.N
q.gkm().a.E(0,C.ac.fj(A.T(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.d2(o,A.v(o).i("d2<1>")).bI(s.gb5_(),!0,s.gb3i(),new B.azK(s))
u=2
x=6
break
case 4:u=3
m=t
s.a4Y()
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$G9,w)},
b50(d){var x,w,v,u
try{x=C.ac.d6(0,J.l(d),null)
v=y.P
if(!v.b(x))return
if(!J.q(J.p(x,"type"),"signal_appel"))return
w=J.p(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.E(0,B.bZO(w))}catch(u){}},
a4Y(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.E(0,null)
return}x=D.aiR[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.da(A.cG(0,0,0,x),new B.azL(w))},
Lz(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$Lz=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cU(s,y.H),$async$Lz)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkm().aA(0)
x=7
return A.c(y._.b(s)?s:A.cU(s,y.z),$async$Lz)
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
return A.j($async$Lz,w)}}
B.a9e.prototype={
t9(d){return this.boD(d)},
boD(d){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q,p
var $async$t9=A.f(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.a4o():r).aS(0),$async$t9)
case 6:r=t.a
r.toString
x=7
return A.c(r.wa(A.vf(A.cm("asset:///"+d,0,null),null,null),null,!0),$async$t9)
case 7:x=8
return A.c(t.a.j8(C.JC),$async$t9)
case 8:x=9
return A.c(t.a.iu(1),$async$t9)
case 9:x=10
return A.c(t.a.e9(0),$async$t9)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.a8(p)
A.pr().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.t(s))
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$t9,w)},
e0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$e0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aS(0)
x=6
return A.c(y.x.b(s)?s:A.cU(s,y.H),$async$e0)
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
return A.j($async$e0,w)},
hf(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$hf=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.l()
x=6
return A.c(y.x.b(s)?s:A.cU(s,y.H),$async$hf)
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
return A.j($async$hf,w)}}
B.aSh.prototype={
a7Y(d,e){return this.bhE(d,e)},
bhE(d,e){var x=0,w=A.k(y.Y),v,u,t,s,r
var $async$a7Y=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.T(["mandatory",A.A(r,r),"optional",A.a([A.T(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.it(u,y.N,y.z)
t.B(0,d)
s=new r(y.m.a(A.bO(t)))
t=J.l(s)
v=B.cp0(C.eI.gq6().c4(new A.f9(t)),s)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a7Y,w)}}
B.ou.prototype={
OZ(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.d6(w,A.a1(w).i("d6<1,ay>"))
J.fz(w,new B.aNB(x))
return x},
qQ(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.d6(w,A.a1(w).i("d6<1,ay>"))
J.fz(w,new B.aNC(x))
return x},
Fi(d){var x=A.E(this.OZ(0),!0,y.G)
C.b.B(x,this.qQ(0))
return x}}
B.a9O.prototype={
aGU(d){var x=this,w=x.d
w.addEventListener("ended",A.bW(new B.aNy(x)))
w.addEventListener("mute",A.bW(new B.aNz(x)))
w.addEventListener("unmute",A.bW(new B.aNA(x)))},
slf(d,e){this.d.enabled=e},
Vc(d,e){return this.bdQ(0,e)},
bdQ(d,e){var x=0,w=A.k(y.H),v=this
var $async$Vc=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dl(v.d.applyConstraints(y.m.a(A.bO(e))),y.X),$async$Vc)
case 2:return A.i(null,w)}})
return A.j($async$Vc,w)},
aS(d){var x=0,w=A.k(y.H),v=this
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.i(null,w)}})
return A.j($async$aS,w)}}
B.Qz.prototype={
zG(d,e){return this.ayK(0,e)},
ayK(d,e){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$zG=A.f(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.cAa())if(y.f.b(e.h(0,"video"))&&J.p(e.h(0,"video"),"facingMode")!=null)J.fB(e.h(0,"video"),"facingMode")
e.cd(0,"video",new B.aNn())
e.cd(0,"audio",new B.aNo())}catch(a0){A.pq("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.eN(e.h(0,"audio"),i,i).av(0,"optional")&&y.F.b(J.p(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.p(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.fz(s,new B.aNp(r))
J.fB(e.h(0,"audio"),"optional")
J.my(e.h(0,"audio"),r)}}catch(a0){q=A.a8(a0)
p=A.bh(a0)
A.pq("[getUserMedia] failed to translate optional audio constraints, "+A.t(q)+", "+A.t(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.bO(e)
x=10
return A.c(A.dl(o.getUserMedia(h.a(n)),h),$async$zG)
case 10:m=a2
v=new B.ou(m,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dl(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$zG)
case 11:l=a2
v=new B.ou(l,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.a8(f)
i=J.l(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$zG,w)},
F7(d){return this.ay8(d)},
ay8(d){var x=0,w=A.k(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$F7=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.bO(d)
n=y.m
x=10
return A.c(A.dl(s.getDisplayMedia(n.a(r)),n),$async$F7)
case 10:q=f
v=new B.ou(q,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.bO(A.T(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dl(n.getUserMedia({video:m,audio:l}),y.m),$async$F7)
case 11:p=f
v=new B.ou(p,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.a8(j)
n=J.l(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$F7,w)}}
B.abM.prototype={
aH3(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.bW(new B.aSj(x)))
w.addEventListener("icecandidate",A.bW(new B.aSk(x)))
w.addEventListener("iceconnectionstatechange",A.bW(new B.aSl(x)))
w.onicegatheringstatechange=A.bW(new B.aSm(x))
w.addEventListener("signalingstatechange",A.bW(new B.aSn(x)))
if(!$.c1g())w.addEventListener("connectionstatechange",A.bW(new B.aSo(x)))
w.addEventListener("negotiationneeded",A.bW(new B.aSp(x)))
w.addEventListener("track",A.bW(new B.aSq(x)))},
Wc(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$Wc=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dl(s.createOffer(y.m.a(A.bO(A.A(y.N,y.z)))),y.A),$async$Wc)
case 3:t=f
v=new B.Cb(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Wc,w)},
W9(d){var x=0,w=A.k(y.v),v,u=this,t,s
var $async$W9=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dl(s.createAnswer(y.m.a(A.bO(A.A(y.N,y.z)))),y.A),$async$W9)
case 3:t=f
v=new B.Cb(t.sdp,t.type)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$W9,w)},
Fw(d,e){return this.azM(0,e)},
azM(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Fw=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dl(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Fw)
case 2:return A.i(null,w)}})
return A.j($async$Fw,w)},
Fz(d,e){return this.aA2(0,e)},
aA2(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Fz=A.f(function(f,g){if(f===1)return A.h(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dl(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Fz)
case 2:return A.i(null,w)}})
return A.j($async$Fz,w)},
UY(d){return this.bd2(d)},
bd2(d){var x=0,w=A.k(y.H),v=this,u,t
var $async$UY=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dl(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$UY)
case 2:return A.i(null,w)}})
return A.j($async$UY,w)},
Pb(d){var x=0,w=A.k(y.J),v,u=this,t,s,r
var $async$Pb=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dl(r.getStats(),y.m),$async$Pb)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a37(new B.aSr(s))])
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$Pb,w)},
aA(d){var x=0,w=A.k(y.H),v,u=this,t
var $async$aA=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.ds(null,y.H)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$aA,w)},
V2(d,e,f){return this.bdp(0,e,f)},
bdp(d,e,f){var x=0,w=A.k(y.e),v,u=this,t
var $async$V2=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.abO(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$V2,w)}}
B.abO.prototype={
a_r(d){return this.btB(d)},
btB(d){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$a_r=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.a8(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.l(t))}else throw q}return A.i(null,w)}})
return A.j($async$a_r,w)},
Fy(d){return this.azU(d)},
azU(d){var x=0,w=A.k(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Fy=A.f(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a1(o).i("ad<1,ai<o,@>>")
n=A.bO(A.E(new A.ad(o,new B.aSw(),n),!0,n.i("aB.E")))
o=n==null?A.bO([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dl(p.setParameters(r),y.X),$async$Fy)
case 7:x=8
return A.c(A.ds(!0,y.y),$async$Fy)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.a8(l)
if(y.L.b(p)){q=p
throw A.m("Unable to RTCRtpSender::setParameters: "+J.l(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t,w)}})
return A.j($async$Fy,w)}}
B.bZE.prototype={
aS(d){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$aS=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.a8(r)
if(y.L.b(s)){u=s
s=u
J.l(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.t(s))}else throw r}return A.i(null,w)}})
return A.j($async$aS,w)}}
B.SK.prototype={
sauG(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.DJ()
if(x!=null)x.style.objectFit=e},
aoJ(){var x=this,w=x.DJ(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sn(0,v.arC(u,x.z!=null,0,t))},
szS(d,e){var x,w,v,u,t=this
if(e==null){x=t.DJ()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qQ(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.ab(y.l.b(x)?x:new A.d6(x,A.a1(x).i("d6<1,ay>")))
for(;x.t();){w=x.gH(x)
t.x.addTrack(w)}}if(e.OZ(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.ab(y.l.b(x)?x:new A.d6(x,A.a1(x).i("d6<1,ay>")))
for(;x.t();){w=x.gH(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.aPY()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.DJ()
if(u!=null){u.srcObject=t.x
x=t.DJ()
x.toString
t.aeO(x)}t.sn(0,t.a.bgD(t.z!=null))},
aPY(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
DJ(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
l(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$l=A.f(function(d,e){if(d===1)return A.h(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.I)(t),++r)t[r].X(0)
q=u.DJ()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eG()
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$l,w)},
jn(d){var x=0,w=A.k(y.H),v=this
var $async$jn=A.f(function(e,f){if(e===1)return A.h(f,w)
while(true)switch(x){case 0:$.Mr()
$.rc().vP("RTCVideoRenderer-"+v.Q,new B.aSC(v),!0)
return A.i(null,w)}})
return A.j($async$jn,w)},
aeO(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.SM.prototype={
O(){return new B.SN()}}
B.SN.prototype={
V(){var x,w,v=this
v.Z()
v.a.c.a9(0,v.gb_N())
x=v.a
w=x.c
w.as=x.e
w.sauG(0,x.d===D.uN?"contain":"cover")},
b_O(){if(this.c!=null)this.p(new B.aSD())},
l(){if(this.c!=null)this.a6()},
aU(d){var x,w
this.b6(d)
A.da(A.cG(0,0,10,0),new B.aSF(this))
x=this.a
w=x.c
w.sauG(0,x.d===D.uN?"contain":"cover")},
u(d){return new A.n1(new B.aSE(this),null)}}
B.a7V.prototype={
aGC(d,e,f,g){var x=this,w=$.aI
x.a!==$&&A.aX()
x.a=new B.Yk(d,x,new A.bf(new A.aC(w,y.c),y.u),e)
if(f.a.giE())f.a=new B.Um(g.i("@<0>").aT(g).i("Um<1,2>")).kF(f.a)
w=A.iB(null,new B.aGQ(f,x),null,!0,g)
x.b!==$&&A.aX()
x.b=w},
akT(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.e()
w.aA(0)}}
B.Yk.prototype={
E(d,e){if(this.e)throw A.m(A.am("Cannot add event after closing."))
if(this.d)return
this.a.a.E(0,e)},
dT(d,e){if(this.e)throw A.m(A.am("Cannot add event after closing."))
if(this.d)return
this.aSA(d,e)},
iR(d){return this.dT(d,null)},
aSA(d,e){var x=this
if(x.w){x.a.a.dT(d,e)
return}x.c.jR(d,e)
x.akU()
x.b.akT()
x.a.a.aA(0).hp(new B.bcZ())},
aA(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.akT()
x.c.d3(0,x.a.a.aA(0))}return x.c.a},
akU(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dl(0)
return},
$ief:1}
B.aeh.prototype={}
B.aei.prototype={}
B.zb.prototype={
ag7(d,e){var x=this.b
if((x.b&4)!==0)return
x.E(0,new B.Fw(d,e))
x.aA(0)},
acC(d){var x
if((this.b.b&4)!==0)throw A.m(B.c_h())
x=A.bO(d)
x.toString
this.a.send(x)},
y3(d,e,f){return this.bfN(0,e,f)},
bfN(d,e,f){var x=0,w=A.k(y.H),v=this,u
var $async$y3=A.f(function(g,h){if(g===1)return A.h(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.c_h())
u.aA(0)
v.a.close()
return A.i(null,w)}})
return A.j($async$y3,w)},
$ic_g:1}
B.ui.prototype={}
B.Jt.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Jt&&e.a===this.a},
gF(d){return C.c.gF(this.a)}}
B.F5.prototype={
m(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.F5&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gF(d){return A.h4(this.a)},
k(d){return"BinaryDataReceived("+A.t(this.a)+")"}}
B.Fw.prototype={
m(d,e){if(e==null)return!1
return e instanceof B.Fw&&e.a===this.a&&e.b===this.b},
gF(d){return A.h4([this.a,this.b])},
k(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.JY.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibK:1}
B.JX.prototype={
k(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.av9.prototype={
gkm(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aJ()
v=w.w=new B.as1(w,x)}return v},
aGm(d){d.iq(0,new B.avd(this),new B.ave(this),y.a)}}
B.as1.prototype={
aA(d){var x=this.b
x.e=x.d=null
return this.aBM(0)}}
B.afQ.prototype={
k(d){return"WebSocketChannelException: "+this.a},
$ibK:1}
B.xd.prototype={
K(){return"RTCSignalingState."+this.b}}
B.SG.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.xb.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.nj.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.abP.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.xc.prototype={
K(){return"RTCPriorityType."+this.b}}
B.aSg.prototype={}
B.QA.prototype={}
B.Ho.prototype={
k(d){var x=this.d
return"Track(id: "+A.t(x.id)+", kind: "+A.t(x.kind)+", label: "+A.t(x.label)+", enabled: "+A.t(x.enabled)+", muted: "+A.t(x.muted)+")"}}
B.aNl.prototype={}
B.Ii.prototype={}
B.SH.prototype={}
B.bZD.prototype={}
B.abN.prototype={}
B.Ij.prototype={}
B.Ih.prototype={}
B.aSs.prototype={}
B.SI.prototype={}
B.aSx.prototype={}
B.Cb.prototype={}
B.UL.prototype={}
B.SJ.prototype={}
B.SL.prototype={
arC(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.SL(x,w,v)},
bgD(d){return this.arC(null,d,null,null)},
k(d){var x=this
return A.a5(x).k(0)+"(width: "+A.t(x.a)+", height: "+A.t(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["au<~>()","~()","~(J2)","bq(Ii)","bq(SJ)","bq(nj)","~(@)","ou(@)","Ih(ay)","ai<o,@>(Ij)","bq(c_g)","~(ui)"])
B.aYw.prototype={
$0(){return J.cht(this.a.bf())},
$S:1}
B.aYx.prototype={
$1(d){var x,w,v,u
try{this.b.E(0,this.a.$ti.y[1].a(d))}catch(v){u=A.a8(v)
if(y.i.b(u)){x=u
w=A.bh(v)
this.b.dT(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.bUr.prototype={
$1(d){var x,w,v,u=$.ah().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.t(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ac.fj(A.T(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:32}
B.bUq.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.awy.prototype={
$1(d){if(d==null)return null
return A.bX(J.l(d))},
$S:125}
B.b9F.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9E())},
$S:0}
B.b9E.prototype={
$0(){},
$S:0}
B.b9r.prototype={
$1(d){this.a.wN("candidat_ice",d,!1)},
$S:159}
B.b9s.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b9q(x))},
$S:0}
B.b9q.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9t.prototype={
$0(){this.a.lV(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9u.prototype={
$0(){},
$S:0}
B.b9v.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b9p(x,w))},
$S:35}
B.b9p.prototype={
$0(){return this.a.CW=new A.aR(Date.now(),0,!1).eD(this.b)},
$S:0}
B.b9w.prototype={
$1(d){},
$S:210}
B.b9x.prototype={
$1(d){this.a.wT()},
$S:35}
B.b94.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.wN("annule",C.aK,!1)
x.lV(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.b97.prototype={
$0(){var x=this.a
x.fy=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.b98.prototype={
$1(d){this.a.wN("candidat_ice",d,!1)},
$S:159}
B.b99.prototype={
$0(){var x=this.a
if(x.c!=null)x.p(new B.b96(x))},
$S:0}
B.b96.prototype={
$0(){return this.a.go=!0},
$S:0}
B.b9a.prototype={
$0(){this.a.lV(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.b9b.prototype={
$0(){return this.a.z=!0},
$S:0}
B.b9c.prototype={
$1(d){var x=this.a,w=x.ch
if(x.c!=null&&w!=null&&x.x)x.p(new B.b95(x,w))},
$S:35}
B.b95.prototype={
$0(){return this.a.CW=new A.aR(Date.now(),0,!1).eD(this.b)},
$S:0}
B.b9d.prototype={
$1(d){},
$S:210}
B.b9e.prototype={
$1(d){this.a.wT()},
$S:35}
B.b9z.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.To()},
$S:40}
B.b9A.prototype={
$1(d){this.a.lV(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.b9B.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.a32("offre",d)},
$S:1088}
B.b9C.prototype={
$1(d){this.a.lV(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.b9o.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b9l.prototype={
$0(){var x=this.a
x.x=!0
x.ch=new A.aR(Date.now(),0,!1)
x.CW=C.V},
$S:0}
B.b9m.prototype={
$0(){return this.a.id=!0},
$S:0}
B.b9n.prototype={
$1(d){var x=this.a.c
if(x!=null)A.P(x,!1).bY()},
$S:7}
B.b9y.prototype={
$1(d){return A.A(y.N,y.z)},
$S:163}
B.b90.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.b8Z.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.b9_.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.b93.prototype={
$0(){return this.a.at=!0},
$S:0}
B.b8Y.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.e6,x,x,x),v=this.a,u=A.dx(A.d(v,x,x,x,x,x,C.e6,x,x,x),x,C.q,x,x,x,C.A)
return A.bC(A.a([A.aF(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b8W(d),x,x),A.aF(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.b8X(v,d),x,x)],y.p),D.qq,u,x,w)},
$S:6}
B.b8W.prototype={
$0(){return A.P(this.a,!1).bY()},
$S:0}
B.b8X.prototype={
$0(){var x,w,v=null
A.zn(new A.rs(this.a))
x=this.b
A.P(x,!1).bY()
w=A.b("Statistiques copi\xe9es.")
x.A(y.q).f.I(A.K(v,v,v,v,v,C.i,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.o,v,v,v,v,v,v,v,v,v))},
$S:0}
B.b91.prototype={
$0(){},
$S:0}
B.b92.prototype={
$0(){},
$S:0}
B.b9g.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).bY()
x.Gg()},
$S:0}
B.b9h.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).bY()
x.Gj()},
$S:0}
B.b9i.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).bY()
x.FZ()},
$S:0}
B.b9j.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).N6().bm(0,new B.b9f(x),y.H)},
$S:0}
B.b9f.prototype={
$1(d){return this.a.ami()},
$S:9}
B.b9k.prototype={
$1(d){return A.f_(!0,A.H(this.a,C.n,C.f,C.D),C.N,!0)},
$S:100}
B.b9D.prototype={
$2(d,e){if(!d)this.a.IS()},
$S:267}
B.bHy.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.c8B(A.a2(u,u,C.k,u,u,new A.ae(u,u,A.c2(C.u.b8(t*(1-s)),3),u,u,u,C.aY),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.a2(u,u,C.k,u,u,new A.ae(u,u,A.c2(C.u,2),u,u,u,C.aY),u,w,u,u,u,u,u,w)
e.toString
return A.eE(C.a_,A.a([s,w,e],y.p),C.i,C.bn,u)},
$S:1089}
B.bUR.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.e.aO(e,1)+f
return d+" : "+A.t(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1090}
B.aXq.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.T(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.aXr.prototype={
$1(d){var x=d.b,w=x.length!==0?C.b.gS(x):null
if(w!=null)this.a.aOh(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.aXs.prototype={
$1(d){var x
if(d===D.Op){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.aXp.prototype={
$0(){var x=this.a
if(x.ay){x.Ct()
x=x.ch
if(x!=null)x.$0()}},
$S:27}
B.azK.prototype={
$1(d){return this.a.a4Y()},
$S:20}
B.azL.prototype={
$0(){var x=this.a
if(!x.e)x.G9()},
$S:0}
B.bVv.prototype={
$1(d){return d.length!==0},
$S:12}
B.aNB.prototype={
$1(d){return this.a.push(B.bZ2(d))},
$S:20}
B.aNC.prototype={
$1(d){return this.a.push(B.bZ2(d))},
$S:20}
B.aNy.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:24}
B.aNz.prototype={
$1(d){},
$S:24}
B.aNA.prototype={
$1(d){},
$S:24}
B.aNn.prototype={
$0(){return!1},
$S:49}
B.aNo.prototype={
$0(){return!1},
$S:49}
B.aNp.prototype={
$1(d){J.fz(d,new B.aNm(this.a))},
$S:159}
B.aNm.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.aSj.prototype={
$1(d){},
$S:24}
B.aSk.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ii(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:24}
B.aSl.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.czM(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.c1g())switch(w.cx.a){case 0:w.cy=D.Ou
break
case 1:w.cy=D.Ov
break
case 3:w.cy=D.Ow
break
case 5:w.cy=D.Os
break
case 6:w.cy=D.Ot
break
case 7:w.cy=D.uL
break
default:break}},
$S:36}
B.aSm.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.czN(w.iceGatheringState)},
$S:36}
B.aSn.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.cBY(w.signalingState)},
$S:36}
B.aSo.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.cBx(w.connectionState)},
$S:36}
B.aSp.prototype={
$1(d){},
$S:36}
B.aSq.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.bZ2(d.track)
w=d.streams
w=y.l.b(w)?w:new A.d6(w,A.a1(w).i("d6<1,ay>"))
v=J.d_(w,new B.aSi(v),y.h)
u.$1(new B.SJ(A.E(v,!0,v.$ti.i("aB.E")),x))}},
$S:24}
B.aSi.prototype={
$1(d){return new B.ou(d,this.a.as)},
$S:z+7}
B.aSr.prototype={
$2(d,e){var x,w,v=y.M.a(A.Es(d)),u=A.A(y.N,y.z)
for(x=v.ged(v),x=x.ga4(x);x.t();){w=x.gH(x)
u.j(0,J.l(w.a),w.b)}this.a.push(new B.UL(d.type,u))},
$S:1091}
B.aSv.prototype={
$1(d){var x="id",w=y.f.a(A.Es(d)),v=J.dq(w)
if(v.av(w,x))v.j(w,x,C.e.v(A.iH(v.h(w,x))))
v.h(w,"uri")
v.h(w,x)
v.h(w,"encrypted")
return new B.Ih()},
$S:z+8}
B.aSu.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Es(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bg(j)
x=d.maxFramerate
x=x==null?o:A.bg(x)
w=d.minBitrate
w=w==null?o:A.bg(w)
v=d.numTemporalLayers
v=v==null?o:A.bg(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bg(t)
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
k=B.cdc(p.h(0,"priority"))
l=k==null?D.uM:k
this.a.push(new B.Ij(q,r,s,u,t,v,w,x,j,l,B.cdc(p.h(0,"networkPriority"))))},
$S:20}
B.aSt.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bg(v)
u=d.parameters
u=u==null?s:A.Es(u)
t=y.z
t=A.T(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.abN())},
$S:20}
B.aSw.prototype={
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
x=$.chh()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.bVD.prototype={
$1(d){return J.iM(self.window.navigator.userAgent,A.c8(d,!1,!1))},
$S:12}
B.aSC.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u)w[u].X(0)
C.b.ab(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.aeO(t)
v=y.bU.c
w.push(A.hx(t,"canplay",new B.aSy(x),!1,v))
w.push(A.hx(t,"resize",new B.aSz(x),!1,v))
w.push(A.hx(t,"error",new B.aSA(t),!1,v))
w.push(A.hx(t,"ended",new B.aSB(),!1,v))
return t},
$S:146}
B.aSy.prototype={
$1(d){this.a.aoJ()},
$S:20}
B.aSz.prototype={
$1(d){this.a.aoJ()},
$S:20}
B.aSA.prototype={
$1(d){var x,w,v=this.a.error
A.pq("RTCVideoRenderer: videoElement.onError, "+J.l(v))
v.toString
x=C.JG.h(0,A.aq(v,"code"))
x.toString
w=!J.q(A.aq(v,"message"),"")?A.aq(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oE(x,C.JF.h(0,A.aq(v,"code")),w,null))},
$S:32}
B.aSB.prototype={
$1(d){},
$S:20}
B.aSD.prototype={
$0(){},
$S:0}
B.aSF.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.aSE.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aHE("RTCVideoRenderer-"+w.Q)
else w=A.a2(x,x,C.k,x,x,x,x,x,x,x,x,x,x,x)
return A.bA(A.a2(x,w,C.k,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1092}
B.aGQ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.i2(w.glW(w),new B.aGP(v),w.grB())},
$S:0}
B.aGP.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.akU()
x=x.b
x===$&&A.e()
x.aA(0)},
$S:0}
B.bcZ.prototype={
$1(d){},
$S:25}
B.ayF.prototype={
$1(d){this.a.d3(0,this.b)},
$S:24}
B.ayG.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.hH(new B.JY("Failed to connect WebSocket"))
else this.b.ag7(1006,"error")},
$S:24}
B.ayH.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cD("data")
if(typeof x==="string")w.b=new B.Jt(A.bV(x))
else if(typeof x==="object"&&A.c5L(y.m.a(x),"ArrayBuffer"))w.b=new B.F5(A.QX(y.R.a(x),0,null))
else throw A.m(A.am("unexpected message type: "+J.aD(x).k(0)))
v.E(0,w.bf())},
$S:32}
B.ayI.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.d3(0,this.b)
this.b.ag7(d.code,d.reason)},
$S:24}
B.avd.prototype={
$1(d){var x=d.b,w=this.a
new A.d2(x,A.v(x).i("d2<1>")).dg(new B.ava(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.d2(x,A.v(x).i("d2<1>")).boV(new B.avb(d),new B.avc(w,d))
w.f.dl(0)},
$S:z+10}
B.ava.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.Jt
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,w)
break $label0$0}x=d instanceof B.F5
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.E(0,v)
break $label0$0}if(d instanceof B.Fw){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.aA(0)}}},
$S:z+11}
B.avb.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.aA(B.c_h())
s=A.bO(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.acC(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.acC(new Uint8Array(A.bM(u)))
break $label1$1}t=A.b_("Cannot send "+J.aD(d).k(0))
throw A.m(t)}}catch(r){if(!(A.a8(r) instanceof B.JX))throw r}},
$S:16}
B.avc.prototype={
$0(){var x=0,w=A.k(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.f(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.y3(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.a8(q) instanceof B.JX))throw q
x=5
break
case 2:x=1
break
case 5:return A.i(null,w)
case 1:return A.h(u,w)}})
return A.j($async$$0,w)},
$S:1}
B.ave.prototype={
$1(d){var x,w=d instanceof A.Vw?d:new B.afQ(J.l(d)),v=this.a
v.f.hH(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.iR(w)
v=v.a
v===$&&A.e()
v.aA(0)},
$S:36};(function aliases(){var x=B.G6.prototype
x.aBM=x.aA
x=B.a2K.prototype
x.aFz=x.l})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.XD.prototype,"gaoA","aoB",2)
w(v,"galW","IS",0)
w(v,"gamh","ami",1)
w(v,"gaf8","Qs",0)
w(v,"gaf7","Qr",0)
w(v,"gaf5","Qp",0)
w(v,"gaf6","Gg",0)
w(v,"gaf9","Qt",0)
w(v,"gal2","b10",1)
x(v=B.a5w.prototype,"gb5_","b50",6)
w(v,"gb3i","a4Y",1)
w(B.SK.prototype,"ge1","l",0)
w(B.SN.prototype,"gb_N","b_O",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a3,[B.G6,B.aww,B.J2,B.a5Q,B.aXo,B.a5w,B.a9e,B.aSg,B.QA,B.Ho,B.aNl,B.SH,B.SI,B.aSx,B.aei,B.Yk,B.aeh,B.zb,B.ui,B.JY,B.afQ,B.Ii,B.bZD,B.abN,B.Ij,B.Ih,B.aSs,B.Cb,B.UL,B.SJ,B.SL])
v(B.Um,A.fL)
w(A.zo,[B.aYw,B.bUq,B.b9F,B.b9E,B.b9s,B.b9q,B.b9t,B.b9u,B.b9p,B.b94,B.b97,B.b99,B.b96,B.b9a,B.b9b,B.b95,B.b9o,B.b9l,B.b9m,B.b90,B.b8Z,B.b9_,B.b93,B.b8W,B.b8X,B.b91,B.b92,B.b9g,B.b9h,B.b9i,B.b9j,B.aXp,B.azL,B.aNn,B.aNo,B.aSD,B.aSF,B.aGQ,B.aGP,B.avc])
w(A.pE,[B.aYx,B.bUr,B.awy,B.b9r,B.b9v,B.b9w,B.b9x,B.b98,B.b9c,B.b9d,B.b9e,B.b9z,B.b9A,B.b9B,B.b9C,B.b9n,B.b9y,B.b8Y,B.b9f,B.b9k,B.bUR,B.aXq,B.aXr,B.aXs,B.azK,B.bVv,B.aNB,B.aNC,B.aNy,B.aNz,B.aNA,B.aNp,B.aSj,B.aSk,B.aSl,B.aSm,B.aSn,B.aSo,B.aSp,B.aSq,B.aSi,B.aSv,B.aSu,B.aSt,B.aSw,B.bVD,B.aSC,B.aSy,B.aSz,B.aSA,B.aSB,B.bcZ,B.ayF,B.ayG,B.ayH,B.ayI,B.avd,B.ava,B.avb,B.ave])
w(A.W,[B.vK,B.Lh,B.SM])
w(A.a_,[B.XD,B.a2K,B.SN])
w(A.NI,[B.b9D,B.bHy,B.aNm,B.aSr,B.aSE])
w(A.Y,[B.ahV,B.Wz,B.y9])
v(B.amL,B.a2K)
v(B.aSh,B.aSg)
v(B.ou,B.QA)
v(B.a9O,B.Ho)
v(B.Qz,B.aNl)
v(B.abM,B.SH)
v(B.abO,B.SI)
v(B.bZE,B.aSx)
v(B.SK,A.dy)
w(B.aei,[B.a7V,B.av9])
w(B.ui,[B.Jt,B.F5,B.Fw])
v(B.JX,B.JY)
v(B.as1,B.G6)
w(A.ajA,[B.xd,B.SG,B.xb,B.nj,B.abP,B.xc])
x(B.a2K,A.eD)})()
A.arC(b.typeUniverse,JSON.parse('{"G6":{"ef":["1"]},"Um":{"fL":["1","2"],"fL.S":"1","fL.T":"2"},"Lh":{"W":[],"n":[]},"vK":{"W":[],"n":[]},"XD":{"a_":["vK"]},"ahV":{"Y":[],"n":[]},"Wz":{"Y":[],"n":[]},"y9":{"Y":[],"n":[]},"amL":{"a_":["Lh"]},"ou":{"QA":[]},"a9O":{"Ho":[]},"abM":{"SH":[]},"abO":{"SI":[]},"SK":{"dy":["SL"],"aW":[]},"SM":{"W":[],"n":[]},"SN":{"a_":["SM"]},"Yk":{"ef":["1"]},"zb":{"c_g":[]},"Jt":{"ui":[]},"F5":{"ui":[]},"Fw":{"ui":[]},"JY":{"bK":[]},"JX":{"bK":[]},"as1":{"ef":["@"]},"afQ":{"bK":[]}}'))
A.c9W(b.typeUniverse,JSON.parse('{"G6":1,"Yk":1,"aei":1}'))
var y=(function rtii(){var x=A.aw
return{b:x("zb"),L:x("bK"),_:x("au<@>"),x:x("au<~>"),T:x("C<ai<o,N>>"),t:x("C<ai<o,@>>"),Q:x("C<Ho>"),B:x("C<abN>"),O:x("C<Ij>"),o:x("C<UL>"),d:x("C<jl<@>>"),s:x("C<o>"),p:x("C<n>"),r:x("C<a3?>"),m:x("ay"),M:x("Qi<a3?,a3?>"),l:x("F<ay>"),F:x("F<ai<o,@>>"),J:x("F<UL>"),j:x("F<@>"),I:x("F<w>"),P:x("ai<o,@>"),f:x("ai<@,@>"),E:x("QA"),G:x("Ho"),h:x("ou"),R:x("q7"),a:x("bq"),K:x("a3"),W:x("Ih"),Y:x("SH"),e:x("SI"),v:x("Cb"),Z:x("aeh<a3?>"),N:x("o"),i:x("qJ"),k:x("h_"),D:x("ui"),U:x("an<o>"),g:x("dp<J2>"),n:x("dp<~>"),V:x("bf<zb>"),u:x("bf<@>"),w:x("bf<~>"),bU:x("XK<ay>"),C:x("pe<ay>"),cF:x("aC<zb>"),c:x("aC<@>"),d4:x("aC<~>"),q:x("E4"),y:x("N"),z:x("@"),S:x("w"),A:x("ay?"),cO:x("ai<o,@>?"),X:x("a3?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.qq=new A.Q(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.r)
D.a0V=new B.a5Q(C.bX)
D.a4C=new A.R(8,20,8,20)
D.a4W=new A.fc(1,C.by,C.vA,null)
D.Bb=new A.a6(57639,"MaterialIcons",null,!1)
D.a6g=new A.a6(58337,"MaterialIcons",null,!1)
D.a6h=new A.a6(58341,"MaterialIcons",null,!1)
D.a6o=new A.a6(58721,"MaterialIcons",null,!0)
D.a6t=new A.a6(58888,"MaterialIcons",null,!1)
D.a6v=new A.a6(59048,"MaterialIcons",null,!1)
D.a6w=new A.a6(59049,"MaterialIcons",null,!1)
D.a90=new A.al(C.nd,null,C.h,null,null)
D.a9_=new A.al(C.nd,28,C.h,null,null)
D.a6A=new A.a6(61044,"MaterialIcons",null,!1)
D.a9b=new A.al(D.a6A,null,C.h,null,null)
D.Bo=new A.a6(58923,"MaterialIcons",null,!1)
D.a9e=new A.al(D.Bo,null,C.h,null,null)
D.a9d=new A.al(D.Bo,20,C.h,null,null)
D.aiR=A.a(x([1,2,4,8,16]),A.aw("C<w>"))
D.E8=A.a(x([]),y.Q)
D.JY=new A.fI("FlutterWebRTC.Method",C.bj,null)
D.axT=new B.nj(0,"RTCIceConnectionStateNew")
D.axU=new B.nj(1,"RTCIceConnectionStateChecking")
D.axV=new B.nj(2,"RTCIceConnectionStateCompleted")
D.axW=new B.nj(3,"RTCIceConnectionStateConnected")
D.axX=new B.nj(4,"RTCIceConnectionStateCount")
D.Op=new B.nj(5,"RTCIceConnectionStateFailed")
D.axY=new B.nj(6,"RTCIceConnectionStateDisconnected")
D.Oq=new B.nj(7,"RTCIceConnectionStateClosed")
D.Or=new B.SG(0,"RTCIceGatheringStateNew")
D.axZ=new B.SG(1,"RTCIceGatheringStateGathering")
D.ay_=new B.SG(2,"RTCIceGatheringStateComplete")
D.uL=new B.xb(0,"RTCPeerConnectionStateClosed")
D.Os=new B.xb(1,"RTCPeerConnectionStateFailed")
D.Ot=new B.xb(2,"RTCPeerConnectionStateDisconnected")
D.Ou=new B.xb(3,"RTCPeerConnectionStateNew")
D.Ov=new B.xb(4,"RTCPeerConnectionStateConnecting")
D.Ow=new B.xb(5,"RTCPeerConnectionStateConnected")
D.Ox=new B.xc(0,"veryLow")
D.uM=new B.xc(1,"low")
D.Oy=new B.xc(2,"medium")
D.Oz=new B.xc(3,"high")
D.ay0=new B.xd(0,"RTCSignalingStateStable")
D.ay1=new B.xd(1,"RTCSignalingStateHaveLocalOffer")
D.ay2=new B.xd(2,"RTCSignalingStateHaveRemoteOffer")
D.ay3=new B.xd(3,"RTCSignalingStateHaveLocalPrAnswer")
D.ay4=new B.xd(4,"RTCSignalingStateHaveRemotePrAnswer")
D.OA=new B.xd(5,"RTCSignalingStateClosed")
D.ay5=new B.SL(0,0,0)
D.uN=new B.abP(0,"RTCVideoViewObjectFitContain")
D.OB=new B.abP(1,"RTCVideoViewObjectFitCover")
D.w6=new A.B(!0,C.aA,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aFZ=new A.B(!0,C.h,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.c0c=null
$.c93=!1
$.c7e=1
$.cCl=A.T(["very-low",D.Ox,"low",D.uM,"medium",D.Oy,"high",D.Oz],y.N,A.aw("xc"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cG_","auA",()=>new B.aSh())
x($,"cE2","c1g",()=>C.c.q(A.aq(A.aq(A.aq(A.c0W(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"cKZ","chh",()=>A.T([D.Ox,"very-low",D.uM,"low",D.Oy,"medium",D.Oz,"high"],A.aw("xc"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"XAAmnzp5AKPc8tiJRK6bcgrlJRs=");