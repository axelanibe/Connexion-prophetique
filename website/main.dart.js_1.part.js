((a,b,c)=>{a[b]=a[b]||{}
a[b][c]=a[b][c]||[]
a[b][c].push({p:"main.dart.js_1",e:"beginPart"})})(self,"$__dart_deferred_initializers__","eventLog")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={J6:function J6(){},YM:function YM(d){this.$ti=d},b88:function b88(d){this.a=d},b89:function b89(d,e){this.a=d
this.b=e},
cE7(d){var x
A.aBW()
if(d.length===0)return
x=A.cd(new B.cir(d))
self.window.addEventListener("beforeunload",x)
$.cqH=new B.ciq(x)},
cir:function cir(d){this.a=d},
ciq:function ciq(d){this.a=d},
aEQ(d){var x,w,v=new B.aER(),u=J.Q(d),t=u.h(d,"id")
t=J.o(t==null?"":t)
x=u.h(d,"conversation_id")
J.o(x==null?"":x)
x=u.h(d,"appelant_id")
x=J.o(x==null?"":x)
w=u.h(d,"appelant_nom")
J.o(w==null?"":w)
A.af(u.h(d,"appele_id"))
A.af(u.h(d,"appele_nom"))
w=u.h(d,"type")
J.o(w==null?"audio":w)
w=u.h(d,"statut")
w=J.o(w==null?"sonne":w)
v.$1(u.h(d,"cree_le"))
v.$1(u.h(d,"repondu_le"))
return new B.aEP(t,x,w)},
coQ(d){var x,w,v,u=J.Q(d),t=u.h(d,"contenu"),s=u.h(d,"id")
s=J.o(s==null?"":s)
x=u.h(d,"appel_id")
J.o(x==null?"":x)
x=u.h(d,"emetteur_id")
x=J.o(x==null?"":x)
w=u.h(d,"type")
w=J.o(w==null?"":w)
if(y.P.b(t))v=t
else v=y.f.b(t)?J.hz(t,y.N,y.z):C.aF
if(u.h(d,"cree_le")!=null)A.br(J.o(u.h(d,"cree_le")))
return new B.Mj(s,x,w,v)},
cMI(d){var x,w,v,u,t,s,r=J.Q(d),q=r.h(d,"iceServers")
if(q==null)q=r.h(d,"ice_servers")
if(!y.j.b(q))return D.ahA
x=A.a([],y.t)
for(r=J.a5(q),w=y.f,v=y.P,u=y.N,t=y.z;r.u();){s=r.gE(r)
if(v.b(s))x.push(s)
else if(w.b(s))x.push(J.hz(s,u,t))}return new B.abC(x)},
cF9(d){var x=J.Q(d),w=x.h(d,"sdp"),v=x.h(d,"type")
if(typeof w!="string"||w.length===0)return null
x=J.oa(v)
if(!x.n(v,"offer")&&!x.n(v,"answer"))return null
return new A.avh(w,v)},
d1M(d){var x,w,v=J.Q(d),u=v.h(d,"candidate")
if(typeof u!="string")return null
x=v.h(d,"sdpMid")
w=v.h(d,"sdpMLineIndex")
v=typeof x=="string"?x:null
return new A.avm(u,A.hu(w)?w:null,v)},
aEP:function aEP(d,e,f){this.a=d
this.c=e
this.w=f},
aER:function aER(){},
Mj:function Mj(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.e=g},
abC:function abC(d){this.a=d},
aC3(d){return B.d2S(d)},
d2S(d){var x=0,w=A.l(y.y),v
var $async$aC3=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aC3,w)},
cng(d,e,f,g,h,i,j,k,l,m){return new B.rL(f,m,h,l,i,d,j,k,e,g,null)},
cAR(d,e,f,g,h,i,j,k,l,m,n){return new B.aoy(e,g,f,d,n,k,j,i,h,l,m,null)},
cCW(d,e){var x=null
return new A.I(C.oT,A.d(d.toUpperCase(),x,2,C.T,x,x,A.r(x,x,C.f,x,x,x,x,x,"Cinzel",x,x,e,x,x,C.C,x,x,!0,x,1.2,x,x,x,x,x,x),C.a1,x,x),x)},
rL:function rL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
a1x:function a1x(d,e){var _=this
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
bn_:function bn_(d){this.a=d},
bmZ:function bmZ(){},
bmO:function bmO(d){this.a=d},
bmP:function bmP(d){this.a=d},
bmN:function bmN(d){this.a=d},
bmQ:function bmQ(d){this.a=d},
bmR:function bmR(){},
bmS:function bmS(d){this.a=d},
bmM:function bmM(d,e){this.a=d
this.b=e},
bmT:function bmT(){},
bmU:function bmU(d){this.a=d},
bmq:function bmq(d){this.a=d},
bmt:function bmt(d){this.a=d},
bmu:function bmu(d){this.a=d},
bmv:function bmv(d){this.a=d},
bms:function bms(d){this.a=d},
bmw:function bmw(d){this.a=d},
bmx:function bmx(d){this.a=d},
bmy:function bmy(d){this.a=d},
bmr:function bmr(d,e){this.a=d
this.b=e},
bmz:function bmz(){},
bmA:function bmA(d){this.a=d},
bmW:function bmW(d){this.a=d},
bmX:function bmX(d){this.a=d},
bmp:function bmp(d){this.a=d},
bmK:function bmK(d){this.a=d},
bmL:function bmL(d){this.a=d},
bmH:function bmH(d,e){this.a=d
this.b=e},
bmI:function bmI(d){this.a=d},
bmJ:function bmJ(d){this.a=d},
bmV:function bmV(){},
bml:function bml(d,e){this.a=d
this.b=e},
bmi:function bmi(d,e){this.a=d
this.b=e},
bmj:function bmj(d){this.a=d},
bmk:function bmk(d,e){this.a=d
this.b=e},
bmo:function bmo(d){this.a=d},
bmh:function bmh(d){this.a=d},
bmf:function bmf(d){this.a=d},
bmg:function bmg(d,e){this.a=d
this.b=e},
bmm:function bmm(){},
bmn:function bmn(){},
bmC:function bmC(d){this.a=d},
bmD:function bmD(d){this.a=d},
bmE:function bmE(d){this.a=d},
bmF:function bmF(d){this.a=d},
bmB:function bmB(d){this.a=d},
bmG:function bmG(d){this.a=d},
bmY:function bmY(d){this.a=d},
aoy:function aoy(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
a0d:function a0d(d,e){this.c=d
this.a=e},
Ay:function Ay(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
OQ:function OQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
atU:function atU(d,e){var _=this
_.d=$
_.dm$=d
_.b1$=e
_.c=_.a=null},
c2l:function c2l(d,e){this.a=d
this.b=e},
a8h:function a8h(){},
d6k(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="kind",a1="video",a2="packetsLost"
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
return A.W(["codecVideo",m,"octetsEnvoyes",n,"paquetsEnvoyes",o,"paquetsPerdusEnvoi",p,"paquetsPerdusReception",q,"gigueEnvoiMs",l,"gigueReceptionMs",s==null?d:s*1000,"allerRetourMs",t,"debitSortantKbitS",e,"imagesParSeconde",u,"largeur",v,"hauteur",w,"horodatageMs",x],y.N,y.z)},
cEi(d){var x=new B.ciW(),w=J.Q(d),v=w.h(d,"largeur")!=null&&w.h(d,"hauteur")!=null?A.u(w.h(d,"largeur"))+"x"+A.u(w.h(d,"hauteur")):null
return C.c.ai(A.a([x.$2("Codec vid\xe9o",w.h(d,"codecVideo")),x.$3("D\xe9bit sortant",w.h(d,"debitSortantKbitS")," kbit/s"),x.$2("Paquets envoy\xe9s",w.h(d,"paquetsEnvoyes")),x.$2("Paquets perdus (envoi)",w.h(d,"paquetsPerdusEnvoi")),x.$2("Paquets perdus (r\xe9ception)",w.h(d,"paquetsPerdusReception")),x.$3("Gigue (envoi)",w.h(d,"gigueEnvoiMs")," ms"),x.$3("Gigue (r\xe9ception)",w.h(d,"gigueReceptionMs")," ms"),x.$3("Aller-retour",w.h(d,"allerRetourMs")," ms"),x.$2("Images par seconde",w.h(d,"imagesParSeconde")),x.$2("R\xe9solution envoy\xe9e",v)],y.s),"\n")},
ciW:function ciW(){},
b6N:function b6N(d,e){var _=this
_.c=_.b=_.a=null
_.d=d
_.e=e
_.w=_.r=_.f=null
_.y=_.x=!1
_.ax=_.at=_.as=_.Q=_.z=null
_.ay=!1
_.ch=null
_.CW=!1},
b6P:function b6P(d){this.a=d},
b6Q:function b6Q(d){this.a=d},
b6R:function b6R(d){this.a=d},
b6O:function b6O(d){this.a=d},
abi:function abi(d,e){var _=this
_.d=_.c=_.b=null
_.e=!1
_.f=0
_.r=d
_.w=e
_.y=_.x=null},
aIj:function aIj(d){this.a=d},
aIk:function aIk(d){this.a=d},
cEB(d){var x=y.U,w=A.G(new A.a6(A.a(d.split(" "),y.s),new B.cjG(),x),!0,x.i("w.E"))
x=w.length
if(x===0)return"?"
if(x===1)return J.q(C.c.gP(w),0).toUpperCase()
return(J.q(C.c.gP(w),0)+J.q(C.c.gaF(w),0)).toUpperCase()},
cjG:function cjG(){},
aff:function aff(){this.a=null},
aTT:function aTT(d){this.a=d},
b1j:function b1j(){},
qh:function qh(d,e,f){this.e=d
this.a=e
this.b=f},
aXn:function aXn(d){this.a=d},
aXo:function aXo(d){this.a=d},
co2(d){var x=new B.afK(d)
x.aSW(d)
return x},
afK:function afK(d){this.d=d
this.c=null},
aXk:function aXk(d){this.a=d},
aXl:function aXl(d){this.a=d},
aXm:function aXm(d){this.a=d},
UG:function UG(){},
aX9:function aX9(){},
aXa:function aXa(){},
aXb:function aXb(d){this.a=d},
aX8:function aX8(d){this.a=d},
cSf(d,e){var x=y.N
x=new B.ahN(d,e,A.A(x,y.E),A.A(x,y.z))
x.aT5(d,e)
return x},
ahN:function ahN(d,e,f,g){var _=this
_.as=d
_.at=e
_.ax=f
_.ay=g
_.Q=_.e=_.d=_.cy=_.cx=_.CW=_.ch=null},
b1l:function b1l(d){this.a=d},
b1m:function b1m(d){this.a=d},
b1n:function b1n(d){this.a=d},
b1o:function b1o(d){this.a=d},
b1p:function b1p(d){this.a=d},
b1q:function b1q(d){this.a=d},
b1r:function b1r(d){this.a=d},
b1s:function b1s(d){this.a=d},
b1k:function b1k(d){this.a=d},
b1t:function b1t(d){this.a=d},
cSi(d){var x=d.headerExtensions
x=y.l.b(x)?x:new A.dn(x,A.a_(x).i("dn<1,aL>"))
x=J.cH(x,new B.b1x(),y.W)
return A.G(x,!0,x.$ti.i("aE.E"))},
cSh(d){var x,w
if("encodings" in d)x=d.encodings
else x=[]
w=A.a([],y.O)
C.c.aJ(x,new B.b1w(w))
return w},
cSg(d){var x,w
if("codecs" in d)x=d.codecs
else x=[]
w=A.a([],y.B)
C.c.aJ(x,new B.b1v(w))
return w},
b1x:function b1x(){},
b1w:function b1w(d){this.a=d},
b1v:function b1v(d){this.a=d},
ahP:function ahP(d){this.a=d},
b1y:function b1y(){},
coF:function coF(d){this.a=d},
d4g(){return C.c.nC(A.a(["Android","webOS","iPhone","iPad","iPod","BlackBerry","Windows Phone","OpenHarmony"],y.s),new B.cjQ())!==-1},
cjQ:function cjQ(){},
cyC(){var x=A.a([],y.d),w=$.cyD
$.cyD=w+1
return new B.WX(w,x,D.bcd,$.ae())},
WX:function WX(d,e,f,g){var _=this
_.z=_.y=_.x=_.w=null
_.Q=d
_.as=!1
_.at=e
_.ax="contain"
_.a=f
_.db$=0
_.dx$=g
_.fr$=_.dy$=0},
b1E:function b1E(d){this.a=d},
b1A:function b1A(d){this.a=d},
b1B:function b1B(d){this.a=d},
b1C:function b1C(d){this.a=d},
b1D:function b1D(){},
cwn(d,e,f,g){var x,w={}
w.a=d
x=new B.adT(g.i("adT<0>"))
x.aSC(e,f,w,g)
return x},
adT:function adT(d){var _=this
_.b=_.a=$
_.c=null
_.d=!1
_.$ti=d},
aQk:function aQk(d,e){this.a=d
this.b=e},
aQj:function aQj(d){this.a=d},
a2h:function a2h(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.r=_.f=null
_.w=g},
br5:function br5(){},
akn:function akn(d){this.b=this.a=$
this.$ti=d},
ako:function ako(){},
cmH(d,e){return B.cLI(d,e)},
cLI(d,e){var x=0,w=A.l(y.b),v,u,t,s,r,q,p
var $async$cmH=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:if(!d.a4R("ws")&&!d.a4R("wss"))throw A.m(A.fw(d,"url","only ws: and wss: schemes are supported"))
u=self
t=u.WebSocket
s=d.l(0)
u=new u.Array()
r=new t(s,u)
r.binaryType="arraybuffer"
q=new B.BE(r,A.iD(null,null,null,!1,y.D))
u=new A.aM($.aQ,y.cF)
p=new A.bu(u,y.V)
if(J.t(r.readyState,1))p.dh(0,q)
else if(J.t(r.readyState,2)||J.t(r.readyState,3))p.i7(new B.Nk("Unexpected WebSocket state: "+A.u(r.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.r5(r,"open",!1,y.C).gP(0).bl(0,new B.aHa(p,q),y.H)
t=y.C
s=y.H
new A.r5(r,"error",!1,t).gP(0).bl(0,new B.aHb(p,q),s)
A.ii(r,"message",new B.aHc(q),!1,y.m)
new A.r5(r,"close",!1,t).gP(0).bl(0,new B.aHd(p,q),s)
v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cmH,w)},
BE:function BE(d,e){this.a=d
this.b=e},
aHa:function aHa(d,e){this.a=d
this.b=e},
aHb:function aHb(d,e){this.a=d
this.b=e},
aHc:function aHc(d){this.a=d},
aHd:function aHd(d,e){this.a=d
this.b=e},
cpm(){return new B.Nj("Connection Closed")},
wv:function wv(){},
MM:function MM(d){this.a=d},
I4:function I4(d){this.a=d},
Iv:function Iv(d,e){this.a=d
this.b=e},
Nk:function Nk(d){this.a=d},
Nj:function Nj(d){this.a=d},
cL1(d){var x=null,w=$.aQ,v=new B.akn(y.Z),u=y.X,t=A.iD(x,x,x,!0,u),s=A.iD(x,x,x,!0,u)
v.a=B.cwn(new A.df(s,A.y(s).i("df<1>")),new A.Pk(t),!0,u)
v.b=B.cwn(new A.df(t,A.y(t).i("df<1>")),new A.Pk(s),!1,u)
v=new B.aDi(new A.bu(new A.aM(w,y.d4),y.w),v)
v.aSm(d)
return v},
aDi:function aDi(d,e){var _=this
_.e=_.d=null
_.f=d
_.r=e
_.w=$},
aDm:function aDm(d){this.a=d},
aDj:function aDj(d){this.a=d},
aDk:function aDk(d){this.a=d},
aDl:function aDl(d,e){this.a=d
this.b=e},
aDn:function aDn(d){this.a=d},
azp:function azp(d,e){this.b=d
this.a=e},
alY:function alY(d){this.a=d},
d3Q(d){switch(d){case"new":return D.bc0
case"checking":return D.bc1
case"connected":return D.bc3
case"completed":return D.bc2
case"failed":return D.SF
case"disconnected":return D.bc5
case"closed":return D.SG
case"count":return D.bc4}return D.SG},
d3R(d){switch(d){case"new":return D.SH
case"gathering":return D.bc6
case"complete":return D.bc7}return D.SH},
d6D(d){switch(d){case"stable":return D.bc8
case"have-local-offer":return D.bc9
case"have-local-pranswer":return D.bcb
case"have-remote-offer":return D.bca
case"have-remote-pranswer":return D.bcc
case"closed":return D.SQ}return D.SQ},
d5W(d){switch(d){case"new":return D.SK
case"connecting":return D.SL
case"connected":return D.SM
case"closed":return D.y0
case"disconnected":return D.SJ
case"failed":return D.SI}return D.y0},
cFE(d){if(d==null)return null
return $.d76.h(0,d)},
zx:function zx(d,e){this.a=d
this.b=e},
WT:function WT(d,e){this.a=d
this.b=e},
zv:function zv(d,e){this.a=d
this.b=e},
p4:function p4(d,e){this.a=d
this.b=e},
zw:function zw(d,e){this.a=d
this.b=e},
b1i:function b1i(){},
UH:function UH(){},
Kw:function Kw(){},
aX7:function aX7(){},
Ly:function Ly(d,e,f){this.a=d
this.b=e
this.c=f},
WU:function WU(){},
coE:function coE(){},
ahO:function ahO(){},
Lz:function Lz(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Lx:function Lx(d){this.b=d},
b1u:function b1u(d){this.d=d},
WV:function WV(){},
b1z:function b1z(){},
F2:function F2(d,e){this.a=d
this.b=e},
Zc:function Zc(d,e,f){this.a=d
this.b=e
this.d=f},
WW:function WW(d,e){this.b=d
this.c=e},
WY:function WY(d,e,f){this.a=d
this.b=e
this.c=f},
cr7(){var x=0,w=A.l(y.H),v
var $async$cr7=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$cr7,w)},
cnG(d){var x=0,w=A.l(y.y)
var $async$cnG=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(d.d.kind!=="video")throw A.m("The is not a video track => "+d.l(0))
throw A.m("You need to specify the deviceId")
return A.j(null,w)}})
return A.k($async$cnG,w)},
ag5(d){var x=0,w=A.l(y.H),v
var $async$ag5=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v=y.z
x=2
return A.c(B.bcP("enableSpeakerphone",A.W(["enable",d],y.N,v),v,v),$async$ag5)
case 2:return A.j(null,w)}})
return A.k($async$ag5,w)},
aZg(d,e){var x=0,w=A.l(y.H),v,u,t
var $async$aZg=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:t=e.d
x=t.kind==="audio"?3:4
break
case 3:u=J.hz(y.f.a(A.Hr(t.getConstraints())),y.N,y.z)
u.j(0,"volume",d)
x=5
return A.c(e.a0D(0,u),$async$aZg)
case 5:case 4:v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$aZg,w)},
bcP(d,e,f,g){return B.cVJ(d,e,f,g,f.i("0?"))},
cVJ(d,e,f,g,h){var x=0,w=A.l(h),v
var $async$bcP=A.h(function(i,j){if(i===1)return A.i(j,w)
while(true)switch(x){case 0:x=3
return A.c(B.bcO(),$async$bcP)
case 3:v=D.Oc.ck(d,e,!1,f)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcP,w)},
bcO(){var x=0,w=A.l(y.H),v,u
var $async$bcO=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:x=!$.cAq?2:3
break
case 2:v=y.N
u=y.z
x=4
return A.c(D.Oc.ck("initialize",A.W(["options",A.A(v,u)],v,u),!1,y.H),$async$bcO)
case 4:$.cAq=!0
case 3:return A.j(null,w)}})
return A.k($async$bcO,w)}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[8]
B.J6.prototype={
F(d,e){this.a.F(0,e)},
ec(d,e){this.a.ec(d,e)},
ao(d){return this.a.ao(0)},
$ieQ:1}
B.YM.prototype={
il(d){var x=A.cD("subscription"),w=A.iD(new B.b88(x),null,null,!0,this.$ti.y[1])
x.b=d.ix(new B.b89(this,w),w.gpQ(w),w.guc())
return new A.df(w,A.y(w).i("df<1>"))}}
B.aEP.prototype={}
B.Mj.prototype={}
B.abC.prototype={}
B.rL.prototype={
O(){return new B.a1x(A.b2(y.N),C.a0)}}
B.a1x.prototype={
V(){var x,w,v,u,t,s,r,q,p,o=this,n=null
o.a_()
x=o.a
o.r=x.c
x=x.x
if(x==null)x=new B.b6N(B.cyC(),B.cyC())
o.d!==$&&A.aN()
o.d=x
w=o.a
v=w.y
if(v==null)v=new B.abi(new A.dt(n,n,y.g),new A.dt(n,n,y.n))
o.e!==$&&A.aN()
o.e=v
x.ch=new B.bn_(o)
o.fy=!0
o.fx!==$&&A.aN()
o.fx=new B.aff()
u=w.x
if(u!=null){t=$.hy()
s=t.a
r=s.length!==0&&t.at===u&&s===w.c&&t.x}else r=!1
u=$.hy()
t=o.r
s=w.e
q=w.d
p=w.f
u.bCA(t,s,w.r,x,v,p,q)
x=o.a
if(x.as)u.ay=!0
if(r){o.VQ()
return}if(x.f)o.Xc()
o.tB()},
Xc(){var x=0,w=A.l(y.H),v,u=this,t
var $async$Xc=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.c==null||u.y){x=1
break}t=u.fx
t===$&&A.e()
x=3
return A.c(t.xc("assets/audio/annonce-camp-national-2027-voix-off.mp3"),$async$Xc)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Xc,w)},
m(){var x=this,w=x.cy
if(w!=null)w.X(0)
w=x.db
if(w!=null)w.X(0)
w=x.dx
if(w!=null)w.X(0)
w=x.dy
if(w!=null)w.X(0)
w=x.fr
if(w!=null)w.X(0)
w=x.fx
w===$&&A.e()
w.dg()
if(x.fy)w.hc()
w=$.hy()
if(!(w.w&&w.a===x.r&&!x.y)){A.aBW()
w=x.d
w===$&&A.e()
w.hc()
w=x.e
w===$&&A.e()
w.Gh()}x.a4()},
VQ(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k
var $async$VQ=A.h(function(d,e){if(d===1){t=e
x=u}while(true)$async$outer:switch(x){case 0:s.a.toString
o=$.ak()
s.w=o.grN()
o=$.hy()
s.Q=o.y
s.as=o.z
s.ay=o.as
n=s.d
n===$&&A.e()
m=n.b
m=m==null?null:m.pa(0).length!==0
s.ch=m===!0
s.x=o.f
o=o.r
s.CW=o
if(o!=null){o=Date.now()
m=s.CW
m.toString
s.cx=new A.aF(o,0,!1).ed(m)}B.cE7(s.r)
u=4
s.a.toString
o=$.ak()
x=7
return A.c(o.c1("/messagerie/appels/"+s.r+"/signaux"),$async$VQ)
case 7:r=e
for(o=J.a5(r),m=s.f;o.u();){q=o.gE(o)
p=B.coQ(q)
m.F(0,p.a)
if(p.d==="termine"||p.d==="refuse"||p.d==="annule"){s.mz(A.b("Appel termin\xe9"))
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
break}n.f=new B.bmO(s)
n.r=new B.bmP(s)
n.w=new B.bmQ(s)
s.z=!0
if(o)s.k(new B.bmR())
s.dx=A.hh(C.c9,new B.bmS(s))
o=s.e
o===$&&A.e()
n=o.r
s.dy=new A.c6(n,A.y(n).i("c6<1>")).da(s.gaz5())
o=o.w
s.fr=new A.c6(o,A.y(o).i("c6<1>")).da(new B.bmT())
s.cy=A.hh(C.ei,new B.bmU(s))
s.yU()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$VQ,w)},
b1E(){var x=this.db
if(x!=null)x.X(0)
this.db=A.di(C.ej,new B.bmq(this))},
tB(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$tB=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:g="appel"
u=4
r=null
j=s.a
i=j.z
x=i!=null?7:9
break
case 7:x=10
return A.c(i,$async$tB)
case 10:r=e
j=s.r=B.aEQ(r).a
x=8
break
case 9:i=$.ak()
x=11
return A.c(i.GO(j.c),$async$tB)
case 11:r=e
j=s.r=s.a.c
case 8:i=$.hy()
i.bCd(j)
B.cE7(s.r)
if(s.a.f)i.a2i()
q=B.aEQ(r)
if(s.c==null){x=1
break}j=q.w
if(j==="termine"||j==="expire"){s.mz(A.b("Appel termin\xe9"))
x=1
break}s.a.toString
j=$.ak()
s.w=j.grN()
g="ice"
s.a.toString
j=$.ak()
p=j.a3j()
o=s.Mp()
x=12
return A.c(p,$async$tB)
case 12:n=e
m=B.cMI(n)
x=15
return A.c(o,$async$tB)
case 15:x=!e?13:14
break
case 13:if(s.c==null){x=1
break}s.k(new B.bmt(s))
x=16
return A.c(A.fp(C.oE,null,y.z),$async$tB)
case 16:if(s.c==null){x=1
break}s.mz(null)
x=1
break
case 14:s.b1E()
g="webrtc"
j=s.d
j===$&&A.e()
x=17
return A.c(j.xs(A.W(["iceServers",m.a],y.N,y.z),!1),$async$tB)
case 17:j.f=new B.bmu(s)
j.r=new B.bmv(s)
j.w=new B.bmw(s)
if(s.c==null){x=1
break}s.k(new B.bmx(s))
i.bJP()
s.dx=A.hh(C.c9,new B.bmy(s))
j=s.e
j===$&&A.e()
i=j.r
s.dy=new A.c6(i,A.y(i).i("c6<1>")).da(s.gaz5())
i=j.w
s.fr=new A.c6(i,A.y(i).i("c6<1>")).da(new B.bmz())
s.a.toString
i=$.ak()
l=i.b
if(l!=null&&J.az(l)!==0){s.a.toString
$.ak()
j.a1F(C.d.jb("https://connexion-prophetique.onrender.com","https://","wss://")+"/messagerie/ws",l)}s.cy=A.hh(C.ei,new B.bmA(s))
s.yU()
u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
if(s.c==null){x=1
break}A.pC().$1("Appel : \xe9chec \xe0 l\u2019\xe9tape "+A.u(g)+" : "+A.aHh(A.u(k)))
j=s.c
j.toString
i=k instanceof A.cI?k.a:s.bdQ(g)
j.C(y.q).f.G(A.R(null,null,null,null,null,C.l,null,A.d(i,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))
s.mz(null)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$tB,w)},
bdQ(d){if(d==="ice")return A.b("Configuration d\u2019appel indisponible. V\xe9rifie ta connexion, puis r\xe9essaie.")
if(d==="webrtc")return A.b("Ce navigateur ne peut pas d\xe9marrer l\u2019appel. Essaie depuis l\u2019application.")
return A.b("Appel introuvable ou d\xe9j\xe0 termin\xe9.")},
Mp(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p
var $async$Mp=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:u=4
x=7
return A.c(s.a9M(),$async$Mp)
case 7:if(!e){v=!1
x=1
break}r=s.d
r===$&&A.e()
x=8
return A.c(r.HT(!1),$async$Mp)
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
return A.k($async$Mp,w)},
a9M(){var x=0,w=A.l(y.y),v,u=this
var $async$a9M=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v=B.aC3(u.a.d==="video"||u.at)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9M,w)},
yU(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$yU=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.c==null||s.y){x=1
break}u=4
s.a.toString
p=$.ak()
x=7
return A.c(p.c1("/messagerie/appels/"+s.r+"/signaux"),$async$yU)
case 7:r=e
for(p=J.a5(r);p.u();){q=p.gE(p)
s.az6(B.coQ(q))}u=2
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
return A.k($async$yU,w)},
az6(d){var x,w,v,u,t=this
if(t.c==null||t.y)return
x=t.f
w=d.a
if(x.q(0,w))return
x.F(0,w)
x=t.w
if(x!=null&&d.c===x)return
switch(d.d){case"offre":if(t.a.f)return
t.Ny(d)
break
case"reponse":if(!t.a.f)return
v=B.cF9(d.e)
if(v==null)return
x=t.d
x===$&&A.e()
x.a0C(A.W(["sdp",v.a,"type",v.b],y.N,y.z)).bl(0,new B.bmW(t),y.a).fV(new B.bmX(t))
break
case"candidat_ice":u=B.d1M(d.e)
if(u==null)return
x=t.d
x===$&&A.e()
x.a0t(A.W(["candidate",u.a,"sdpMid",u.c,"sdpMLineIndex",u.b],y.N,y.z))
break
case"accepte":if(!t.a.f||t.x)return
t.KT()
break
case"refuse":t.mz(A.b("Appel refus\xe9"))
break
case"annule":t.mz(A.b("Appel annul\xe9"))
break
case"termine":t.mz(A.b("Appel termin\xe9"))
break}},
KT(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n
var $async$KT=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=(s.a.d==="video"||s.at)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r7(),$async$KT)
case 9:if(e)if(s.c!=null&&!s.y)s.k(new B.bmp(s))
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
return A.c(q.Ga(),$async$KT)
case 14:r=e
if(s.c!=null&&!s.y)s.Xv("offre",r)
u=2
x=13
break
case 11:u=10
n=t
s.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$KT,w)},
Ny(d){return this.bnd(d)},
bnd(d){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Ny=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:n=B.cF9(d.e)
if(n==null){x=1
break}q=s.a.d!=="video"
p=!(!q||s.at)&&C.d.q(n.a,"m=video")
x=(!q||s.at||p)&&s.ay?3:4
break
case 3:u=6
q=s.d
q===$&&A.e()
x=9
return A.c(q.r7(),$async$Ny)
case 9:if(f)if(s.c!=null&&!s.y)s.k(new B.bmK(s))
u=2
x=8
break
case 6:u=5
m=t
x=8
break
case 5:x=2
break
case 8:case 4:if(p&&s.c!=null&&!s.y){s.k(new B.bmL(s))
$.hy().aFs("video")}u=11
q=s.d
q===$&&A.e()
x=14
return A.c(q.Gb(A.W(["sdp",n.a,"type",n.b],y.N,y.z)),$async$Ny)
case 14:r=f
if(s.c==null||s.y){x=1
break}s.ZK()
s.Xv("reponse",r)
u=2
x=13
break
case 11:u=10
l=t
s.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=13
break
case 10:x=2
break
case 13:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Ny,w)},
ZK(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$ZK=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.x){x=1
break}t=u.db
if(t!=null)t.X(0)
t=u.fx
t===$&&A.e()
t.dg()
u.k(new B.bmH(u,!1))
t=$.hy()
t.bMi()
s=u.Q
t.aiD(u.as,s)
B.cr7()
case 1:return A.j(v,w)}})
return A.k($async$ZK,w)},
yN(d,e,f){return this.b3I(d,e,f)},
Xv(d,e){return this.yN(d,e,!0)},
b3I(d,e,f){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$yN=A.h(function(g,h){if(g===1){u=h
x=v}while(true)switch(x){case 0:v=3
t.a.toString
s=$.ak()
x=6
return A.c(s.aDf(t.r,e,d),$async$yN)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(f&&t.c!=null&&!t.y)t.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$yN,w)},
Nm(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o
var $async$Nm=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
r=s.db
if(r!=null)r.X(0)
r=s.fx
r===$&&A.e()
r.dg()
u=4
r=s.r
x=r.length!==0?7:8
break
case 7:s.a.toString
q=$.ak()
x=9
return A.c(q.QY(r,"termine"),$async$Nm)
case 9:case 8:u=2
x=6
break
case 4:u=3
o=t
x=6
break
case 3:x=2
break
case 6:A.aBW()
$.hy().Ig()
r=s.c
if(r!=null)A.P(r,!1).bp()
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Nm,w)},
aww(){var x=this
if(!x.x||x.y)return
$.hy().bO9()
x.k(new B.bmI(x))
$.aU.aM$.push(new B.bmJ(x))},
mz(d){var x,w,v=this,u=null
if(v.y)return
v.y=!0
x=v.db
if(x!=null)x.X(0)
x=v.fx
x===$&&A.e()
x.dg()
x=v.r
if(x.length!==0){v.a.toString
w=$.ak()
w.QY(x,"termine").fV(new B.bmV())}if(d!=null&&v.c!=null)v.c.C(y.q).f.G(A.R(u,u,u,u,u,C.l,u,A.d(d,u,u,u,u,u,u,u,u,u),u,C.t,u,u,u,u,u,u,u,u,u))
A.aBW()
$.hy().Ig()
x=v.c
if(x!=null)A.P(x,!1).bp()},
W_(){var x=0,w=A.l(y.H),v=this,u,t
var $async$W_=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=!v.Q
t=v.d
t===$&&A.e()
x=2
return A.c(t.a8O(u),$async$W_)
case 2:if(v.c!=null)v.k(new B.bml(v,u))
$.hy().aiD(v.as,u)
return A.j(null,w)}})
return A.k($async$W_,w)},
VZ(){var x=0,w=A.l(y.H),v=this,u,t
var $async$VZ=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:v.ax=!1
x=2
return A.c(v.VR(!v.as),$async$VZ)
case 2:u=$.hy()
t=v.Q
u.aiD(v.as,t)
return A.j(null,w)}})
return A.k($async$VZ,w)},
VR(d){return this.aVd(d)},
aVd(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o
var $async$VR=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.d
r===$&&A.e()
x=6
return A.c(r.Jb(d),$async$VR)
case 6:v=1
x=5
break
case 3:v=2
o=u
s=A.al(o)
A.pC().$1("Appel : haut-parleur impossible : "+A.aHh(A.u(s)))
x=5
break
case 2:x=1
break
case 5:r=t.d
r===$&&A.e()
p=r.CW
if(t.c!=null&&p!==t.as)t.k(new B.bmi(t,p))
return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$VR,w)},
CL(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$CL=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:q=!u.ay
x=q&&!u.ch&&u.x?3:4
break
case 3:t=u.d
t===$&&A.e()
x=5
return A.c(t.Fo(),$async$CL)
case 5:s=e
if(s==null){t=u.c
if(t!=null){r=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.l,null,A.d(r,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))}x=1
break}x=6
return A.c(t.UL(!0),$async$CL)
case 6:if(u.c==null||u.y){x=1
break}u.k(new B.bmj(u))
$.hy().aFr(!0)
u.Xv("offre",s)
x=1
break
case 4:t=u.d
t===$&&A.e()
x=7
return A.c(t.UL(q),$async$CL)
case 7:if(u.c!=null)u.k(new B.bmk(u,q))
$.hy().aFr(q)
case 1:return A.j(v,w)}})
return A.k($async$CL,w)},
K7(){var x=0,w=A.l(y.H),v=this,u
var $async$K7=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u=v.d
u===$&&A.e()
x=2
return A.c(u.a0M(),$async$K7)
case 2:return A.j(null,w)}})
return A.k($async$K7,w)},
ayc(){var x,w=this,v="Appel en cours\u2026",u=w.go
if(u!=null)return u
$.hy()
if(w.x){u=A.b(v)
x=C.e.af(w.cx.a,1e6)
return u+" "+(C.d.b6(C.e.l(C.e.af(x,60)),2,"0")+":"+C.d.b6(C.e.l(C.e.a0(x,60)),2,"0"))}if(w.z)return w.a.f?A.b("\xc7a sonne\u2026"):A.b(v)
return A.b("Connexion\u2026")},
W0(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$W0=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.a.d==="video"||u.at||u.y){x=1
break}if(!u.x){t=u.c
t.toString
s=A.b("D\xe9croche d\u2019abord pour passer en vid\xe9o.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.l,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))
x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.Fo(),$async$W0)
case 3:r=e
if(r==null){t=u.c
if(t!=null){s=A.b("La cam\xe9ra n\u2019a pas pu s\u2019ouvrir.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.l,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c==null||u.y){x=1
break}u.k(new B.bmo(u))
$.hy().aFs("video")
u.Xv("offre",r)
case 1:return A.j(v,w)}})
return A.k($async$W0,w)},
JM(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$JM=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(u.y||u.c==null){x=1
break}t=u.d
t===$&&A.e()
x=3
return A.c(t.V7(),$async$JM)
case 3:s=e
if(u.c==null||u.y){x=1
break}r=J.c7(s)?A.b("Statistiques indisponibles pour cet appel."):B.cEi(s)
t=u.c
t.toString
x=4
return A.c(A.bC(null,null,!0,null,new B.bmh(r),t,null,!0,y.H),$async$JM)
case 4:case 1:return A.j(v,w)}})
return A.k($async$JM,w)},
Ka(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Ka=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:if(!(u.a.d==="video"||u.at)||u.y){x=1
break}t=u.d
t===$&&A.e()
x=t.ay?3:4
break
case 3:x=5
return A.c(t.Fv(),$async$Ka)
case 5:if(u.c!=null)u.k(new B.bmm())
x=1
break
case 4:x=6
return A.c(t.Bh(),$async$Ka)
case 6:if(!e){t=u.c
if(t!=null){s=A.b("Le partage d\u2019\xe9cran n\u2019est pas disponible sur cet appareil.")
t.C(y.q).f.G(A.R(null,null,null,null,null,C.l,null,A.d(s,null,null,null,null,null,null,null,null,null),null,C.t,null,null,null,null,null,null,null,null,null))}x=1
break}if(u.c!=null)u.k(new B.bmn())
case 1:return A.j(v,w)}})
return A.k($async$Ka,w)},
bhm(){var x,w,v=this,u=null,t=A.a([],y.p)
if(v.a.d==="video"||v.at){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azt,u,u,new B.bmC(v),!1,u,u,u,u,u,A.d(A.b("Basculer"),u,u,u,u,u,C.d2,u,u,u),u,u))
x=v.d
x===$&&A.e()
x=x.ay
w=A.ax(x?D.awO:D.awJ,C.f,u,u,u)
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,w,u,u,new B.bmD(v),!1,u,u,u,u,u,A.d(x?A.b("Arr\xeater le partage"):A.b("Partager l\u2019\xe9cran"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(v.x){t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.azr,u,u,new B.bmE(v),!1,u,u,u,u,u,A.d(A.b("Statistiques"),u,u,u,u,u,C.d2,u,u,u),u,u))
t.push(A.aV(!1,u,u,u,!0,u,u,!0,!1,u,D.aze,u,u,new B.bmF(v),!1,u,u,u,u,u,A.d(A.b("R\xe9duire"),u,u,u,u,u,C.d2,u,u,u),u,u))}if(t.length===0)return
x=v.c
x.toString
A.dH(D.tT,new B.bmG(t),x,!1,u,u,y.H)},
v(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.d
o===$&&A.e()
x=o.c
x=x==null?p:x.pa(0).length!==0
w=q.k1
v=q.a
if((v.d==="video"||q.at)&&q.z){if(x===!0)x=A.dX(p,A.ahQ(o.e,!1,C.y2),C.x,!1,p,q.gaob(),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,!1,C.aY)
else{x=v.e
v=v.r
u=q.id&&q.x
x=A.be(A.z(A.a([new B.OQ(x,v,u,56,p),C.X,B.cCW(x,22),C.w,A.d(q.ayc(),p,p,p,p,p,D.zs,p,p,p)],y.p),C.m,C.i,C.K),p,p)}x=A.a([A.ET(0,x)],y.p)
if(q.ch)x.push(A.ez(p,A.ir(A.N(12),A.ahQ(o.d,!0,C.y2),C.aK),160,p,p,16,16,110))
if(q.ch)x.push(A.ez(p,new A.ab(36,36,A.aA(!1,D.azs,C.k,p,C.p,p,p,p,p,q.gaob(),p,A.ch(C.ahx,p,p,p,p,C.V,C.cu,p,p)),p),p,p,p,20,20,p))
if(q.x)x.push(A.ez(p,new B.a0d(q.gawv(),p),p,p,16,p,16,p))
o=q.Q
v=q.as
x.push(A.ez(24,B.cAR(q.ay,!0,v,o,q.gaof(),q.gaoa(),q.gaoc(),q.gaod(),q.gauZ(),q.gawb(),!0),p,p,0,0,p,p))
x=A.e5(C.bh,x,C.l,C.bi,p)
o=x}else{x=y.p
v=A.a([],x)
if(q.id)v.push(A.ez(p,A.oV(A.ahQ(o.e,!1,C.qc),0),1,p,0,p,0,1))
if(q.x)v.push(A.ez(p,new B.a0d(q.gawv(),p),p,p,16,p,16,p))
o=B.cCW(q.a.e,24)
u=A.d(q.ayc(),p,p,p,p,p,D.zs,C.a1,p,p)
t=q.a
s=t.e
t=t.r
t=A.X(A.be(new B.OQ(s,t,q.id&&q.x,88,p),p,p),1)
s=q.Q
r=q.as
v.push(A.z(A.a([C.X,o,C.w,new A.I(C.oT,u,p),t,B.cAR(q.ay,!1,r,s,q.gaof(),q.gaoa(),q.gaoc(),q.gaod(),q.gauZ(),q.gawb(),q.x),C.X],x),C.m,C.i,C.j))
v=A.e5(C.bh,v,C.l,C.bi,p)
o=v}return A.ER(w,A.dp(p,C.n,A.ef(!0,o,C.V,!0),p,p,p),new B.bmY(q),y.K)}}
B.aoy.prototype={
v(d){var x,w,v=this,u=null,t=A.N(28),s=A.X(new B.Ay(C.vv,v.e,A.b("Haut-parleur"),v.x,u,u),1),r=v.f?D.awQ:D.awR,q=A.b("Appel vid\xe9o")
r=A.X(new B.Ay(r,!1,q,v.c?v.y:v.z,u,u),1)
q=v.d
x=q?D.awz:D.awy
w=y.p
q=A.U(A.a([s,r,A.X(new B.Ay(x,q,A.b("Muet"),v.w,u,u),1)],w),C.m,u,C.i,C.j,u,u)
x=A.b("Plus")
return A.S(u,A.z(A.a([q,C.X,A.U(A.a([A.X(new B.Ay(C.EG,!1,x,v.r?v.Q:u,u,u),1),A.X(new B.Ay(C.vm,!1,A.b("Terminer"),v.as,C.bL,u),1),D.ati],w),C.m,u,C.i,C.j,u,u)],w),C.m,C.i,C.K),C.k,u,u,new A.Y(D.tT,u,u,t,u,u,C.A),u,u,u,C.oR,D.ani,u,u,u)}}
B.a0d.prototype={
v(d){var x=null
return A.z(A.a([new A.ab(48,48,A.aA(!1,D.azd,C.k,x,C.p,x,x,x,x,this.c,x,A.ch(C.ig,x,x,x,x,C.V,C.cu,x,x)),x),C.Z,A.d(A.b("R\xe9duire"),x,x,x,x,x,C.WR,x,x,x)],y.p),C.m,C.i,C.K)}}
B.Ay.prototype={
v(d){var x,w,v,u=this,t=null,s=u.r,r=s==null
if(r)s=u.d?C.f:C.ig
if(!r)x=C.f
else x=u.d?C.n:C.f
r=u.f
w=r==null?0.4:1
v=A.ch(s,t,t,t,t,C.V,C.cu,t,t)
return A.oV(A.z(A.a([new A.ab(72,72,A.aA(!1,A.ax(u.c,x,t,t,30),C.k,t,C.p,t,t,t,t,r,t,v),t),C.w,A.d(u.e,t,t,t,t,t,D.ble,C.a1,t,t)],y.p),C.m,C.i,C.K),w)}}
B.OQ.prototype={
O(){return new B.atU(null,null)}}
B.atU.prototype={
V(){var x,w=this
w.a_()
x=A.cy(null,A.cW(0,0,w.a.e?1100:2400,0),null,1,null,w)
x.Ti(0,!0)
w.d!==$&&A.aN()
w.d=x},
aS(d){var x,w
this.b9(d)
x=this.a.e
if(d.e!==x){w=this.d
w===$&&A.e()
w.e=A.cW(0,0,x?1100:2400,0)
w.Ti(0,!0)}},
m(){var x=this.d
x===$&&A.e()
x.m()
this.aRr()},
v(d){var x,w=this,v=null,u=w.a,t=u.f,s=t*2,r=s+24,q=w.d
q===$&&A.e()
x=u.d
u=x!=null?A.jf(v,x,v,v,t):A.jf(C.r,v,A.d(B.cEB(u.c),v,v,v,v,v,A.r(v,v,C.n,v,v,v,v,v,v,v,v,w.a.f*0.7,v,v,C.C,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),v,t)
return new A.ab(r,r,A.hK(q,new B.c2l(w,s),u),v)}}
B.a8h.prototype={
m(){var x=this,w=x.b1$
if(w!=null)w.S(0,x.gem())
x.b1$=null
x.a4()},
bQ(){this.cs()
this.cd()
this.en()}}
B.b6N.prototype={
gaH1(){return this.e},
gaDP(){return this.c},
HT(d){return this.bLZ(!1)},
bLZ(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q
var $async$HT=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:if(u.b!=null){x=1
break}t=u.d
x=3
return A.c(t.iO(0),$async$HT)
case 3:$.aCG()
s=y.N
r=A.W(["echoCancellation",!0,"noiseSuppression",!0,"autoGainControl",!0],s,y.y)
x=4
return A.c(new B.UG().BQ(0,A.W(["audio",r,"video",!1],s,y.z)),$async$HT)
case 4:q=f
u.b=q
t.sC2(0,q)
case 1:return A.j(v,w)}})
return A.k($async$HT,w)},
xs(d,e){return this.bMS(d,!1)},
bMS(d,e){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o
var $async$xs=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(v.e.iO(0),$async$xs)
case 2:x=v.b==null?3:4
break
case 3:x=5
return A.c(v.HT(!1),$async$xs)
case 5:case 4:u=v.b
u.toString
x=6
return A.c($.aCG().agC(d,A.A(y.N,y.z)),$async$xs)
case 6:t=v.a=g
s=u.IZ(0),r=s.length,q=0
case 7:if(!(q<s.length)){x=9
break}p=s[q]
x=10
return A.c(t.a0q(0,p,u),$async$xs)
case 10:o=g
if(p.d.kind==="video")v.as=o
case 8:s.length===r||(0,A.D)(s),++q
x=7
break
case 9:x=11
return A.c(v.Em(),$async$xs)
case 11:t.e=new B.b6P(v)
t.Q=new B.b6Q(v)
t.d=new B.b6R(v)
return A.j(null,w)}})
return A.k($async$xs,w)},
b1o(d){var x,w,v,u=this
u.c=d
x=d.pa(0)
w=x.length!==0?C.c.gP(x).d.id:null
if(!u.x){u.x=!0
u.z=w
u.e.sC2(0,d)
u.K_()
v=u.r
if(v!=null)v.$0()}else{v=u.z
if(w!=null&&w!==v){u.z=w
u.e.sC2(0,d)
v=u.r
if(v!=null)v.$0()}}},
K_(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p,o,n,m,l
var $async$K_=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:n=t.CW?0.8:1
m=t.c
m=m==null?null:m.Uf(0)
if(m==null)m=C.a6
q=m.length
p=0
case 2:if(!(p<m.length)){x=4
break}s=m[p]
v=6
x=9
return A.c(B.aZg(n,s),$async$K_)
case 9:v=1
x=8
break
case 6:v=5
l=u
r=A.al(l)
A.pC().$1("Appel : volume distant impossible : "+A.aHh(A.u(r)))
x=8
break
case 5:x=1
break
case 8:case 3:m.length===q||(0,A.D)(m),++p
x=2
break
case 4:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$K_,w)},
Em(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$Em=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:i=s.as
if(i==null){x=1
break}u=4
o=i.a.getParameters()
n=o.transactionId
if((n==null?null:n)!=null){m=o.rtcp
l=y.z
l=A.W(["cname",m.cname,"reducedSize",m.reducedSize],l,l)
l.h(0,"cname")
l.h(0,"reducedSize")}B.cSi(o)
m=B.cSh(o)
B.cSg(o)
r=new B.b1u(m)
q=r.d
if(q==null||J.az(q)===0){x=1
break}for(m=q,l=m.length,k=0;k<l;++k){p=m[k]
p.c=5e5
p.e=24}x=7
return A.c(i.Jf(r),$async$Em)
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
return A.k($async$Em,w)},
Ga(){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Ga=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.a1V(0),$async$Ga)
case 3:t=e
x=4
return A.c(s.Jd(0,t),$async$Ga)
case 4:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ga,w)},
Gb(d){return this.bBo(d)},
bBo(d){var x=0,w=A.l(y.P),v,u=this,t,s
var $async$Gb=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.a
if(s==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=3
return A.c(s.Jg(0,new B.F2(d.h(0,"sdp"),d.h(0,"type"))),$async$Gb)
case 3:x=4
return A.c(s.a1R(0),$async$Gb)
case 4:t=f
x=5
return A.c(s.Jd(0,t),$async$Gb)
case 5:v=A.W(["sdp",t.a,"type",t.b],y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Gb,w)},
a0C(d){return this.bwL(d)},
bwL(d){var x=0,w=A.l(y.H),v=this,u
var $async$a0C=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:u=v.a
if(u==null)throw A.m(A.ar("Connexion non pr\xe9par\xe9e."))
x=2
return A.c(u.Jg(0,new B.F2(d.h(0,"sdp"),d.h(0,"type"))),$async$a0C)
case 2:return A.j(null,w)}})
return A.k($async$a0C,w)},
a0t(d){return this.bwr(d)},
bwr(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$a0t=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.a
if(t==null){x=1
break}x=3
return A.c(t.a0k(new B.Ly(A.af(d.h(0,"candidate")),A.af(d.h(0,"sdpMid")),A.e8(d.h(0,"sdpMLineIndex")))),$async$a0t)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0t,w)},
a8O(d){return this.aLk(d)},
aLk(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a8O=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=v.b
r=r==null?null:r.Uf(0)
if(r==null)r=C.a6
u=r.length
t=!d
s=0
for(;s<r.length;r.length===u||(0,A.D)(r),++s)r[s].slN(0,t)
return A.j(null,w)}})
return A.k($async$a8O,w)},
Jb(d){return this.aL8(d)},
aL8(d){var x=0,w=A.l(y.H),v=this
var $async$Jb=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:x=2
return A.c(B.ag5(d),$async$Jb)
case 2:v.CW=d
x=3
return A.c(v.K_(),$async$Jb)
case 3:return A.j(null,w)}})
return A.k($async$Jb,w)},
UL(d){return this.aL_(d)},
aL_(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$UL=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=v.b
s=s==null?null:s.pa(0)
if(s==null)s=C.a6
u=s.length
t=0
for(;t<s.length;s.length===u||(0,A.D)(s),++t)s[t].slN(0,d)
return A.j(null,w)}})
return A.k($async$UL,w)},
a0M(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$a0M=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:t=u.b
s=t==null?null:t.pa(0)
if(s==null)s=D.Ia
if(s.length===0){x=1
break}x=3
return A.c(B.cnG(C.c.gP(s)),$async$a0M)
case 3:case 1:return A.j(v,w)}})
return A.k($async$a0M,w)},
r7(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$r7=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:e=s.a
if(e==null||s.y){v=!1
x=1
break}m=s.b
m=m==null?null:m.pa(0).length!==0
if(m===!0){v=!0
x=1
break}r=null
u=4
$.aCG()
m=y.N
l=y.S
x=7
return A.c(new B.UG().BQ(0,A.W(["audio",!1,"video",A.W(["facingMode","user","width",A.W(["ideal",640],m,l),"height",A.W(["ideal",480],m,l),"frameRate",A.W(["ideal",24],m,l)],m,y.K)],m,y.z)),$async$r7)
case 7:r=a2
q=J.ctx(r)
if(J.az(q)===0){v=!1
x=1
break}p=J.fv(q)
m=s.b
if(m==null)m=null
else{m=m.e
l=p.d
m.addTrack(l)
m=A.dS(null,y.H)}x=8
return A.c(y.x.b(m)?m:A.cE(m,y.H),$async$r7)
case 8:s.d.sC2(0,s.b)
m=s.b
m.toString
x=9
return A.c(J.cKe(e,p,m),$async$r7)
case 9:o=a2
s.as=o
x=10
return A.c(s.Em(),$async$r7)
case 10:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
d=t
m=r
m=m==null?null:J.ctw(m)
if(m==null)m=C.a6
l=m.length
j=y.c
i=y._
h=0
case 11:if(!(h<m.length)){x=13
break}n=m[h]
u=15
g=J.a9A(n)
if(!i.b(g)){f=new A.aM($.aQ,j)
f.a=8
f.c=g
g=f}x=18
return A.c(g,$async$r7)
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
return A.k($async$r7,w)},
Fo(){var x=0,w=A.l(y.cO),v,u=2,t,s=this,r,q,p
var $async$Fo=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:x=3
return A.c(s.r7(),$async$Fo)
case 3:if(!e){v=null
x=1
break}u=5
x=8
return A.c(s.Ga(),$async$Fo)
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
return A.k($async$Fo,w)},
Bh(){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
var $async$Bh=A.h(function(a2,a3){if(a2===1){t=a3
x=u}while(true)switch(x){case 0:if(s.a==null||s.y){v=!1
x=1
break}if(s.ay){v=!0
x=1
break}if(A.cl()===C.b7){v=!1
x=1
break}r=s.as
if(r==null){v=!1
x=1
break}q=null
u=4
$.aCG()
x=7
return A.c(new B.UG().IM(A.W(["video",!0,"audio",!1],y.N,y.z)),$async$Bh)
case 7:q=a3
p=J.ctx(q)
if(J.az(p)===0){v=!1
x=1
break}o=J.fv(p)
l=s.b
k=l==null?null:l.pa(0)
n=k==null?D.Ia:k
s.ax=J.az(n)!==0?J.fv(n):null
x=8
return A.c(r.a70(o),$async$Bh)
case 8:s.at=q
s.ay=!0
s.d.sC2(0,q)
x=9
return A.c(s.Em(),$async$Bh)
case 9:o.c=new B.b6O(s)
v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t
l=q
l=l==null?null:J.ctw(l)
if(l==null)l=C.a6
i=l.length
h=y.c
g=y._
f=0
case 10:if(!(f<l.length)){x=12
break}m=l[f]
u=14
e=J.a9A(m)
if(!g.b(e)){d=new A.aM($.aQ,h)
d.a=8
d.c=e
e=d}x=17
return A.c(e,$async$Bh)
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
return A.k($async$Bh,w)},
Fv(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Fv=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(!s.ay){x=1
break}o=s.ay=!1
u=4
r=s.as
q=s.ax
x=(r!=null?q!=null:o)?7:8
break
case 7:x=9
return A.c(r.a70(q),$async$Fv)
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
o=o==null?null:o.IZ(0)
if(o==null)o=C.a6
m=o.length
l=y.c
k=y._
j=0
case 10:if(!(j<o.length)){x=12
break}p=o[j]
u=14
i=J.a9A(p)
if(!k.b(i)){h=new A.aM($.aQ,l)
h.a=8
h.c=i
i=h}x=17
return A.c(i,$async$Fv)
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
s.d.sC2(0,s.b)
case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Fv,w)},
V7(){var x=0,w=A.l(y.P),v,u=2,t,s=this,r,q,p,o,n
var $async$V7=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:o=s.a
if(o==null||s.y){v=C.aF
x=1
break}u=4
x=7
return A.c(J.cKD(o),$async$V7)
case 7:r=e
q=B.d6k(r,s.Q)
s.Q=q
A.pC().$1("Appel : statistiques : "+B.cEi(q))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t
v=C.aF
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$V7,w)},
hc(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$hc=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:if(s.y){x=1
break}s.y=!0
s.ay=!1
p=s.at
p=p==null?null:p.IZ(0)
if(p==null)p=C.a6
o=p.length
n=y.c
m=y._
l=0
case 3:if(!(l<p.length)){x=5
break}r=p[l]
u=7
k=J.a9A(r)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=10
return A.c(k,$async$hc)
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
return A.c(B.ag5(!1),$async$hc)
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
p=p==null?null:p.ao(0)
x=20
return A.c(y.x.b(p)?p:A.cE(p,y.H),$async$hc)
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
p=p==null?null:p.IZ(0)
if(p==null)p=C.a6
o=p.length
l=0
case 21:if(!(l<p.length)){x=23
break}q=p[l]
u=25
k=J.a9A(q)
if(!m.b(k)){j=new A.aM($.aQ,n)
j.a=8
j.c=k
k=j}x=28
return A.c(k,$async$hc)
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
return A.c(s.d.m(),$async$hc)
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
return A.c(s.e.m(),$async$hc)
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
return A.k($async$hc,w)}}
B.abi.prototype={
gbzh(){return this.b!=null&&!this.e},
a1F(d,e){return this.bzi(d,e)},
bzi(d,e){var x=0,w=A.l(y.H),v=this
var $async$a1F=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:v.x=d
v.y=e
v.e=!1
v.f=0
x=2
return A.c(v.JZ(),$async$a1F)
case 2:return A.j(null,w)}})
return A.k($async$a1F,w)},
JZ(){var x=0,w=A.l(y.H),v,u=2,t,s=this,r,q,p,o,n,m
var $async$JZ=A.h(function(d,e){if(d===1){t=e
x=u}while(true)switch(x){case 0:if(s.e){x=1
break}r=s.x
if(r==null||J.az(r)===0){x=1
break}u=4
q=B.cL1(B.cmH(A.cr(r,0,null),null))
s.b=q
x=7
return A.c(q.f.a,$async$JZ)
case 7:s.f=0
p=s.y
if(p!=null&&J.az(p)!==0)try{o=y.N
q.gkJ().a.F(0,C.ab.eD(A.W(["type","auth","jeton",p],o,o),null))}catch(l){}o=q.r.b
o===$&&A.e()
o=o.b
o===$&&A.e()
s.c=new A.df(o,A.y(o).i("df<1>")).bx(s.gbmg(),!0,s.gbkp(),new B.aIj(s))
u=2
x=6
break
case 4:u=3
m=t
s.adc()
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$JZ,w)},
bmh(d){var x,w,v,u
try{x=C.ab.cO(0,J.o(d),null)
v=y.P
if(!v.b(x))return
if(!J.t(J.q(x,"type"),"signal_appel"))return
w=J.q(x,"signal")
if(!v.b(w))return
v=this.r
if((v.c&4)===0)v.F(0,B.coQ(w))}catch(u){}},
adc(){var x,w=this,v=w.c
if(v!=null)v.X(0)
w.b=w.c=null
if(w.e)return
v=w.f
if(v>=5){v=w.w
if((v.c&4)===0)v.F(0,null)
return}x=D.aOb[v]
w.f=v+1
v=w.d
if(v!=null)v.X(0)
w.d=A.di(A.cW(0,0,0,x),new B.aIk(w))},
Gh(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$Gh=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:t.e=!0
s=t.d
if(s!=null)s.X(0)
s=t.c
s=s==null?null:s.X(0)
x=2
return A.c(y.x.b(s)?s:A.cE(s,y.H),$async$Gh)
case 2:t.c=null
v=4
s=t.b
s=s==null?null:s.gkJ().ao(0)
x=7
return A.c(y._.b(s)?s:A.cE(s,y.z),$async$Gh)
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
return A.k($async$Gh,w)}}
B.aff.prototype={
xc(d){return this.bIU(d)},
bIU(d){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q,p
var $async$xc=A.h(function(e,f){if(e===1){u=f
x=v}while(true)switch(x){case 0:v=3
r=t.a
x=6
return A.c((r==null?t.a=A.QK(!1,!1):r).aW(0),$async$xc)
case 6:r=t.a
r.toString
x=7
return A.c(r.vn(A.xt(A.cr("asset:///"+d,0,null),null,null),null,!0),$async$xc)
case 7:x=8
return A.c(t.a.jF(C.NK),$async$xc)
case 8:x=9
return A.c(t.a.iY(1),$async$xc)
case 9:t.a.eq(0).fV(new B.aTT(d))
v=1
x=5
break
case 3:v=2
p=u
s=A.al(p)
A.pC().$1("Sonnerie appel : lecture impossible ("+d+") : "+A.u(s))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$xc,w)},
dg(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$dg=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.aW(0)
x=6
return A.c(y.x.b(s)?s:A.cE(s,y.H),$async$dg)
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
return A.k($async$dg,w)},
hc(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$hc=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
s=s==null?null:s.m()
x=6
return A.c(y.x.b(s)?s:A.cE(s,y.H),$async$hc)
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
return A.k($async$hc,w)}}
B.b1j.prototype={
agC(d,e){return this.bAY(d,e)},
bAY(d,e){var x=0,w=A.l(y.Y),v,u,t,s,r
var $async$agC=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:r=e.a
if(r!==0)u=e
else{r=y.z
t=y.N
u=A.W(["mandatory",A.A(r,r),"optional",A.a([A.W(["DtlsSrtpKeyAgreement",!0],t,y.y)],y.T)],t,y.K)}r=self.RTCPeerConnection
t=A.i8(u,y.N,y.z)
t.t(0,d)
s=new r(y.m.a(A.cg(t)))
t=J.o(s)
v=B.cSf(C.dy.goD().bg(new A.fx(t)),s)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$agC,w)}}
B.qh.prototype={
Uf(d){var x=A.a([],y.Q),w=this.e.getAudioTracks()
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
J.h0(w,new B.aXn(x))
return x},
pa(d){var x=A.a([],y.Q),w=this.e.getVideoTracks()
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
J.h0(w,new B.aXo(x))
return x},
IZ(d){var x=A.G(this.Uf(0),!0,y.G)
C.c.t(x,this.pa(0))
return x}}
B.afK.prototype={
aSW(d){var x=this,w=x.d
w.addEventListener("ended",A.cd(new B.aXk(x)))
w.addEventListener("mute",A.cd(new B.aXl(x)))
w.addEventListener("unmute",A.cd(new B.aXm(x)))},
slN(d,e){this.d.enabled=e},
a0D(d,e){return this.bwO(0,e)},
bwO(d,e){var x=0,w=A.l(y.H),v=this
var $async$a0D=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:x=2
return A.c(A.dP(v.d.applyConstraints(y.m.a(A.cg(e))),y.X),$async$a0D)
case 2:return A.j(null,w)}})
return A.k($async$a0D,w)},
aW(d){var x=0,w=A.l(y.H),v=this
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:v.d.stop()
return A.j(null,w)}})
return A.k($async$aW,w)}}
B.UG.prototype={
BQ(d,e){return this.aK8(0,e)},
aK8(d,e){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BQ=A.h(function(a1,a2){if(a1===1){t=a2
x=u}while(true)switch(x){case 0:u=4
try{if(!B.d4g())if(y.f.b(e.h(0,"video"))&&J.q(e.h(0,"video"),"facingMode")!=null)J.fR(e.h(0,"video"),"facingMode")
e.cf(0,"video",new B.aX9())
e.cf(0,"audio",new B.aXa())}catch(a0){A.ri("[getUserMedia] failed to remove facingMode from mediaConstraints")}try{if(y.P.b(e.h(0,"audio"))){i=y.z
i=A.f0(e.h(0,"audio"),i,i).ah(0,"optional")&&y.F.b(J.q(e.h(0,"audio"),"optional"))}else i=!1
if(i){s=J.q(e.h(0,"audio"),"optional")
r=A.A(y.N,y.z)
J.h0(s,new B.aXb(r))
J.fR(e.h(0,"audio"),"optional")
J.n7(e.h(0,"audio"),r)}}catch(a0){q=A.al(a0)
p=A.bE(a0)
A.ri("[getUserMedia] failed to translate optional audio constraints, "+A.u(q)+", "+A.u(p))}i=self
o=i.window.navigator.mediaDevices
h=y.m
x=o.getUserMedia!=null?7:9
break
case 7:n=A.cg(e)
x=10
return A.c(A.dP(o.getUserMedia(h.a(n)),h),$async$BQ)
case 10:m=a2
i=m
h=i.id
v=new B.qh(i,h,"local")
x=1
break
x=8
break
case 9:i=i.window.navigator.mediaDevices
g=e.h(0,"audio")
x=11
return A.c(A.dP(i.getUserMedia({video:e.h(0,"video"),audio:g}),h),$async$BQ)
case 11:l=a2
h=l
g=h.id
v=new B.qh(h,g,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
f=t
k=A.al(f)
i=J.o(k)
throw A.m("Unable to getUserMedia: "+i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$BQ,w)},
IM(d){return this.aJx(d)},
aJx(d){var x=0,w=A.l(y.E),v,u=2,t,s,r,q,p,o,n,m,l,k,j
var $async$IM=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
n=self
s=n.window.navigator.mediaDevices
x=s.getDisplayMedia!=null?7:9
break
case 7:r=A.cg(d)
n=y.m
x=10
return A.c(A.dP(s.getDisplayMedia(n.a(r)),n),$async$IM)
case 10:q=f
n=q
m=n.id
v=new B.qh(n,m,"local")
x=1
break
x=8
break
case 9:n=n.window.navigator.mediaDevices
m=y.N
m=A.cg(A.W(["mediaSource","screen"],m,m))
m.toString
l=d.h(0,"audio")
if(l==null)l=!1
x=11
return A.c(A.dP(n.getUserMedia({video:m,audio:l}),y.m),$async$IM)
case 11:p=f
l=p
m=l.id
v=new B.qh(l,m,"local")
x=1
break
case 8:u=2
x=6
break
case 4:u=3
j=t
o=A.al(j)
n=J.o(o)
throw A.m("Unable to getDisplayMedia: "+n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$IM,w)}}
B.ahN.prototype={
aT5(d,e){var x=this,w=x.at
w===$&&A.e()
w.addEventListener("datachannel",A.cd(new B.b1l(x)))
w.addEventListener("icecandidate",A.cd(new B.b1m(x)))
w.addEventListener("iceconnectionstatechange",A.cd(new B.b1n(x)))
w.onicegatheringstatechange=A.cd(new B.b1o(x))
w.addEventListener("signalingstatechange",A.cd(new B.b1p(x)))
if(!$.cs5())w.addEventListener("connectionstatechange",A.cd(new B.b1q(x)))
w.addEventListener("negotiationneeded",A.cd(new B.b1r(x)))
w.addEventListener("track",A.cd(new B.b1s(x)))},
a1V(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1V=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dP(s.createOffer(y.m.a(A.cg(A.A(y.N,y.z)))),y.A),$async$a1V)
case 3:t=f
v=new B.F2(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1V,w)},
a1R(d){var x=0,w=A.l(y.v),v,u=this,t,s
var $async$a1R=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:s=u.at
s===$&&A.e()
x=3
return A.c(A.dP(s.createAnswer(y.m.a(A.cg(A.A(y.N,y.z)))),y.A),$async$a1R)
case 3:t=f
v=new B.F2(t.sdp,t.type)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1R,w)},
Jd(d,e){return this.aLe(0,e)},
aLe(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Jd=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dP(u.setLocalDescription({type:e.b,sdp:e.a}),y.X),$async$Jd)
case 2:return A.j(null,w)}})
return A.k($async$Jd,w)},
Jg(d,e){return this.aLu(0,e)},
aLu(d,e){var x=0,w=A.l(y.H),v=this,u
var $async$Jg=A.h(function(f,g){if(f===1)return A.i(g,w)
while(true)switch(x){case 0:u=v.at
u===$&&A.e()
x=2
return A.c(A.dP(u.setRemoteDescription({type:e.b,sdp:e.a}),y.X),$async$Jg)
case 2:return A.j(null,w)}})
return A.k($async$Jg,w)},
a0k(d){return this.bvX(d)},
bvX(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a0k=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=v.at
t===$&&A.e()
u=d.b
u.toString
x=2
return A.c(A.dP(t.addIceCandidate({candidate:d.a,sdpMid:u,sdpMLineIndex:d.c}),y.X),$async$a0k)
case 2:return A.j(null,w)}})
return A.k($async$a0k,w)},
Ur(d){var x=0,w=A.l(y.J),v,u=this,t,s,r
var $async$Ur=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:r=u.at
r===$&&A.e()
x=3
return A.c(A.dP(r.getStats(),y.m),$async$Ur)
case 3:t=f
s=A.a([],y.o)
t.forEach.apply(t,[A.a8H(new B.b1t(s))])
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ur,w)},
ao(d){var x=0,w=A.l(y.H),v,u=this,t
var $async$ao=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
t.close()
v=A.dS(null,y.H)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$ao,w)},
a0q(d,e,f){return this.bwk(0,e,f)},
bwk(d,e,f){var x=0,w=A.l(y.e),v,u=this,t
var $async$a0q=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:t=u.at
t===$&&A.e()
v=new B.ahP(t.addTrack(e.d,f.e))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a0q,w)}}
B.ahP.prototype={
a70(d){return this.bOE(d)},
bOE(d){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$a70=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{u=d
s=u.d
v.a.replaceTrack(s)}catch(q){s=A.al(q)
if(y.L.b(s)){t=s
throw A.m("Unable to RTCRtpSender::replaceTrack: "+J.o(t))}else throw q}return A.j(null,w)}})
return A.k($async$a70,w)},
Jf(d){return this.aLm(d)},
aLm(d){var x=0,w=A.l(y.y),v,u=2,t,s=this,r,q,p,o,n,m,l
var $async$Jf=A.h(function(e,f){if(e===1){t=f
x=u}while(true)switch(x){case 0:u=4
p=s.a
r=p.getParameters()
o=d.d
n=A.a_(o).i("ad<1,as<p,@>>")
n=A.cg(A.G(new A.ad(o,new B.b1y(),n),!0,n.i("aE.E")))
o=n==null?A.cg([]):n
r.encodings=y.r.a(o)
x=7
return A.c(A.dP(p.setParameters(r),y.X),$async$Jf)
case 7:x=8
return A.c(A.dS(!0,y.y),$async$Jf)
case 8:p=f
v=p
x=1
break
u=2
x=6
break
case 4:u=3
l=t
p=A.al(l)
if(y.L.b(p)){q=p
throw A.m("Unable to RTCRtpSender::setParameters: "+J.o(q))}else throw l
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t,w)}})
return A.k($async$Jf,w)}}
B.coF.prototype={
aW(d){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$aW=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:try{v.a.stop()}catch(r){s=A.al(r)
if(y.L.b(s)){u=s
s=u
J.o(s)
throw A.m("Unable to RTCRtpTransceiver::stop: "+A.u(s))}else throw r}return A.j(null,w)}})
return A.k($async$aW,w)}}
B.WX.prototype={
saFG(d,e){var x
if(this.ax===e)return
this.ax=e
x=this.H2()
if(x!=null)x.style.objectFit=e},
gbOz(){return this.z!=null},
gbQX(){return"RTCVideoRenderer-"+this.Q},
azd(){var x=this,w=x.H2(),v=x.a,u=w==null,t=u?null:w.videoWidth
if(t==null)t=0
u=u?null:w.videoHeight
if(u==null)u=0
x.sp(0,v.aCb(u,x.z!=null,0,t))},
sC2(d,e){var x,w,v,u,t=this
if(e==null){x=t.H2()
if(x!=null)x.srcObject=null
x=t.w
if(x!=null)x.srcObject=null
t.z=null
return}t.z=e
if(e.pa(0).length!==0){t.x=new self.MediaStream()
x=t.z.e.getVideoTracks()
x=J.a5(y.l.b(x)?x:new A.dn(x,A.a_(x).i("dn<1,aL>")))
for(;x.u();){w=x.gE(x)
t.x.addTrack(w)}}if(e.Uf(0).length!==0){t.y=new self.MediaStream()
x=t.z.e.getAudioTracks()
x=J.a5(y.l.b(x)?x:new A.dn(x,A.a_(x).i("dn<1,aL>")))
for(;x.u();){w=x.gE(x)
t.y.addTrack(w)}}if(t.y!=null){if(t.w==null){v=self.document.createElement("audio")
v.id="audio_"+("RTCVideoRenderer-"+t.Q)
v.muted=e.b==="local"
v.autoplay=!0
t.w=v
x=t.b3z()
w=t.w
w.toString
x.append(w)}x=t.w
if(x!=null)x.srcObject=t.y}u=t.H2()
if(u!=null){u.srcObject=t.x
x=t.H2()
x.toString
t.anT(x)}t.sp(0,t.a.bzO(t.z!=null))},
b3z(){var x,w=self,v=w.document.getElementById("html_webrtc_audio_manager_list")
if(v!=null)return v
x=w.document.createElement("div")
x.id="html_webrtc_audio_manager_list"
x.style.display="none"
w=w.document.body
if(w!=null)w.append(x)
return x},
H2(){var x=self.document.getElementById("video_"+("RTCVideoRenderer-"+this.Q))
if(x!=null)return x
return null},
m(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$m=A.h(function(d,e){if(d===1)return A.i(e,w)
while(true)switch(x){case 0:u.z=null
for(t=u.at,s=t.length,r=0;r<t.length;t.length===s||(0,A.D)(t),++r)t[r].X(0)
q=u.H2()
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
case 1:return A.j(v,w)}})
return A.k($async$m,w)},
iO(d){var x=0,w=A.l(y.H),v=this
var $async$iO=A.h(function(e,f){if(e===1)return A.i(f,w)
while(true)switch(x){case 0:$.HK()
$.rl().v0("RTCVideoRenderer-"+v.Q,new B.b1E(v),!0)
return A.j(null,w)}})
return A.k($async$iO,w)},
anT(d){if(this.as)d.style.transform="scaleX(-1)"
d.style.objectFit=this.ax
d.style.border="none"
d.style.width="100%"
d.style.height="100%"}}
B.adT.prototype={
aSC(d,e,f,g){var x=this,w=$.aQ
x.a!==$&&A.aN()
x.a=new B.a2h(d,x,new A.bu(new A.aM(w,y.c),y.u),e)
if(f.a.gj6())f.a=new B.YM(g.i("@<0>").aY(g).i("YM<1,2>")).il(f.a)
w=A.iD(null,new B.aQk(f,x),null,!0,g)
x.b!==$&&A.aN()
x.b=w},
auO(){var x,w
this.d=!0
x=this.c
if(x!=null)x.X(0)
w=this.b
w===$&&A.e()
w.ao(0)}}
B.a2h.prototype={
F(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.a.a.F(0,e)},
ec(d,e){if(this.e)throw A.m(A.ar("Cannot add event after closing."))
if(this.d)return
this.b6I(d,e)},
hq(d){return this.ec(d,null)},
b6I(d,e){var x=this
if(x.w){x.a.a.ec(d,e)
return}x.c.kq(d,e)
x.auP()
x.b.auO()
x.a.a.ao(0).fV(new B.br5())},
ao(d){var x=this
if(x.e)return x.c.a
x.e=!0
if(!x.d){x.b.auO()
x.c.dh(0,x.a.a.ao(0))}return x.c.a},
auP(){this.d=!0
var x=this.c
if((x.a.a&30)===0)x.dz(0)
return},
$ieQ:1}
B.akn.prototype={}
B.ako.prototype={}
B.BE.prototype={
aps(d,e){var x=this.b
if((x.b&4)!==0)return
x.F(0,new B.Iv(d,e))
x.ao(0)},
alv(d){var x
if((this.b.b&4)!==0)throw A.m(B.cpm())
x=A.cg(d)
x.toString
this.a.send(x)},
A9(d,e,f){return this.byV(0,e,f)},
byV(d,e,f){var x=0,w=A.l(y.H),v=this,u
var $async$A9=A.h(function(g,h){if(g===1)return A.i(h,w)
while(true)switch(x){case 0:u=v.b
if((u.b&4)!==0)throw A.m(B.cpm())
u.ao(0)
v.a.close()
return A.j(null,w)}})
return A.k($async$A9,w)},
$icpl:1}
B.wv.prototype={}
B.MM.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.MM&&e.a===this.a},
gH(d){return C.d.gH(this.a)}}
B.I4.prototype={
n(d,e){var x,w,v,u
if(e==null)return!1
if(e instanceof B.I4&&e.a.length===this.a.length){for(x=this.a,w=x.length,v=e.a,u=0;u<w;++u)if(v[u]!==x[u])return!1
return!0}return!1},
gH(d){return A.hF(this.a)},
l(d){return"BinaryDataReceived("+A.u(this.a)+")"}}
B.Iv.prototype={
n(d,e){if(e==null)return!1
return e instanceof B.Iv&&e.a===this.a&&e.b===this.b},
gH(d){return A.hF([this.a,this.b])},
l(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Nk.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketException"
else return"WebSocketException: "+x},
$ibJ:1}
B.Nj.prototype={
l(d){var x=this.a
if(x.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+x}}
B.aDi.prototype={
gkJ(){var x,w=this,v=w.w
if(v===$){x=w.r.b
x===$&&A.e()
x=x.a
x===$&&A.e()
v!==$&&A.aP()
v=w.w=new B.azp(w,x)}return v},
aSm(d){d.iS(0,new B.aDm(this),new B.aDn(this),y.a)}}
B.azp.prototype={
ao(d){var x=this.b
x.e=x.d=null
return this.aNv(0)}}
B.alY.prototype={
l(d){return"WebSocketChannelException: "+this.a},
$ibJ:1}
B.zx.prototype={
K(){return"RTCSignalingState."+this.b}}
B.WT.prototype={
K(){return"RTCIceGatheringState."+this.b}}
B.zv.prototype={
K(){return"RTCPeerConnectionState."+this.b}}
B.p4.prototype={
K(){return"RTCIceConnectionState."+this.b}}
B.zw.prototype={
K(){return"RTCPriorityType."+this.b}}
B.b1i.prototype={}
B.UH.prototype={}
B.Kw.prototype={
l(d){var x=this.d
return"Track(id: "+A.u(x.id)+", kind: "+A.u(x.kind)+", label: "+A.u(x.label)+", enabled: "+A.u(x.enabled)+", muted: "+A.u(x.muted)+")"}}
B.aX7.prototype={}
B.Ly.prototype={}
B.WU.prototype={}
B.coE.prototype={}
B.ahO.prototype={}
B.Lz.prototype={}
B.Lx.prototype={}
B.b1u.prototype={}
B.WV.prototype={}
B.b1z.prototype={}
B.F2.prototype={}
B.Zc.prototype={}
B.WW.prototype={}
B.WY.prototype={
aCb(d,e,f,g){var x=g==null?this.a:g,w=d==null?this.b:d,v=f==null?this.c:f
return new B.WY(x,w,v)},
bzO(d){return this.aCb(null,d,null,null)},
l(d){var x=this
return A.aj(x).l(0)+"(width: "+A.u(x.a)+", height: "+A.u(x.b)+", rotation: "+x.c+")"}}
var z=a.updateTypes(["aw<~>()","~()","~(Mj)","bX(Ly)","bX(WW)","bX(p4)","~(@)","qh(@)","Lx(aL)","as<p,@>(Lz)","bX(cpl)","~(wv)"])
B.b88.prototype={
$0(){return J.cKh(this.a.bo())},
$S:1}
B.b89.prototype={
$1(d){var x,w,v,u
try{this.b.F(0,this.a.$ti.y[1].a(d))}catch(v){u=A.al(v)
if(y.i.b(u)){x=u
w=A.bE(v)
this.b.ec(x,w)}else throw v}},
$S(){return this.a.$ti.i("~(1)")}}
B.cir.prototype={
$1(d){var x,w,v,u=$.ak().b
if(u==null||u.length===0)return
x=self
w=new x.Headers()
w.set("Authorization","Bearer "+A.u(u))
w.set("Content-Type","application/json")
v=y.N
x.window.fetch("https://connexion-prophetique.onrender.com/messagerie/appels/"+this.a+"/signaux",{method:"POST",headers:w,body:C.ab.eD(A.W(["type","termine","contenu",A.A(v,y.z)],v,y.K),null),keepalive:!0})},
$S:23}
B.ciq.prototype={
$0(){return self.window.removeEventListener("beforeunload",this.a)},
$S:0}
B.aER.prototype={
$1(d){if(d==null)return null
return A.br(J.o(d))},
$S:100}
B.bn_.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmZ())},
$S:0}
B.bmZ.prototype={
$0(){},
$S:0}
B.bmO.prototype={
$1(d){this.a.yN("candidat_ice",d,!1)},
$S:159}
B.bmP.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bmN(x))},
$S:0}
B.bmN.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmQ.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmR.prototype={
$0(){},
$S:0}
B.bmS.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bmM(x,w))},
$S:27}
B.bmM.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ed(this.b)},
$S:0}
B.bmT.prototype={
$1(d){},
$S:245}
B.bmU.prototype={
$1(d){this.a.yU()},
$S:27}
B.bmq.prototype={
$0(){var x=this.a
if(x.c!=null&&!x.x&&!x.y){if(x.a.f)x.yN("annule",C.aF,!1)
x.mz(A.b("Pas de r\xe9ponse"))}},
$S:0}
B.bmt.prototype={
$0(){var x=this.a
x.go=x.a.d==="video"||x.at?A.b("Micro ou cam\xe9ra refus\xe9 : autorise le micro et la cam\xe9ra dans les r\xe9glages pour appeler en vid\xe9o."):A.b("Micro refus\xe9 : autorise le micro dans les r\xe9glages pour appeler.")},
$S:0}
B.bmu.prototype={
$1(d){this.a.yN("candidat_ice",d,!1)},
$S:159}
B.bmv.prototype={
$0(){var x=this.a
if(x.c!=null)x.k(new B.bms(x))},
$S:0}
B.bms.prototype={
$0(){return this.a.id=!0},
$S:0}
B.bmw.prototype={
$0(){this.a.mz(A.b("La connexion a \xe9t\xe9 perdue."))},
$S:0}
B.bmx.prototype={
$0(){return this.a.z=!0},
$S:0}
B.bmy.prototype={
$1(d){var x=this.a,w=x.CW
if(x.c!=null&&w!=null&&x.x)x.k(new B.bmr(x,w))},
$S:27}
B.bmr.prototype={
$0(){return this.a.cx=new A.aF(Date.now(),0,!1).ed(this.b)},
$S:0}
B.bmz.prototype={
$1(d){},
$S:245}
B.bmA.prototype={
$1(d){this.a.yU()},
$S:27}
B.bmW.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.y)x.ZK()},
$S:36}
B.bmX.prototype={
$1(d){this.a.mz(A.b("L\u2019appel n\u2019a pas pu aboutir."))},
$S:25}
B.bmp.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmK.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.bmL.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bmH.prototype={
$0(){var x=this.a
x.x=!0
x.CW=new A.aF(Date.now(),0,!1)
x.cx=C.a0},
$S:0}
B.bmI.prototype={
$0(){return this.a.k1=!0},
$S:0}
B.bmJ.prototype={
$1(d){var x=this.a.c
if(x!=null)A.P(x,!1).bp()},
$S:7}
B.bmV.prototype={
$1(d){return A.A(y.N,y.z)},
$S:179}
B.bml.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.bmi.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.bmj.prototype={
$0(){var x=this.a
x.ch=x.ay=!0},
$S:0}
B.bmk.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bmo.prototype={
$0(){var x=this.a
x.ch=x.at=!0},
$S:0}
B.bmh.prototype={
$1(d){var x=null,w=A.d(A.b("Statistiques de l\u2019appel"),x,x,x,x,x,C.d2,x,x,x),v=this.a,u=A.cL(A.d(v,x,x,x,x,x,C.d2,x,x,x),x,C.x,x,x,x,C.J)
return A.bM(A.a([A.aG(!1,A.d(A.b("Fermer"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bmf(d),x,x),A.aG(!1,A.d(A.b("Copier"),x,x,x,x,x,x,x,x,x),x,x,C.p,x,x,x,x,new B.bmg(v,d),x,x)],y.p),D.tT,u,x,w)},
$S:9}
B.bmf.prototype={
$0(){return A.P(this.a,!1).bp()},
$S:0}
B.bmg.prototype={
$0(){var x,w,v=null
A.rB(new A.oo(this.a))
x=this.b
A.P(x,!1).bp()
w=A.b("Statistiques copi\xe9es.")
x.C(y.q).f.G(A.R(v,v,v,v,v,C.l,v,A.d(w,v,v,v,v,v,v,v,v,v),v,C.t,v,v,v,v,v,v,v,v,v))},
$S:0}
B.bmm.prototype={
$0(){},
$S:0}
B.bmn.prototype={
$0(){},
$S:0}
B.bmC.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).bp()
x.K7()},
$S:0}
B.bmD.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).bp()
x.Ka()},
$S:0}
B.bmE.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).bp()
x.JM()},
$S:0}
B.bmF.prototype={
$0(){var x=this.a,w=x.c
w.toString
A.P(w,!1).Sc().bl(0,new B.bmB(x),y.H)},
$S:0}
B.bmB.prototype={
$1(d){return this.a.aww()},
$S:5}
B.bmG.prototype={
$1(d){return A.ef(!0,A.z(this.a,C.m,C.i,C.K),C.V,!0)},
$S:72}
B.bmY.prototype={
$2(d,e){if(!d)this.a.Nm()},
$S:233}
B.c2l.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.d
s===$&&A.e()
s=s.x
s===$&&A.e()
t=t.a.e
x=t?0.07:0.04
t=t?0.55:0.35
w=this.b
v=w+20
s=A.czY(A.S(u,u,C.k,u,u,new A.Y(u,u,A.aZ(C.r.aP(t*(1-s)),C.y,3),u,u,u,C.aU),u,v,u,u,u,u,u,v),1+x*s)
w+=8
w=A.S(u,u,C.k,u,u,new A.Y(u,u,A.aZ(C.r,C.y,2),u,u,u,C.aU),u,w,u,u,u,u,u,w)
e.toString
return A.e5(C.a2,A.a([s,w,e],y.p),C.l,C.bi,u)},
$S:1261}
B.ciW.prototype={
$3(d,e,f){if(e==null)return d+" : inconnu"
if(typeof e=="number")return d+" : "+C.h.aG(e,1)+f
return d+" : "+A.u(e)+f},
$2(d,e){return this.$3(d,e,"")},
$S:1262}
B.b6P.prototype={
$1(d){var x,w=d.a
if(w.length===0)return
x=this.a.f
if(x!=null)x.$1(A.W(["candidate",w,"sdpMid",d.b,"sdpMLineIndex",d.c],y.N,y.z))},
$S:z+3}
B.b6Q.prototype={
$1(d){var x=d.b,w=x.length!==0?C.c.gP(x):null
if(w!=null)this.a.b1o(w)
if(d.c.d.kind==="video"){x=this.a.r
if(x!=null)x.$0()}},
$S:z+4}
B.b6R.prototype={
$1(d){var x
if(d===D.SF){x=this.a.w
if(x!=null)x.$0()}},
$S:z+5}
B.b6O.prototype={
$0(){var x=this.a
if(x.ay){x.Fv()
x=x.ch
if(x!=null)x.$0()}},
$S:26}
B.aIj.prototype={
$1(d){return this.a.adc()},
$S:24}
B.aIk.prototype={
$0(){var x=this.a
if(!x.e)x.JZ()},
$S:0}
B.cjG.prototype={
$1(d){return d.length!==0},
$S:6}
B.aTT.prototype={
$1(d){A.pC().$1("Sonnerie appel : lecture impossible ("+this.a+") : "+A.u(d))},
$S:33}
B.aXn.prototype={
$1(d){return this.a.push(B.co2(d))},
$S:24}
B.aXo.prototype={
$1(d){return this.a.push(B.co2(d))},
$S:24}
B.aXk.prototype={
$1(d){var x=this.a.c
if(x!=null)x.$0()},
$S:28}
B.aXl.prototype={
$1(d){},
$S:28}
B.aXm.prototype={
$1(d){},
$S:28}
B.aX9.prototype={
$0(){return!1},
$S:39}
B.aXa.prototype={
$0(){return!1},
$S:39}
B.aXb.prototype={
$1(d){J.h0(d,new B.aX8(this.a))},
$S:159}
B.aX8.prototype={
$2(d,e){this.a.j(0,d,e)},
$S:50}
B.b1l.prototype={
$1(d){},
$S:28}
B.b1m.prototype={
$1(d){var x,w
if(d.candidate!=null){x=this.a.e
if(x!=null){w=d.candidate
x.$1(new B.Ly(w.candidate,w.sdpMid,w.sdpMLineIndex))}}},
$S:28}
B.b1n.prototype={
$1(d){var x,w=this.a,v=w.at
v===$&&A.e()
v=B.d3Q(v.iceConnectionState)
w.cx=v
x=w.d
if(x!=null)x.$1(v)
if($.cs5())switch(w.cx.a){case 0:w.cy=D.SK
break
case 1:w.cy=D.SL
break
case 3:w.cy=D.SM
break
case 5:w.cy=D.SI
break
case 6:w.cy=D.SJ
break
case 7:w.cy=D.y0
break
default:break}},
$S:33}
B.b1o.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.CW=B.d3R(w.iceGatheringState)},
$S:33}
B.b1p.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.ch=B.d6D(w.signalingState)},
$S:33}
B.b1q.prototype={
$1(d){var x=this.a,w=x.at
w===$&&A.e()
x.cy=B.d5W(w.connectionState)},
$S:33}
B.b1r.prototype={
$1(d){},
$S:33}
B.b1s.prototype={
$1(d){var x,w,v=this.a,u=v.Q
if(u!=null){x=B.co2(d.track)
w=d.streams
w=y.l.b(w)?w:new A.dn(w,A.a_(w).i("dn<1,aL>"))
v=J.cH(w,new B.b1k(v),y.h)
u.$1(new B.WW(A.G(v,!0,v.$ti.i("aE.E")),x))}},
$S:28}
B.b1k.prototype={
$1(d){return new B.qh(d,d.id,this.a.as)},
$S:z+7}
B.b1t.prototype={
$2(d,e){var x,w,v=y.M.a(A.Hr(d)),u=A.A(y.N,y.z)
for(x=v.ge4(v),x=x.ga2(x);x.u();){w=x.gE(x)
u.j(0,J.o(w.a),w.b)}this.a.push(new B.Zc(d.id,d.type,u))},
$S:1263}
B.b1x.prototype={
$1(d){var x,w="id",v=y.f.a(A.Hr(d)),u=J.dy(v)
if(u.ah(v,w))u.j(v,w,C.h.D(A.ik(u.h(v,w))))
u.h(v,"uri")
x=u.h(v,w)
u.h(v,"encrypted")
return new B.Lx(x)},
$S:z+8}
B.b1w.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null,n="numTemporalLayers",m="scaleResolutionDownBy",l=A.Hr(d.rid),k=d.active,j=d.maxBitrate
j=j==null?o:A.by(j)
x=d.maxFramerate
x=x==null?o:A.by(x)
w=d.minBitrate
w=w==null?o:A.by(w)
v=d.numTemporalLayers
v=v==null?o:A.by(v)
u=d.scaleResolutionDownBy
if(u==null)u=o
t=d.ssrc
t=t==null?o:A.by(t)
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
k=B.cFE(p.h(0,"priority"))
l=k==null?D.y1:k
this.a.push(new B.Lz(q,r,s,u,t,v,w,x,j,l,B.cFE(p.h(0,"networkPriority"))))},
$S:24}
B.b1v.prototype={
$1(d){var x,w,v,u,t,s=null,r=d.payloadType,q=d.name
if(q==null)q=s
x=d.kind
if(x==null)x=s
w=d.clockRate
v=d.numChannels
v=v==null?s:A.by(v)
u=d.parameters
u=u==null?s:A.Hr(u)
t=y.z
t=A.W(["payloadType",r,"name",q,"kind",x,"clockRate",w,"numChannels",v,"parameters",u],t,t)
t.h(0,"payloadType")
t.h(0,"name")
t.h(0,"kind")
t.h(0,"clockRate")
t.h(0,"numChannels")
t.h(0,"parameters")
this.a.push(new B.ahO())},
$S:24}
B.b1y.prototype={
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
x=$.cJW()
v.j(0,"priority",x.h(0,d.y))
w=d.z
if(w!=null)v.j(0,"networkPriority",x.h(0,w))
return v},
$S:z+9}
B.cjQ.prototype={
$1(d){return J.iq(self.window.navigator.userAgent,A.bt(d,!1,!1))},
$S:6}
B.b1E.prototype={
$1(d){var x,w,v,u,t
for(x=this.a,w=x.at,v=w.length,u=0;u<w.length;w.length===v||(0,A.D)(w),++u)w[u].X(0)
C.c.aa(w)
t=self.document.createElement("video")
t.autoplay=!0
t.muted=!0
t.controls=!1
t.srcObject=x.x
t.id="video_"+("RTCVideoRenderer-"+x.Q)
t.setAttribute("playsinline","true")
x.anT(t)
v=y.bU.c
w.push(A.ii(t,"canplay",new B.b1A(x),!1,v))
w.push(A.ii(t,"resize",new B.b1B(x),!1,v))
w.push(A.ii(t,"error",new B.b1C(t),!1,v))
w.push(A.ii(t,"ended",new B.b1D(),!1,v))
return t},
$S:156}
B.b1A.prototype={
$1(d){this.a.azd()},
$S:24}
B.b1B.prototype={
$1(d){this.a.azd()},
$S:24}
B.b1C.prototype={
$1(d){var x,w,v=this.a.error
A.ri("RTCVideoRenderer: videoElement.onError, "+J.o(v))
v.toString
x=C.NO.h(0,A.aD(v,"code"))
x.toString
w=!J.t(A.aD(v,"message"),"")?A.aD(v,"message"):"No further diagnostic information can be determined or provided."
throw A.m(A.oY(x,C.NN.h(0,A.aD(v,"code")),w,null))},
$S:23}
B.b1D.prototype={
$1(d){},
$S:24}
B.aQk.prototype={
$0(){var x,w,v=this.b
if(v.d)return
x=this.a.a
w=v.b
w===$&&A.e()
v.c=x.ix(w.glD(w),new B.aQj(v),w.guc())},
$S:0}
B.aQj.prototype={
$0(){var x=this.a,w=x.a
w===$&&A.e()
w.auP()
x=x.b
x===$&&A.e()
x.ao(0)},
$S:0}
B.br5.prototype={
$1(d){},
$S:25}
B.aHa.prototype={
$1(d){this.a.dh(0,this.b)},
$S:28}
B.aHb.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.i7(new B.Nk("Failed to connect WebSocket"))
else this.b.aps(1006,"error")},
$S:28}
B.aHc.prototype={
$1(d){var x,w,v=this.a.b
if((v.b&4)!==0)return
x=d.data
x.toString
w=A.cD("data")
if(typeof x==="string")w.b=new B.MM(A.bD(x))
else if(typeof x==="object"&&A.cwZ(y.m.a(x),"ArrayBuffer"))w.b=new B.I4(A.KH(y.R.a(x),0,null))
else throw A.m(A.ar("unexpected message type: "+J.aO(x).l(0)))
v.F(0,w.bo())},
$S:23}
B.aHd.prototype={
$1(d){var x=this.a
if((x.a.a&30)===0)x.dh(0,this.b)
this.b.aps(d.code,d.reason)},
$S:28}
B.aDm.prototype={
$1(d){var x=d.b,w=this.a
new A.df(x,A.y(x).i("df<1>")).da(new B.aDj(w))
x=w.r.a
x===$&&A.e()
x=x.b
x===$&&A.e()
new A.df(x,A.y(x).i("df<1>")).bJf(new B.aDk(d),new B.aDl(w,d))
w.f.dz(0)},
$S:z+10}
B.aDj.prototype={
$1(d){var x,w,v
$label0$0:{x=d instanceof B.MM
w=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,w)
break $label0$0}x=d instanceof B.I4
v=x?d.a:null
if(x){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.F(0,v)
break $label0$0}if(d instanceof B.Iv){x=this.a.r.a
x===$&&A.e()
x=x.a
x===$&&A.e()
x.ao(0)}}},
$S:z+11}
B.aDk.prototype={
$1(d){var x,w,v,u,t,s,r
try{$label1$1:{x=d
w=null
t=typeof x=="string"
if(t)w=x
if(t){t=this.a
s=w
if((t.b.b&4)!==0)A.ap(B.cpm())
s=A.cg(s)
s.toString
t.a.send(s)
break $label1$1}v=null
t=y.k.b(x)
if(t)v=x
if(t){this.a.alv(v)
break $label1$1}u=null
t=y.I.b(x)
if(t)u=x
if(t){this.a.alv(new Uint8Array(A.bI(u)))
break $label1$1}t=A.b8("Cannot send "+J.aO(d).l(0))
throw A.m(t)}}catch(r){if(!(A.al(r) instanceof B.Nj))throw r}},
$S:18}
B.aDl.prototype={
$0(){var x=0,w=A.l(y.H),v=1,u,t=this,s,r,q
var $async$$0=A.h(function(d,e){if(d===1){u=e
x=v}while(true)switch(x){case 0:v=3
s=t.a
x=6
return A.c(t.b.A9(0,s.d,s.e),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
q=u
if(!(A.al(q) instanceof B.Nj))throw q
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u,w)}})
return A.k($async$$0,w)},
$S:1}
B.aDn.prototype={
$1(d){var x,w=d instanceof A.ZY?d:new B.alY(J.o(d)),v=this.a
v.f.i7(w)
v=v.r.a
v===$&&A.e()
x=v.a
x===$&&A.e()
x.hq(w)
v=v.a
v===$&&A.e()
v.ao(0)},
$S:33};(function aliases(){var x=B.J6.prototype
x.aNv=x.ao
x=B.a8h.prototype
x.aRr=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.a1x.prototype,"gaz5","az6",2)
w(v,"gawb","Nm",0)
w(v,"gawv","aww",1)
w(v,"gaod","W_",0)
w(v,"gaoc","VZ",0)
w(v,"gaoa","CL",0)
w(v,"gaob","K7",0)
w(v,"gaof","W0",0)
w(v,"gauZ","bhm",1)
x(v=B.abi.prototype,"gbmg","bmh",6)
w(v,"gbkp","adc",1)
w(B.WX.prototype,"gdG","m",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.ah,[B.J6,B.aEP,B.Mj,B.abC,B.b6N,B.abi,B.aff,B.b1i,B.UH,B.Kw,B.aX7,B.WU,B.WV,B.b1z,B.ako,B.a2h,B.akn,B.BE,B.wv,B.Nk,B.alY,B.Ly,B.coE,B.ahO,B.Lz,B.Lx,B.b1u,B.F2,B.Zc,B.WW,B.WY])
v(B.YM,A.hg)
w(A.BQ,[B.b88,B.ciq,B.bn_,B.bmZ,B.bmP,B.bmN,B.bmQ,B.bmR,B.bmM,B.bmq,B.bmt,B.bmv,B.bms,B.bmw,B.bmx,B.bmr,B.bmp,B.bmK,B.bmL,B.bmH,B.bmI,B.bml,B.bmi,B.bmj,B.bmk,B.bmo,B.bmf,B.bmg,B.bmm,B.bmn,B.bmC,B.bmD,B.bmE,B.bmF,B.b6O,B.aIk,B.aX9,B.aXa,B.aQk,B.aQj,B.aDl])
w(A.rC,[B.b89,B.cir,B.aER,B.bmO,B.bmS,B.bmT,B.bmU,B.bmu,B.bmy,B.bmz,B.bmA,B.bmW,B.bmX,B.bmJ,B.bmV,B.bmh,B.bmB,B.bmG,B.ciW,B.b6P,B.b6Q,B.b6R,B.aIj,B.cjG,B.aTT,B.aXn,B.aXo,B.aXk,B.aXl,B.aXm,B.aXb,B.b1l,B.b1m,B.b1n,B.b1o,B.b1p,B.b1q,B.b1r,B.b1s,B.b1k,B.b1x,B.b1w,B.b1v,B.b1y,B.cjQ,B.b1E,B.b1A,B.b1B,B.b1C,B.b1D,B.br5,B.aHa,B.aHb,B.aHc,B.aHd,B.aDm,B.aDj,B.aDk,B.aDn])
w(A.a1,[B.rL,B.OQ])
w(A.a2,[B.a1x,B.a8h])
w(A.RE,[B.bmY,B.c2l,B.aX8,B.b1t])
w(A.a0,[B.aoy,B.a0d,B.Ay])
v(B.atU,B.a8h)
v(B.b1j,B.b1i)
v(B.qh,B.UH)
v(B.afK,B.Kw)
v(B.UG,B.aX7)
v(B.ahN,B.WU)
v(B.ahP,B.WV)
v(B.coF,B.b1z)
v(B.WX,A.dN)
w(B.ako,[B.adT,B.aDi])
w(B.wv,[B.MM,B.I4,B.Iv])
v(B.Nj,B.Nk)
v(B.azp,B.J6)
w(A.aqk,[B.zx,B.WT,B.zv,B.p4,B.zw])
x(B.a8h,A.eA)})()
A.ayZ(b.typeUniverse,JSON.parse('{"J6":{"eQ":["1"]},"YM":{"hg":["1","2"],"hg.S":"1","hg.T":"2"},"OQ":{"a1":[],"n":[]},"rL":{"a1":[],"n":[]},"a1x":{"a2":["rL"]},"aoy":{"a0":[],"n":[]},"a0d":{"a0":[],"n":[]},"Ay":{"a0":[],"n":[]},"atU":{"a2":["OQ"]},"qh":{"UH":[]},"afK":{"Kw":[]},"ahN":{"WU":[]},"ahP":{"WV":[]},"WX":{"dN":["WY"],"b0":[]},"a2h":{"eQ":["1"]},"BE":{"cpl":[]},"MM":{"wv":[]},"I4":{"wv":[]},"Iv":{"wv":[]},"Nk":{"bJ":[]},"Nj":{"bJ":[]},"azp":{"eQ":["@"]},"alY":{"bJ":[]}}'))
A.cBD(b.typeUniverse,JSON.parse('{"J6":1,"a2h":1,"ako":1}'))
var y=(function rtii(){var x=A.aB
return{b:x("BE"),L:x("bJ"),_:x("aw<@>"),x:x("aw<~>"),T:x("B<as<p,K>>"),t:x("B<as<p,@>>"),Q:x("B<Kw>"),B:x("B<ahO>"),O:x("B<Lz>"),o:x("B<Zc>"),d:x("B<kl<@>>"),s:x("B<p>"),p:x("B<n>"),r:x("B<ah?>"),m:x("aL"),M:x("Un<ah?,ah?>"),l:x("J<aL>"),F:x("J<as<p,@>>"),J:x("J<Zc>"),j:x("J<@>"),I:x("J<x>"),P:x("as<p,@>"),f:x("as<@,@>"),E:x("UH"),G:x("Kw"),h:x("qh"),R:x("t3"),a:x("bX"),K:x("ah"),W:x("Lx"),Y:x("WU"),e:x("WV"),v:x("F2"),Z:x("akn<ah?>"),N:x("p"),i:x("tL"),k:x("fZ"),D:x("wv"),U:x("a6<p>"),g:x("dt<Mj>"),n:x("dt<~>"),V:x("bu<BE>"),u:x("bu<@>"),w:x("bu<~>"),bU:x("a1E<aL>"),C:x("r5<aL>"),cF:x("aM<BE>"),c:x("aM<@>"),d4:x("aM<~>"),q:x("H0"),y:x("K"),z:x("@"),S:x("x"),A:x("aL?"),cO:x("as<p,@>?"),X:x("ah?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.tT=new A.Z(1,0.10588235294117647,0.17254901960784313,0.25098039215686274,C.D)
D.ahA=new B.abC(C.ba)
D.ani=new A.T(8,20,8,20)
D.ati=new A.dv(1,C.aS,C.yU,null)
D.awy=new A.a8(58337,"MaterialIcons",null,!1)
D.awz=new A.a8(58341,"MaterialIcons",null,!1)
D.awJ=new A.a8(58721,"MaterialIcons",null,!0)
D.awO=new A.a8(58888,"MaterialIcons",null,!1)
D.awQ=new A.a8(59048,"MaterialIcons",null,!1)
D.awR=new A.a8(59049,"MaterialIcons",null,!1)
D.aze=new A.au(C.vr,null,C.f,null,null)
D.azd=new A.au(C.vr,28,C.f,null,null)
D.ax_=new A.a8(61044,"MaterialIcons",null,!1)
D.azr=new A.au(D.ax_,null,C.f,null,null)
D.EQ=new A.a8(58923,"MaterialIcons",null,!1)
D.azt=new A.au(D.EQ,null,C.f,null,null)
D.azs=new A.au(D.EQ,20,C.f,null,null)
D.aOb=A.a(x([1,2,4,8,16]),A.aB("B<x>"))
D.Ia=A.a(x([]),y.Q)
D.Oc=new A.fX("FlutterWebRTC.Method",C.bF,null)
D.bc0=new B.p4(0,"RTCIceConnectionStateNew")
D.bc1=new B.p4(1,"RTCIceConnectionStateChecking")
D.bc2=new B.p4(2,"RTCIceConnectionStateCompleted")
D.bc3=new B.p4(3,"RTCIceConnectionStateConnected")
D.bc4=new B.p4(4,"RTCIceConnectionStateCount")
D.SF=new B.p4(5,"RTCIceConnectionStateFailed")
D.bc5=new B.p4(6,"RTCIceConnectionStateDisconnected")
D.SG=new B.p4(7,"RTCIceConnectionStateClosed")
D.SH=new B.WT(0,"RTCIceGatheringStateNew")
D.bc6=new B.WT(1,"RTCIceGatheringStateGathering")
D.bc7=new B.WT(2,"RTCIceGatheringStateComplete")
D.y0=new B.zv(0,"RTCPeerConnectionStateClosed")
D.SI=new B.zv(1,"RTCPeerConnectionStateFailed")
D.SJ=new B.zv(2,"RTCPeerConnectionStateDisconnected")
D.SK=new B.zv(3,"RTCPeerConnectionStateNew")
D.SL=new B.zv(4,"RTCPeerConnectionStateConnecting")
D.SM=new B.zv(5,"RTCPeerConnectionStateConnected")
D.SN=new B.zw(0,"veryLow")
D.y1=new B.zw(1,"low")
D.SO=new B.zw(2,"medium")
D.SP=new B.zw(3,"high")
D.bc8=new B.zx(0,"RTCSignalingStateStable")
D.bc9=new B.zx(1,"RTCSignalingStateHaveLocalOffer")
D.bca=new B.zx(2,"RTCSignalingStateHaveRemoteOffer")
D.bcb=new B.zx(3,"RTCSignalingStateHaveLocalPrAnswer")
D.bcc=new B.zx(4,"RTCSignalingStateHaveRemotePrAnswer")
D.SQ=new B.zx(5,"RTCSignalingStateClosed")
D.bcd=new B.WY(0,0,0)
D.zs=new A.C(!0,C.b4,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ble=new A.C(!0,C.f,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})();(function staticFields(){$.cAq=!1
$.cyD=1
$.d76=A.W(["very-low",D.SN,"low",D.y1,"medium",D.SO,"high",D.SP],y.N,A.aB("zw"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"db2","aCG",()=>new B.b1j())
x($,"d94","cs5",()=>C.d.q(A.aD(A.aD(A.aD(A.crJ(),"window"),"navigator"),"userAgent"),"Firefox"))
x($,"dgp","cJW",()=>A.W([D.SN,"very-low",D.y1,"low",D.SO,"medium",D.SP,"high"],A.aB("zw"),y.N))})()};
((a,b)=>{a[b]=a.current
a.eventLog.push({p:"main.dart.js_1",e:"endPart",h:b})})($__dart_deferred_initializers__,"MLwY2UGN4nZN/QJzO4SmDgeiFxY=");