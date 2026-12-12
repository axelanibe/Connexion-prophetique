((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J_:function J_(){},Yw:function Yw(d){this.$ti=d},b7k:function b7k(d){this.a=d},b7l:function b7l(d,e){this.a=d
this.b=e},
cB7(d){var x
B.ceG()
if(d.length===0)return
x=A.c9(new B.cfx(d))
self.window.addEventListener("beforeunload",x)
$.cnK=new B.cfw(x)},
ceG(){var x=$.cnK
if(x!=null)x.$0()
$.cnK=null},
cfx:function cfx(d){this.a=d},
cfw:function cfw(d){this.a=d},
aEd(d){var x,w,v=new B.aEe(),u=J.S(d),t=u.h(d,"id")
t=J.p(t==null?"":t)
x=u.h(d,"conversation_id")
J.p(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.p(x==null?"":x)
w=u.h(d,"appelant_nom")
J.p(w==null?"":w)
A.ae(u.h(d,"appele_id"))
A.ae(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.p(w==null?"audio":w)
w=u.h(d,"statut")
w=J.p(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEc(t,x,w)},
clS(d){var x,w,v,u=J.S(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.p(s==null?"":s)
x=u.h(d,"appel_id")
J.p(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.p(x==null?"":x)
w=u.h(d,"type")
w=J.p(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.iB(t,y.N,y.z):C.aQ
if(u.h(d,"cree_le")!=null)A.br(J.p(u.h(d,"cree_le")))
return new B.M9(s,x,w,v)},
cJE(d){var x,w,v,u,t,s,r=J.S(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahU
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.iB(s,u,t))}return new B.abh(x)},
cC6(d){var x=J.S(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.o3(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.auG(w,v)},
cZP(d){var x,w,v=J.S(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.auL(u,A.hr(w)?w:null,v)},
aEc:function aEc(d,e,f){this.a=d
this.c=e
this.w=f},
aEe:function aEe(){},
M9:function M9(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abh:function abh(d){this.a=d},
aBo(d){return B.d_T(d)},
d_T(d){var x=0,w=A.l(y.y),v
var $async$aBo=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aBo,w)},
csG(d,e,f,g,h,i,j,k,l,m){return new B.xX(f,m,h,l,i,d,j,k,e,g,null)},
cxQ(d,e,f,g,h,i,j,k,l,m,n){return new B.ao3(e,g,f,d,n,k,j,i,h,l,m,null)},
czV(d,e){var x=null
return new A.J(C.oD,A.d(d.toUpperCase(),x,2,C.S,x,x,A.t(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.B,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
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
a1h:function a1h(d,e){var _=this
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
blZ:function blZ(d){this.a=d},
blY:function blY(){},
blN:function blN(d){this.a=d},
blO:function blO(d){this.a=d},
blM:function blM(d){this.a=d},
blP:function blP(d){this.a=d},
blQ:function blQ(){},
blR:function blR(d){this.a=d},
blL:function blL(d,e){this.a=d
this.b=e},
blS:function blS(){},
blT:function blT(d){this.a=d},
blp:function blp(d){this.a=d},
bls:function bls(d){this.a=d},
blt:function blt(d){this.a=d},
blu:function blu(d){this.a=d},
blr:function blr(d){this.a=d},
blv:function blv(d){this.a=d},
blw:function blw(d){this.a=d},
blx:function blx(d){this.a=d},
blq:function blq(d,e){this.a=d
this.b=e},
bly:function bly(){},
blz:function blz(d){this.a=d},
blV:function blV(d){this.a=d},
blW:function blW(d){this.a=d},
blo:function blo(d){this.a=d},
blJ:function blJ(d){this.a=d},
blK:function blK(d){this.a=d},
blG:function blG(d,e){this.a=d
this.b=e},
blH:function blH(d){this.a=d},
blI:function blI(d){this.a=d},
blU:function blU(){},
blk:function blk(d,e){this.a=d
this.b=e},
blh:function blh(d,e){this.a=d
this.b=e},
bli:function bli(d){this.a=d},
blj:function blj(d,e){this.a=d
this.b=e},
bln:function bln(d){this.a=d},
blg:function blg(d){this.a=d},
ble:function ble(d){this.a=d},
blf:function blf(d,e){this.a=d
this.b=e},
bll:function bll(){},
blm:function blm(){},
blB:function blB(d){this.a=d},
blC:function blC(d){this.a=d},
blD:function blD(d){this.a=d},
blE:function blE(d){this.a=d},
blA:function blA(d){this.a=d},
blF:function blF(d){this.a=d},
blX:function blX(d){this.a=d},
ao3:function ao3(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a_Z:function a_Z(d,e){this.c=d
this.a=e},
Av:function Av(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OF:function OF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
atj:function atj(d,e){var _=this
_.d=$
_.dk$=d
_.b1$=e
_.c=_.a=null},
c_D:function c_D(d,e){this.a=d
this.b=e},
a7Y:function a7Y(){},
d3k(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
for(x=J.a5(a3),w=d,v=w,u=v,t=u,s=t,r=s,q=r,p=q,o=p,n=o,m=n;x.u();){l=x.gE(x)
k=l.d
l=l.b
if(l==="codec"){l=k.h(0,"mimeType")
j=J.p(l==null?"":l)
if(C.d.bk(j,"video/"))m=C.d.bF(j,6)}else if(l==="outbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,"bytesSent"))
n=l==null?d:C.h.D(l)
l=A.bd(k.h(0,"packetsSent"))
o=l==null?d:C.h.D(l)
u=A.bd(k.h(0,"framesPerSecond"))
if(u==null)u=d
l=A.bd(k.h(0,"frameWidth"))
v=l==null?d:C.h.D(l)
l=A.bd(k.h(0,"frameHeight"))
w=l==null?d:C.h.D(l)}else if(l==="remote-inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
p=l==null?d:C.h.D(l)
r=A.bd(k.h(0,"jitter"))
if(r==null)r=d
i=A.bd(k.h(0,"roundTripTime"))
if(i==null)i=d
if(i!=null)t=i*1000}else if(l==="inbound-rtp"&&J.r(k.h(0,a0),a1)){l=A.bd(k.h(0,a2))
q=l==null?d:C.h.D(l)
s=A.bd(k.h(0,"jitter"))
if(s==null)s=d}else if(l==="candidate-pair"&&J.r(k.h(0,"state"),"succeeded")){i=A.bd(k.h(0,"currentRoundTripTime"))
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
cBi(d){var x=new B.cg1(),w=J.S(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ak(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
cg1:function cg1(){},
b5Y:function b5Y(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6_:function b6_(d){this.a=d},
b60:function b60(d){this.a=d},
b61:function b61(d){this.a=d},
b5Z:function b5Z(d){this.a=d},
aaY:function aaY(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aHI:function aHI(d){this.a=d},
aHJ:function aHJ(d){this.a=d},
cBy(d){var x=y.U,w=A.G(new A.a6(A.a(d.split(" "),y.s),new B.cgM(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gR(w),0).toUpperCase()
return(J.q(C.c.gR(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
cgM:function cgM(){},
aeV:function aeV(){this.a=null},
b0w:function b0w(){},
qc:function qc(d,e,f){this.e=d
this.a=e
this.b=f},
aWG:function aWG(d){this.a=d},
aWH:function aWH(d){this.a=d},
cl1(d){var x=new B.afp(d)
x.aRW(d)
return x},
afp:function afp(d){this.d=d
this.c=null},
aWD:function aWD(d){this.a=d},
aWE:function aWE(d){this.a=d},
aWF:function aWF(d){this.a=d},
Uw:function Uw(){},
aWs:function aWs(){},
aWt:function aWt(){},
aWu:function aWu(d){this.a=d},
aWr:function aWr(d){this.a=d},
cPc(d,e){var x=y.N
x=new B.ahr(d,e,A.z(x,y.E),A.z(x,y.z))
x.aS5(d,e)
return x},
ahr:function ahr(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b0y:function b0y(d){this.a=d},
b0z:function b0z(d){this.a=d},
b0A:function b0A(d){this.a=d},
b0B:function b0B(d){this.a=d},
b0C:function b0C(d){this.a=d},
b0D:function b0D(d){this.a=d},
b0E:function b0E(d){this.a=d},
b0F:function b0F(d){this.a=d},
b0x:function b0x(d){this.a=d},
b0G:function b0G(d){this.a=d},
cPf(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>"))
x=J.cG(x,new B.b0K(),y.W)
return A.G(x,!0,x.$ti.i("aE.E"))},
cPe(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b0J(w))
return w},
cPd(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b0I(w))
return w},
b0K:function b0K(){},
b0J:function b0J(d){this.a=d},
b0I:function b0I(d){this.a=d},
aht:function aht(d){this.a=d},
b0L:function b0L(){},
clF:function clF(d){this.a=d},
d1n(){return C.c.ky(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cgW())!==-1},
cgW:function cgW(){},
cvA(){var x=A.a([],y.d),w=$.cvB
$.cvB=w+1
return new B.WJ(w,x,D.bbW,$.ag())},
WJ:function WJ(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.k2$=0
_.k3$=g
_.ok$=_.k4$=0},
b0R:function b0R(d){this.a=d},
b0N:function b0N(d){this.a=d},
b0O:function b0O(d){this.a=d},
b0P:function b0P(d){this.a=d},
b0Q:function b0Q(){},
clG(d,e,f){return new B.WL(d,f,e,null)},
WL:function WL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
WM:function WM(){this.c=this.a=null},
b0S:function b0S(){},
b0U:function b0U(d){this.a=d},
b0T:function b0T(d){this.a=d},
ctm(d,e,f,g){var x,w={}
w.a=d
x=new B.adz(g.i("adz<0>"))
x.aRC(e,f,w,g)
return x},
adz:function adz(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aPE:function aPE(d,e){this.a=d
this.b=e},
aPD:function aPD(d){this.a=d},
a21:function a21(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
bpU:function bpU(){},
ajZ:function ajZ(d){this.b=this.a=$
this.$ti=d},
ak_:function ak_(){},
cjG(d,e){return B.cIE(d,e)},
cIE(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$cjG=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4f("ws")&&!d.a4f("wss"))throw A.m(A.ft(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BA(r,A.ir(null,null,null,!1,y.D))
u=new A.aM($.aP,y.cF)
p=new A.bt(u,y.V)
if(J.r(r.readyState,1))p.df(0,q)
else if(J.r(r.readyState,2)||J.r(r.readyState,3))p.i4(new B.Na("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r1(r,"open",!1,y.C).gR(0).bm(0,new B.aGy(p,q),y.H)
t=y.C
s=y.H
new A.r1(r,"error",!1,t).gR(0).bm(0,new B.aGz(p,q),s)
A.i9(r,"message",new B.aGA(q),!1,y.m)
new A.r1(r,"close",!1,t).gR(0).bm(0,new B.aGB(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cjG,w)},
BA:function BA(d,e){this.a=d
this.b=e},
aGy:function aGy(d,e){this.a=d
this.b=e},
aGz:function aGz(d,e){this.a=d
this.b=e},
aGA:function aGA(d){this.a=d},
aGB:function aGB(d,e){this.a=d
this.b=e},
cmp(){return new B.N9("Connection Closed")},
wo:function wo(){},
MB:function MB(d){this.a=d},
HZ:function HZ(d){this.a=d},
Io:function Io(d,e){this.a=d
this.b=e},
Na:function Na(d){this.a=d},
N9:function N9(d){this.a=d},
cHY(d){var x=null,w=$.aP,v=new B.ajZ(y.Z),u=y.X,t=A.ir(x,x,x,!0,u),s=A.ir(x,x,x,!0,u)
v.a=B.ctm(new A.dc(s,A.y(s).i("dc<1>")),new A.Pb(t),!0,u)
v.b=B.ctm(new A.dc(t,A.y(t).i("dc<1>")),new A.Pb(s),!1,u)
v=new B.aCF(new A.bt(new A.aM(w,y.d4),y.w),v)
v.aRm(d)
return v},
aCF:function aCF(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aCJ:function aCJ(d){this.a=d},
aCG:function aCG(d){this.a=d},
aCH:function aCH(d){this.a=d},
aCI:function aCI(d,e){this.a=d
this.b=e},
aCK:function aCK(d){this.a=d},
ayN:function ayN(d,e){this.b=d
this.a=e},
alz:function alz(d){this.a=d},
d0V(d){switch(d){case"new":return D.bbJ
case"checking":return D.bbK
case"connected":return D.bbM
case"completed":return D.bbL
case"failed":return D.Sq
case"disconnected":return D.bbO
case"closed":return D.Sr
case"count":return D.bbN}return D.Sr},
d0W(d){switch(d){case"new":return D.Ss
case"gathering":return D.bbP
case"complete":return D.bbQ}return D.Ss},
d3D(d){switch(d){case"stable":return D.bbR
case"have-local-offer":return D.bbS
case"have-local-pranswer":return D.bbU
case"have-remote-offer":return D.bbT
case"have-remote-pranswer":return D.bbV
case"closed":return D.SB}return D.SB},
d2X(d){switch(d){case"new":return D.Sv
case"connecting":return D.Sw
case"connected":return D.Sx
case"closed":return D.xL
case"disconnected":return D.Su
case"failed":return D.St}return D.xL},
cCA(d){if(d==null)return null
return $.d44.h(0,d)},
zv:function zv(d,e){this.a=d
this.b=e},
WF:function WF(d,e){this.a=d
this.b=e},
zt:function zt(d,e){this.a=d
this.b=e},
oW:function oW(d,e){this.a=d
this.b=e},
ahu:function ahu(d,e){this.a=d
this.b=e},
zu:function zu(d,e){this.a=d
this.b=e},
b0v:function b0v(){},
Ux:function Ux(){},
Kn:function Kn(){},
aWq:function aWq(){},
Lp:function Lp(d,e,f){this.a=d
this.b=e
this.c=f},
WG:function WG(){},
clE:function clE(){},
ahs:function ahs(){},
Lq:function Lq(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Lo:function Lo(d){this.b=d},
b0H:function b0H(d){this.d=d},
WH:function WH(){},
b0M:function b0M(){},
EX:function EX(d,e){this.a=d
this.b=e},
YX:function YX(d,e,f){this.a=d
this.b=e
this.d=f},
WI:function WI(d,e){this.b=d
this.c=e},
WK:function WK(d,e,f){this.a=d
this.b=e
this.c=f},
co7(){var x=0,w=A.l(y.H),v
var $async$co7=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$co7,w)},
ckF(d){var x=0,w=A.l(y.y)
var $async$ckF=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$ckF,w)},
afK(d){var x=0,w=A.l(y.H),v
var $async$afK=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bc0("enableSpeakerphone",A.X(["enable",d],y.N,v),v,v),$async$afK)
case 2:return A.j(null,w)}})
return A.k($async$afK,w)},
aYz(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aYz=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.iB(y.f.a(A.Hl(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a04(0,u),$async$aYz)
case 5:case 4:v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aYz,w)},
bc0(d,e,f,g){return B.cSI(d,e,f,g,f.i("0?"))},
cSI(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bc0=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bc_(),$async$bc0)
case 3:v=D.NY.ci(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bc0,w)},
bc_(){var x=0,w=A.l(y.H),v,u
var $async$bc_=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cxn?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.NY.ci("initialize",A.X(["options",A.z(v,u)],v,u),!1,y.H),$async$bc_)
case 4:$.cxn=!0
case 3:return A.j(null,w)}})
return A.k($async$bc_,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[8]
B.J_.prototype={
F(d,e){this.a.F(0,e)},
eb(d,e){this.a.eb(d,e)},
an(d){return this.a.an(0)},
$ieI:1}
B.Yw.prototype={
ih(d){var x=A.cC("subscription"),w=A.ir(new B.b7k(x),null,null,!0,this.$ti.y[1])
x.b=d.iv(new B.b7l(this,w),w.gpH(w),w.gu3())
return new A.dc(w,A.y(w).i("dc<1>"))}}
B.aEc.prototype={}
B.M9.prototype={}
B.abh.prototype={}
B.xX.prototype={
O(){return new B.a1h(A.b2(y.N),C.a_)}}
B.a1h.prototype={
W(){var x,w,v,u,t,s,r,q,p=this,o=null
p.a_()
x=p.a
p.r=x.c
x=x.x
if(x==null)x=new B.b5Y(B.cvA(),B.cvA())
p.d!==$&&A.aO()
p.d=x
w=p.a
v=w.y
if(v==null)v=new B.aaY(new A.dn(o,o,y.g),new A.dn(o,o,y.n))
p.e!==$&&A.aO()
p.e=v
x.ch=new B.blZ(p)
p.fy=!0
p.fx!==$&&A.aO()
p.fx=new B.aeV()
u=w.x
if(u!=null){t=$.jR()
s=t.a
r=s.length!==0&&t.as===u&&s===w.c&&t.w}else r=!1
u=$.jR()
t=p.r
s=w.e
q=w.d
u.bAZ(t,s,x,v,w.f,q)
x=p.a
if(x.as)u.ax=!0
if(r){p.Vq()
return}if(x.f)p.WK()
p.tt()},
WK(){var x=0,w=A.l(y.H),v,u=this,t
var $async$WK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.uI("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$WK)
case 3:case 1:return A.j(v,w)}})
return A.k($async$WK,w)},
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
if(!(w.r&&w.a===x.r&&!x.y)){B.ceG()
w=x.d
w===$&&A.e()
w.hz()
w=x.e
w===$&&A.e()
w.PY()}x.a6()},
Vq(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$Vq=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ao()
s.w=o.gxa()
o=$.jR()
s.Q=o.x
s.as=o.y
s.ay=o.Q
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.qk(0).length!==0
s.ch=m===!0
s.x=o.e
o=o.f
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aD(o,0,!1).ei(m)}B.cB7(s.r)
u=4
s.a.toString
o=$.ao()
x=7
return A.c(o.c4("/messagerie/appels/"+s.r+"/signaux"),$async$Vq)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.clS(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mx(A.b("Appel termin\xe9"))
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
break}n.f=new B.blN(s)
n.r=new B.blO(s)
n.w=new B.blP(s)
s.z=!0
if(o)s.k(new B.blQ())
s.dx=A.hM(C.cf,new B.blR(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.cf(n,A.y(n).i("cf<1>")).dl(s.gay8())
o=o.w
s.fr=new A.cf(o,A.y(o).i("cf<1>")).dl(new B.blS())
s.cy=A.hM(C.ee,new B.blT(s))
s.yK()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Vq,w)},
b0z(){var x=this.db
if(x!=null)x.Y(0)
this.db=A.dj(C.ef,new B.blp(this))},
tt(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tt=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tt)
case 10:r=e
j=s.r=B.aEd(r).a
x=8
break
case 9:i=$.ao()
x=11
return A.c(i.Gw(j.c),$async$tt)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.jR()
i.bAC(j)
B.cB7(s.r)
if(s.a.f)i.a1J()
q=B.aEd(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mx(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ao()
s.w=j.gxa()
g="ice"
s.a.toString
j=$.ao()
p=j.a2L()
o=s.M2()
x=12
return A.c(p,$async$tt)
case 12:n=e
m=B.cJE(n)
x=15
return A.c(o,$async$tt)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bls(s))
x=16
return A.c(A.fm(C.op,null,y.z),$async$tt)
case 16:if(s.c==null){x=1
break}s.mx(null)
x=1
break
case 14:s.b0z()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xj(A.X(["iceServers",m.a],y.N,y.z),!1),$async$tt)
case 17:j.f=new B.blt(s)
j.r=new B.blu(s)
j.w=new B.blv(s)
if(s.c==null){x=1
break}s.k(new B.blw(s))
i.bI8()
s.dx=A.hM(C.cf,new B.blx(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.cf(i,A.y(i).i("cf<1>")).dl(s.gay8())
i=j.w
s.fr=new A.cf(i,A.y(i).i("cf<1>")).dl(new B.bly())
s.a.toString
i=$.ao()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ao()
j.a15(C.d.ja("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hM(C.ee,new B.blz(s))
s.yK()
u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
if(s.c==null){x=1
break}A.rg().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aGF(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cN?k.a:s.bcy(g)
j.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
s.mx(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tt,w)},
bcy(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
M2(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$M2=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a98(),$async$M2)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.Hz(!1),$async$M2)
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
return A.k($async$M2,w)},
a98(){var x=0,w=A.l(y.y),v,u=this
var $async$a98=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aBo(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a98,w)},
yK(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yK=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ao()
x=7
return A.c(p.c4("/messagerie/appels/"+s.r+"/signaux"),$async$yK)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.ay9(B.clS(q))}u=2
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
return A.k($async$yK,w)},
ay9(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.N7(d)
break
case"reponse":if(!t.a.f)return
v=B.cC6(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a03(A.X(["sdp",v.a,"type",v.b],y.N,y.z)).bm(0,new B.blV(t),y.a).h6(new B.blW(t))
break
case"candidat_ice":u=B.cZP(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a_V(A.X(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.Kw()
break
case"refuse":t.mx(A.b("Appel refus\xe9"))
break
case"annule":t.mx(A.b("Appel annul\xe9"))
break
case"termine":t.mx(A.b("Appel termin\xe9"))
break}},
Kw(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$Kw=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r3(),$async$Kw)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.blo(s))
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
return A.c(q.FU(),$async$Kw)
case 14:r=e
if(s.c!=null&&!s.y)s.X1("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Kw,w)},
N7(d){return this.blG(d)},
blG(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$N7=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cC6(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r3(),$async$N7)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.blJ(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.blK(s))
$.jR().aEu("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.FV(A.X(["sdp",n.a,"type",n.b],y.N,y.z)),$async$N7)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.Za()
s.X1("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$N7,w)},
Za(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Za=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.Y(0)
t=u.fx
t===$&&A.e()
t.de()
u.k(new B.blG(u,!1))
t=$.jR()
t.bKA()
s=u.Q
t.ahU(u.as,s)
B.co7()
case 1:return A.j(v,w)}})
return A.k($async$Za,w)},
yE(d,e,f){return this.b2x(d,e,f)},
X1(d,e){return this.yE(d,e,!0)},
b2x(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yE=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ao()
x=6
return A.c(s.aCk(t.r,e,d),$async$yE)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yE,w)},
MW(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$MW=A.h(function(d,e){if(d===1){t=e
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
return A.c(q.Qu(r,"termine"),$async$MW)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:B.ceG()
$.jR().T8()
r=s.c
if(r!=null)A.O(r,!1).bu()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$MW,w)},
avE(){var x=this
if(!x.x||x.y)return
$.jR().bMq()
x.k(new B.blH(x))
$.aU.aR$.push(new B.blI(x))},
mx(d){var x,w,v=this,u=null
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
w.Qu(x,"termine").h6(new B.blU())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.Q(u,u,u,u,u,C.m,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.r,u,u,u,u,u,u,u,u,u))
B.ceG()
$.jR().T8()
x=v.c
if(x!=null)A.O(x,!1).bu()},
Vz(){var x=0,w=A.l(y.H),v=this,u,t
var $async$Vz=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8a(u),$async$Vz)
case 2:if(v.c!=null)v.k(new B.blk(v,u))
$.jR().ahU(v.as,u)
return A.j(null,w)}})
return A.k($async$Vz,w)},
Vy(){var x=0,w=A.l(y.H),v=this,u,t
var $async$Vy=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.Vr(!v.as),$async$Vy)
case 2:u=$.jR()
t=v.Q
u.ahU(v.as,t)
return A.j(null,w)}})
return A.k($async$Vy,w)},
Vr(d){return this.aUb(d)},
aUb(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$Vr=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.IR(d),$async$Vr)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.ak(o)
A.rg().$1("Appel : haut-parleur impossible : "+A.aGF(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.blh(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$Vr,w)},
Cz(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$Cz=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.F9(),$async$Cz)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.Ul(!0),$async$Cz)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bli(u))
$.jR().aEt(!0)
u.X1("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.Ul(q),$async$Cz)
case 7:if(u.c!=null)u.k(new B.blj(u,q))
$.jR().aEt(q)
case 1:return A.j(v,w)}})
return A.k($async$Cz,w)},
JN(){var x=0,w=A.l(y.H),v=this,u
var $async$JN=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0d(),$async$JN)
case 2:return A.j(null,w)}})
return A.k($async$JN,w)},
axh(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.jR()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b5(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b5(C.e.l(C.e.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
VA(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$VA=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.F9(),$async$VA)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bln(u))
$.jR().aEu("video")
u.X1("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$VA,w)},
Jr(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$Jr=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.UI(),$async$Jr)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c6(s)?A.b("Statistiques indisponibles pour cet appel."):B.cBi(s)
t=u.c
t.toString
x=4
return A.c(A.bE(null,null,!0,null,new B.blg(r),t,null,!0,y.H),$async$Jr)
case 4:case 1:return A.j(v,w)}})
return A.k($async$Jr,w)},
JQ(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$JQ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fg(),$async$JQ)
case 5:if(u.c!=null)u.k(new B.bll())
x=1
break
case 4:x=6
return A.c(t.B6(),$async$JQ)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.Q(null,null,null,null,null,C.m,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.r,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.blm())
case 1:return A.j(v,w)}})
return A.k($async$JQ,w)},
bfX(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azH,u,u,new B.blB(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d2,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.ax5:D.ax0,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.blC(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azF,u,u,new B.blD(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d2,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azm,u,u,new B.blE(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dK(D.tH,new B.blF(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.qk(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dZ(p,B.clG(o.e,!1,D.SC),C.u,!1,p,q.ganu(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.b1)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.bh(A.A(A.a([new B.OF(x,v,u,56,p),C.W,B.czV(x,22),C.w,A.d(q.axh(),p,p,p,p,p,D.z2,p,p,p)],y.p),C.n,C.i,C.I),p,p)}x=A.a([A.zo(0,x)],y.p)
if(q.ch)x.push(A.eR(p,A.iG(A.N(12),B.clG(o.d,!0,D.SC),C.aN),160,p,p,16,16,110))
if(q.ch)x.push(A.eR(p,new A.af(36,36,A.aF(!1,D.azG,C.l,p,C.p,p,p,p,p,q.ganu(),p,A.cq(C.ahQ,p,p,p,p,C.U,C.cD,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.eR(p,new B.a_Z(q.gavD(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.eR(24,B.cxQ(q.ay,!0,v,o,q.gany(),q.gant(),q.ganv(),q.ganw(),q.gau9(),q.gavj(),!0),p,p,0,0,p,p))
x=A.eg(C.bl,x,C.m,C.bk,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.eR(p,A.qk(B.clG(o.e,!1,D.xN),0),1,p,0,p,0,1))
if(q.x)v.push(A.eR(p,new B.a_Z(q.gavD(),p),p,p,16,p,16,p))
o=B.czV(q.a.e,24)
u=A.d(q.axh(),p,p,p,p,p,D.z2,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.Y(A.bh(new B.OF(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.A(A.a([C.W,o,C.w,new A.J(C.oD,u,p),t,B.cxQ(q.ay,!1,r,s,q.gany(),q.gant(),q.ganv(),q.ganw(),q.gau9(),q.gavj(),q.x),C.W],x),C.n,C.i,C.k))
v=A.eg(C.bl,v,C.m,C.bk,p)
o=v}return A.EN(w,A.dB(p,C.j,A.ef(!0,o,C.U,!0),p,p,p),new B.blX(q),y.K)}}
B.ao3.prototype={
v(d){var x,w,v=this,u=null,t=A.N(28),s=A.Y(new B.Av(C.vj,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.ax7:D.ax8,q=A.b("Appel vid\xe9o")
r=A.Y(new B.Av(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awQ:D.awP
w=y.p
q=A.V(A.a([s,r,A.Y(new B.Av(x,q,A.b("Muet"),v.w,u,u),1)],w),C.n,u,C.i,C.k,u,u)
x=A.b("Plus")
return A.U(u,A.A(A.a([q,C.W,A.V(A.a([A.Y(new B.Av(C.Eq,!1,x,v.r?v.Q:u,u,u),1),A.Y(new B.Av(D.El,!1,A.b("Terminer"),v.as,C.bQ,u),1),D.atB],w),C.n,u,C.i,C.k,u,u)],w),C.n,C.i,C.I),C.l,u,u,new A.Z(D.tH,u,u,t,u,u,C.A),u,u,u,C.oB,D.anB,u,u,u)}}
B.a_Z.prototype={
v(d){var x=null
return A.A(A.a([new A.af(48,48,A.aF(!1,D.azl,C.l,x,C.p,x,x,x,x,this.c,x,A.cq(C.i1,x,x,x,x,C.U,C.cD,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.Ww,x,x,x)],y.p),C.n,C.i,C.I)}}
B.Av.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.i1
if(!r)x=C.f
else x=u.d?C.j:C.f
r=u.f
w=r==null?0.4:1
v=A.cq(s,t,t,t,t,C.U,C.cD,t,t)
return A.qk(A.A(A.a([new A.af(72,72,A.aF(!1,A.ax(u.c,x,t,t,30),C.l,t,C.p,t,t,t,t,r,t,v),t),C.w,A.d(u.e,t,t,t,t,t,D.bkQ,C.a1,t,t)],y.p),C.n,C.i,C.I),w)}}
B.OF.prototype={
O(){return new B.atj(null,null)}}
B.atj.prototype={
W(){var x,w=this
w.a_()
x=A.cy(null,A.cS(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.SP(0,!0)
w.d!==$&&A.aO()
w.d=x},
aT(d){var x,w
this.ba(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cS(0,0,x?1100:2400,0)
w.SP(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aQr()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.iF(v,x,v,v,t):A.iF(C.q,v,A.d(B.cBy(u.c),v,v,v,v,v,A.t(v,v,C.j,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.B,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.af(r,r,A.hF(q,new B.c_D(w,s),u),v)}}
B.a7Y.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a6()},
bP(){this.cq()
this.cd()
this.en()}}
B.b5Y.prototype={
Hz(d){return this.bKh(!1)},
bKh(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$Hz=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iL(0),$async$Hz)
case 3:$.aC0()
s=y.N
r=A.X(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.Uw().BE(0,A.X(["audio",r,"video",!1],s,y.z)),$async$Hz)
case 4:q=f
u.b=q
t.sBS(0,q)
case 1:return A.j(v,w)}})
return A.k($async$Hz,w)},
xj(d,e){return this.bL8(d,!1)},
bL8(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xj=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iL(0),$async$xj)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.Hz(!1),$async$xj)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aC0().afT(d,A.z(y.N,y.z)),$async$xj)
case 6:t=v.a=g
s=u.IE(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a_S(0,p,u),$async$xj)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.E7(),$async$xj)
case 11:t.e=new B.b6_(v)
t.Q=new B.b60(v)
t.d=new B.b61(v)
return A.j(null,w)}})
return A.k($async$xj,w)},
b0k(d){var x,w,v,u=this
u.c=d
x=d.qk(0)
w=x.length!==0?C.c.gR(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sBS(0,d)
u.JF()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sBS(0,d)
v=u.r
if(v!=null)v.$0()}}},
JF(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$JF=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.TQ(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aYz(n,s),$async$JF)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.ak(l)
A.rg().$1("Appel : volume distant impossible : "+A.aGF(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$JF,w)},
E7(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$E7=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.X(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cPf(o)
m=B.cPe(o)
B.cPd(o)
r=new B.b0H(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.IV(r),$async$E7)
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
return A.k($async$E7,w)},
FU(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FU=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1l(0),$async$FU)
case 3:t=e
x=4
return A.c(s.IT(0,t),$async$FU)
case 4:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FU,w)},
FV(d){return this.bzN(d)},
bzN(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$FV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.IW(0,new B.EX(d.h(0,"sdp"),d.h(0,"type"))),$async$FV)
case 3:x=4
return A.c(s.a1h(0),$async$FV)
case 4:t=f
x=5
return A.c(s.IT(0,t),$async$FV)
case 5:v=A.X(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FV,w)},
a03(d){return this.bve(d)},
bve(d){var x=0,w=A.l(y.H),v=this,u
var $async$a03=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.aq("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.IW(0,new B.EX(d.h(0,"sdp"),d.h(0,"type"))),$async$a03)
case 2:return A.j(null,w)}})
return A.k($async$a03,w)},
a_V(d){return this.buU(d)},
buU(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a_V=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a_M(new B.Lp(A.ae(d.h(0,"candidate")),A.ae(d.h(0,"sdpMid")),A.e6(d.h(0,"sdpMLineIndex")))),$async$a_V)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a_V,w)},
a8a(d){return this.aKl(d)},
aKl(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8a=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.TQ(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8a,w)},
IR(d){return this.aK9(d)},
aK9(d){var x=0,w=A.l(y.H),v=this
var $async$IR=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.afK(d),$async$IR)
case 2:v.CW=d
x=3
return A.c(v.JF(),$async$IR)
case 3:return A.j(null,w)}})
return A.k($async$IR,w)},
Ul(d){return this.aK0(d)},
aK0(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$Ul=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.qk(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$Ul,w)},
a0d(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0d=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.qk(0)
if(s==null)s=D.HW
if(s.length===0){x=1
break}x=3
return A.c(B.ckF(C.c.gR(s)),$async$a0d)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0d,w)},
r3(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r3=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.qk(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aC0()
m=y.N
l=y.S
x=7
return A.c(new B.Uw().BE(0,A.X(["audio",!1,"video",A.X(["facingMode","user","width",A.X(["ideal",640],m,l),"height",A.X(["ideal",480],m,l),"frameRate",A.X(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r3)
case 7:r=a2
q=J.cqw(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fs(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dS(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cJ(m,y.H),$async$r3)
case 8:s.d.sBS(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cHa(e,p,m),$async$r3)
case 9:o=a2
s.as=o
x=10
return A.c(s.E7(),$async$r3)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.cqv(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9g(n)
if(!i.b(g)){f=new A.aM($.aP,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r3)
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
return A.k($async$r3,w)},
F9(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$F9=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r3(),$async$F9)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.FU(),$async$F9)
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
return A.k($async$F9,w)},
B6(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$B6=A.h(function(a2,a3){if(a2===1){t=a3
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
$.aC0()
x=7
return A.c(new B.Uw().Ir(A.X(["video",!0,"audio",!1],y.N,y.z)),$async$B6)
case 7:q=a3
p=J.cqw(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fs(p)
l=s.b
k=l==null?null:l.qk(0)
n=k==null?D.HW:k
s.ax=J.az(n)!==0?J.fs(n):null
x=8
return A.c(r.a6p(o),$async$B6)
case 8:s.at=q
s.ay=!0
s.d.sBS(0,q)
x=9
return A.c(s.E7(),$async$B6)
case 9:o.c=new B.b5Z(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.cqv(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9g(m)
if(!g.b(e)){d=new A.aM($.aP,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$B6)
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
return A.k($async$B6,w)},
Fg(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fg=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a6p(q),$async$Fg)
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
o=o==null?null:o.IE(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9g(p)
if(!k.b(i)){h=new A.aM($.aP,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fg)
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
s.d.sBS(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fg,w)},
UI(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$UI=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aQ
x=1
break}u=4
x=7
return A.c(J.cHz(o),$async$UI)
case 7:r=e
q=B.d3k(r,s.Q)
s.Q=q
A.rg().$1("Appel : statistiques : "+B.cBi(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aQ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$UI,w)},
hz(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hz=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.IE(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9g(r)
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
return A.c(B.afK(!1),$async$hz)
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
p=p==null?null:p.IE(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9g(q)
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
B.aaY.prototype={
gbxJ(){return this.b!=null&&!this.e},
a15(d,e){return this.bxK(d,e)},
bxK(d,e){var x=0,w=A.l(y.H),v=this
var $async$a15=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JE(),$async$a15)
case 2:return A.j(null,w)}})
return A.k($async$a15,w)},
JE(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JE=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cHY(B.cjG(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JE)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkM().a.F(0,C.aa.eB(A.X(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.dc(o,A.y(o).i("dc<1>")).by(s.gbkL(),!0,s.gbiS(),new B.aHI(s))
u=2
x=6
break
case 4:u=3
m=t
s.acv()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JE,w)},
bkM(d){var x,w,v,u
try{x=C.aa.cO(0,J.p(d),null)
v=y.P
if(!v.b(x))return
if(!J.r(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.clS(w))}catch(u){}},
acv(){var x,w=this,v=w.c
if(v!=null)v.Y(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aO6[v]
w.f=v+1
v=w.d
if(v!=null)v.Y(0)
w.d=A.dj(A.cS(0,0,0,x),new B.aHJ(w))},
PY(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$PY=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.Y(0)
s=t.c
s=s==null?null:s.Y(0)
x=2
return A.c(y.x.b(s)?s:A.cJ(s,y.H),$async$PY)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkM().an(0)
x=7
return A.c(y._.b(s)?s:A.cJ(s,y.z),$async$PY)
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
return A.k($async$PY,w)}}
B.aeV.prototype={
uI(d){return this.bHe(d)},
bHe(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$uI=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QB():r).aV(0),$async$uI)
case 6:r=t.a
r.toString
x=7
return A.c(r.ve(A.xo(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$uI)
case 7:x=8
return A.c(t.a.jE(C.Nv),$async$uI)
case 8:x=9
return A.c(t.a.iX(1),$async$uI)
case 9:x=10
return A.c(t.a.eq(0),$async$uI)
case 10:v=1
x=5
break
case 3:v=2
p=u
s=A.ak(p)
A.rg().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$uI,w)},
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
B.b0w.prototype={
afT(d,e){return this.bzm(d,e)},
bzm(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$afT=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.X(["mandatory",A.z(r,r),"optional",A.a([A.X(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i2(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cd(t)))
t=J.p(s)
v=B.cPc(C.dh.gnx().bg(new A.fu(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$afT,w)}}
B.qc.prototype={
TQ(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.fZ(w,new B.aWG(x))
return x},
qk(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
J.fZ(w,new B.aWH(x))
return x},
IE(d){var x=A.G(this.TQ(0),!0,y.G)
C.c.t(x,this.qk(0))
return x}}
B.afp.prototype={
aRW(d){var x=this,w=x.d
w.addEventListener("ended",A.c9(new B.aWD(x)))
w.addEventListener("mute",A.c9(new B.aWE(x)))
w.addEventListener("unmute",A.c9(new B.aWF(x)))},
slN(d,e){this.d.enabled=e},
a04(d,e){return this.bvh(0,e)},
bvh(d,e){var x=0,w=A.l(y.H),v=this
var $async$a04=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dN(v.d.applyConstraints(y.m.a(A.cd(e))),y.X),$async$a04)
case 2:return A.j(null,w)}})
return A.k($async$a04,w)},
aV(d){var x=0,w=A.l(y.H),v=this
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aV,w)}}
B.Uw.prototype={
BE(d,e){return this.aJ9(0,e)},
aJ9(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BE=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d1n())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fQ(e.h(0,"video"),"facingMode")
e.ce(0,"video",new B.aWs())
e.ce(0,"audio",new B.aWt())}catch(a0){A.rf("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.fI(e.h(0,"audio"),i,i).ag(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.z(y.N,y.z)
J.fZ(s,new B.aWu(r))
J.fQ(e.h(0,"audio"),"optional")
J.n2(e.h(0,"audio"),r)}}catch(a0){q=A.ak(a0)
p=A.bC(a0)
A.rf("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cd(e)
x=10
return A.c(A.dN(o.getUserMedia(h.a(n)),h),$async$BE)
case 10:m=a2
i=m
h=i.id
v=new B.qc(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dN(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BE)
case 11:l=a2
h=l
g=h.id
v=new B.qc(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.ak(f)
i=J.p(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$BE,w)},
Ir(d){return this.aIy(d)},
aIy(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$Ir=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cd(d)
n=y.m
x=10
return A.c(A.dN(s.getDisplayMedia(n.a(r)),n),$async$Ir)
case 10:q=f
n=q
m=n.id
v=new B.qc(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cd(A.X(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dN(n.getUserMedia({video:m,audio:l}),y.m),$async$Ir)
case 11:p=f
l=p
m=l.id
v=new B.qc(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.ak(j)
n=J.p(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Ir,w)}}
B.ahr.prototype={
aS5(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.c9(new B.b0y(x)))
w.addEventListener("icecandidate",A.c9(new B.b0z(x)))
w.addEventListener("iceconnectionstatechange",A.c9(new B.b0A(x)))
w.onicegatheringstatechange=A.c9(new B.b0B(x))
w.addEventListener("signalingstatechange",A.c9(new B.b0C(x)))
if(!$.cp4())w.addEventListener("connectionstatechange",A.c9(new B.b0D(x)))
w.addEventListener("negotiationneeded",A.c9(new B.b0E(x)))
w.addEventListener("track",A.c9(new B.b0F(x)))},
a1l(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1l=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dN(s.createOffer(y.m.a(A.cd(A.z(y.N,y.z)))),y.A),$async$a1l)
case 3:t=f
v=new B.EX(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1l,w)},
a1h(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1h=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dN(s.createAnswer(y.m.a(A.cd(A.z(y.N,y.z)))),y.A),$async$a1h)
case 3:t=f
v=new B.EX(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1h,w)},
IT(d,e){return this.aKf(0,e)},
aKf(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IT=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dN(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$IT)
case 2:return A.j(null,w)}})
return A.k($async$IT,w)},
IW(d,e){return this.aKv(0,e)},
aKv(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$IW=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dN(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$IW)
case 2:return A.j(null,w)}})
return A.k($async$IW,w)},
a_M(d){return this.buq(d)},
buq(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a_M=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dN(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a_M)
case 2:return A.j(null,w)}})
return A.k($async$a_M,w)},
U1(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$U1=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dN(r.getStats(),y.m),$async$U1)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8n(new B.b0G(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$U1,w)},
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
a_S(d,e,f){return this.buO(0,e,f)},
buO(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a_S=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.aht(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a_S,w)}}
B.aht.prototype={
a6p(d){return this.bMU(d)},
bMU(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a6p=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.ak(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.p(t))}else throw q}return A.j(null,w)}})
return A.k($async$a6p,w)},
IV(d){return this.aKn(d)},
aKn(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$IV=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ad<1,at<o,@>>")
n=A.cd(A.G(new A.ad(o,new B.b0L(),n),!0,n.i("aE.E")))
o=n==null?A.cd([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dN(p.setParameters(r),y.X),$async$IV)
case 7:x=8
return A.c(A.dS(!0,y.y),$async$IV)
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
throw A.m("Unable to RTCRtpSender::setParameters: "+J.p(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IV,w)}}
B.clF.prototype={
aV(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aV=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.ak(r)
if(y.L.b(s)){u=s
s=u
J.p(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aV,w)}}
B.WJ.prototype={
saEI(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.GK()
if(x!=null)x.style.objectFit=e},
ayg(){var x=this,w=x.GK(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aBg(u,x.z!=null,0,t))},
sBS(d,e){var x,w,v,u,t=this
if(e==null){x=t.GK()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.qk(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.TQ(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dk(x,A.a_(x).i("dk<1,aJ>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b2q()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.GK()
if(u!=null){u.srcObject=t.x
x=t.GK()
x.toString
t.an9(x)}t.sp(0,t.a.bye(t.z!=null))},
b2q(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
GK(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].Y(0)
q=u.GK()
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
iL(d){var x=0,w=A.l(y.H),v=this
var $async$iL=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.PX()
$.ud().xp("RTCVideoRenderer-"+v.Q,new B.b0R(v),!0)
return A.j(null,w)}})
return A.k($async$iL,w)},
an9(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.WL.prototype={
O(){return new B.WM()}}
B.WM.prototype={
W(){var x,w,v=this
v.a_()
v.a.c.ad(0,v.gben())
x=v.a
w=x.c
w.as=x.e
w.saEI(0,x.d===D.xN?"contain":"cover")},
beo(){if(this.c!=null)this.k(new B.b0S())},
m(){if(this.c!=null)this.a6()},
aT(d){var x,w
this.ba(d)
A.dj(A.cS(0,0,10,0),new B.b0U(this))
x=this.a
w=x.c
w.saEI(0,x.d===D.xN?"contain":"cover")},
v(d){return new A.hp(new B.b0T(this),null)}}
B.adz.prototype={
aRC(d,e,f,g){var x=this,w=$.aP
x.a!==$&&A.aO()
x.a=new B.a21(d,x,new A.bt(new A.aM(w,y.c),y.u),e)
if(f.a.gj5())f.a=new B.Yw(g.i("@<0>").aY(g).i("Yw<1,2>")).ih(f.a)
w=A.ir(null,new B.aPE(f,x),null,!0,g)
x.b!==$&&A.aO()
x.b=w},
au_(){var x,w
this.d=!0
x=this.c
if(x!=null)x.Y(0)
w=this.b
w===$&&A.e()
w.an(0)}}
B.a21.prototype={
F(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
eb(d,e){if(this.e)throw A.m(A.aq("Cannot add event after closing."))
if(this.d)return
this.b5u(d,e)},
hp(d){return this.eb(d,null)},
b5u(d,e){var x=this
if(x.w){x.a.a.eb(d,e)
return}x.c.ks(d,e)
x.au0()
x.b.au_()
x.a.a.an(0).h6(new B.bpU())},
an(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.au_()
x.c.df(0,x.a.a.an(0))}return x.c.a},
au0(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieI:1}
B.ajZ.prototype={}
B.ak_.prototype={}
B.BA.prototype={
aoG(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Io(d,e))
x.an(0)},
akK(d){var x
if((this.b.b&4)!==0)throw A.m(B.cmp())
x=A.cd(d)
x.toString
this.a.send(x)},
A_(d,e,f){return this.bxm(0,e,f)},
bxm(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A_=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cmp())
u.an(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A_,w)},
$icmo:1}
B.wo.prototype={}
B.MB.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MB&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.HZ.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.HZ&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hA(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Io.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Io&&e.a===this.a&&e.b===this.b},
gH(d){return A.hA([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Na.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibJ:1}
B.N9.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aCF.prototype={
gkM(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aQ()
v=w.w=new B.ayN(w,x)}return v},
aRm(d){d.iR(0,new B.aCJ(this),new B.aCK(this),y.a)}}
B.ayN.prototype={
an(d){var x=this.b
x.e=x.d=null
return this.aMv(0)}}
B.alz.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibJ:1}
B.zv.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WF.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zt.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.oW.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.ahu.prototype={
K(){return"RTCVideoViewObjectFit."+this.b}}
B.zu.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b0v.prototype={}
B.Ux.prototype={}
B.Kn.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aWq.prototype={}
B.Lp.prototype={}
B.WG.prototype={}
B.clE.prototype={}
B.ahs.prototype={}
B.Lq.prototype={}
B.Lo.prototype={}
B.b0H.prototype={}
B.WH.prototype={}
B.b0M.prototype={}
B.EX.prototype={}
B.YX.prototype={}
B.WI.prototype={}
B.WK.prototype={
aBg(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WK(x,w,v)},
bye(d){return this.aBg(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["av<~>()","~()","~(M9)","bW(Lp)","bW(WI)","bW(oW)","~(@)","qc(@)","Lo(aJ)","at<o,@>(Lq)","bW(cmo)","~(wo)"])
B.b7k.prototype={
$0(){return J.cHd(this.a.bo())},
$S:1}
B.b7l.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.ak(v)
if(y.i.b(u)){x=u
w=A.bC(v)
this.b.eb(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cfx.prototype={
$1(d){var x,w,v,u=$.ao().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.aa.eB(A.X(["type","termine","contenu",A.z(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.cfw.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aEe.prototype={
$1(d){if(d==null)return null
return A.br(J.p(d))},
$S:115}
B.blZ.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blY())},
$S:0}
B.blY.prototype={
$0(){},
$S:0}
B.blN.prototype={
$1(d){this.a.yE("candidat_ice",d,!1)},
$S:160}
B.blO.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blM(x))},
$S:0}
B.blM.prototype={
$0(){return this.a.id=!0},
$S:0}
B.blP.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.blQ.prototype={
$0(){},
$S:0}
B.blR.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blL(x,w))},
$S:32}
B.blL.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.blS.prototype={
$1(d){},
$S:181}
B.blT.prototype={
$1(d){this.a.yK()},
$S:32}
B.blp.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yE("annule",C.aQ,!1)
x.mx(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bls.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.blt.prototype={
$1(d){this.a.yE("candidat_ice",d,!1)},
$S:160}
B.blu.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.blr(x))},
$S:0}
B.blr.prototype={
$0(){return this.a.id=!0},
$S:0}
B.blv.prototype={
$0(){this.a.mx(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.blw.prototype={
$0(){return this.a.z=!0},
$S:0}
B.blx.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.blq(x,w))},
$S:32}
B.blq.prototype={
$0(){return this.a.cx=new A.aD(Date.now(),0,!1).ei(this.b)},
$S:0}
B.bly.prototype={
$1(d){},
$S:181}
B.blz.prototype={
$1(d){this.a.yK()},
$S:32}
B.blV.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.Za()},
$S:35}
B.blW.prototype={
$1(d){this.a.mx(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:26}
B.blo.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.blJ.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.blK.prototype={
$0(){return this.a.at=!0},
$S:0}
B.blG.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aD(Date.now(),0,!1)
x.cx=C.a_},
$S:0}
B.blH.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.blI.prototype={
$1(d){var x=this.a.c
if(x!=null)A.O(x,!1).bu()},
$S:7}
B.blU.prototype={
$1(d){return A.z(y.N,y.z)},
$S:188}
B.blk.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.blh.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bli.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.blj.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bln.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.blg.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d2,x,x,x),v=this.a,u=A.cU(A.d(v,x,x,x,x,x,C.d2,x,x,x),x,C.u,x,x,x,C.H)
return A.bP(A.a([A.aI(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.ble(d),x,x),A.aI(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.blf(v,d),x,x)],y.p),D.tH,u,x,w)},
$S:9}
B.ble.prototype={
$0(){return A.O(this.a,!1).bu()},
$S:0}
B.blf.prototype={
$0(){var x,w,v=null
A.rx(new A.og(this.a))
x=this.b
A.O(x,!1).bu()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.Q(v,v,v,v,v,C.m,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.r,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bll.prototype={
$0(){},
$S:0}
B.blm.prototype={
$0(){},
$S:0}
B.blB.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JN()},
$S:0}
B.blC.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.JQ()},
$S:0}
B.blD.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).bu()
x.Jr()},
$S:0}
B.blE.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.O(w,!1).RJ().bm(0,new B.blA(x),y.H)},
$S:0}
B.blA.prototype={
$1(d){return this.a.avE()},
$S:5}
B.blF.prototype={
$1(d){return A.ef(!0,A.A(this.a,C.n,C.i,C.I),C.U,!0)},
$S:76}
B.blX.prototype={
$2(d,e){if(!d)this.a.MW()},
$S:258}
B.c_D.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.cwV(A.U(u,u,C.l,u,u,new A.Z(u,u,A.b5(C.q.aO(t*(1-s)),C.x,3),u,u,u,C.aU),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.U(u,u,C.l,u,u,new A.Z(u,u,A.b5(C.q,C.x,2),u,u,u,C.aU),u,w,u,u,u,u,u,w)
e.toString
return A.eg(C.a3,A.a([s,w,e],y.p),C.m,C.bk,u)},
$S:1249}
B.cg1.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1250}
B.b6_.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.X(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b60.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gR(x):null
if(w!=null)this.a.b0k(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b61.prototype={
$1(d){var x
if(d===D.Sq){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b5Z.prototype={
$0(){var x=this.a
if(x.ay){x.Fg()
x=x.ch
if(x!=null)x.$0()}},
$S:25}
B.aHI.prototype={
$1(d){return this.a.acv()},
$S:24}
B.aHJ.prototype={
$0(){var x=this.a
if(!x.e)x.JE()},
$S:0}
B.cgM.prototype={
$1(d){return d.length!==0},
$S:6}
B.aWG.prototype={
$1(d){return this.a.push(B.cl1(d))},
$S:24}
B.aWH.prototype={
$1(d){return this.a.push(B.cl1(d))},
$S:24}
B.aWD.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aWE.prototype={
$1(d){},
$S:28}
B.aWF.prototype={
$1(d){},
$S:28}
B.aWs.prototype={
$0(){return!1},
$S:39}
B.aWt.prototype={
$0(){return!1},
$S:39}
B.aWu.prototype={
$1(d){J.fZ(d,new B.aWr(this.a))},
$S:160}
B.aWr.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:50}
B.b0y.prototype={
$1(d){},
$S:28}
B.b0z.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Lp(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b0A.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d0V(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cp4())switch(w.cx.a){case 0:w.cy=D.Sv
break
case 1:w.cy=D.Sw
break
case 3:w.cy=D.Sx
break
case 5:w.cy=D.St
break
case 6:w.cy=D.Su
break
case 7:w.cy=D.xL
break
default:break}},
$S:34}
B.b0B.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d0W(w.iceGatheringState)},
$S:34}
B.b0C.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d3D(w.signalingState)},
$S:34}
B.b0D.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d2X(w.connectionState)},
$S:34}
B.b0E.prototype={
$1(d){},
$S:34}
B.b0F.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.cl1(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dk(w,A.a_(w).i("dk<1,aJ>"))
v=J.cG(w,new B.b0x(v),y.h)
u.$1(new B.WI(A.G(v,!0,v.$ti.i("aE.E")),x))}},
$S:28}
B.b0x.prototype={
$1(d){return new B.qc(d,d.id,this.a.as)},
$S:z+7}
B.b0G.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hl(d)),u=A.z(y.N,y.z)
for(x=v.ge3(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.p(w.a),w.b)}this.a.push(new B.YX(d.id,d.type,u))},
$S:1251}
B.b0K.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hl(d)),u=J.du(v)
if(u.ag(v,w))u.j(v,w,C.h.D(A.ib(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Lo(x)},
$S:z+8}
B.b0J.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hl(d.rid),k=d.active,j=d.maxBitrate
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
k=B.cCA(p.h(0,"priority"))
l=k==null?D.xM:k
this.a.push(new B.Lq(q,r,s,u,t,v,w,x,j,l,B.cCA(p.h(0,"networkPriority"))))},
$S:24}
B.b0I.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.bx(v)
u=d.parameters
u=u==null?s:A.Hl(u)
t=y.z
t=A.X(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahs())},
$S:24}
B.b0L.prototype={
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
x=$.cGS()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cgW.prototype={
$1(d){return J.hV(self.window.navigator.userAgent,A.bs(d,!1,!1))},
$S:6}
B.b0R.prototype={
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
x.an9(t)
v=y.bU.c
w.push(A.i9(t,"canplay",new B.b0N(x),!1,v))
w.push(A.i9(t,"resize",new B.b0O(x),!1,v))
w.push(A.i9(t,"error",new B.b0P(t),!1,v))
w.push(A.i9(t,"ended",new B.b0Q(),!1,v))
return t},
$S:149}
B.b0N.prototype={
$1(d){this.a.ayg()},
$S:24}
B.b0O.prototype={
$1(d){this.a.ayg()},
$S:24}
B.b0P.prototype={
$1(d){var x,w,v=this.a.error
A.rf("RTCVideoRenderer: videoElement.onError, "+J.p(v))
v.toString
x=C.Nz.h(0,A.aC(v,"code"))
x.toString
w=!J.r(A.aC(v,"message"),"")?A.aC(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oP(x,C.Ny.h(0,A.aC(v,"code")),w,null))},
$S:23}
B.b0Q.prototype={
$1(d){},
$S:24}
B.b0S.prototype={
$0(){},
$S:0}
B.b0U.prototype={
$0(){var x=this.a.a
return x.c.as=x.e},
$S:0}
B.b0T.prototype={
$2(d,e){var x=null,w=this.a.a.c
if(w.z!=null)w=A.aQt("RTCVideoRenderer-"+w.Q)
else w=A.U(x,x,C.l,x,x,x,x,x,x,x,x,x,x,x)
return A.bh(A.U(x,w,C.l,x,x,x,x,e.d,x,x,x,x,x,e.b),x,x)},
$S:1252}
B.aPE.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.iv(w.glD(w),new B.aPD(v),w.gu3())},
$S:0}
B.aPD.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.au0()
x=x.b
x===$&&A.e()
x.an(0)},
$S:0}
B.bpU.prototype={
$1(d){},
$S:26}
B.aGy.prototype={
$1(d){this.a.df(0,this.b)},
$S:28}
B.aGz.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i4(new B.Na("Failed to connect WebSocket"))
else this.b.aoG(1006,"error")},
$S:28}
B.aGA.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cC("data")
if(typeof x==="string")w.b=new B.MB(A.bD(x))
else if(typeof x==="object"&&A.ctX(y.m.a(x),"ArrayBuffer"))w.b=new B.HZ(A.Kx(y.R.a(x),0,null))
else throw A.m(A.aq("unexpected message type: "+J.aN(x).l(0)))
v.F(0,w.bo())},
$S:23}
B.aGB.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.df(0,this.b)
this.b.aoG(d.code,d.reason)},
$S:28}
B.aCJ.prototype={
$1(d){var x=d.b,w=this.a
new A.dc(x,A.y(x).i("dc<1>")).dl(new B.aCG(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.dc(x,A.y(x).i("dc<1>")).bHA(new B.aCH(d),new B.aCI(w,d))
w.f.dz(0)},
$S:z+10}
B.aCG.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MB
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
break $label0$0}if(d instanceof B.Io){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.an(0)}}},
$S:z+11}
B.aCH.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.an(B.cmp())
s=A.cd(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.akK(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.akK(new Uint8Array(A.bG(u)))
break $label1$1}t=A.b6("Cannot send "+J.aN(d).l(0))
throw A.m(t)}}catch(r){if(!(A.ak(r) instanceof B.N9))throw r}},
$S:18}
B.aCI.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A_(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.ak(q) instanceof B.N9))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aCK.prototype={
$1(d){var x,w=d instanceof A.ZI?d:new B.alz(J.p(d)),v=this.a
v.f.i4(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hp(w)
v=v.a
v===$&&A.e()
v.an(0)},
$S:34};(function aliases(){var x=B.J_.prototype
x.aMv=x.an
x=B.a7Y.prototype
x.aQr=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1h.prototype,"gay8","ay9",2)
w(v,"gavj","MW",0)
w(v,"gavD","avE",1)
w(v,"ganw","Vz",0)
w(v,"ganv","Vy",0)
w(v,"gant","Cz",0)
w(v,"ganu","JN",0)
w(v,"gany","VA",0)
w(v,"gau9","bfX",1)
x(v=B.aaY.prototype,"gbkL","bkM",6)
w(v,"gbiS","acv",1)
w(B.WJ.prototype,"gdF","m",0)
w(B.WM.prototype,"gben","beo",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J_,B.aEc,B.M9,B.abh,B.b5Y,B.aaY,B.aeV,B.b0v,B.Ux,B.Kn,B.aWq,B.WG,B.WH,B.b0M,B.ak_,B.a21,B.ajZ,B.BA,B.wo,B.Na,B.alz,B.Lp,B.clE,B.ahs,B.Lq,B.Lo,B.b0H,B.EX,B.YX,B.WI,B.WK])
v(B.Yw,A.hd)
w(A.BM,[B.b7k,B.cfw,B.blZ,B.blY,B.blO,B.blM,B.blP,B.blQ,B.blL,B.blp,B.bls,B.blu,B.blr,B.blv,B.blw,B.blq,B.blo,B.blJ,B.blK,B.blG,B.blH,B.blk,B.blh,B.bli,B.blj,B.bln,B.ble,B.blf,B.bll,B.blm,B.blB,B.blC,B.blD,B.blE,B.b5Z,B.aHJ,B.aWs,B.aWt,B.b0S,B.b0U,B.aPE,B.aPD,B.aCI])
w(A.ry,[B.b7l,B.cfx,B.aEe,B.blN,B.blR,B.blS,B.blT,B.blt,B.blx,B.bly,B.blz,B.blV,B.blW,B.blI,B.blU,B.blg,B.blA,B.blF,B.cg1,B.b6_,B.b60,B.b61,B.aHI,B.cgM,B.aWG,B.aWH,B.aWD,B.aWE,B.aWF,B.aWu,B.b0y,B.b0z,B.b0A,B.b0B,B.b0C,B.b0D,B.b0E,B.b0F,B.b0x,B.b0K,B.b0J,B.b0I,B.b0L,B.cgW,B.b0R,B.b0N,B.b0O,B.b0P,B.b0Q,B.bpU,B.aGy,B.aGz,B.aGA,B.aGB,B.aCJ,B.aCG,B.aCH,B.aCK])
w(A.a1,[B.xX,B.OF,B.WL])
w(A.a3,[B.a1h,B.a7Y,B.WM])
w(A.Rv,[B.blX,B.c_D,B.aWr,B.b0G,B.b0T])
w(A.a0,[B.ao3,B.a_Z,B.Av])
v(B.atj,B.a7Y)
v(B.b0w,B.b0v)
v(B.qc,B.Ux)
v(B.afp,B.Kn)
v(B.Uw,B.aWq)
v(B.ahr,B.WG)
v(B.aht,B.WH)
v(B.clF,B.b0M)
v(B.WJ,A.dM)
w(B.ak_,[B.adz,B.aCF])
w(B.wo,[B.MB,B.HZ,B.Io])
v(B.N9,B.Na)
v(B.ayN,B.J_)
w(A.apO,[B.zv,B.WF,B.zt,B.oW,B.ahu,B.zu])
x(B.a7Y,A.eu)})()
A.aym(b.typeUniverse,JSON.parse('{"J_":{"eI":["1"]},"Yw":{"hd":["1","2"],"hd.S":"1","hd.T":"2"},"OF":{"a1":[],"n":[]},"xX":{"a1":[],"n":[]},"a1h":{"a3":["xX"]},"ao3":{"a0":[],"n":[]},"a_Z":{"a0":[],"n":[]},"Av":{"a0":[],"n":[]},"atj":{"a3":["OF"]},"qc":{"Ux":[]},"afp":{"Kn":[]},"ahr":{"WG":[]},"aht":{"WH":[]},"WJ":{"dM":["WK"],"b_":[]},"WL":{"a1":[],"n":[]},"WM":{"a3":["WL"]},"a21":{"eI":["1"]},"BA":{"cmo":[]},"MB":{"wo":[]},"HZ":{"wo":[]},"Io":{"wo":[]},"Na":{"bJ":[]},"N9":{"bJ":[]},"ayN":{"eI":["@"]},"alz":{"bJ":[]}}'))
A.cyC(b.typeUniverse,JSON.parse('{"J_":1,"a21":1,"ak_":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("BA"),L:x("bJ"),_:x("av<@>"),x:x("av<~>"),T:x("B<at<o,K>>"),t:x("B<at<o,@>>"),Q:x("B<Kn>"),B:x("B<ahs>"),O:x("B<Lq>"),o:x("B<YX>"),d:x("B<kf<@>>"),s:x("B<o>"),p:x("B<n>"),r:x("B<ah?>"),m:x("aJ"),M:x("Ud<ah?,ah?>"),l:x("I<aJ>"),F:x("I<at<o,@>>"),J:x("I<YX>"),j:x("I<@>"),I:x("I<x>"),P:x("at<o,@>"),f:x("at<@,@>"),E:x("Ux"),G:x("Kn"),h:x("qc"),R:x("rY"),a:x("bW"),K:x("ah"),W:x("Lo"),Y:x("WG"),e:x("WH"),v:x("EX"),Z:x("ajZ<ah?>"),N:x("o"),i:x("tH"),k:x("fY"),D:x("wo"),U:x("a6<o>"),g:x("dn<M9>"),n:x("dn<~>"),V:x("bt<BA>"),u:x("bt<@>"),w:x("bt<~>"),bU:x("a1o<aJ>"),C:x("r1<aJ>"),cF:x("aM<BA>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("GW"),y:x("K"),z:x("@"),S:x("x"),A:x("aJ?"),cO:x("at<o,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tH=new A.T(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.v)
D.ahU=new B.abh(C.bi)
D.anB=new A.R(8,20,8,20)
D.atB=new A.dr(1,C.aP,C.yB,null)
D.El=new A.a9(57639,"MaterialIcons",null,!1)
D.awP=new A.a9(58337,"MaterialIcons",null,!1)
D.awQ=new A.a9(58341,"MaterialIcons",null,!1)
D.ax0=new A.a9(58721,"MaterialIcons",null,!0)
D.ax5=new A.a9(58888,"MaterialIcons",null,!1)
D.ax7=new A.a9(59048,"MaterialIcons",null,!1)
D.ax8=new A.a9(59049,"MaterialIcons",null,!1)
D.azm=new A.aw(C.vf,null,C.f,null,null)
D.azl=new A.aw(C.vf,28,C.f,null,null)
D.axg=new A.a9(61044,"MaterialIcons",null,!1)
D.azF=new A.aw(D.axg,null,C.f,null,null)
D.Ey=new A.a9(58923,"MaterialIcons",null,!1)
D.azH=new A.aw(D.Ey,null,C.f,null,null)
D.azG=new A.aw(D.Ey,20,C.f,null,null)
D.aO6=A.a(x([1,2,4,8,16]),A.aB("B<x>"))
D.HW=A.a(x([]),y.Q)
D.NY=new A.fW("FlutterWebRTC.Method",C.bz,null)
D.bbJ=new B.oW(0,"RTCIceConnectionStateNew")
D.bbK=new B.oW(1,"RTCIceConnectionStateChecking")
D.bbL=new B.oW(2,"RTCIceConnectionStateCompleted")
D.bbM=new B.oW(3,"RTCIceConnectionStateConnected")
D.bbN=new B.oW(4,"RTCIceConnectionStateCount")
D.Sq=new B.oW(5,"RTCIceConnectionStateFailed")
D.bbO=new B.oW(6,"RTCIceConnectionStateDisconnected")
D.Sr=new B.oW(7,"RTCIceConnectionStateClosed")
D.Ss=new B.WF(0,"RTCIceGatheringStateNew")
D.bbP=new B.WF(1,"RTCIceGatheringStateGathering")
D.bbQ=new B.WF(2,"RTCIceGatheringStateComplete")
D.xL=new B.zt(0,"RTCPeerConnectionStateClosed")
D.St=new B.zt(1,"RTCPeerConnectionStateFailed")
D.Su=new B.zt(2,"RTCPeerConnectionStateDisconnected")
D.Sv=new B.zt(3,"RTCPeerConnectionStateNew")
D.Sw=new B.zt(4,"RTCPeerConnectionStateConnecting")
D.Sx=new B.zt(5,"RTCPeerConnectionStateConnected")
D.Sy=new B.zu(0,"veryLow")
D.xM=new B.zu(1,"low")
D.Sz=new B.zu(2,"medium")
D.SA=new B.zu(3,"high")
D.bbR=new B.zv(0,"RTCSignalingStateStable")
D.bbS=new B.zv(1,"RTCSignalingStateHaveLocalOffer")
D.bbT=new B.zv(2,"RTCSignalingStateHaveRemoteOffer")
D.bbU=new B.zv(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bbV=new B.zv(4,"RTCSignalingStateHaveRemotePrAnswer")
D.SB=new B.zv(5,"RTCSignalingStateClosed")
D.bbW=new B.WK(0,0,0)
D.xN=new B.ahu(0,"RTCVideoViewObjectFitContain")
D.SC=new B.ahu(1,"RTCVideoViewObjectFitCover")
D.z2=new A.C(!0,C.b_,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bkQ=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cnK=null
$.cxn=!1
$.cvB=1
$.d44=A.X(["very-low",D.Sy,"low",D.xM,"medium",D.Sz,"high",D.SA],y.N,A.aB("zu"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"d8_","aC0",()=>new B.b0w())
x($,"d61","cp4",()=>C.d.q(A.aC(A.aC(A.aC(A.coJ(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"ddn","cGS",()=>A.X([D.Sy,"very-low",D.xM,"low",D.Sz,"medium",D.SA,"high"],A.aB("zu"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"KZHRU+fAnJHJ1jwFRQzopsRKjKY=");