((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={IZ:function IZ(){},Yz:function Yz(d){this.$ti=d},b7w:function b7w(d){this.a=d},b7x:function b7x(d,e){this.a=d
this.b=e},
cBI(d){var x
B.cfb()
if(d.length===0)return
x=A.c9(new B.cg2(d))
self.window.addEventListener("beforeunload",x)
$.cog=new B.cg1(x)},
cfb(){var x=$.cog
if(x!=null)x.$0()
$.cog=null},
cg2:function cg2(d){this.a=d},
cg1:function cg1(d){this.a=d},
aEp(d){var x,w,v=new B.aEq(),u=J.S(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.ad(u.h(d,"appele_id"))
A.ad(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEo(t,x,w)},
cmo(d){var x,w,v,u=J.S(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.iC(t,y.N,y.z):C.aJ
if(u.h(d,"cree_le")!=null)A.bq(J.o(u.h(d,"cree_le")))
return new B.Mb(s,x,w,v)},
cKd(d){var x,w,v,u,t,s,r=J.S(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahg
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.iC(s,u,t))}return new B.abo(x)},
cCG(d){var x=J.S(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o7(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.auP(w,v)},
d_i(d){var x,w,v=J.S(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.auU(u,A.hr(w)?w:null,v)},
aEo:function aEo(d,e,f){this.a=d
this.c=e
this.w=f},
aEq:function aEq(){},
Mb:function Mb(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abo:function abo(d){this.a=d},
aBx(d){return B.d0n(d)},
d0n(d){var x=0,w=A.l(y.y),v
var $async$aBx=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBx,w)},
ctj(d,e,f,g,h,i,j,k,l,m){return new B.xX(f,m,h,l,i,d,j,k,e,g,null)},
cyq(d,e,f,g,h,i,j,k,l,m,n){return new B.aob(e,g,f,d,n,k,j,i,h,l,m,null)},
cAv(d,e){var x=null
return new A.J(C.ow,A.d(d.toUpperCase(),x,2,C.S,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
xX:function xX(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1l:function a1l(d,e){var _=this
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
bm7:function bm7(d){this.a=d},
bm6:function bm6(){},
blW:function blW(d){this.a=d},
blX:function blX(d){this.a=d},
blV:function blV(d){this.a=d},
blY:function blY(d){this.a=d},
blZ:function blZ(){},
bm_:function bm_(d){this.a=d},
blU:function blU(d,e){this.a=d
this.b=e},
bm0:function bm0(){},
bm1:function bm1(d){this.a=d},
bly:function bly(d){this.a=d},
blB:function blB(d){this.a=d},
blC:function blC(d){this.a=d},
blD:function blD(d){this.a=d},
blA:function blA(d){this.a=d},
blE:function blE(d){this.a=d},
blF:function blF(d){this.a=d},
blG:function blG(d){this.a=d},
blz:function blz(d,e){this.a=d
this.b=e},
blH:function blH(){},
blI:function blI(d){this.a=d},
bm3:function bm3(d){this.a=d},
bm4:function bm4(d){this.a=d},
blx:function blx(d){this.a=d},
blS:function blS(d){this.a=d},
blT:function blT(d){this.a=d},
blP:function blP(d,e){this.a=d
this.b=e},
blQ:function blQ(d){this.a=d},
blR:function blR(d){this.a=d},
bm2:function bm2(){},
blt:function blt(d,e){this.a=d
this.b=e},
blq:function blq(d,e){this.a=d
this.b=e},
blr:function blr(d){this.a=d},
bls:function bls(d,e){this.a=d
this.b=e},
blw:function blw(d){this.a=d},
blp:function blp(d){this.a=d},
bln:function bln(d){this.a=d},
blo:function blo(d,e){this.a=d
this.b=e},
blu:function blu(){},
blv:function blv(){},
blK:function blK(d){this.a=d},
blL:function blL(d){this.a=d},
blM:function blM(d){this.a=d},
blN:function blN(d){this.a=d},
blJ:function blJ(d){this.a=d},
blO:function blO(d){this.a=d},
bm5:function bm5(d){this.a=d},
aob:function aob(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a03:function a03(d,e){this.c=d
this.a=e},
Au:function Au(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OH:function OH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ats:function ats(d,e){var _=this
_.d=$
_.dk$=d
_.b1$=e
_.c=_.a=null},
c05:function c05(d,e){this.a=d
this.b=e},
a82:function a82(){},
d3N(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.o(l==null?"":l)
if(C.d.bk(j,"video/"))m=C.d.bF(j,6)}else if(l==="outbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
n=l==null?d:C.h.D(l)
l=A.bd(k.h(0,"packetsSent"))
o=l==null?d:C.h.D(l)
u=A.bd(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bd(k.h(0,"frameWidth"))
v=l==null?d:C.h.D(l)
l=A.bd(k.h(0,"frameHeight"))
w=l==null?d:C.h.D(l)}else if(l==="remote-inbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
p=l==null?d:C.h.D(l)
r=A.bd(k.h(0,"jitter"))
if(r==null)r=d
i=A.bd(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.t(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
q=l==null?d:C.h.D(l)
s=A.bd(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.t(k.h(0,"state"),"succeeded")){i=A.bd(k.h(0,"currentRoundTripTime"))
if(i==null)i=d
if(t==null&&i!=null)t=i*1000}}x=a4==null
l=A.bd(x?d:a4.h(0,"octetsEnvoyes"))
h=l==null?d:C.h.D(l)
l=A.bd(x?d:a4.h(0,"horodatageMs"))
g=l==null?d:C.h.D(l)
x=Date.now()
if(n!=null&&h!=null&&g!=null){f=(x-g)/1000
e=f>0&&n>=h?(n-h)*8/f/1000:d}else e=d
l=r==null?d:r*1000
return A.X(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cBT(d){var x=new B.cgx(),w=J.S(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ak(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cgx:function cgx(){},
b6b:function b6b(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6d:function b6d(d){this.a=d},
b6e:function b6e(d){this.a=d},
b6f:function b6f(d){this.a=d},
b6c:function b6c(d){this.a=d},
ab4:function ab4(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aHT:function aHT(d){this.a=d},
aHU:function aHU(d){this.a=d},
cC8(d){var x=y.U,w=A.G(new A.a8(A.a(d.split(" "),y.s),new B.chh(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gR(w),0).toUpperCase()
return(J.q(C.c.gR(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
chh:function chh(){},
af0:function af0(){this.a=null},
b0I:function b0I(){},
qe:function qe(d,e,f){this.e=d
this.a=e
this.b=f},
aWS:function aWS(d){this.a=d},
aWT:function aWT(d){this.a=d},
clz(d){var x=new B.afv(d)
x.aSf(d)
return x},
afv:function afv(d){this.d=d
this.c=null},
aWP:function aWP(d){this.a=d},
aWQ:function aWQ(d){this.a=d},
aWR:function aWR(d){this.a=d},
Uw:function Uw(){},
aWE:function aWE(){},
aWF:function aWF(){},
aWG:function aWG(d){this.a=d},
aWD:function aWD(d){this.a=d},
cPK(d,e){var x=y.N
x=new B.ahx(d,e,A.z(x,y.E),A.z(x,y.z))
x.aSp(d,e)
return x},
ahx:function ahx(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b0K:function b0K(d){this.a=d},
b0L:function b0L(d){this.a=d},
b0M:function b0M(d){this.a=d},
b0N:function b0N(d){this.a=d},
b0O:function b0O(d){this.a=d},
b0P:function b0P(d){this.a=d},
b0Q:function b0Q(d){this.a=d},
b0R:function b0R(d){this.a=d},
b0J:function b0J(d){this.a=d},
b0S:function b0S(d){this.a=d},
cPN(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>"))
x=J.cG(x,new B.b0W(),y.W)
return A.G(x,!0,x.$ti.i("aF.E"))},
cPM(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b0V(w))
return w},
cPL(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b0U(w))
return w},
b0W:function b0W(){},
b0V:function b0V(d){this.a=d},
b0U:function b0U(d){this.a=d},
ahz:function ahz(d){this.a=d},
b0X:function b0X(){},
cmc:function cmc(d){this.a=d},
d1Q(){return C.c.nB(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.chr())!==-1},
chr:function chr(){},
cwd(){var x=A.a([],y.d),w=$.cwe
$.cwe=w+1
return new B.WL(w,x,D.bbo,$.af())},
WL:function WL(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b12:function b12(d){this.a=d},
b0Z:function b0Z(d){this.a=d},
b1_:function b1_(d){this.a=d},
b10:function b10(d){this.a=d},
b11:function b11(){},
cmd(d,e,f){return new B.WN(d,f,e,null)},
WN:function WN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WO:function WO(){this.c=this.a=null},
b13:function b13(){},
b15:function b15(d){this.a=d},
b14:function b14(d){this.a=d},
cu_(d,e,f,g){var x,w={}
w.a=d
x=new B.adF(g.i("adF<0>"))
x.aRW(e,f,w,g)
return x},
adF:function adF(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aPQ:function aPQ(d,e){this.a=d
this.b=e},
aPP:function aPP(d){this.a=d},
a25:function a25(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bq2:function bq2(){},
ak5:function ak5(d){this.b=this.a=$
this.$ti=d},
ak6:function ak6(){},
ckd(d,e){return B.cJd(d,e)},
cJd(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$ckd=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4t("ws")&&!d.a4t("wss"))throw A.m(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.Bz(r,A.iu(null,null,null,!1,y.D))
u=new A.aM($.aP,y.cF)
p=new A.bt(u,y.V)
if(J.t(r.readyState,1))p.df(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i5(new B.Nc("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r4(r,"open",!1,y.C).gR(0).bm(0,new B.aGK(p,q),y.H)
t=y.C
s=y.H
new A.r4(r,"error",!1,t).gR(0).bm(0,new B.aGL(p,q),s)
A.ic(r,"message",new B.aGM(q),!1,y.m)
new A.r4(r,"close",!1,t).gR(0).bm(0,new B.aGN(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ckd,w)},
Bz:function Bz(d,e){this.a=d
this.b=e},
aGK:function aGK(d,e){this.a=d
this.b=e},
aGL:function aGL(d,e){this.a=d
this.b=e},
aGM:function aGM(d){this.a=d},
aGN:function aGN(d,e){this.a=d
this.b=e},
cmV(){return new B.Nb("Connection Closed")},
wo:function wo(){},
MD:function MD(d){this.a=d},
HZ:function HZ(d){this.a=d},
In:function In(d,e){this.a=d
this.b=e},
Nc:function Nc(d){this.a=d},
Nb:function Nb(d){this.a=d},
cIx(d){var x=null,w=$.aP,v=new B.ak5(y.Z),u=y.X,t=A.iu(x,x,x,!0,u),s=A.iu(x,x,x,!0,u)
v.a=B.cu_(new A.dc(s,A.y(s).i("dc<1>")),new A.Pd(t),!0,u)
v.b=B.cu_(new A.dc(t,A.y(t).i("dc<1>")),new A.Pd(s),!1,u)
v=new B.aCO(new A.bt(new A.aM(w,y.d4),y.w),v)
v.aRG(d)
return v},
aCO:function aCO(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aCS:function aCS(d){this.a=d},
aCP:function aCP(d){this.a=d},
aCQ:function aCQ(d){this.a=d},
aCR:function aCR(d,e){this.a=d
this.b=e},
aCT:function aCT(d){this.a=d},
ayW:function ayW(d,e){this.b=d
this.a=e},
alG:function alG(d){this.a=d},
d1n(d){switch(d){case"new":return D.bbb
case"checking":return D.bbc
case"connected":return D.bbe
case"completed":return D.bbd
case"failed":return D.Sk
case"disconnected":return D.bbg
case"closed":return D.Sl
case"count":return D.bbf}return D.Sl},
d1o(d){switch(d){case"new":return D.Sm
case"gathering":return D.bbh
case"complete":return D.bbi}return D.Sm},
d45(d){switch(d){case"stable":return D.bbj
case"have-local-offer":return D.bbk
case"have-local-pranswer":return D.bbm
case"have-remote-offer":return D.bbl
case"have-remote-pranswer":return D.bbn
case"closed":return D.Sv}return D.Sv},
d3p(d){switch(d){case"new":return D.Sp
case"connecting":return D.Sq
case"connected":return D.Sr
case"closed":return D.xD
case"disconnected":return D.So
case"failed":return D.Sn}return D.xD},
cD9(d){if(d==null)return null
return $.d4x.h(0,d)},
zv:function zv(d,e){this.a=d
this.b=e},
WH:function WH(d,e){this.a=d
this.b=e},
zt:function zt(d,e){this.a=d
this.b=e},
p_:function p_(d,e){this.a=d
this.b=e},
ahA:function ahA(d,e){this.a=d
this.b=e},
zu:function zu(d,e){this.a=d
this.b=e},
b0H:function b0H(){},
Ux:function Ux(){},
Ko:function Ko(){},
aWC:function aWC(){},
Lr:function Lr(d,e,f){this.a=d
this.b=e
this.c=f},
WI:function WI(){},
cmb:function cmb(){},
ahy:function ahy(){},
Ls:function Ls(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Lq:function Lq(d){this.b=d},
b0T:function b0T(d){this.d=d},
WJ:function WJ(){},
b0Y:function b0Y(){},
EV:function EV(d,e){this.a=d
this.b=e},
Z_:function Z_(d,e,f){this.a=d
this.b=e
this.d=f},
WK:function WK(d,e){this.b=d
this.c=e},
WM:function WM(d,e,f){this.a=d
this.b=e
this.c=f},
coH(){var x=0,w=A.l(y.H),v
var $async$coH=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$coH,w)},
clc(d){var x=0,w=A.l(y.y)
var $async$clc=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$clc,w)},
afQ(d){var x=0,w=A.l(y.H),v
var $async$afQ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bcc("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$afQ)
case 2:return A.j(null,w)}})
return A.k($async$afQ,w)},
aYL(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aYL=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.iC(y.f.a(A.Hk(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0i(0,u),$async$aYL)
case 5:case 4:v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aYL,w)},
bcc(d,e,f,g){return B.cTe(d,e,f,g,f.i("0?"))},
cTe(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcc=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcb(),$async$bcc)
case 3:v=D.NT.cj(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcc,w)},
bcb(){var x=0,w=A.l(y.H),v,u
var $async$bcb=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cy_?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.NT.cj("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bcb)
case 4:$.cy_=!0
case 3:return A.j(null,w)}})
return A.k($async$bcb,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.IZ.prototype={
F(d,e){this.a.F(0,e)},
eb(d,e){this.a.eb(d,e)},
an(d){return this.a.an(0)},
$ieL:1}
B.Yz.prototype={
ih(d){var x=A.cC("subscription"),w=A.iu(new B.b7w(x),null,null,!0,this.$ti.y[1])
x.b=d.iv(new B.b7x(this,w),w.gpJ(w),w.gu6())
return new A.dc(w,A.y(w).i("dc<1>"))}}
B.aEo.prototype={}
B.Mb.prototype={}
B.abo.prototype={}
B.xX.prototype={
O(){return new B.a1l(A.b2(y.N),C.a0)}}
B.a1l.prototype={
V(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b6b(B.cwd(),B.cwd())
p.d!==$&&A.aN()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.ab4(new A.dn(o,o,y.g),new A.dn(o,o,y.n))
p.e!==$&&A.aN()
p.e=v
x.ch=new B.bm7(p)
p.fy=!0
p.fx!==$&&A.aN()
p.fx=new B.af0()
u=w.x
if(u!=null){t=$.jR()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jR()
t=p.r
s=w.e
q=w.d
u.bBo(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.VA()
return}if(x.f)p.WV()
p.tv()},
WV(){var x=0,w=A.l(y.H),v,u=this,t
var $async$WV=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.uK("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$WV)
case 3:case 1:return A.j(v,w)}})
return A.k($async$WV,w)},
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
if(x.fy)w.hz()
w=$.jR()
if(!(w.r&&w.a===x.r&&!x.y)){B.cfb()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.Q3()}x.a6()},
VA(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VA=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.gxe()
o=$.jR()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qm(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aD(o,0,!1).ei(m)}B.cBI(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$VA)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.cmo(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mw(A.b("Appel termin\xe9"))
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
break}n.f=new B.blW(s)
n.r=new B.blX(s)
n.w=new B.blY(s)
s.z=!0
if(o)s.k(new B.blZ())
s.dx=A.hN(C.cg,new B.bm_(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).dl(s.gayv())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).dl(new B.bm0())
s.cy=A.hN(C.ed,new B.bm1(s))
s.yO()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VA,w)},
b0T(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dj(C.ee,new B.bly(this))},
tv(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tv=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tv)
case 10:r=e
j=s.r=B.aEp(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.c(i.GA(j.c),$async$tv)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jR()
i.bB1(j)
B.cBI(s.r)
if(s.a.f)i.a1W()
q=B.aEp(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mw(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.gxe()
g="ice"
s.a.toString
j=$.ao()
p=j.a2Y()
o=s.M7()
x=12
return A.c(p,$async$tv)
case 12:n=e
m=B.cKd(n)
x=15
return A.c(o,$async$tv)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.blB(s))
x=16
return A.c(A.fm(C.oi,null,y.z),$async$tv)
case 16:if(s.c==null){x=1
break}s.mw(null)
x=1
break
case 14:s.b0T()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xn(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tv)
case 17:j.f=new B.blC(s)
j.r=new B.blD(s)
j.w=new B.blE(s)
if(s.c==null){x=1
break}s.k(new B.blF(s))
i.bIC()
s.dx=A.hN(C.cg,new B.blG(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).dl(s.gayv())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).dl(new B.blH())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ao()
j.a1j(C.d.ja("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hN(C.ed,new B.blI(s))
s.yO()
u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
if(s.c==null){x=1
break}A.rj().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aGR(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cN?k.a:s.bd_(g)
j.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
s.mw(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tv,w)},
bd_(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
M7(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$M7=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9m(),$async$M7)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HD(!1),$async$M7)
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
return A.k($async$M7,w)},
a9m(){var x=0,w=A.l(y.y),v,u=this
var $async$a9m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBx(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9m,w)},
yO(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yO=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$yO)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.ayw(B.cmo(q))}u=2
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
return A.k($async$yO,w)},
ayw(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Nd(d)
break
case"reponse":if(!t.a.f)return
v=B.cCG(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0h(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bm(0,new B.bm3(t),y.a).h6(new B.bm4(t))
break
case"candidat_ice":u=B.d_i(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a08(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KA()
break
case"refuse":t.mw(A.b("Appel refus\xe9"))
break
case"annule":t.mw(A.b("Appel annul\xe9"))
break
case"termine":t.mw(A.b("Appel termin\xe9"))
break}},
KA(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KA=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r4(),$async$KA)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.blx(s))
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
return A.c(q.FY(),$async$KA)
case 14:r=e
if(s.c!=null&&!s.y)s.Xd("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$KA,w)},
Nd(d){return this.bmb(d)},
bmb(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Nd=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cCG(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r4(),$async$Nd)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.blS(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.blT(s))
$.jR().aEN("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.FZ(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Nd)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Zo()
s.Xd("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nd,w)},
Zo(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Zo=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.de()
u.k(new B.blP(u,!1))
t=$.jR()
t.bL3()
s=u.Q
t.ai9(u.as,s)
B.coH()
case 1:return A.j(v,w)}})
return A.k($async$Zo,w)},
yH(d,e,f){return this.b2W(d,e,f)},
Xd(d,e){return this.yH(d,e,!0)},
b2W(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yH=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.c(s.aCC(t.r,e,d),$async$yH)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yH,w)},
N1(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$N1=A.h(function(d,e){if(d===1){t=e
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
q=$.ao()
x=9
return A.c(q.QC(r,"termine"),$async$N1)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.cfb()
$.jR().Ti()
r=s.c
if(r!=null)A.O(r,!1).bu()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$N1,w)},
avX(){var x=this
if(!x.x||x.y)return
$.jR().bMU()
x.k(new B.blQ(x))
$.aU.aR$.push(new B.blR(x))},
mw(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.Y(0)
x=v.fx
x===$&&A.e()
x.de()
x=v.r
if(x.length!==0){v.a.toString
w=$.ao()
w.QC(x,"termine").h6(new B.bm2())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.P(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.r,u,u,u,u,u,u,u,u,u))
B.cfb()
$.jR().Ti()
x=v.c
if(x!=null)A.O(x,!1).bu()},
VK(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8o(u),$async$VK)
case 2:if(v.c!=null)v.k(new B.blt(v,u))
$.jR().ai9(v.as,u)
return A.j(null,w)}})
return A.k($async$VK,w)},
VJ(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VJ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.VB(!v.as),$async$VJ)
case 2:u=$.jR()
t=v.Q
u.ai9(v.as,t)
return A.j(null,w)}})
return A.k($async$VJ,w)},
VB(d){return this.aUv(d)},
aUv(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VB=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.IV(d),$async$VB)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ak(o)
A.rj().$1("Appel : haut-parleur impossible : "+A.aGR(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.blq(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VB,w)},
CE(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CE=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fd(),$async$CE)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Uv(!0),$async$CE)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.blr(u))
$.jR().aEM(!0)
u.Xd("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Uv(q),$async$CE)
case 7:if(u.c!=null)u.k(new B.bls(u,q))
$.jR().aEM(q)
case 1:return A.j(v,w)}})
return A.k($async$CE,w)},
JR(){var x=0,w=A.l(y.H),v=this,u
var $async$JR=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0r(),$async$JR)
case 2:return A.j(null,w)}})
return A.k($async$JR,w)},
axD(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jR()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b4(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b4(C.e.l(C.e.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
VL(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$VL=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fd(),$async$VL)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.blw(u))
$.jR().aEN("video")
u.Xd("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$VL,w)},
Jv(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$Jv=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.US(),$async$Jv)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c6(s)?A.b("Statistiques indisponibles pour cet appel."):B.cBT(s)
t=u.c
t.toString
x=4
return A.c(A.bE(null,null,!0,null,new B.blp(r),t,null,!0,y.H),$async$Jv)
case 4:case 1:return A.j(v,w)}})
return A.k($async$Jv,w)},
JU(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$JU=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fk(),$async$JU)
case 5:if(u.c!=null)u.k(new B.blu())
x=1
break
case 4:x=6
return A.c(t.Ba(),$async$JU)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.P(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.blv())
case 1:return A.j(v,w)}})
return A.k($async$JU,w)},
bgp(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az6,u,u,new B.blK(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d_,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.av(x?D.aww:D.awr,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.blL(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d_,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.az4,u,u,new B.blM(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d_,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.ayN,u,u,new B.blN(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d_,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dG(D.tx,new B.blO(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qm(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dZ(p,B.cmd(o.e,!1,D.Sw),C.u,!1,p,q.ganH(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b0)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bf(A.A(A.a([new B.OH(x,v,u,56,p),C.W,B.cAv(x,22),C.v,A.d(q.axD(),p,p,p,p,p,D.yW,p,p,p)],y.p),C.n,C.j,C.H),p,p)}x=A.a([A.zo(0,x)],y.p)
if(q.ch)x.push(A.eR(p,A.iI(A.Q(12),B.cmd(o.d,!0,D.Sw),C.aP),160,p,p,16,16,110))
if(q.ch)x.push(A.eR(p,new A.ae(36,36,A.aE(!1,D.az5,C.l,p,C.q,p,p,p,p,q.ganH(),p,A.co(C.ahd,p,p,p,p,C.T,C.cA,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eR(p,new B.a03(q.gavW(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eR(24,B.cyq(q.ay,!0,v,o,q.ganL(),q.ganG(),q.ganI(),q.ganJ(),q.gaup(),q.gavC(),!0),p,p,0,0,p,p))
x=A.eg(C.bm,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eR(p,A.qm(B.cmd(o.e,!1,D.xF),0),1,p,0,p,0,1))
if(q.x)v.push(A.eR(p,new B.a03(q.gavW(),p),p,p,16,p,16,p))
o=B.cAv(q.a.e,24)
u=A.d(q.axD(),p,p,p,p,p,D.yW,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.W(A.bf(new B.OH(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.W,o,C.v,new A.J(C.ow,u,p),t,B.cyq(q.ay,!1,r,s,q.ganL(),q.ganG(),q.ganI(),q.ganJ(),q.gaup(),q.gavC(),q.x),C.W],x),C.n,C.j,C.k))
v=A.eg(C.bm,v,C.m,C.bk,p)
o=v}return A.EL(w,A.dB(p,C.i,A.ea(!0,o,C.T,!0),p,p,p),new B.bm5(q),y.K)}}
B.aob.prototype={
v(d){var x,w,v=this,u=null,t=A.Q(28),s=A.W(new B.Au(C.vb,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awy:D.awz,q=A.b("Appel vid\xe9o")
r=A.W(new B.Au(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awh:D.awg
w=y.p
q=A.U(A.a([s,r,A.W(new B.Au(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.j,C.k,u,u)
x=A.b("Plus")
return A.T(u,A.A(A.a([q,C.W,A.U(A.a([A.W(new B.Au(C.Ek,!1,x,v.r?v.Q:u,u,u),1),A.W(new B.Au(D.Ef,!1,A.b("Terminer"),v.as,C.bM,u),1),D.asZ],w),C.n,u,C.j,C.k,u,u)],w),C.n,C.j,C.H),C.l,u,u,new A.Z(D.tx,u,u,t,u,u,C.z),u,u,u,C.ou,D.amZ,u,u,u)}}
B.a03.prototype={
v(d){var x=null
return A.A(A.a([new A.ae(48,48,A.aE(!1,D.ayM,C.l,x,C.q,x,x,x,x,this.c,x,A.co(C.i_,x,x,x,x,C.T,C.cA,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Wu,x,x,x)],y.p),C.n,C.j,C.H)}}
B.Au.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.i_
if(!r)x=C.f
else x=u.d?C.i:C.f
r=u.f
w=r==null?0.4:1
v=A.co(s,t,t,t,t,C.T,C.cA,t,t)
return A.qm(A.A(A.a([new A.ae(72,72,A.aE(!1,A.av(u.c,x,t,t,30),C.l,t,C.q,t,t,t,t,r,t,v),t),C.v,A.d(u.e,t,t,t,t,t,D.bka,C.a1,t,t)],y.p),C.n,C.j,C.H),w)}}
B.OH.prototype={
O(){return new B.ats(null,null)}}
B.ats.prototype={
V(){var x,w=this
w.a_()
x=A.cy(null,A.cT(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.SZ(0,!0)
w.d!==$&&A.aN()
w.d=x},
aT(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cT(0,0,x?1100:2400,0)
w.SZ(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aQL()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iH(v,x,v,v,t):A.iH(C.p,v,A.d(B.cC8(u.c),v,v,v,v,v,A.r(v,v,C.i,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ae(r,r,A.hG(q,new B.c05(w,s),u),v)}}
B.a82.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a6()},
bQ(){this.cq()
this.cd()
this.en()}}
B.b6b.prototype={
HD(d){return this.bKL(!1)},
bKL(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HD=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iM(0),$async$HD)
case 3:$.aC9()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Uw().BI(0,A.X(["audio",r,"video",!1],s,y.z)),$async$HD)
case 4:q=f
u.b=q
t.sBX(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HD,w)},
xn(d,e){return this.bLC(d,!1)},
bLC(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xn=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iM(0),$async$xn)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HD(!1),$async$xn)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aC9().ag8(d,A.z(y.N,y.z)),$async$xn)
case 6:t=v.a=g
s=u.II(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a05(0,p,u),$async$xn)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.Eb(),$async$xn)
case 11:t.e=new B.b6d(v)
t.Q=new B.b6e(v)
t.d=new B.b6f(v)
return A.j(null,w)}})
return A.k($async$xn,w)},
b0E(d){var x,w,v,u=this
u.c=d
x=d.qm(0)
w=x.length!==0?C.c.gR(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBX(0,d)
u.JJ()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBX(0,d)
v=u.r
if(v!=null)v.$0()}}},
JJ(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$JJ=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.U_(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aYL(n,s),$async$JJ)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ak(l)
A.rj().$1("Appel : volume distant impossible : "+A.aGR(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$JJ,w)},
Eb(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Eb=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cPN(o)
m=B.cPM(o)
B.cPL(o)
r=new B.b0T(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.IZ(r),$async$Eb)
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
return A.k($async$Eb,w)},
FY(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FY=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1z(0),$async$FY)
case 3:t=e
x=4
return A.c(s.IX(0,t),$async$FY)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FY,w)},
FZ(d){return this.bAc(d)},
bAc(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FZ=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.J_(0,new B.EV(d.h(0,"sdp"),d.h(0,"type"))),$async$FZ)
case 3:x=4
return A.c(s.a1v(0),$async$FZ)
case 4:t=f
x=5
return A.c(s.IX(0,t),$async$FZ)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FZ,w)},
a0h(d){return this.bvD(d)},
bvD(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0h=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.J_(0,new B.EV(d.h(0,"sdp"),d.h(0,"type"))),$async$a0h)
case 2:return A.j(null,w)}})
return A.k($async$a0h,w)},
a08(d){return this.bvi(d)},
bvi(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a08=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a0_(new B.Lr(A.ad(d.h(0,"candidate")),A.ad(d.h(0,"sdpMid")),A.e6(d.h(0,"sdpMLineIndex")))),$async$a08)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a08,w)},
a8o(d){return this.aKF(d)},
aKF(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8o=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.U_(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8o,w)},
IV(d){return this.aKt(d)},
aKt(d){var x=0,w=A.l(y.H),v=this
var $async$IV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.afQ(d),$async$IV)
case 2:v.CW=d
x=3
return A.c(v.JJ(),$async$IV)
case 3:return A.j(null,w)}})
return A.k($async$IV,w)},
Uv(d){return this.aKk(d)},
aKk(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$Uv=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qm(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$Uv,w)},
a0r(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0r=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qm(0)
if(s==null)s=D.HR
if(s.length===0){x=1
break}x=3
return A.c(B.clc(C.c.gR(s)),$async$a0r)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0r,w)},
r4(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r4=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qm(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aC9()
m=y.N
l=y.S
x=7
return A.c(new B.Uw().BI(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r4)
case 7:r=a2
q=J.cr7(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fs(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dS(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cJ(m,y.H),$async$r4)
case 8:s.d.sBX(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cHK(e,p,m),$async$r4)
case 9:o=a2
s.as=o
x=10
return A.c(s.Eb(),$async$r4)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cr6(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9l(n)
if(!i.b(g)){f=new A.aM($.aP,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r4)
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
return A.k($async$r4,w)},
Fd(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fd=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r4(),$async$Fd)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.FY(),$async$Fd)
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
return A.k($async$Fd,w)},
Ba(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Ba=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cn()===C.b9){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aC9()
x=7
return A.c(new B.Uw().Iv(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$Ba)
case 7:q=a3
p=J.cr7(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fs(p)
l=s.b
k=l==null?null:l.qm(0)
n=k==null?D.HR:k
s.ax=J.az(n)!==0?J.fs(n):null
x=8
return A.c(r.a6D(o),$async$Ba)
case 8:s.at=q
s.ay=!0
s.d.sBX(0,q)
x=9
return A.c(s.Eb(),$async$Ba)
case 9:o.c=new B.b6c(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cr6(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9l(m)
if(!g.b(e)){d=new A.aM($.aP,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Ba)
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
return A.k($async$Ba,w)},
Fk(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fk=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6D(q),$async$Fk)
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
o=o==null?null:o.II(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9l(p)
if(!k.b(i)){h=new A.aM($.aP,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fk)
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
s.d.sBX(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fk,w)},
US(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$US=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aJ
x=1
break}u=4
x=7
return A.c(J.cI8(o),$async$US)
case 7:r=e
q=B.d3N(r,s.Q)
s.Q=q
A.rj().$1("Appel : statistiques : "+B.cBT(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aJ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$US,w)},
hz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hz=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.II(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9l(r)
if(!m.b(k)){j=new A.aM($.aP,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hz)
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
return A.c(B.afQ(!1),$async$hz)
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
p=p==null?null:p.an(0)
x=20
return A.c(y.x.b(p)?p:A.cJ(p,y.H),$async$hz)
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
p=p==null?null:p.II(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9l(q)
if(!m.b(k)){j=new A.aM($.aP,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hz)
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
return A.c(s.d.m(),$async$hz)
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
return A.c(s.e.m(),$async$hz)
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
return A.k($async$hz,w)}}
B.ab4.prototype={
gby7(){return this.b!=null&&!this.e},
a1j(d,e){return this.by8(d,e)},
by8(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1j=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JI(),$async$a1j)
case 2:return A.j(null,w)}})
return A.k($async$a1j,w)},
JI(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JI=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cIx(B.ckd(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JI)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkL().a.F(0,C.aa.eB(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dc(o,A.y(o).i("dc<1>")).bz(s.gblf(),!0,s.gbjm(),new B.aHT(s))
u=2
x=6
break
case 4:u=3
m=t
s.acK()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JI,w)},
blg(d){var x,w,v,u
try{x=C.aa.cP(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.cmo(w))}catch(u){}},
acK(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aNy[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dj(A.cT(0,0,0,x),new B.aHU(w))},
Q3(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Q3=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$Q3)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkL().an(0)
x=7
return A.c(y._.b(s)?s:A.cJ(s,y.z),$async$Q3)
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
return A.k($async$Q3,w)}}
B.af0.prototype={
uK(d){return this.bHI(d)},
bHI(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uK=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QB():r).aV(0),$async$uK)
case 6:r=t.a
r.toString
x=7
return A.c(r.vh(A.xn(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$uK)
case 7:x=8
return A.c(t.a.jE(C.Nq),$async$uK)
case 8:x=9
return A.c(t.a.iX(1),$async$uK)
case 9:x=10
return A.c(t.a.eq(0),$async$uK)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ak(p)
A.rj().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uK,w)},
de(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$de=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aV(0)
x=6
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$de)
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
hz(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hz=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$hz)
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
return A.k($async$hz,w)}}
B.b0I.prototype={
ag8(d,e){return this.bzM(d,e)},
bzM(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$ag8=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i3(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.ce(t)))
t=J.o(s)
v=B.cPK(C.dd.gnx().bg(new A.fu(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ag8,w)}}
B.qe.prototype={
U_(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.h_(w,new B.aWS(x))
return x},
qm(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.h_(w,new B.aWT(x))
return x},
II(d){var x=A.G(this.U_(0),!0,y.G)
C.c.t(x,this.qm(0))
return x}}
B.afv.prototype={
aSf(d){var x=this,w=x.d
w.addEventListener("ended",A.c9(new B.aWP(x)))
w.addEventListener("mute",A.c9(new B.aWQ(x)))
w.addEventListener("unmute",A.c9(new B.aWR(x)))},
slN(d,e){this.d.enabled=e},
a0i(d,e){return this.bvG(0,e)},
bvG(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0i=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dO(v.d.applyConstraints(y.m.a(A.ce(e))),y.X),$async$a0i)
case 2:return A.j(null,w)}})
return A.k($async$a0i,w)},
aV(d){var x=0,w=A.l(y.H),v=this
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aV,w)}}
B.Uw.prototype={
BI(d,e){return this.aJt(0,e)},
aJt(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BI=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d1Q())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fQ(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aWE())
e.ce(0,"audio",new B.aWF())}catch(a0){A.ri("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fI(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.h_(s,new B.aWG(r))
J.fQ(e.h(0,"audio"),"optional")
J.n4(e.h(0,"audio"),r)}}catch(a0){q=A.ak(a0)
p=A.bC(a0)
A.ri("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.ce(e)
x=10
return A.c(A.dO(o.getUserMedia(h.a(n)),h),$async$BI)
case 10:m=a2
i=m
h=i.id
v=new B.qe(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dO(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BI)
case 11:l=a2
h=l
g=h.id
v=new B.qe(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
i=J.o(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$BI,w)},
Iv(d){return this.aIS(d)},
aIS(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Iv=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.ce(d)
n=y.m
x=10
return A.c(A.dO(s.getDisplayMedia(n.a(r)),n),$async$Iv)
case 10:q=f
n=q
m=n.id
v=new B.qe(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.ce(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dO(n.getUserMedia({video:m,audio:l}),y.m),$async$Iv)
case 11:p=f
l=p
m=l.id
v=new B.qe(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ak(j)
n=J.o(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Iv,w)}}
B.ahx.prototype={
aSp(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c9(new B.b0K(x)))
w.addEventListener("icecandidate",A.c9(new B.b0L(x)))
w.addEventListener("iceconnectionstatechange",A.c9(new B.b0M(x)))
w.onicegatheringstatechange=A.c9(new B.b0N(x))
w.addEventListener("signalingstatechange",A.c9(new B.b0O(x)))
if(!$.cpG())w.addEventListener("connectionstatechange",A.c9(new B.b0P(x)))
w.addEventListener("negotiationneeded",A.c9(new B.b0Q(x)))
w.addEventListener("track",A.c9(new B.b0R(x)))},
a1z(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1z=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createOffer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a1z)
case 3:t=f
v=new B.EV(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1z,w)},
a1v(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1v=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dO(s.createAnswer(y.m.a(A.ce(A.z(y.N,y.z)))),y.A),$async$a1v)
case 3:t=f
v=new B.EV(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1v,w)},
IX(d,e){return this.aKz(0,e)},
aKz(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IX=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$IX)
case 2:return A.j(null,w)}})
return A.k($async$IX,w)},
J_(d,e){return this.aKP(0,e)},
aKP(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$J_=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dO(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$J_)
case 2:return A.j(null,w)}})
return A.k($async$J_,w)},
a0_(d){return this.buP(d)},
buP(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a0_=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dO(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a0_)
case 2:return A.j(null,w)}})
return A.k($async$a0_,w)},
Ub(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Ub=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dO(r.getStats(),y.m),$async$Ub)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8s(new B.b0S(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ub,w)},
an(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$an=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$an,w)},
a05(d,e,f){return this.bvc(0,e,f)},
bvc(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a05=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahz(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a05,w)}}
B.ahz.prototype={
a6D(d){return this.bNn(d)},
bNn(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6D=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ak(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6D,w)},
IZ(d){return this.aKH(d)},
aKH(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$IZ=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ac<1,at<p,@>>")
n=A.ce(A.G(new A.ac(o,new B.b0X(),n),!0,n.i("aF.E")))
o=n==null?A.ce([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dO(p.setParameters(r),y.X),$async$IZ)
case 7:x=8
return A.c(A.dS(!0,y.y),$async$IZ)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.ak(l)
if(y.L.b(p)){q=p
throw A.m("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IZ,w)}}
B.cmc.prototype={
aV(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ak(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aV,w)}}
B.WL.prototype={
saF0(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.GO()
if(x!=null)x.style.objectFit=e},
ayD(){var x=this,w=x.GO(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aBA(u,x.z!=null,0,t))},
sBX(d,e){var x,w,v,u,t=this
if(e==null){x=t.GO()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qm(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.U_(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b2N()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.GO()
if(u!=null){u.srcObject=t.x
x=t.GO()
x.toString
t.ann(x)}t.sp(0,t.a.byC(t.z!=null))},
b2N(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
GO(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.GO()
t=q==null
if(!t)q.removeAttribute("src")
if(!t)q.load()
t=u.w
if(t!=null)t.remove()
p=self.document.getElementById("html_webrtc_audio_manager_list")
if(p!=null&&!p.hasChildNodes())p.remove()
v=u.eU()
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iM(d){var x=0,w=A.l(y.H),v=this
var $async$iM=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.HD()
$.rm().uV("RTCVideoRenderer-"+v.Q,new B.b12(v),!0)
return A.j(null,w)}})
return A.k($async$iM,w)},
ann(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.WN.prototype={
O(){return new B.WO()}}
B.WO.prototype={
V(){var x,w,v=this
v.a_()
v.a.c.ad(0,v.gbeQ())
x=v.a
w=x.c
w.as=x.e
w.saF0(0,x.d===D.xF?"contain":"cover")},
beR(){if(this.c!=null)this.k(new B.b13())},
m(){if(this.c!=null)this.a6()},
aT(d){var x,w
this.ba(d)
A.dj(A.cT(0,0,10,0),new B.b15(this))
x=this.a
w=x.c
w.saF0(0,x.d===D.xF?"contain":"cover")},
v(d){return new A.hc(new B.b14(this),null)}}
B.adF.prototype={
aRW(d,e,f,g){var x=this,w=$.aP
x.a!==$&&A.aN()
x.a=new B.a25(d,x,new A.bt(new A.aM(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.Yz(g.i("@<0>").aY(g).i("Yz<1,2>")).ih(f.a)
w=A.iu(null,new B.aPQ(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
auf(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.an(0)}}
B.a25.prototype={
F(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
eb(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.b5T(d,e)},
hp(d){return this.eb(d,null)},
b5T(d,e){var x=this
if(x.w){x.a.a.eb(d,e)
return}x.c.ks(d,e)
x.aug()
x.b.auf()
x.a.a.an(0).h6(new B.bq2())},
an(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auf()
x.c.df(0,x.a.a.an(0))}return x.c.a},
aug(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieL:1}
B.ak5.prototype={}
B.ak6.prototype={}
B.Bz.prototype={
aoX(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.In(d,e))
x.an(0)},
akZ(d){var x
if((this.b.b&4)!==0)throw A.m(B.cmV())
x=A.ce(d)
x.toString
this.a.send(x)},
A3(d,e,f){return this.bxL(0,e,f)},
bxL(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A3=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cmV())
u.an(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A3,w)},
$icmU:1}
B.wo.prototype={}
B.MD.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MD&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.HZ.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.HZ&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hB(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.In.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.In&&e.a===this.a&&e.b===this.b},
gH(d){return A.hB([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Nc.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibJ:1}
B.Nb.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aCO.prototype={
gkL(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aQ()
v=w.w=new B.ayW(w,x)}return v},
aRG(d){d.iR(0,new B.aCS(this),new B.aCT(this),y.a)}}
B.ayW.prototype={
an(d){var x=this.b
x.e=x.d=null
return this.aMP(0)}}
B.alG.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibJ:1}
B.zv.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WH.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zt.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p_.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahA.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zu.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b0H.prototype={}
B.Ux.prototype={}
B.Ko.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWC.prototype={}
B.Lr.prototype={}
B.WI.prototype={}
B.cmb.prototype={}
B.ahy.prototype={}
B.Ls.prototype={}
B.Lq.prototype={}
B.b0T.prototype={}
B.WJ.prototype={}
B.b0Y.prototype={}
B.EV.prototype={}
B.Z_.prototype={}
B.WK.prototype={}
B.WM.prototype={
aBA(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WM(x,w,v)},
byC(d){return this.aBA(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Mb)","bW(Lr)","bW(WK)","bW(p_)","~(@)","qe(@)","Lq(aJ)","at<p,@>(Ls)","bW(cmU)","~(wo)"])
B.b7w.prototype={
$0(){return J.cHN(this.a.bp())},
$S:1}
B.b7x.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ak(v)
if(y.i.b(u)){x=u
w=A.bC(v)
this.b.eb(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cg2.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.eB(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cg1.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEq.prototype={
$1(d){if(d==null)return null
return A.bq(J.o(d))},
$S:103}
B.bm7.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bm6())},
$S:0}
B.bm6.prototype={
$0(){},
$S:0}
B.blW.prototype={
$1(d){this.a.yH("candidat_ice",d,!1)},
$S:159}
B.blX.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blV(x))},
$S:0}
B.blV.prototype={
$0(){return this.a.id=!0},
$S:0}
B.blY.prototype={
$0(){this.a.mw(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.blZ.prototype={
$0(){},
$S:0}
B.bm_.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blU(x,w))},
$S:32}
B.blU.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bm0.prototype={
$1(d){},
$S:243}
B.bm1.prototype={
$1(d){this.a.yO()},
$S:32}
B.bly.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yH("annule",C.aJ,!1)
x.mw(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.blB.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.blC.prototype={
$1(d){this.a.yH("candidat_ice",d,!1)},
$S:159}
B.blD.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blA(x))},
$S:0}
B.blA.prototype={
$0(){return this.a.id=!0},
$S:0}
B.blE.prototype={
$0(){this.a.mw(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.blF.prototype={
$0(){return this.a.z=!0},
$S:0}
B.blG.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blz(x,w))},
$S:32}
B.blz.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.blH.prototype={
$1(d){},
$S:243}
B.blI.prototype={
$1(d){this.a.yO()},
$S:32}
B.bm3.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Zo()},
$S:36}
B.bm4.prototype={
$1(d){this.a.mw(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.blx.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.blS.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.blT.prototype={
$0(){return this.a.at=!0},
$S:0}
B.blP.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aD(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.blQ.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.blR.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).bu()},
$S:8}
B.bm2.prototype={
$1(d){return A.z(y.N,y.z)},
$S:179}
B.blt.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.blq.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.blr.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bls.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.blw.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.blp.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d_,x,x,x),v=this.a,u=A.cP(A.d(v,x,x,x,x,x,C.d_,x,x,x),x,C.u,x,x,x,C.I)
return A.bP(A.a([A.aH(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.bln(d),x,x),A.aH(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.q,x,x,x,x,new B.blo(v,d),x,x)],y.p),D.tx,u,x,w)},
$S:9}
B.bln.prototype={
$0(){return A.O(this.a,!1).bu()},
$S:0}
B.blo.prototype={
$0(){var x,w,v=null
A.rB(new A.ok(this.a))
x=this.b
A.O(x,!1).bu()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.P(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.r,v,v,v,v,v,v,v,v,v))},
$S:0}
B.blu.prototype={
$0(){},
$S:0}
B.blv.prototype={
$0(){},
$S:0}
B.blK.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JR()},
$S:0}
B.blL.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JU()},
$S:0}
B.blM.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.Jv()},
$S:0}
B.blN.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).RS().bm(0,new B.blJ(x),y.H)},
$S:0}
B.blJ.prototype={
$1(d){return this.a.avX()},
$S:5}
B.blO.prototype={
$1(d){return A.ea(!0,A.A(this.a,C.n,C.j,C.H),C.T,!0)},
$S:74}
B.bm5.prototype={
$2(d,e){if(!d)this.a.N1()},
$S:202}
B.c05.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cxy(A.T(u,u,C.l,u,u,new A.Z(u,u,A.b1(C.p.aO(t*(1-s)),C.x,3),u,u,u,C.aV),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.T(u,u,C.l,u,u,new A.Z(u,u,A.b1(C.p,C.x,2),u,u,u,C.aV),u,w,u,u,u,u,u,w)
e.toString
return A.eg(C.a2,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1250}
B.cgx.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1251}
B.b6d.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6e.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gR(x):null
if(w!=null)this.a.b0E(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6f.prototype={
$1(d){var x
if(d===D.Sk){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6c.prototype={
$0(){var x=this.a
if(x.ay){x.Fk()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aHT.prototype={
$1(d){return this.a.acK()},
$S:24}
B.aHU.prototype={
$0(){var x=this.a
if(!x.e)x.JI()},
$S:0}
B.chh.prototype={
$1(d){return d.length!==0},
$S:6}
B.aWS.prototype={
$1(d){return this.a.push(B.clz(d))},
$S:24}
B.aWT.prototype={
$1(d){return this.a.push(B.clz(d))},
$S:24}
B.aWP.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:27}
B.aWQ.prototype={
$1(d){},
$S:27}
B.aWR.prototype={
$1(d){},
$S:27}
B.aWE.prototype={
$0(){return!1},
$S:39}
B.aWF.prototype={
$0(){return!1},
$S:39}
B.aWG.prototype={
$1(d){J.h_(d,new B.aWD(this.a))},
$S:159}
B.aWD.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:45}
B.b0K.prototype={
$1(d){},
$S:27}
B.b0L.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lr(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:27}
B.b0M.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d1n(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cpG())switch(w.cx.a){case 0:w.cy=D.Sp
break
case 1:w.cy=D.Sq
break
case 3:w.cy=D.Sr
break
case 5:w.cy=D.Sn
break
case 6:w.cy=D.So
break
case 7:w.cy=D.xD
break
default:break}},
$S:34}
B.b0N.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d1o(w.iceGatheringState)},
$S:34}
B.b0O.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d45(w.signalingState)},
$S:34}
B.b0P.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d3p(w.connectionState)},
$S:34}
B.b0Q.prototype={
$1(d){},
$S:34}
B.b0R.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.clz(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
v=J.cG(w,new B.b0J(v),y.h)
u.$1(new B.WK(A.G(v,!0,v.$ti.i("aF.E")),x))}},
$S:27}
B.b0J.prototype={
$1(d){return new B.qe(d,d.id,this.a.as)},
$S:z+7}
B.b0S.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hk(d)),u=A.z(y.N,y.z)
for(x=v.ge3(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Z_(d.id,d.type,u))},
$S:1252}
B.b0W.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hk(d)),u=J.dv(v)
if(u.ag(v,w))u.j(v,w,C.h.D(A.ie(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Lq(x)},
$S:z+8}
B.b0V.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hk(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.bx(j)
x=d.maxFramerate
x=x==null?o:A.bx(x)
w=d.minBitrate
w=w==null?o:A.bx(w)
v=d.numTemporalLayers
v=v==null?o:A.bx(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.bx(t)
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
k=B.cD9(p.h(0,"priority"))
l=k==null?D.xE:k
this.a.push(new B.Ls(q,r,s,u,t,v,w,x,j,l,B.cD9(p.h(0,"networkPriority"))))},
$S:24}
B.b0U.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bx(v)
u=d.parameters
u=u==null?s:A.Hk(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahy())},
$S:24}
B.b0X.prototype={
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
x=$.cHr()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.chr.prototype={
$1(d){return J.hW(self.window.navigator.userAgent,A.bs(d,!1,!1))},
$S:6}
B.b12.prototype={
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
x.ann(t)
v=y.bU.c
w.push(A.ic(t,"canplay",new B.b0Z(x),!1,v))
w.push(A.ic(t,"resize",new B.b1_(x),!1,v))
w.push(A.ic(t,"error",new B.b10(t),!1,v))
w.push(A.ic(t,"ended",new B.b11(),!1,v))
return t},
$S:174}
B.b0Z.prototype={
$1(d){this.a.ayD()},
$S:24}
B.b1_.prototype={
$1(d){this.a.ayD()},
$S:24}
B.b10.prototype={
$1(d){var x,w,v=this.a.error
A.ri("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.Nu.h(0,A.aC(v,"code"))
x.toString
w=!J.t(A.aC(v,"message"),"")?A.aC(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oT(x,C.Nt.h(0,A.aC(v,"code")),w,null))},
$S:23}
B.b11.prototype={
$1(d){},
$S:24}
B.b13.prototype={
$0(){},
$S:0}
B.b15.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b14.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.adT("RTCVideoRenderer-"+w.Q)
else w=A.T(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bf(A.T(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:454}
B.aPQ.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iv(w.glD(w),new B.aPP(v),w.gu6())},
$S:0}
B.aPP.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.aug()
x=x.b
x===$&&A.e()
x.an(0)},
$S:0}
B.bq2.prototype={
$1(d){},
$S:25}
B.aGK.prototype={
$1(d){this.a.df(0,this.b)},
$S:27}
B.aGL.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i5(new B.Nc("Failed to connect WebSocket"))
else this.b.aoX(1006,"error")},
$S:27}
B.aGM.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cC("data")
if(typeof x==="string")w.b=new B.MD(A.bG(x))
else if(typeof x==="object"&&A.cuA(y.m.a(x),"ArrayBuffer"))w.b=new B.HZ(A.Ky(y.R.a(x),0,null))
else throw A.m(A.aq("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bp())},
$S:23}
B.aGN.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.df(0,this.b)
this.b.aoX(d.code,d.reason)},
$S:27}
B.aCS.prototype={
$1(d){var x=d.b,w=this.a
new A.dc(x,A.y(x).i("dc<1>")).dl(new B.aCP(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dc(x,A.y(x).i("dc<1>")).bI3(new B.aCQ(d),new B.aCR(w,d))
w.f.dz(0)},
$S:z+10}
B.aCP.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MD
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.HZ
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.In){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.an(0)}}},
$S:z+11}
B.aCQ.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cmV())
s=A.ce(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.akZ(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.akZ(new Uint8Array(A.bH(u)))
break $label1$1}t=A.b6("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.ak(r) instanceof B.Nb))throw r}},
$S:18}
B.aCR.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A3(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ak(q) instanceof B.Nb))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aCT.prototype={
$1(d){var x,w=d instanceof A.ZO?d:new B.alG(J.o(d)),v=this.a
v.f.i5(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hp(w)
v=v.a
v===$&&A.e()
v.an(0)},
$S:34};(function aliases(){var x=B.IZ.prototype
x.aMP=x.an
x=B.a82.prototype
x.aQL=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1l.prototype,"gayv","ayw",2)
w(v,"gavC","N1",0)
w(v,"gavW","avX",1)
w(v,"ganJ","VK",0)
w(v,"ganI","VJ",0)
w(v,"ganG","CE",0)
w(v,"ganH","JR",0)
w(v,"ganL","VL",0)
w(v,"gaup","bgp",1)
x(v=B.ab4.prototype,"gblf","blg",6)
w(v,"gbjm","acK",1)
w(B.WL.prototype,"gdG","m",0)
w(B.WO.prototype,"gbeQ","beR",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.IZ,B.aEo,B.Mb,B.abo,B.b6b,B.ab4,B.af0,B.b0H,B.Ux,B.Ko,B.aWC,B.WI,B.WJ,B.b0Y,B.ak6,B.a25,B.ak5,B.Bz,B.wo,B.Nc,B.alG,B.Lr,B.cmb,B.ahy,B.Ls,B.Lq,B.b0T,B.EV,B.Z_,B.WK,B.WM])
v(B.Yz,A.hf)
w(A.BM,[B.b7w,B.cg1,B.bm7,B.bm6,B.blX,B.blV,B.blY,B.blZ,B.blU,B.bly,B.blB,B.blD,B.blA,B.blE,B.blF,B.blz,B.blx,B.blS,B.blT,B.blP,B.blQ,B.blt,B.blq,B.blr,B.bls,B.blw,B.bln,B.blo,B.blu,B.blv,B.blK,B.blL,B.blM,B.blN,B.b6c,B.aHU,B.aWE,B.aWF,B.b13,B.b15,B.aPQ,B.aPP,B.aCR])
w(A.rC,[B.b7x,B.cg2,B.aEq,B.blW,B.bm_,B.bm0,B.bm1,B.blC,B.blG,B.blH,B.blI,B.bm3,B.bm4,B.blR,B.bm2,B.blp,B.blJ,B.blO,B.cgx,B.b6d,B.b6e,B.b6f,B.aHT,B.chh,B.aWS,B.aWT,B.aWP,B.aWQ,B.aWR,B.aWG,B.b0K,B.b0L,B.b0M,B.b0N,B.b0O,B.b0P,B.b0Q,B.b0R,B.b0J,B.b0W,B.b0V,B.b0U,B.b0X,B.chr,B.b12,B.b0Z,B.b1_,B.b10,B.b11,B.bq2,B.aGK,B.aGL,B.aGM,B.aGN,B.aCS,B.aCP,B.aCQ,B.aCT])
w(A.a1,[B.xX,B.OH,B.WN])
w(A.a3,[B.a1l,B.a82,B.WO])
w(A.Ru,[B.bm5,B.c05,B.aWD,B.b0S,B.b14])
w(A.a0,[B.aob,B.a03,B.Au])
v(B.ats,B.a82)
v(B.b0I,B.b0H)
v(B.qe,B.Ux)
v(B.afv,B.Ko)
v(B.Uw,B.aWC)
v(B.ahx,B.WI)
v(B.ahz,B.WJ)
v(B.cmc,B.b0Y)
v(B.WL,A.dN)
w(B.ak6,[B.adF,B.aCO])
w(B.wo,[B.MD,B.HZ,B.In])
v(B.Nb,B.Nc)
v(B.ayW,B.IZ)
w(A.apW,[B.zv,B.WH,B.zt,B.p_,B.ahA,B.zu])
x(B.a82,A.ev)})()
A.ayv(b.typeUniverse,JSON.parse('{"IZ":{"eL":["1"]},"Yz":{"hf":["1","2"],"hf.S":"1","hf.T":"2"},"OH":{"a1":[],"n":[]},"xX":{"a1":[],"n":[]},"a1l":{"a3":["xX"]},"aob":{"a0":[],"n":[]},"a03":{"a0":[],"n":[]},"Au":{"a0":[],"n":[]},"ats":{"a3":["OH"]},"qe":{"Ux":[]},"afv":{"Ko":[]},"ahx":{"WI":[]},"ahz":{"WJ":[]},"WL":{"dN":["WM"],"b_":[]},"WN":{"a1":[],"n":[]},"WO":{"a3":["WN"]},"a25":{"eL":["1"]},"Bz":{"cmU":[]},"MD":{"wo":[]},"HZ":{"wo":[]},"In":{"wo":[]},"Nc":{"bJ":[]},"Nb":{"bJ":[]},"ayW":{"eL":["@"]},"alG":{"bJ":[]}}'))
A.czc(b.typeUniverse,JSON.parse('{"IZ":1,"a25":1,"ak6":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("Bz"),L:x("bJ"),_:x("aw<@>"),x:x("aw<~>"),T:x("B<at<p,K>>"),t:x("B<at<p,@>>"),Q:x("B<Ko>"),B:x("B<ahy>"),O:x("B<Ls>"),o:x("B<Z_>"),d:x("B<kf<@>>"),s:x("B<p>"),p:x("B<n>"),r:x("B<ah?>"),m:x("aJ"),M:x("Ud<ah?,ah?>"),l:x("I<aJ>"),F:x("I<at<p,@>>"),J:x("I<Z_>"),j:x("I<@>"),I:x("I<x>"),P:x("at<p,@>"),f:x("at<@,@>"),E:x("Ux"),G:x("Ko"),h:x("qe"),R:x("t1"),a:x("bW"),K:x("ah"),W:x("Lq"),Y:x("WI"),e:x("WJ"),v:x("EV"),Z:x("ak5<ah?>"),N:x("p"),i:x("tJ"),k:x("fZ"),D:x("wo"),U:x("a8<p>"),g:x("dn<Mb>"),n:x("dn<~>"),V:x("bt<Bz>"),u:x("bt<@>"),w:x("bt<~>"),bU:x("a1s<aJ>"),C:x("r4<aJ>"),cF:x("aM<Bz>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GV"),y:x("K"),z:x("@"),S:x("x"),A:x("aJ?"),cO:x("at<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tx=new A.Y(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.C)
D.ahg=new B.abo(C.bi)
D.amZ=new A.R(8,20,8,20)
D.asZ=new A.ds(1,C.aR,C.ys,null)
D.Ef=new A.a9(57639,"MaterialIcons",null,!1)
D.awg=new A.a9(58337,"MaterialIcons",null,!1)
D.awh=new A.a9(58341,"MaterialIcons",null,!1)
D.awr=new A.a9(58721,"MaterialIcons",null,!0)
D.aww=new A.a9(58888,"MaterialIcons",null,!1)
D.awy=new A.a9(59048,"MaterialIcons",null,!1)
D.awz=new A.a9(59049,"MaterialIcons",null,!1)
D.ayN=new A.ax(C.v7,null,C.f,null,null)
D.ayM=new A.ax(C.v7,28,C.f,null,null)
D.awH=new A.a9(61044,"MaterialIcons",null,!1)
D.az4=new A.ax(D.awH,null,C.f,null,null)
D.Eu=new A.a9(58923,"MaterialIcons",null,!1)
D.az6=new A.ax(D.Eu,null,C.f,null,null)
D.az5=new A.ax(D.Eu,20,C.f,null,null)
D.aNy=A.a(x([1,2,4,8,16]),A.aB("B<x>"))
D.HR=A.a(x([]),y.Q)
D.NT=new A.fX("FlutterWebRTC.Method",C.bA,null)
D.bbb=new B.p_(0,"RTCIceConnectionStateNew")
D.bbc=new B.p_(1,"RTCIceConnectionStateChecking")
D.bbd=new B.p_(2,"RTCIceConnectionStateCompleted")
D.bbe=new B.p_(3,"RTCIceConnectionStateConnected")
D.bbf=new B.p_(4,"RTCIceConnectionStateCount")
D.Sk=new B.p_(5,"RTCIceConnectionStateFailed")
D.bbg=new B.p_(6,"RTCIceConnectionStateDisconnected")
D.Sl=new B.p_(7,"RTCIceConnectionStateClosed")
D.Sm=new B.WH(0,"RTCIceGatheringStateNew")
D.bbh=new B.WH(1,"RTCIceGatheringStateGathering")
D.bbi=new B.WH(2,"RTCIceGatheringStateComplete")
D.xD=new B.zt(0,"RTCPeerConnectionStateClosed")
D.Sn=new B.zt(1,"RTCPeerConnectionStateFailed")
D.So=new B.zt(2,"RTCPeerConnectionStateDisconnected")
D.Sp=new B.zt(3,"RTCPeerConnectionStateNew")
D.Sq=new B.zt(4,"RTCPeerConnectionStateConnecting")
D.Sr=new B.zt(5,"RTCPeerConnectionStateConnected")
D.Ss=new B.zu(0,"veryLow")
D.xE=new B.zu(1,"low")
D.St=new B.zu(2,"medium")
D.Su=new B.zu(3,"high")
D.bbj=new B.zv(0,"RTCSignalingStateStable")
D.bbk=new B.zv(1,"RTCSignalingStateHaveLocalOffer")
D.bbl=new B.zv(2,"RTCSignalingStateHaveRemoteOffer")
D.bbm=new B.zv(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbn=new B.zv(4,"RTCSignalingStateHaveRemotePrAnswer")
D.Sv=new B.zv(5,"RTCSignalingStateClosed")
D.bbo=new B.WM(0,0,0)
D.xF=new B.ahA(0,"RTCVideoViewObjectFitContain")
D.Sw=new B.ahA(1,"RTCVideoViewObjectFitCover")
D.yW=new A.C(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bka=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cog=null
$.cy_=!1
$.cwe=1
$.d4x=A.X(["very-low",D.Ss,"low",D.xE,"medium",D.St,"high",D.Su],y.N,A.aB("zu"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d8s","aC9",()=>new B.b0I())
x($,"d6u","cpG",()=>C.d.q(A.aC(A.aC(A.aC(A.cpj(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"ddQ","cHr",()=>A.X([D.Ss,"very-low",D.xE,"low",D.St,"medium",D.Su,"high"],A.aB("zu"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"guPh7sSMGo33qviJgh6N0adJBKY=");