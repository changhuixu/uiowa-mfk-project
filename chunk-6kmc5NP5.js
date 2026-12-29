import{$t as tg,A as QE,At as ly,B as W$1,D as PE,Dt as lE,Et as kp,H as XE,Ht as pl,J as _p,Jt as sE,K as _E,Kt as rI,L as Ua,Lt as ni,M as Rp,N as Se,O as Pi,Pt as mp,Qt as tE,Rt as np,S as Lp,Tt as jD,U as Xv,Ut as pp,X as aF,Y as aE,Yt as sF,a as BD,an as vp,bt as hp,c as Bu,d as Gg,dn as yc,et as bo,f as HE,fn as z,ft as gE,gt as gp,in as v$1,j as Qv,jt as mc,k as Pp,ln as xv,m as Hu,mt as gc,n as ze,ot as eE,qt as rp,r as $$1,rn as up,st as eI,tn as uE,tt as cF,u as Dp,v as Jv,w as Mh,wt as is,x as Ky,yt as hc}from"./main-AZNKM76P.js";import{t as p}from"./chunk-Dr7FXo2J.js";import{t as nt}from"./chunk-BV9tKSEx.js";import{t as x}from"./chunk-CQj6daM6.js";import{C as si,D as y$1,S as rn,_ as cn,a as Ke,b as l,d as Ui,f as Ve,g as an,i as Jt,l as Ri,n as $n,p as Xe,r as E,u as Ti}from"./chunk-l0Cow3-H.js";function r1(a,l){(l==null||l>a.length)&&(l=a.length);for(var c=0,e=Array(l);c<l;c++)e[c]=a[c];return e}function h0(a){if(Array.isArray(a))return a}function C0(a){if(Array.isArray(a))return r1(a)}function b0(a,l){if(!(a instanceof l))throw new TypeError(`Cannot call a class as a function`)}function b4(a,l){for(var c=0;c<l.length;c++){var e=l[c];e.enumerable=e.enumerable||!1,e.configurable=!0,`value`in e&&(e.writable=!0),Object.defineProperty(a,a3(e.key),e)}}function x0(a,l,c){return l&&b4(a.prototype,l),c&&b4(a,c),Object.defineProperty(a,"prototype",{writable:!1}),a}function P2(a,l){var c=typeof Symbol<`u`&&a[Symbol.iterator]||a[`@@iterator`];if(!c){if(Array.isArray(a)||(c=h1(a))||l&&a&&typeof a.length==`number`){c&&(a=c);var e=0,i=function(){};return{s:i,n:function(){return e>=a.length?{done:!0}:{done:!1,value:a[e++]}},e:function(o){throw o},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var r,n=!0,s=!1;return{s:function(){c=c.call(a)},n:function(){var o=c.next();return n=o.done,o},e:function(o){s=!0,r=o},f:function(){try{n||c.return==null||c.return()}finally{if(s)throw r}}}}function d(a,l,c){return(l=a3(l))in a?Object.defineProperty(a,l,{value:c,enumerable:!0,configurable:!0,writable:!0}):a[l]=c,a}function S0(a){if(typeof Symbol<`u`&&a[Symbol.iterator]!=null||a[`@@iterator`]!=null)return Array.from(a)}function y0(a,l){var c=a==null?null:typeof Symbol<`u`&&a[Symbol.iterator]||a[`@@iterator`];if(c!=null){var e,i,r,n,s=[],o=!0,t=!1;try{if(r=(c=c.call(a)).next,l===0){if(Object(c)!==c)return;o=!1}else for(;!(o=(e=r.call(c)).done)&&(s.push(e.value),s.length!==l);o=!0);}catch(z){t=!0,i=z}finally{try{if(!o&&c.return!=null&&(n=c.return(),Object(n)!==n))return}finally{if(t)throw i}}return s}}function N0(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function k0(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function x4(a,l){var c=Object.keys(a);if(Object.getOwnPropertySymbols){var e=Object.getOwnPropertySymbols(a);l&&(e=e.filter(function(i){return Object.getOwnPropertyDescriptor(a,i).enumerable})),c.push.apply(c,e)}return c}function f(a){for(var l=1;l<arguments.length;l++){var c=arguments[l]!=null?arguments[l]:{};l%2?x4(Object(c),!0).forEach(function(e){d(a,e,c[e])}):Object.getOwnPropertyDescriptors?Object.defineProperties(a,Object.getOwnPropertyDescriptors(c)):x4(Object(c)).forEach(function(e){Object.defineProperty(a,e,Object.getOwnPropertyDescriptor(c,e))})}return a}function H2(a,l){return h0(a)||y0(a,l)||h1(a,l)||N0()}function B(a){return C0(a)||S0(a)||h1(a)||k0()}function w0(a,l){if(typeof a!=`object`||!a)return a;var c=a[Symbol.toPrimitive];if(c!==void 0){var e=c.call(a,l||`default`);if(typeof e!=`object`)return e;throw new TypeError(`@@toPrimitive must return a primitive value.`)}return(l===`string`?String:Number)(a)}function a3(a){var l=w0(a,`string`);return typeof l==`symbol`?l:l+``}function D2(a){"@babel/helpers - typeof";return D2=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(l){return typeof l}:function(l){return l&&typeof Symbol==`function`&&l.constructor===Symbol&&l!==Symbol.prototype?`symbol`:typeof l},D2(a)}function h1(a,l){if(a){if(typeof a==`string`)return r1(a,l);var c={}.toString.call(a).slice(8,-1);return c===`Object`&&a.constructor&&(c=a.constructor.name),c===`Map`||c===`Set`?Array.from(a):c===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(c)?r1(a,l):void 0}}var S4=function(){};var C1={};var c3={};var l3=null;var e3={mark:S4,measure:S4};try{typeof window<`u`&&(C1=window),typeof document<`u`&&(c3=document),typeof MutationObserver<`u`&&(l3=MutationObserver),typeof performance<`u`&&(e3=performance)}catch{}var y4=(C1.navigator||{}).userAgent;var N4=y4===void 0?``:y4;var V=C1;var v=c3;var k4=l3;var N2=e3;V.document;var q=!!v.documentElement&&!!v.head&&typeof v.addEventListener==`function`&&typeof v.createElement==`function`;var i3=~N4.indexOf(`MSIE`)||~N4.indexOf(`Trident/`);var k2;var P0=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/;var F0=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i;var r3={classic:{fa:`solid`,fas:`solid`,"fa-solid":`solid`,far:`regular`,"fa-regular":`regular`,fal:`light`,"fa-light":`light`,fat:`thin`,"fa-thin":`thin`,fab:`brands`,"fa-brands":`brands`},duotone:{fa:`solid`,fad:`solid`,"fa-solid":`solid`,"fa-duotone":`solid`,fadr:`regular`,"fa-regular":`regular`,fadl:`light`,"fa-light":`light`,fadt:`thin`,"fa-thin":`thin`},sharp:{fa:`solid`,fass:`solid`,"fa-solid":`solid`,fasr:`regular`,"fa-regular":`regular`,fasl:`light`,"fa-light":`light`,fast:`thin`,"fa-thin":`thin`},"sharp-duotone":{fa:`solid`,fasds:`solid`,"fa-solid":`solid`,fasdr:`regular`,"fa-regular":`regular`,fasdl:`light`,"fa-light":`light`,fasdt:`thin`,"fa-thin":`thin`},slab:{"fa-regular":`regular`,faslr:`regular`},"slab-press":{"fa-regular":`regular`,faslpr:`regular`},"slab-duo":{"fa-regular":`regular`,fasldr:`regular`},"slab-press-duo":{"fa-regular":`regular`,faslpdr:`regular`},thumbprint:{"fa-light":`light`,fatl:`light`},vellum:{"fa-solid":`solid`,favs:`solid`},pixel:{"fa-regular":`regular`,fapr:`regular`},mosaic:{"fa-solid":`solid`,fams:`solid`},whiteboard:{"fa-semibold":`semibold`,fawsb:`semibold`},notdog:{"fa-solid":`solid`,fans:`solid`},"notdog-duo":{"fa-solid":`solid`,fands:`solid`},etch:{"fa-solid":`solid`,faes:`solid`},graphite:{"fa-thin":`thin`,fagt:`thin`},jelly:{"fa-regular":`regular`,fajr:`regular`},"jelly-fill":{"fa-regular":`regular`,fajfr:`regular`},"jelly-duo":{"fa-regular":`regular`,fajdr:`regular`},chisel:{"fa-regular":`regular`,facr:`regular`},utility:{"fa-semibold":`semibold`,fausb:`semibold`},"utility-duo":{"fa-semibold":`semibold`,faudsb:`semibold`},"utility-fill":{"fa-semibold":`semibold`,faufsb:`semibold`}};var T0={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var n3=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];var y=`classic`;var v2=`duotone`;var s3=`sharp`;var o3=`sharp-duotone`;var f3=`chisel`;var t3=`etch`;var m3=`graphite`;var z3=`jelly`;var u3=`jelly-duo`;var d3=`jelly-fill`;var p3=`mosaic`;var M3=`notdog`;var v3=`notdog-duo`;var L3=`pixel`;var g3=`slab`;var h3=`slab-duo`;var C3=`slab-press`;var b3=`slab-press-duo`;var x3=`thumbprint`;var S3=`utility`;var y3=`utility-duo`;var N3=`utility-fill`;var k3=`vellum`;var w3=`whiteboard`;var D0=`Classic`;var B0=`Duotone`;var R0=`Sharp`;var H0=`Sharp Duotone`;var I0=`Chisel`;var E0=`Etch`;var _0=`Graphite`;var O0=`Jelly`;var U0=`Jelly Duo`;var W0=`Jelly Fill`;var q0=`Mosaic`;var G0=`Notdog`;var j0=`Notdog Duo`;var V0=`Pixel`;var $0=`Slab`;var X0=`Slab Duo`;var K0=`Slab Press`;var Y0=`Slab Press Duo`;var Q0=`Thumbprint`;var J0=`Utility`;var Z0=`Utility Duo`;var a6=`Utility Fill`;var c6=`Vellum`;var l6=`Whiteboard`;var A3=[y,v2,s3,o3,f3,t3,m3,z3,u3,d3,p3,M3,v3,L3,g3,h3,C3,b3,x3,S3,y3,N3,k3,w3];k2={},d(d(d(d(d(d(d(d(d(d(k2,y,D0),v2,B0),s3,R0),o3,H0),f3,I0),t3,E0),m3,_0),z3,O0),u3,U0),d3,W0),d(d(d(d(d(d(d(d(d(d(k2,p3,q0),M3,G0),v3,j0),L3,V0),g3,$0),h3,X0),C3,K0),b3,Y0),x3,Q0),S3,J0),d(d(d(d(k2,y3,Z0),N3,a6),k3,c6),w3,l6);var e6={classic:{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},duotone:{900:`fad`,400:`fadr`,300:`fadl`,100:`fadt`},sharp:{900:`fass`,400:`fasr`,300:`fasl`,100:`fast`},"sharp-duotone":{900:`fasds`,400:`fasdr`,300:`fasdl`,100:`fasdt`},slab:{400:`faslr`},"slab-press":{400:`faslpr`},"slab-duo":{400:`fasldr`},"slab-press-duo":{400:`faslpdr`},vellum:{900:`favs`},mosaic:{900:`fams`},pixel:{400:`fapr`},whiteboard:{600:`fawsb`},thumbprint:{300:`fatl`},notdog:{900:`fans`},"notdog-duo":{900:`fands`},etch:{900:`faes`},graphite:{100:`fagt`},chisel:{400:`facr`},jelly:{400:`fajr`},"jelly-fill":{400:`fajfr`},"jelly-duo":{400:`fajdr`},utility:{600:`fausb`},"utility-duo":{600:`faudsb`},"utility-fill":{600:`faufsb`}};var i6={"Font Awesome 7 Free":{900:`fas`,400:`far`},"Font Awesome 7 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`,100:`fat`},"Font Awesome 7 Brands":{400:`fab`,normal:`fab`},"Font Awesome 7 Duotone":{900:`fad`,400:`fadr`,normal:`fadr`,300:`fadl`,100:`fadt`},"Font Awesome 7 Sharp":{900:`fass`,400:`fasr`,normal:`fasr`,300:`fasl`,100:`fast`},"Font Awesome 7 Sharp Duotone":{900:`fasds`,400:`fasdr`,normal:`fasdr`,300:`fasdl`,100:`fasdt`},"Font Awesome 7 Jelly":{400:`fajr`,normal:`fajr`},"Font Awesome 7 Jelly Fill":{400:`fajfr`,normal:`fajfr`},"Font Awesome 7 Jelly Duo":{400:`fajdr`,normal:`fajdr`},"Font Awesome 7 Slab":{400:`faslr`,normal:`faslr`},"Font Awesome 7 Slab Press":{400:`faslpr`,normal:`faslpr`},"Font Awesome 7 Slab Duo":{400:`fasldr`,normal:`fasldr`},"Font Awesome 7 Slab Press Duo":{400:`faslpdr`,normal:`faslpdr`},"Font Awesome 7 Pixel":{400:`fapr`,normal:`fapr`},"Font Awesome 7 Mosaic":{900:`fams`,normal:`fams`},"Font Awesome 7 Vellum":{900:`favs`,normal:`favs`},"Font Awesome 7 Thumbprint":{300:`fatl`,normal:`fatl`},"Font Awesome 7 Notdog":{900:`fans`,normal:`fans`},"Font Awesome 7 Notdog Duo":{900:`fands`,normal:`fands`},"Font Awesome 7 Etch":{900:`faes`,normal:`faes`},"Font Awesome 7 Graphite":{100:`fagt`,normal:`fagt`},"Font Awesome 7 Chisel":{400:`facr`,normal:`facr`},"Font Awesome 7 Whiteboard":{600:`fawsb`,normal:`fawsb`},"Font Awesome 7 Utility":{600:`fausb`,normal:`fausb`},"Font Awesome 7 Utility Duo":{600:`faudsb`,normal:`faudsb`},"Font Awesome 7 Utility Fill":{600:`faufsb`,normal:`faufsb`}};var r6=/* @__PURE__ */ new Map([[`classic`,{defaultShortPrefixId:`fas`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`,`brands`],futureStyleIds:[],defaultFontWeight:900}],[`duotone`,{defaultShortPrefixId:`fad`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp`,{defaultShortPrefixId:`fass`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`sharp-duotone`,{defaultShortPrefixId:`fasds`,defaultStyleId:`solid`,styleIds:[`solid`,`regular`,`light`,`thin`],futureStyleIds:[],defaultFontWeight:900}],[`chisel`,{defaultShortPrefixId:`facr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`etch`,{defaultShortPrefixId:`faes`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`graphite`,{defaultShortPrefixId:`fagt`,defaultStyleId:`thin`,styleIds:[`thin`],futureStyleIds:[],defaultFontWeight:100}],[`jelly`,{defaultShortPrefixId:`fajr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-duo`,{defaultShortPrefixId:`fajdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`jelly-fill`,{defaultShortPrefixId:`fajfr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`mosaic`,{defaultShortPrefixId:`fams`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog`,{defaultShortPrefixId:`fans`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`notdog-duo`,{defaultShortPrefixId:`fands`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`pixel`,{defaultShortPrefixId:`fapr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab`,{defaultShortPrefixId:`faslr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-duo`,{defaultShortPrefixId:`fasldr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press`,{defaultShortPrefixId:`faslpr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`slab-press-duo`,{defaultShortPrefixId:`faslpdr`,defaultStyleId:`regular`,styleIds:[`regular`],futureStyleIds:[],defaultFontWeight:400}],[`thumbprint`,{defaultShortPrefixId:`fatl`,defaultStyleId:`light`,styleIds:[`light`],futureStyleIds:[],defaultFontWeight:300}],[`utility`,{defaultShortPrefixId:`fausb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-duo`,{defaultShortPrefixId:`faudsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`utility-fill`,{defaultShortPrefixId:`faufsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}],[`vellum`,{defaultShortPrefixId:`favs`,defaultStyleId:`solid`,styleIds:[`solid`],futureStyleIds:[],defaultFontWeight:900}],[`whiteboard`,{defaultShortPrefixId:`fawsb`,defaultStyleId:`semibold`,styleIds:[`semibold`],futureStyleIds:[],defaultFontWeight:600}]]);var n6={chisel:{regular:`facr`},classic:{brands:`fab`,light:`fal`,regular:`far`,solid:`fas`,thin:`fat`},duotone:{light:`fadl`,regular:`fadr`,solid:`fad`,thin:`fadt`},etch:{solid:`faes`},graphite:{thin:`fagt`},jelly:{regular:`fajr`},"jelly-duo":{regular:`fajdr`},"jelly-fill":{regular:`fajfr`},mosaic:{solid:`fams`},notdog:{solid:`fans`},"notdog-duo":{solid:`fands`},pixel:{regular:`fapr`},sharp:{light:`fasl`,regular:`fasr`,solid:`fass`,thin:`fast`},"sharp-duotone":{light:`fasdl`,regular:`fasdr`,solid:`fasds`,thin:`fasdt`},slab:{regular:`faslr`},"slab-duo":{regular:`fasldr`},"slab-press":{regular:`faslpr`},"slab-press-duo":{regular:`faslpdr`},thumbprint:{light:`fatl`},utility:{semibold:`fausb`},"utility-duo":{semibold:`faudsb`},"utility-fill":{semibold:`faufsb`},vellum:{solid:`favs`},whiteboard:{semibold:`fawsb`}};var P3=[`fak`,`fa-kit`,`fakd`,`fa-kit-duotone`];var w4={kit:{fak:`kit`,"fa-kit":`kit`},"kit-duotone":{fakd:`kit-duotone`,"fa-kit-duotone":`kit-duotone`}};var s6=[`kit`];d(d({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var z6={kit:{"fa-kit":`fak`},"kit-duotone":{"fa-kit-duotone":`fakd`}};var u6={"Font Awesome Kit":{400:`fak`,normal:`fak`},"Font Awesome Kit Duotone":{400:`fakd`,normal:`fakd`}};var d6={kit:{fak:`fa-kit`},"kit-duotone":{fakd:`fa-kit-duotone`}};var A4={kit:{kit:`fak`},"kit-duotone":{"kit-duotone":`fakd`}};var w2;var A2={GROUP:`duotone-group`,SWAP_OPACITY:`swap-opacity`,PRIMARY:`primary`,SECONDARY:`secondary`};var p6=[`fa-classic`,`fa-duotone`,`fa-sharp`,`fa-sharp-duotone`,`fa-thumbprint`,`fa-whiteboard`,`fa-notdog`,`fa-notdog-duo`,`fa-chisel`,`fa-etch`,`fa-graphite`,`fa-jelly`,`fa-jelly-fill`,`fa-jelly-duo`,`fa-slab`,`fa-slab-press`,`fa-slab-press-duo`,`fa-slab-duo`,`fa-mosaic`,`fa-pixel`,`fa-vellum`,`fa-utility`,`fa-utility-duo`,`fa-utility-fill`];w2={},d(d(d(d(d(d(d(d(d(d(w2,`classic`,`Classic`),`duotone`,`Duotone`),`sharp`,`Sharp`),`sharp-duotone`,`Sharp Duotone`),`chisel`,`Chisel`),`etch`,`Etch`),`graphite`,`Graphite`),`jelly`,`Jelly`),`jelly-duo`,`Jelly Duo`),`jelly-fill`,`Jelly Fill`),d(d(d(d(d(d(d(d(d(d(w2,`mosaic`,`Mosaic`),`notdog`,`Notdog`),`notdog-duo`,`Notdog Duo`),`pixel`,`Pixel`),`slab`,`Slab`),`slab-duo`,`Slab Duo`),`slab-press`,`Slab Press`),`slab-press-duo`,`Slab Press Duo`),`thumbprint`,`Thumbprint`),`utility`,`Utility`),d(d(d(d(w2,`utility-duo`,`Utility Duo`),`utility-fill`,`Utility Fill`),`vellum`,`Vellum`),`whiteboard`,`Whiteboard`);d(d({},`kit`,`Kit`),`kit-duotone`,`Kit Duotone`);var d8={classic:{"fa-brands":`fab`,"fa-duotone":`fad`,"fa-light":`fal`,"fa-regular":`far`,"fa-solid":`fas`,"fa-thin":`fat`},duotone:{"fa-regular":`fadr`,"fa-light":`fadl`,"fa-thin":`fadt`},sharp:{"fa-solid":`fass`,"fa-regular":`fasr`,"fa-light":`fasl`,"fa-thin":`fast`},"sharp-duotone":{"fa-solid":`fasds`,"fa-regular":`fasdr`,"fa-light":`fasdl`,"fa-thin":`fasdt`},slab:{"fa-regular":`faslr`},"slab-press":{"fa-regular":`faslpr`},"slab-duo":{"fa-regular":`fasldr`},"slab-press-duo":{"fa-regular":`faslpdr`},pixel:{"fa-regular":`fapr`},mosaic:{"fa-solid":`fams`},vellum:{"fa-solid":`favs`},whiteboard:{"fa-semibold":`fawsb`},thumbprint:{"fa-light":`fatl`},notdog:{"fa-solid":`fans`},"notdog-duo":{"fa-solid":`fands`},etch:{"fa-solid":`faes`},graphite:{"fa-thin":`fagt`},jelly:{"fa-regular":`fajr`},"jelly-fill":{"fa-regular":`fajfr`},"jelly-duo":{"fa-regular":`fajdr`},chisel:{"fa-regular":`facr`},utility:{"fa-semibold":`fausb`},"utility-duo":{"fa-semibold":`faudsb`},"utility-fill":{"fa-semibold":`faufsb`}};var p8={classic:[`fas`,`far`,`fal`,`fat`,`fad`],duotone:[`fadr`,`fadl`,`fadt`],sharp:[`fass`,`fasr`,`fasl`,`fast`],"sharp-duotone":[`fasds`,`fasdr`,`fasdl`,`fasdt`],slab:[`faslr`],"slab-press":[`faslpr`],"slab-duo":[`fasldr`],"slab-press-duo":[`faslpdr`],pixel:[`fapr`],mosaic:[`fams`],vellum:[`favs`],whiteboard:[`fawsb`],thumbprint:[`fatl`],notdog:[`fans`],"notdog-duo":[`fands`],etch:[`faes`],graphite:[`fagt`],jelly:[`fajr`],"jelly-fill":[`fajfr`],"jelly-duo":[`fajdr`],chisel:[`facr`],utility:[`fausb`],"utility-duo":[`faudsb`],"utility-fill":[`faufsb`]};var n1={classic:{fab:`fa-brands`,fad:`fa-duotone`,fal:`fa-light`,far:`fa-regular`,fas:`fa-solid`,fat:`fa-thin`},duotone:{fadr:`fa-regular`,fadl:`fa-light`,fadt:`fa-thin`},sharp:{fass:`fa-solid`,fasr:`fa-regular`,fasl:`fa-light`,fast:`fa-thin`},"sharp-duotone":{fasds:`fa-solid`,fasdr:`fa-regular`,fasdl:`fa-light`,fasdt:`fa-thin`},slab:{faslr:`fa-regular`},"slab-press":{faslpr:`fa-regular`},"slab-duo":{fasldr:`fa-regular`},"slab-press-duo":{faslpdr:`fa-regular`},pixel:{fapr:`fa-regular`},mosaic:{fams:`fa-solid`},vellum:{favs:`fa-solid`},whiteboard:{fawsb:`fa-semibold`},thumbprint:{fatl:`fa-light`},notdog:{fans:`fa-solid`},"notdog-duo":{fands:`fa-solid`},etch:{faes:`fa-solid`},graphite:{fagt:`fa-thin`},jelly:{fajr:`fa-regular`},"jelly-fill":{fajfr:`fa-regular`},"jelly-duo":{fajdr:`fa-regular`},chisel:{facr:`fa-regular`},utility:{fausb:`fa-semibold`},"utility-duo":{faudsb:`fa-semibold`},"utility-fill":{faufsb:`fa-semibold`}};var F3=[`fa`,`fas`,`far`,`fal`,`fat`,`fad`,`fadr`,`fadl`,`fadt`,`fab`,`fass`,`fasr`,`fasl`,`fast`,`fasds`,`fasdr`,`fasdl`,`fasdt`,`faslr`,`faslpr`,`fasldr`,`faslpdr`,`fapr`,`fams`,`favs`,`fawsb`,`fatl`,`fans`,`fands`,`faes`,`fagt`,`fajr`,`fajfr`,`fajdr`,`facr`,`fausb`,`faudsb`,`faufsb`].concat(p6,[`fa-solid`,`fa-regular`,`fa-light`,`fa-thin`,`fa-duotone`,`fa-brands`,`fa-semibold`]);var v8=[`solid`,`regular`,`light`,`thin`,`duotone`,`brands`,`semibold`];var T3=[1,2,3,4,5,6,7,8,9,10];var L8=T3.concat([11,12,13,14,15,16,17,18,19,20]);var h8=[].concat(B(Object.keys(p8)),v8,[`aw`,`fw`,`pull-left`,`pull-right`],[`2xs`,`xs`,`sm`,`lg`,`xl`,`2xl`,`beat`,`beat-fade`,`border`,`bounce`,`buzz`,`canvas-square`,`canvas-roomy`,`fade`,`flip-360`,`flip-both`,`flip-horizontal`,`flip-vertical`,`flip`,`float`,`inverse`,`jello`,`layers`,`layers-bottom-left`,`layers-bottom-right`,`layers-counter`,`layers-text`,`layers-top-left`,`layers-top-right`,`li`,`pull-end`,`pull-start`,`pulse`,`rotate-180`,`rotate-270`,`rotate-90`,`rotate-by`,`shake`,`spin-pulse`,`spin-reverse`,`spin`,`spin-snap`,`spin-snap-4`,`spin-snap-8`,`stack-1x`,`stack-2x`,`stack`,`swing`,`ul`,`wag`,`width-auto`,`width-fixed`,A2.GROUP,A2.SWAP_OPACITY,A2.PRIMARY,A2.SECONDARY]).concat(T3.map(function(a){return``.concat(a,`x`)})).concat(L8.map(function(a){return`w-`.concat(a)}));var C8={"Font Awesome 5 Free":{900:`fas`,400:`far`},"Font Awesome 5 Pro":{900:`fas`,400:`far`,normal:`far`,300:`fal`},"Font Awesome 5 Brands":{400:`fab`,normal:`fab`},"Font Awesome 5 Duotone":{900:`fad`}};var U=`___FONT_AWESOME___`;var s1=16;var D3=`fa`;var B3=`svg-inline--fa`;var Z=`data-fa-i2svg`;var o1=`data-fa-pseudo-element`;var b8=`data-fa-pseudo-element-pending`;var b1=`data-prefix`;var x1=`data-icon`;var P4=`fontawesome-i2svg`;var x8=`async`;var S8=[`HTML`,`HEAD`,`STYLE`,`SCRIPT`];var R3=[`::before`,`::after`,`:before`,`:after`];var H3=(function(){try{return!0}catch{return!1}})();function L2(a){return new Proxy(a,{get:function(c,e){return e in c?c[e]:c[y]}})}var I3=f({},r3);I3[y]=f(f(f(f({},{"fa-duotone":`duotone`}),r3[y]),w4.kit),w4[`kit-duotone`]);var y8=L2(I3);var f1=f({},n6);f1[y]=f(f(f(f({},{duotone:`fad`}),f1[y]),A4.kit),A4[`kit-duotone`]);var F4=L2(f1);var t1=f({},n1);t1[y]=f(f({},t1[y]),d6.kit);var S1=L2(t1);var m1=f({},d8);m1[y]=f(f({},m1[y]),z6.kit);L2(m1);var N8=P0;var E3=`fa-layers-text`;var k8=F0;L2(f({},e6));var A8=[`class`,`data-prefix`,`data-icon`,`data-fa-transform`,`data-fa-mask`];var a1=T0;var P8=[].concat(B(s6),B(h8));var d2=V.FontAwesomeConfig||{};function F8(a){var l=v.querySelector(`script[`+a+`]`);if(l)return l.getAttribute(a)}function T8(a){return a===``?!0:a===`false`?!1:a===`true`?!0:a}v&&typeof v.querySelector==`function`&&(T4=[[`data-family-prefix`,`familyPrefix`],[`data-css-prefix`,`cssPrefix`],[`data-family-default`,`familyDefault`],[`data-style-default`,`styleDefault`],[`data-replacement-class`,`replacementClass`],[`data-auto-replace-svg`,`autoReplaceSvg`],[`data-auto-add-css`,`autoAddCss`],[`data-search-pseudo-elements`,`searchPseudoElements`],[`data-search-pseudo-elements-warnings`,`searchPseudoElementsWarnings`],[`data-search-pseudo-elements-full-scan`,`searchPseudoElementsFullScan`],[`data-observe-mutations`,`observeMutations`],[`data-mutate-approach`,`mutateApproach`],[`data-keep-original-source`,`keepOriginalSource`],[`data-measure-performance`,`measurePerformance`],[`data-show-missing-icons`,`showMissingIcons`]],T4.forEach(function(a){var l=H2(a,2),c=l[0],e=l[1],i=T8(F8(c));i!=null&&(d2[e]=i)}));var T4;var _3={styleDefault:`solid`,familyDefault:y,cssPrefix:D3,replacementClass:B3,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:`async`,keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};d2.familyPrefix&&(d2.cssPrefix=d2.familyPrefix);var s2=f(f({},_3),d2);s2.autoReplaceSvg||(s2.observeMutations=!1);var u={};Object.keys(_3).forEach(function(a){Object.defineProperty(u,a,{enumerable:!0,set:function(c){s2[a]=c,p2.forEach(function(e){return e(u)})},get:function(){return s2[a]}})});Object.defineProperty(u,"familyPrefix",{enumerable:!0,set:function(l){s2.cssPrefix=l,p2.forEach(function(c){return c(u)})},get:function(){return s2.cssPrefix}});V.FontAwesomeConfig=u;var p2=[];function D8(a){return p2.push(a),function(){p2.splice(p2.indexOf(a),1)}}var j=s1;var I={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function B8(a){if(!(!a||!q)){var l=v.createElement(`style`);l.setAttribute(`type`,`text/css`),l.innerHTML=a;for(var c=v.head.childNodes,e=null,i=c.length-1;i>-1;i--){var r=c[i],n=(r.tagName||``).toUpperCase();[`STYLE`,`LINK`].indexOf(n)>-1&&(e=r)}return v.head.insertBefore(l,e),a}}var R8=`0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`;function D4(){for(var a=12,l=``;a-->0;)l+=R8[Math.random()*62|0];return l}function o2(a){for(var l=[],c=(a||[]).length>>>0;c--;)l[c]=a[c];return l}function y1(a){return a.classList?o2(a.classList):(a.getAttribute(`class`)||``).split(` `).filter(function(l){return l})}function O3(a){return``.concat(a).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function H8(a){return Object.keys(a||{}).reduce(function(l,c){return l+``.concat(c,`="`).concat(O3(a[c]),`" `)},``).trim()}function I2(a){return Object.keys(a||{}).reduce(function(l,c){return l+``.concat(c,`: `).concat(a[c].trim(),`;`)},``)}function N1(a){return a.size!==I.size||a.x!==I.x||a.y!==I.y||a.rotate!==I.rotate||a.flipX||a.flipY}function I8(a){var l=a.transform,c=a.containerWidth,e=a.iconWidth,i={transform:`translate(`.concat(c/2,` 256)`)},r=`translate(`.concat(l.x*32,`, `).concat(l.y*32,`) `),n=`scale(`.concat(l.size/16*(l.flipX?-1:1),`, `).concat(l.size/16*(l.flipY?-1:1),`) `),s=`rotate(`.concat(l.rotate,` 0 0)`);return{outer:i,inner:{transform:``.concat(r,` `).concat(n,` `).concat(s)},path:{transform:`translate(`.concat(e/2*-1,` -256)`)}}}function E8(a){var l=a.transform,c=a.width,e=c===void 0?s1:c,i=a.height,r=i===void 0?s1:i,n=a.startCentered,s=n===void 0?!1:n,o=``;return s&&i3?o+=`translate(`.concat(l.x/j-e/2,`em, `).concat(l.y/j-r/2,`em) `):s?o+=`translate(calc(-50% + `.concat(l.x/j,`em), calc(-50% + `).concat(l.y/j,`em)) `):o+=`translate(`.concat(l.x/j,`em, `).concat(l.y/j,`em) `),o+=`scale(`.concat(l.size/j*(l.flipX?-1:1),`, `).concat(l.size/j*(l.flipY?-1:1),`) `),o+=`rotate(`.concat(l.rotate,`deg) `),o}var _8=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function U3(){var a=D3,l=B3,c=u.cssPrefix,e=u.replacementClass,i=_8;if(c!==a||e!==l){var r=new RegExp(`\\.`.concat(a,`\\-`),`g`),n=new RegExp(`\\--`.concat(a,`\\-`),`g`),s=new RegExp(`\\.`.concat(l),`g`);i=i.replace(r,`.`.concat(c,`-`)).replace(n,`--`.concat(c,`-`)).replace(s,`.`.concat(e))}return i}var B4=!1;function c1(){u.autoAddCss&&!B4&&(B8(U3()),B4=!0)}var O8={mixout:function(){return{dom:{css:U3,insertCss:c1}}},hooks:function(){return{beforeDOMElementCreation:function(){c1()},beforeI2svg:function(){c1()}}}};var W=V||{};W[U]||(W[U]={});W[U].styles||(W[U].styles={});W[U].hooks||(W[U].hooks={});W[U].shims||(W[U].shims=[]);var D=W[U];var W3=[];var q3=function(){v.removeEventListener(`DOMContentLoaded`,q3),B2=1,W3.map(function(l){return l()})};var B2=!1;q&&(B2=(v.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(v.readyState),B2||v.addEventListener(`DOMContentLoaded`,q3));function U8(a){q&&(B2?setTimeout(a,0):W3.push(a))}function g2(a){var l=a.tag,c=a.attributes,e=c===void 0?{}:c,i=a.children,r=i===void 0?[]:i;return typeof a==`string`?O3(a):`<`.concat(l,` `).concat(H8(e),`>`).concat(r.map(g2).join(``),`</`).concat(l,`>`)}function R4(a,l,c){if(a&&a[l]&&a[l][c])return{prefix:l,iconName:c,icon:a[l][c]}}var W8=function(l,c){return function(e,i,r,n){return l.call(c,e,i,r,n)}};var l1=function(l,c,e,i){var r=Object.keys(l),n=r.length,s=i!==void 0?W8(c,i):c,o,t,z;for(e===void 0?(o=1,z=l[r[0]]):(o=0,z=e);o<n;o++)t=r[o],z=s(z,l[t],t,l);return z};function G3(a){return B(a).length!==1?null:a.codePointAt(0).toString(16)}function H4(a){return Object.keys(a).reduce(function(l,c){var e=a[c];return!!e.icon?l[e.iconName]=e.icon:l[c]=e,l},{})}function z1(a,l){var e=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).skipHooks,i=e===void 0?!1:e,r=H4(l);typeof D.hooks.addPack==`function`&&!i?D.hooks.addPack(a,H4(l)):D.styles[a]=f(f({},D.styles[a]||{}),r),a===`fas`&&z1(`fa`,l)}var M2=D.styles;var q8=D.shims;var j3=Object.keys(S1);var G8=j3.reduce(function(a,l){return a[l]=Object.keys(S1[l]),a},{});var k1=null;var V3={};var $3={};var X3={};var K3={};var Y3={};function j8(a){return~P8.indexOf(a)}function V8(a,l){var c=l.split(`-`),e=c[0],i=c.slice(1).join(`-`);return e===a&&i!==``&&!j8(i)?i:null}var Q3=function(){var l=function(r){return l1(M2,function(n,s,o){return n[o]=l1(s,r,{}),n},{})};V3=l(function(i,r,n){if(r[3]&&(i[r[3]]=n),r[2])r[2].filter(function(o){return typeof o==`number`}).forEach(function(o){i[o.toString(16)]=n});return i}),$3=l(function(i,r,n){if(i[n]=n,r[2])r[2].filter(function(o){return typeof o==`string`}).forEach(function(o){i[o]=n});return i}),Y3=l(function(i,r,n){var s=r[2];return i[n]=n,s.forEach(function(o){i[o]=n}),i});var c=`far`in M2||u.autoFetchSvg,e=l1(q8,function(i,r){var n=r[0],s=r[1],o=r[2];return s===`far`&&!c&&(s=`fas`),typeof n==`string`&&(i.names[n]={prefix:s,iconName:o}),typeof n==`number`&&(i.unicodes[n.toString(16)]={prefix:s,iconName:o}),i},{names:{},unicodes:{}});X3=e.names,K3=e.unicodes,k1=E2(u.styleDefault,{family:u.familyDefault})};D8(function(a){k1=E2(a.styleDefault,{family:u.familyDefault})});Q3();function w1(a,l){return(V3[a]||{})[l]}function $8(a,l){return($3[a]||{})[l]}function J(a,l){return(Y3[a]||{})[l]}function J3(a){return X3[a]||{prefix:null,iconName:null}}function X8(a){var l=K3[a],c=w1(`fas`,a);return l||(c?{prefix:`fas`,iconName:c}:null)||{prefix:null,iconName:null}}function $(){return k1}var Z3=function(){return{prefix:null,iconName:null,rest:[]}};function K8(a){var l=y,c=j3.reduce(function(e,i){return e[i]=``.concat(u.cssPrefix,`-`).concat(i),e},{});return A3.forEach(function(e){(a.includes(c[e])||a.some(function(i){return G8[e].includes(i)}))&&(l=e)}),l}function E2(a){var c=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).family,e=c===void 0?y:c,i=y8[e][a];if(e===v2&&!a)return`fad`;var r=F4[e][a]||F4[e][i],n=a in D.styles?a:null;return r||n||null}function Y8(a){var l=[],c=null;return a.forEach(function(e){var i=V8(u.cssPrefix,e);i?c=i:e&&l.push(e)}),{iconName:c,rest:l}}function I4(a){return a.sort().filter(function(l,c,e){return e.indexOf(l)===c})}var E4=F3.concat(P3);function _2(a){var c=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).skipLookups,e=c===void 0?!1:c,i=null,r=I4(a.filter(function(p){return E4.includes(p)})),n=I4(a.filter(function(p){return!E4.includes(p)})),t=H2(r.filter(function(p){return i=p,!n3.includes(p)}),1)[0],z=t===void 0?null:t,m=K8(r),M=f(f({},Y8(n)),{},{prefix:E2(z,{family:m})});return f(f(f({},M),a5({values:a,family:m,styles:M2,config:u,canonical:M,givenPrefix:i})),Q8(e,i,M))}function Q8(a,l,c){var e=c.prefix,i=c.iconName;if(a||!e||!i)return{prefix:e,iconName:i};var r=l===`fa`?J3(i):{},n=J(e,i);return i=r.iconName||n||i,e=r.prefix||e,e===`far`&&!M2.far&&M2.fas&&!u.autoFetchSvg&&(e=`fas`),{prefix:e,iconName:i}}var J8=A3.filter(function(a){return a!==y||a!==v2});var Z8=Object.keys(n1).filter(function(a){return a!==y}).map(function(a){return Object.keys(n1[a])}).flat();function a5(a){var l=a.values,c=a.family,e=a.canonical,i=a.givenPrefix,r=i===void 0?``:i,n=a.styles,s=n===void 0?{}:n,o=a.config,t=o===void 0?{}:o,z=c===v2,m=l.includes(`fa-duotone`)||l.includes(`fad`),M=t.familyDefault===`duotone`,p=e.prefix===`fad`||e.prefix===`fa-duotone`;if(!z&&(m||M||p)&&(e.prefix=`fad`),(l.includes(`fa-brands`)||l.includes(`fab`))&&(e.prefix=`fab`),!e.prefix&&J8.includes(c)){if(Object.keys(s).find(function(N){return Z8.includes(N)})||t.autoFetchSvg)e.prefix=r6.get(c).defaultShortPrefixId,e.iconName=J(e.prefix,e.iconName)||e.iconName}return(e.prefix===`fa`||r===`fa`)&&(e.prefix=$()||`fas`),e}var c5=(function(){function a(){b0(this,a),this.definitions={}}return x0(a,[{key:`add`,value:function(){for(var c=this,e=arguments.length,i=new Array(e),r=0;r<e;r++)i[r]=arguments[r];var n=i.reduce(this._pullDefinitions,{});Object.keys(n).forEach(function(s){c.definitions[s]=f(f({},c.definitions[s]||{}),n[s]),z1(s,n[s]);var o=S1[y][s];o&&z1(o,n[s]),Q3()})}},{key:`reset`,value:function(){this.definitions={}}},{key:`_pullDefinitions`,value:function(c,e){var i=e.prefix&&e.iconName&&e.icon?{0:e}:e;return Object.keys(i).map(function(r){var n=i[r],s=n.prefix,o=n.iconName,t=n.icon,z=t[2];c[s]||(c[s]={}),z.length>0&&z.forEach(function(m){typeof m==`string`&&(c[s][m]=t)}),c[s][o]=t}),c}}])})();var _4=[];var r2={};var n2={};var l5=Object.keys(n2);function e5(a,l){var c=l.mixoutsTo;return _4=a,r2={},Object.keys(n2).forEach(function(e){l5.indexOf(e)===-1&&delete n2[e]}),_4.forEach(function(e){var i=e.mixout?e.mixout():{};if(Object.keys(i).forEach(function(n){typeof i[n]==`function`&&(c[n]=i[n]),D2(i[n])===`object`&&Object.keys(i[n]).forEach(function(s){c[n]||(c[n]={}),c[n][s]=i[n][s]})}),e.hooks){var r=e.hooks();Object.keys(r).forEach(function(n){r2[n]||(r2[n]=[]),r2[n].push(r[n])})}e.provides&&e.provides(n2)}),c}function u1(a,l){for(var c=arguments.length,e=new Array(c>2?c-2:0),i=2;i<c;i++)e[i-2]=arguments[i];return(r2[a]||[]).forEach(function(n){l=n.apply(null,[l].concat(e))}),l}function a2(a){for(var l=arguments.length,c=new Array(l>1?l-1:0),e=1;e<l;e++)c[e-1]=arguments[e];(r2[a]||[]).forEach(function(r){r.apply(null,c)})}function X(){var a=arguments[0],l=Array.prototype.slice.call(arguments,1);return n2[a]?n2[a].apply(null,l):void 0}function d1(a){a.prefix===`fa`&&(a.prefix=`fas`);var l=a.iconName,c=a.prefix||$();if(l)return l=J(c,l)||l,R4(a0.definitions,c,l)||R4(D.styles,c,l)}var a0=new c5;var i5=function(){u.autoReplaceSvg=!1,u.observeMutations=!1,a2(`noAuto`)};var A={noAuto:i5,config:u,dom:{i2svg:function(){var l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return q?(a2(`beforeI2svg`,l),X(`pseudoElements2svg`,l),X(`i2svg`,l)):Promise.reject(/* @__PURE__ */ new Error(`Operation requires a DOM of some kind.`))},watch:function(){var l=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},c=l.autoReplaceSvgRoot;u.autoReplaceSvg===!1&&(u.autoReplaceSvg=!0),u.observeMutations=!0,U8(function(){s5({autoReplaceSvgRoot:c}),a2(`watch`,l)})}},parse:{icon:function(l){if(l===null)return null;if(D2(l)===`object`&&l.prefix&&l.iconName)return{prefix:l.prefix,iconName:J(l.prefix,l.iconName)||l.iconName};if(Array.isArray(l)&&l.length===2){var c=l[1].indexOf(`fa-`)===0?l[1].slice(3):l[1],e=E2(l[0]);return{prefix:e,iconName:J(e,c)||c}}if(typeof l==`string`&&(l.indexOf(``.concat(u.cssPrefix,`-`))>-1||l.match(N8))){var i=_2(l.split(` `),{skipLookups:!0});return{prefix:i.prefix||$(),iconName:J(i.prefix,i.iconName)||i.iconName}}if(typeof l==`string`){var r=$();return{prefix:r,iconName:J(r,l)||l}}}},library:a0,findIconDefinition:d1,toHtml:g2};var s5=function(){var c=(arguments.length>0&&arguments[0]!==void 0?arguments[0]:{}).autoReplaceSvgRoot,e=c===void 0?v:c;(Object.keys(D.styles).length>0||u.autoFetchSvg)&&q&&u.autoReplaceSvg&&A.dom.i2svg({node:e})};function O2(a,l){return Object.defineProperty(a,"abstract",{get:l}),Object.defineProperty(a,"html",{get:function(){return a.abstract.map(function(e){return g2(e)})}}),Object.defineProperty(a,"node",{get:function(){if(q){var e=v.createElement(`div`);return e.innerHTML=a.html,e.children}}}),a}function o5(a){var l=a.children,c=a.main,e=a.mask,i=a.attributes,r=a.styles,n=a.transform;if(N1(n)&&c.found&&!e.found){var t={x:c.width/c.height/2,y:.5};i.style=I2(f(f({},r),{},{"transform-origin":``.concat(t.x+n.x/16,`em `).concat(t.y+n.y/16,`em`)}))}return[{tag:`svg`,attributes:i,children:l}]}function f5(a){var l=a.prefix,c=a.iconName,e=a.children,i=a.attributes,r=a.symbol,n=r===!0?``.concat(l,`-`).concat(u.cssPrefix,`-`).concat(c):r;return[{tag:`svg`,attributes:{style:`display: none;`},children:[{tag:`symbol`,attributes:f(f({},i),{},{id:n}),children:e}]}]}function t5(a){return[`aria-label`,`aria-labelledby`,`title`,`role`].some(function(c){return c in a})}function A1(a){var l=a.icons,c=l.main,e=l.mask,i=a.prefix,r=a.iconName,n=a.transform,s=a.symbol,o=a.maskId,t=a.extra,z=a.watchable,m=z===void 0?!1:z,M=e.found?e:c,p=M.width,b=M.height,g=[u.replacementClass,r?``.concat(u.cssPrefix,`-`).concat(r):``].filter(function(E){return t.classes.indexOf(E)===-1}).filter(function(E){return E!==``||!!E}).concat(t.classes).join(` `),N={children:[],attributes:f(f({},t.attributes),{},{"data-prefix":i,"data-icon":r,class:g,role:t.attributes.role||`img`,viewBox:`0 0 `.concat(p,` `).concat(b)})};!t5(t.attributes)&&!t.attributes[`aria-hidden`]&&(N.attributes[`aria-hidden`]=`true`),m&&(N.attributes[Z]=``);var S=f(f({},N),{},{prefix:i,iconName:r,main:c,mask:e,maskId:o,transform:n,symbol:s,styles:f({},t.styles)}),w=e.found&&c.found?X(`generateAbstractMask`,S)||{children:[],attributes:{}}:X(`generateAbstractIcon`,S)||{children:[],attributes:{}},P=w.children,c2=w.attributes;return S.children=P,S.attributes=c2,s?f5(S):o5(S)}function O4(a){var l=a.content,c=a.width,e=a.height,i=a.transform,r=a.extra,n=a.watchable,s=n===void 0?!1:n,o=f(f({},r.attributes),{},{class:r.classes.join(` `)});s&&(o[Z]=``);var t=f({},r.styles);N1(i)&&(t.transform=E8({transform:i,startCentered:!0,width:c,height:e}),t[`-webkit-transform`]=t.transform);var z=I2(t);z.length>0&&(o.style=z);var m=[];return m.push({tag:`span`,attributes:o,children:[l]}),m}function m5(a){var l=a.content,c=a.extra,e=f(f({},c.attributes),{},{class:c.classes.join(` `)}),i=I2(c.styles);i.length>0&&(e.style=i);var r=[];return r.push({tag:`span`,attributes:e,children:[l]}),r}var e1=D.styles;function p1(a){var l=a[0],c=a[1],r=H2(a.slice(4),1)[0],n=null;return Array.isArray(r)?n={tag:`g`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(a1.GROUP)},children:[{tag:`path`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(a1.SECONDARY),fill:`currentColor`,d:r[0]}},{tag:`path`,attributes:{class:``.concat(u.cssPrefix,`-`).concat(a1.PRIMARY),fill:`currentColor`,d:r[1]}}]}:n={tag:`path`,attributes:{fill:`currentColor`,d:r}},{found:!0,width:l,height:c,icon:n}}var z5={found:!1,width:512,height:512};function u5(a,l){!H3&&!u.showMissingIcons&&a&&console.error(`Icon with name "`.concat(a,`" and prefix "`).concat(l,`" is missing.`))}function M1(a,l){var c=l;return l===`fa`&&u.styleDefault!==null&&(l=$()),new Promise(function(e,i){if(c===`fa`){var r=J3(a)||{};a=r.iconName||a,l=r.prefix||l}if(a&&l&&e1[l]&&e1[l][a]){var n=e1[l][a];return e(p1(n))}u5(a,l),e(f(f({},z5),{},{icon:u.showMissingIcons&&a?X(`missingIconAbstract`)||{}:{}}))})}var U4=function(){};var v1=u.measurePerformance&&N2&&N2.mark&&N2.measure?N2:{mark:U4,measure:U4};var u2=`FA "7.3.1"`;var d5=function(l){return v1.mark(``.concat(u2,` `).concat(l,` begins`)),function(){return c0(l)}};var c0=function(l){v1.mark(``.concat(u2,` `).concat(l,` ends`)),v1.measure(``.concat(u2,` `).concat(l),``.concat(u2,` `).concat(l,` begins`),``.concat(u2,` `).concat(l,` ends`))};var P1={begin:d5,end:c0};var F2=function(){};function W4(a){return typeof(a.getAttribute?a.getAttribute(Z):null)==`string`}function p5(a){var l=a.getAttribute?a.getAttribute(b1):null,c=a.getAttribute?a.getAttribute(x1):null;return l&&c}function M5(a){return a&&a.classList&&a.classList.contains&&a.classList.contains(u.replacementClass)}function v5(){if(u.autoReplaceSvg===!0)return T2.replace;return T2[u.autoReplaceSvg]||T2.replace}function L5(a){return v.createElementNS(`http://www.w3.org/2000/svg`,a)}function g5(a){return v.createElement(a)}function l0(a){var c=(arguments.length>1&&arguments[1]!==void 0?arguments[1]:{}).ceFn,e=c===void 0?a.tag===`svg`?L5:g5:c;if(typeof a==`string`)return v.createTextNode(a);var i=e(a.tag);Object.keys(a.attributes||[]).forEach(function(n){i.setAttribute(n,a.attributes[n])});return(a.children||[]).forEach(function(n){i.appendChild(l0(n,{ceFn:e}))}),i}function h5(a){var l=` `.concat(a.outerHTML,` `);return l=``.concat(l,`Font Awesome fontawesome.com `),l}var T2={replace:function(l){var c=l[0];if(c.parentNode)if(l[1].forEach(function(i){c.parentNode.insertBefore(l0(i),c)}),c.getAttribute(Z)===null&&u.keepOriginalSource){var e=v.createComment(h5(c));c.parentNode.replaceChild(e,c)}else c.remove()},nest:function(l){var c=l[0],e=l[1];if(~y1(c).indexOf(u.replacementClass))return T2.replace(l);var i=new RegExp(``.concat(u.cssPrefix,`-.*`));if(delete e[0].attributes.id,e[0].attributes.class){var r=e[0].attributes.class.split(` `).reduce(function(s,o){return o===u.replacementClass||o.match(i)?s.toSvg.push(o):s.toNode.push(o),s},{toNode:[],toSvg:[]});e[0].attributes.class=r.toSvg.join(` `),r.toNode.length===0?c.removeAttribute(`class`):c.setAttribute(`class`,r.toNode.join(` `))}var n=e.map(function(s){return g2(s)}).join(`
`);c.setAttribute(Z,``),c.innerHTML=n}};function q4(a){a()}function e0(a,l){var c=typeof l==`function`?l:F2;if(a.length===0)c();else{var e=q4;u.mutateApproach===x8&&(e=V.requestAnimationFrame||q4),e(function(){var i=v5(),r=P1.begin(`mutate`);a.map(i),r(),c()})}}var F1=!1;function i0(){F1=!0}function L1(){F1=!1}var R2=null;function G4(a){if(k4&&u.observeMutations){var l=a.treeCallback,c=l===void 0?F2:l,e=a.nodeCallback,i=e===void 0?F2:e,r=a.pseudoElementsCallback,n=r===void 0?F2:r,s=a.observeMutationsRoot,o=s===void 0?v:s;R2=new k4(function(t){if(!F1){var z=$();o2(t).forEach(function(m){if(m.type===`childList`&&m.addedNodes.length>0&&!W4(m.addedNodes[0])&&(u.searchPseudoElements&&n(m.target),c(m.target)),m.type===`attributes`&&m.target.parentNode&&u.searchPseudoElements&&n([m.target],!0),m.type===`attributes`&&W4(m.target)&&~A8.indexOf(m.attributeName))if(m.attributeName===`class`&&p5(m.target)){var M=_2(y1(m.target)),p=M.prefix,b=M.iconName;m.target.setAttribute(b1,p||z),b&&m.target.setAttribute(x1,b)}else M5(m.target)&&i(m.target)})}}),q&&R2.observe(o,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function C5(){R2&&R2.disconnect()}function b5(a){var l=a.getAttribute(`style`),c=[];return l&&(c=l.split(`;`).reduce(function(e,i){var r=i.split(`:`),n=r[0],s=r.slice(1);return n&&s.length>0&&(e[n]=s.join(`:`).trim()),e},{})),c}function x5(a){var l=a.getAttribute(`data-prefix`),c=a.getAttribute(`data-icon`),e=a.innerText!==void 0?a.innerText.trim():``,i=_2(y1(a));return i.prefix||(i.prefix=$()),l&&c&&(i.prefix=l,i.iconName=c),i.iconName&&i.prefix||(i.prefix&&e.length>0&&(i.iconName=$8(i.prefix,a.innerText)||w1(i.prefix,G3(a.innerText))),!i.iconName&&u.autoFetchSvg&&a.firstChild&&a.firstChild.nodeType===Node.TEXT_NODE&&(i.iconName=a.firstChild.data)),i}function S5(a){return o2(a.attributes).reduce(function(c,e){return c.name!==`class`&&c.name!==`style`&&(c[e.name]=e.value),c},{})}function y5(){return{iconName:null,prefix:null,transform:I,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function j4(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},c=x5(a),e=c.iconName,i=c.prefix,r=c.rest,n=S5(a),s=u1(`parseNodeAttributes`,{},a);return f({iconName:e,prefix:i,transform:I,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:r,styles:l.styleParser?b5(a):[],attributes:n}},s)}var N5=D.styles;function r0(a){var l=u.autoReplaceSvg===`nest`?j4(a,{styleParser:!1}):j4(a);return~l.extra.classes.indexOf(E3)?X(`generateLayersText`,a,l):X(`generateSvgReplacementMutation`,a,l)}function k5(){return[].concat(B(P3),B(F3))}function V4(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!q)return Promise.resolve();var c=v.documentElement.classList,e=function(m){return c.add(``.concat(P4,`-`).concat(m))},i=function(m){return c.remove(``.concat(P4,`-`).concat(m))},r=u.autoFetchSvg?k5():n3.concat(Object.keys(N5));r.includes(`fa`)||r.push(`fa`);var n=[`.`.concat(E3,`:not([`).concat(Z,`])`)].concat(r.map(function(z){return`.`.concat(z,`:not([`).concat(Z,`])`)})).join(`, `);if(n.length===0)return Promise.resolve();var s=[];try{s=o2(a.querySelectorAll(n))}catch{}if(s.length>0)e(`pending`),i(`complete`);else return Promise.resolve();var o=P1.begin(`onTree`),t=s.reduce(function(z,m){try{var M=r0(m);M&&z.push(M)}catch(p){H3||p.name===`MissingIcon`&&console.error(p)}return z},[]);return new Promise(function(z,m){Promise.all(t).then(function(M){e0(M,function(){e(`active`),e(`complete`),i(`pending`),typeof l==`function`&&l(),o(),z()})}).catch(function(M){o(),m(M)})})}function w5(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;r0(a).then(function(c){c&&e0([c],l)})}function A5(a){return function(l){var c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},e=(l||{}).icon?l:d1(l||{}),i=c.mask;return i&&(i=(i||{}).icon?i:d1(i||{})),a(e,f(f({},c),{},{mask:i}))}}var P5=function(l){var c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},e=c.transform,i=e===void 0?I:e,r=c.symbol,n=r===void 0?!1:r,s=c.mask,o=s===void 0?null:s,t=c.maskId,z=t===void 0?null:t,m=c.classes,M=m===void 0?[]:m,p=c.attributes,b=p===void 0?{}:p,g=c.styles,N=g===void 0?{}:g;if(l){var S=l.prefix,w=l.iconName,P=l.icon;return O2(f({type:`icon`},l),function(){return a2(`beforeDOMElementCreation`,{iconDefinition:l,params:c}),A1({icons:{main:p1(P),mask:o?p1(o.icon):{found:!1,width:null,height:null,icon:{}}},prefix:S,iconName:w,transform:f(f({},I),i),symbol:n,maskId:z,extra:{attributes:b,styles:N,classes:M}})})}};var F5={mixout:function(){return{icon:A5(P5)}},hooks:function(){return{mutationObserverCallbacks:function(c){return c.treeCallback=V4,c.nodeCallback=w5,c}}},provides:function(l){l.i2svg=function(c){var e=c.node,i=e===void 0?v:e,r=c.callback;return V4(i,r===void 0?function(){}:r)},l.generateSvgReplacementMutation=function(c,e){var i=e.iconName,r=e.prefix,n=e.transform,s=e.symbol,o=e.mask,t=e.maskId,z=e.extra;return new Promise(function(m,M){Promise.all([M1(i,r),o.iconName?M1(o.iconName,o.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(p){var b=H2(p,2),g=b[0],N=b[1];m([c,A1({icons:{main:g,mask:N},prefix:r,iconName:i,transform:n,symbol:s,maskId:t,extra:z,watchable:!0})])}).catch(M)})},l.generateAbstractIcon=function(c){var e=c.children,i=c.attributes,r=c.main,n=c.transform,s=c.styles,o=I2(s);o.length>0&&(i.style=o);var t;return N1(n)&&(t=X(`generateAbstractTransformGrouping`,{main:r,transform:n,containerWidth:r.width,iconWidth:r.width})),e.push(t||r.icon),{children:e,attributes:i}}}};var T5={mixout:function(){return{layer:function(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=e.classes,r=i===void 0?[]:i;return O2({type:`layer`},function(){a2(`beforeDOMElementCreation`,{assembler:c,params:e});var n=[];return c(function(s){Array.isArray(s)?s.map(function(o){n=n.concat(o.abstract)}):n=n.concat(s.abstract)}),[{tag:`span`,attributes:{class:[``.concat(u.cssPrefix,`-layers`)].concat(B(r)).join(` `)},children:n}]})}}}};var D5={mixout:function(){return{counter:function(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=e.title,r=i===void 0?null:i,n=e.classes,s=n===void 0?[]:n,o=e.attributes,t=o===void 0?{}:o,z=e.styles,m=z===void 0?{}:z;return O2({type:`counter`,content:c},function(){return a2(`beforeDOMElementCreation`,{content:c,params:e}),m5({content:c.toString(),title:r,extra:{attributes:t,styles:m,classes:[``.concat(u.cssPrefix,`-layers-counter`)].concat(B(s))}})})}}}};var B5={mixout:function(){return{text:function(c){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=e.transform,r=i===void 0?I:i,n=e.classes,s=n===void 0?[]:n,o=e.attributes,t=o===void 0?{}:o,z=e.styles,m=z===void 0?{}:z;return O2({type:`text`,content:c},function(){return a2(`beforeDOMElementCreation`,{content:c,params:e}),O4({content:c,transform:f(f({},I),r),extra:{attributes:t,styles:m,classes:[``.concat(u.cssPrefix,`-layers-text`)].concat(B(s))}})})}}},provides:function(l){l.generateLayersText=function(c,e){var i=e.transform,r=e.extra,n=null,s=null;if(i3){var o=parseInt(getComputedStyle(c).fontSize,10),t=c.getBoundingClientRect();n=t.width/o,s=t.height/o}return Promise.resolve([c,O4({content:c.innerHTML,width:n,height:s,transform:i,extra:r,watchable:!0})])}}};var n0=new RegExp(`"`,`ug`);var $4=[1105920,1112319];var X4=f(f(f(f({},{FontAwesome:{normal:`fas`,400:`fas`}}),i6),C8),u6);var g1=Object.keys(X4).reduce(function(a,l){return a[l.toLowerCase()]=X4[l],a},{});var R5=Object.keys(g1).reduce(function(a,l){var c=g1[l];return a[l]=c[900]||B(Object.entries(c))[0][1],a},{});function H5(a){return G3(B(a.replace(n0,``))[0]||``)}function I5(a){var l=a.getPropertyValue(`font-feature-settings`).includes(`ss01`),e=a.getPropertyValue(`content`).replace(n0,``),i=e.codePointAt(0),r=i>=$4[0]&&i<=$4[1],n=e.length===2?e[0]===e[1]:!1;return r||n||l}function E5(a,l){var c=a.replace(/^['"]|['"]$/g,``).toLowerCase(),e=parseInt(l),i=isNaN(e)?`normal`:e;return(g1[c]||{})[i]||R5[c]}function K4(a,l){var c=``.concat(b8).concat(l.replace(`:`,`-`));return new Promise(function(e,i){if(a.getAttribute(c)!==null)return e();var n=o2(a.children).filter(function(G2){return G2.getAttribute(o1)===l})[0],s=V.getComputedStyle(a,l),o=s.getPropertyValue(`font-family`),t=o.match(k8),z=s.getPropertyValue(`font-weight`),m=s.getPropertyValue(`content`);if(n&&!t)return a.removeChild(n),e();if(t&&m!==`none`&&m!==``){var M=s.getPropertyValue(`content`),p=E5(o,z),b=H5(M),g=t[0].startsWith(`FontAwesome`),N=I5(s),S=w1(p,b),w=S;if(g){var P=X8(b);P.iconName&&P.prefix&&(S=P.iconName,p=P.prefix)}if(S&&!N&&(!n||n.getAttribute(b1)!==p||n.getAttribute(x1)!==w)){a.setAttribute(c,w),n&&a.removeChild(n);var c2=y5(),E=c2.extra;E.attributes[o1]=l,M1(S,p).then(function(G2){var L0=A1(f(f({},c2),{},{icons:{main:G2,mask:Z3()},prefix:p,iconName:w,extra:E,watchable:!0})),j2=v.createElementNS(`http://www.w3.org/2000/svg`,`svg`);l===`::before`?a.insertBefore(j2,a.firstChild):a.appendChild(j2),j2.outerHTML=L0.map(function(g0){return g2(g0)}).join(`
`),a.removeAttribute(c),e()}).catch(i)}else e()}else e()})}function _5(a){return Promise.all([K4(a,`::before`),K4(a,`::after`)])}function O5(a){return a.parentNode!==document.head&&!~S8.indexOf(a.tagName.toUpperCase())&&!a.getAttribute(o1)&&(!a.parentNode||a.parentNode.tagName!==`svg`)}var U5=function(l){return!!l&&R3.some(function(c){return l.includes(c)})};var W5=function(l){if(!l)return[];var c=/* @__PURE__ */ new Set,e=l.split(/,(?![^()]*\))/).map(function(o){return o.trim()});e=e.flatMap(function(o){return o.includes(`(`)?o:o.split(`,`).map(function(t){return t.trim()})});var i=P2(e),r;try{for(i.s();!(r=i.n()).done;){var n=r.value;if(U5(n)){var s=R3.reduce(function(o,t){return o.replace(t,``)},n);s!==``&&s!==`*`&&c.add(s)}}}catch(o){i.e(o)}finally{i.f()}return c};function Y4(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(q){var c;if(l)c=a;else if(u.searchPseudoElementsFullScan)c=a.querySelectorAll(`*`);else{var e=/* @__PURE__ */ new Set,i=P2(document.styleSheets),r;try{for(i.s();!(r=i.n()).done;){var n=r.value;try{var s=P2(n.cssRules),o;try{for(s.s();!(o=s.n()).done;){var t=o.value,m=P2(W5(t.selectorText)),M;try{for(m.s();!(M=m.n()).done;){var p=M.value;e.add(p)}}catch(g){m.e(g)}finally{m.f()}}}catch(g){s.e(g)}finally{s.f()}}catch(g){u.searchPseudoElementsWarnings&&console.warn(`Font Awesome: cannot parse stylesheet: `.concat(n.href,` (`).concat(g.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(g){i.e(g)}finally{i.f()}if(!e.size)return;var b=Array.from(e).join(`, `);try{c=a.querySelectorAll(b)}catch{}}return new Promise(function(g,N){var S=o2(c).filter(O5).map(_5),w=P1.begin(`searchPseudoElements`);i0(),Promise.all(S).then(function(){w(),L1(),g()}).catch(function(){w(),L1(),N()})})}}var q5={hooks:function(){return{mutationObserverCallbacks:function(c){return c.pseudoElementsCallback=Y4,c}}},provides:function(l){l.pseudoElements2svg=function(c){var e=c.node,i=e===void 0?v:e;u.searchPseudoElements&&Y4(i)}}};var Q4=!1;var G5={mixout:function(){return{dom:{unwatch:function(){i0(),Q4=!0}}}},hooks:function(){return{bootstrap:function(){G4(u1(`mutationObserverCallbacks`,{}))},noAuto:function(){C5()},watch:function(c){var e=c.observeMutationsRoot;Q4?L1():G4(u1(`mutationObserverCallbacks`,{observeMutationsRoot:e}))}}}};var J4=function(l){return l.toLowerCase().split(` `).reduce(function(e,i){var r=i.toLowerCase().split(`-`),n=r[0],s=r.slice(1).join(`-`);if(n&&s===`h`)return e.flipX=!0,e;if(n&&s===`v`)return e.flipY=!0,e;if(s=parseFloat(s),isNaN(s))return e;switch(n){case`grow`:e.size=e.size+s;break;case`shrink`:e.size=e.size-s;break;case`left`:e.x=e.x-s;break;case`right`:e.x=e.x+s;break;case`up`:e.y=e.y-s;break;case`down`:e.y=e.y+s;break;case`rotate`:e.rotate=e.rotate+s}return e},{size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0})};var j5={mixout:function(){return{parse:{transform:function(c){return J4(c)}}}},hooks:function(){return{parseNodeAttributes:function(c,e){var i=e.getAttribute(`data-fa-transform`);return i&&(c.transform=J4(i)),c}}},provides:function(l){l.generateAbstractTransformGrouping=function(c){var e=c.main,i=c.transform,r=c.containerWidth,n=c.iconWidth,s={transform:`translate(`.concat(r/2,` 256)`)},o=`translate(`.concat(i.x*32,`, `).concat(i.y*32,`) `),t=`scale(`.concat(i.size/16*(i.flipX?-1:1),`, `).concat(i.size/16*(i.flipY?-1:1),`) `),z=`rotate(`.concat(i.rotate,` 0 0)`),p={outer:s,inner:{transform:``.concat(o,` `).concat(t,` `).concat(z)},path:{transform:`translate(`.concat(n/2*-1,` -256)`)}};return{tag:`g`,attributes:f({},p.outer),children:[{tag:`g`,attributes:f({},p.inner),children:[{tag:e.icon.tag,children:e.icon.children,attributes:f(f({},e.icon.attributes),p.path)}]}]}}}};var i1={x:0,y:0,width:`100%`,height:`100%`};function Z4(a){var l=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return a.attributes&&(a.attributes.fill||l)&&(a.attributes.fill=`black`),a}function V5(a){return a.tag===`g`?a.children:[a]}e5([O8,F5,T5,D5,B5,q5,G5,j5,{hooks:function(){return{parseNodeAttributes:function(c,e){var i=e.getAttribute(`data-fa-mask`),r=i?_2(i.split(` `).map(function(n){return n.trim()})):Z3();return r.prefix||(r.prefix=$()),c.mask=r,c.maskId=e.getAttribute(`data-fa-mask-id`),c}}},provides:function(l){l.generateAbstractMask=function(c){var e=c.children,i=c.attributes,r=c.main,n=c.mask,s=c.maskId,o=c.transform,t=r.width,z=r.icon,m=n.width,M=n.icon,p=I8({transform:o,containerWidth:m,iconWidth:t}),b={tag:`rect`,attributes:f(f({},i1),{},{fill:`white`})},g=z.children?{children:z.children.map(Z4)}:{},N={tag:`g`,attributes:f({},p.inner),children:[Z4(f({tag:z.tag,attributes:f(f({},z.attributes),p.path)},g))]},S={tag:`g`,attributes:f({},p.outer),children:[N]},w=`mask-`.concat(s||D4()),P=`clip-`.concat(s||D4()),c2={tag:`mask`,attributes:f(f({},i1),{},{id:w,maskUnits:`userSpaceOnUse`,maskContentUnits:`userSpaceOnUse`}),children:[b,S]},E={tag:`defs`,children:[{tag:`clipPath`,attributes:{id:P},children:V5(M)},c2]};return e.push(E,{tag:`rect`,attributes:f({fill:`currentColor`,"clip-path":`url(#`.concat(P,`)`),mask:`url(#`.concat(w,`)`)},i1)}),{children:e,attributes:i}}}},{provides:function(l){var c=!1;V.matchMedia&&(c=V.matchMedia(`(prefers-reduced-motion: reduce)`).matches),l.missingIconAbstract=function(){var e=[],i={fill:`currentColor`},r={attributeType:`XML`,repeatCount:`indefinite`,dur:`2s`};e.push({tag:`path`,attributes:f(f({},i),{},{d:`M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z`})});var n=f(f({},r),{},{attributeName:`opacity`}),s={tag:`circle`,attributes:f(f({},i),{},{cx:`256`,cy:`364`,r:`28`}),children:[]};return c||s.children.push({tag:`animate`,attributes:f(f({},r),{},{attributeName:`r`,values:`28;14;28;28;14;28;`})},{tag:`animate`,attributes:f(f({},n),{},{values:`1;0;1;1;0;1;`})}),e.push(s),e.push({tag:`path`,attributes:f(f({},i),{},{opacity:`1`,d:`M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z`}),children:c?[]:[{tag:`animate`,attributes:f(f({},n),{},{values:`1;0;0;0;0;1;`})}]}),c||e.push({tag:`path`,attributes:f(f({},i),{},{opacity:`0`,d:`M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z`}),children:[{tag:`animate`,attributes:f(f({},n),{},{values:`0;0;1;1;0;0;`})}]}),{tag:`g`,attributes:{class:`missing`},children:e}}}},{hooks:function(){return{parseNodeAttributes:function(c,e){var i=e.getAttribute(`data-fa-symbol`);return c.symbol=i===null?!1:i===``?!0:i,c}}}}],{mixoutsTo:A});A.noAuto;var s0=A.config;A.library;var o0=A.dom;var f0=A.parse;A.findIconDefinition;A.toHtml;var t0=A.icon;A.layer;A.text;A.counter;var a7=(()=>{class a{defaultPrefix=`fas`;fallbackIcon=null;fixedWidth;set autoAddCss(c){s0.autoAddCss=c,this._autoAddCss=c}get autoAddCss(){return this._autoAddCss}_autoAddCss=!0;static ɵfac=function(e){return new(e||a)};static ɵprov=$$1({token:a,factory:a.ɵfac,providedIn:`root`})}return a})();var c7=(()=>{class a{definitions={};addIcons(...c){for(let e of c){e.prefix in this.definitions||(this.definitions[e.prefix]={}),this.definitions[e.prefix][e.iconName]=e;for(let i of e.icon[2])typeof i==`string`&&(this.definitions[e.prefix][i]=e)}}addIconPacks(...c){for(let e of c){let i=Object.keys(e).map(r=>e[r]);this.addIcons(...i)}}getIconDefinition(c,e){return c in this.definitions&&e in this.definitions[c]?this.definitions[c][e]:null}static ɵfac=function(e){return new(e||a)};static ɵprov=$$1({token:a,factory:a.ɵfac,providedIn:`root`})}return a})();var l7=a=>{throw new Error(`Could not find icon with iconName=${a.iconName} and prefix=${a.prefix} in the icon library.`)};var e7=()=>{throw new Error("Property `icon` is required for `fa-icon`/`fa-duotone-icon` components.")};var z0=a=>a!=null&&(a===90||a===180||a===270||a===`90`||a===`180`||a===`270`);var i7=a=>{let l=z0(a.rotate),c={[`fa-${a.animation}`]:a.animation!=null&&!a.animation.startsWith(`spin`),"fa-spin":a.animation===`spin`||a.animation===`spin-reverse`,"fa-spin-pulse":a.animation===`spin-pulse`||a.animation===`spin-pulse-reverse`,"fa-spin-reverse":a.animation===`spin-reverse`||a.animation===`spin-pulse-reverse`,"fa-pulse":a.animation===`spin-pulse`||a.animation===`spin-pulse-reverse`,"fa-fw":a.fixedWidth,"fa-border":a.border,"fa-inverse":a.inverse,"fa-layers-counter":a.counter,"fa-flip-horizontal":a.flip===`horizontal`||a.flip===`both`,"fa-flip-vertical":a.flip===`vertical`||a.flip===`both`,[`fa-${a.size}`]:a.size!=null,[`fa-rotate-${a.rotate}`]:l,"fa-rotate-by":a.rotate!=null&&!l,[`fa-pull-${a.pull}`]:a.pull!=null,[`fa-stack-${a.stackItemSize}`]:a.stackItemSize!=null};return Object.keys(c).map(e=>c[e]?e:null).filter(e=>e!=null)};var T1=/* @__PURE__ */ new WeakSet;var m0=`fa-auto-css`;function r7(a,l,c){if(!l.autoAddCss||T1.has(a))return;if(a.getElementById(m0)!=null){l.autoAddCss=!1,T1.add(a);return}let e=a.createElement(`style`);e.setAttribute(`type`,`text/css`),e.setAttribute(`id`,m0),c&&e.setAttribute(`nonce`,c),e.innerHTML=o0.css();let i=a.head.childNodes,r=null;for(let n=i.length-1;n>-1;n--){let s=i[n],o=s.nodeName.toUpperCase();[`STYLE`,`LINK`].indexOf(o)>-1&&(r=s)}a.head.insertBefore(e,r),l.autoAddCss=!1,T1.add(a)}var n7=a=>a.prefix!==void 0&&a.iconName!==void 0;var s7=(a,l)=>n7(a)?a:Array.isArray(a)&&a.length===2?{prefix:a[0],iconName:a[1]}:{prefix:l,iconName:a};var o7=(()=>{class a{stackItemSize=aF(`1x`);size=aF();_effect=pl(()=>{if(this.size())throw new Error(`fa-icon is not allowed to customize size when used inside fa-stack. Set size on the enclosing fa-stack instead: <fa-stack size="4x">...</fa-stack>.`)});static ɵfac=function(e){return new(e||a)};static ɵdir=rp({type:a,selectors:[[`fa-icon`,`stackItemSize`,``],[`fa-duotone-icon`,`stackItemSize`,``]],inputs:{stackItemSize:[1,`stackItemSize`],size:[1,`size`]}})}return a})();var f7=(()=>{class a{size=aF();classes=rI(()=>{let c=this.size(),e=c?{[`fa-${c}`]:!0}:{};return W$1(z({},e),{"fa-stack":!0})});static ɵfac=function(e){return new(e||a)};static ɵcmp=(function(){return xv({type:a,selectors:[[`fa-stack`]],hostVars:2,hostBindings:function(i,r){i&2&&_E(r.classes())},inputs:{size:[1,`size`]},ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,r){i&1&&(uE(),lE(0))},encapsulation:2})})()}return a})();var u0=(()=>{class a{icon=cF();title=cF();animation=cF();mask=cF();flip=cF();size=cF();pull=cF();border=cF();inverse=cF();symbol=cF();rotate=cF();fixedWidth=cF();transform=cF();a11yRole=cF();renderedIconHTML=rI(()=>{let c=this.icon()??this.config.fallbackIcon;if(!c)return e7(),``;let e=this.findIconDefinition(c);if(!e)return``;let i=this.buildParams();r7(this.document,this.config,this.cspNonce);let r=t0(e,i);return this.sanitizer.bypassSecurityTrustHtml(r.html.join(`
`))});cspNonce=v$1(Gg);document=v$1(Se);sanitizer=v$1(ze);config=v$1(a7);iconLibrary=v$1(c7);stackItem=v$1(o7,{optional:!0});stack=v$1(f7,{optional:!0});constructor(){this.stack!=null&&this.stackItem==null&&console.error(`FontAwesome: fa-icon and fa-duotone-icon elements must specify stackItemSize attribute when wrapped into fa-stack. Example: <fa-icon stackItemSize="2x" />.`)}findIconDefinition(c){let e=s7(c,this.config.defaultPrefix);if(`icon`in e)return e;return this.iconLibrary.getIconDefinition(e.prefix,e.iconName)??(l7(e),null)}buildParams(){let c=this.fixedWidth(),e={flip:this.flip(),animation:this.animation(),border:this.border(),inverse:this.inverse(),size:this.size(),pull:this.pull(),rotate:this.rotate(),fixedWidth:typeof c==`boolean`?c:this.config.fixedWidth,stackItemSize:this.stackItem!=null?this.stackItem.stackItemSize():void 0},i=this.transform(),r=typeof i==`string`?f0.transform(i):i,n=this.mask(),s=n!=null?this.findIconDefinition(n):null,o={},t=this.a11yRole();t!=null&&(o.role=t);let z={};return e.rotate!=null&&!z0(e.rotate)&&(z[`--fa-rotate-angle`]=`${e.rotate}`),{title:this.title(),transform:r,classes:i7(e),mask:s??void 0,symbol:this.symbol(),attributes:o,styles:z}}static ɵfac=function(e){return new(e||a)};static ɵcmp=xv({type:a,selectors:[[`fa-icon`]],hostAttrs:[1,`ng-fa-icon`],hostVars:2,hostBindings:function(e,i){e&2&&(Dp(`innerHTML`,i.renderedIconHTML(),ly),pp(`title`,i.title()??void 0))},inputs:{icon:[1,`icon`],title:[1,`title`],animation:[1,`animation`],mask:[1,`mask`],flip:[1,`flip`],size:[1,`size`],pull:[1,`pull`],border:[1,`border`],inverse:[1,`inverse`],symbol:[1,`symbol`],rotate:[1,`rotate`],fixedWidth:[1,`fixedWidth`],transform:[1,`transform`],a11yRole:[1,`a11yRole`]},outputs:{icon:`iconChange`,title:`titleChange`,animation:`animationChange`,mask:`maskChange`,flip:`flipChange`,size:`sizeChange`,pull:`pullChange`,border:`borderChange`,inverse:`inverseChange`,symbol:`symbolChange`,rotate:`rotateChange`,fixedWidth:`fixedWidthChange`,transform:`transformChange`,a11yRole:`a11yRoleChange`},decls:0,vars:0,template:function(e,i){},encapsulation:2})}return a})();var d0=(()=>{class a{static ɵfac=function(e){return new(e||a)};static ɵmod=np({type:a});static ɵinj=is({})}return a})();var p0={prefix:`fas`,iconName:`lightbulb`,icon:[384,512,[128161],`f0eb`,`M292.9 384c7.3-22.3 21.9-42.5 38.4-59.9 32.7-34.4 52.7-80.9 52.7-132.1 0-106-86-192-192-192S0 86 0 192c0 51.2 20 97.7 52.7 132.1 16.5 17.4 31.2 37.6 38.4 59.9l201.7 0zM288 432l-192 0 0 16c0 44.2 35.8 80 80 80l32 0c44.2 0 80-35.8 80-80l0-16zM184 112c-39.8 0-72 32.2-72 72 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-66.3 53.7-120 120-120 13.3 0 24 10.7 24 24s-10.7 24-24 24z`]};var M0=class D1{size;constructor(c){this.size=c,(!this.size||isNaN(this.size)||this.size<0)&&(this.size=1)}static ɵfac=function(e){return new(e||D1)(Ua(`size`))};static ɵcmp=xv({type:D1,selectors:[[`loading-bar`]],decls:4,vars:12,consts:[[1,`loading-bars`],[1,`loading-bars-block`,`block-1`],[1,`loading-bars-block`,`block-2`],[1,`loading-bars-block`,`block-3`]],template:function(e,i){e&1&&(gc(0,`span`,0),mp(1,`span`,1)(2,`span`,2)(3,`span`,3),mc()),e&2&&(Ky(),_p(`height`,i.size,`rem`)(`width`,i.size/4,`rem`),Ky(),_p(`height`,i.size,`rem`)(`width`,i.size/4,`rem`),Ky(),_p(`height`,i.size,`rem`)(`width`,i.size/4,`rem`))},styles:[`.loading-bars[_ngcontent-%COMP%]{display:inline-block;height:100%;vertical-align:middle;position:relative;margin:auto}.loading-bars-block[_ngcontent-%COMP%]{background-color:#fff;border:1px solid #000000;float:left;margin-left:1px;opacity:.1;animation-name:_ngcontent-%COMP%_bounceG;-o-animation-name:bounceG;-ms-animation-name:bounceG;-webkit-animation-name:_ngcontent-%COMP%_bounceG;-moz-animation-name:bounceG;animation-duration:1.5s;-o-animation-duration:1.5s;-ms-animation-duration:1.5s;-webkit-animation-duration:1.5s;-moz-animation-duration:1.5s;animation-iteration-count:infinite;-o-animation-iteration-count:infinite;-ms-animation-iteration-count:infinite;-webkit-animation-iteration-count:infinite;-moz-animation-iteration-count:infinite;animation-direction:normal;-o-animation-direction:normal;-ms-animation-direction:normal;-webkit-animation-direction:normal;-moz-animation-direction:normal;transform:scale(.7);-o-transform:scale(.7);-ms-transform:scale(.7);-webkit-transform:scale(.7);-moz-transform:scale(.7)}.loading-bars-block.block-1[_ngcontent-%COMP%]{display:inline-block;animation-delay:.45s;-o-animation-delay:.45s;-ms-animation-delay:.45s;-webkit-animation-delay:.45s;-moz-animation-delay:.45s}.loading-bars-block.block-2[_ngcontent-%COMP%]{display:inline-block;animation-delay:.6s;-o-animation-delay:.6s;-ms-animation-delay:.6s;-webkit-animation-delay:.6s;-moz-animation-delay:.6s}.loading-bars-block.block-3[_ngcontent-%COMP%]{display:inline-block;animation-delay:.75s;-o-animation-delay:.75s;-ms-animation-delay:.75s;-webkit-animation-delay:.75s;-moz-animation-delay:.75s}@keyframes _ngcontent-%COMP%_bounceG{0%{transform:scale(1.2);opacity:1}to{transform:scale(.7);opacity:.1}}@-o-keyframes bounceG{0%{-o-transform:scale(1.2);opacity:1}to{-o-transform:scale(.7);opacity:.1}}@-ms-keyframes bounceG{0%{-ms-transform:scale(1.2);opacity:1}to{-ms-transform:scale(.7);opacity:.1}}@-webkit-keyframes _ngcontent-%COMP%_bounceG{0%{-webkit-transform:scale(1.2);opacity:1}to{-webkit-transform:scale(.7);opacity:.1}}@-moz-keyframes bounceG{0%{-moz-transform:scale(1.2);opacity:1}to{-moz-transform:scale(.7);opacity:.1}}`]})};var W2=class a{favoriteMfks=[];nextId=1;getMyFavoriteMfks(){return Pi(this.favoriteMfks)}addFavoriteMfk(l,c){if(l.length>50)return Mh(()=>/* @__PURE__ */ new Error(`Please use an Alias that is shorter than 50 characters.`));if(c.iact[0]!==`6`)return Mh(()=>/* @__PURE__ */ new Error(`IACT should start with 6.`));let e={id:this.nextId++,univId:``,alias:l,mfkString:Ui(c),mfk:z({},c),valid:!0,validationMessage:``};return this.favoriteMfks=[...this.favoriteMfks,e],Pi(e)}removeFavoriteMfk(l){return this.favoriteMfks=this.favoriteMfks.filter(c=>c.id!==l),Pi(void 0)}updateAliasMfk(l,c,e){if(e.iact[0]!==`6`)return Mh(()=>/* @__PURE__ */ new Error(`IACT should start with 6.`));if(si(e).length)return Mh(()=>/* @__PURE__ */ new Error(`Invalid MFK structure.`));let r=this.favoriteMfks.findIndex(s=>s.id===l);if(r===-1)return Mh(()=>/* @__PURE__ */ new Error(`Favorite MFK not found.`));let n={id:l,univId:this.favoriteMfks[r].univId,alias:c,mfkString:Ui(e),mfk:z({},e),valid:!0,validationMessage:``};return this.favoriteMfks=this.favoriteMfks.map(s=>s.id===l?n:s),Pi(n)}validateMfk(l){let c=si(l);return c.length?Pi({valid:!1,statusMessage:c.join(` `)}):Pi({valid:!0,statusMessage:``})}static ɵfac=function(c){return new(c||a)};static ɵprov=$$1({token:a,factory:a.ɵfac,providedIn:`root`})};var z7=(a,l)=>l.id;function u7(a,l){if(a&1&&(ni(0,`option`,18),PE(1),QE(2,`whoKeyString`),hc()),a&2){let c=l.$implicit;hp(`ngValue`,c),Ky(),kp(``,c.alias,`: `,XE(2,3,c.mfk))}}function d7(a,l){if(a&1){let c=sE();ni(0,`div`,6)(1,`label`,15),PE(2,` Please select one of your saved favorite MFKs or enter a new MFK below `),hc(),ni(3,`select`,16),jD(),Pp(`ngModelChange`,function(i){Bu(c);let r=aE(2);return HE(r.selectedMfk,i)||(r.selectedMfk=i),Hu(i)}),vp(`ngModelChange`,function(i){Bu(c);let r=aE(2);return Hu(r.onMfkSelected(i.mfk))}),ni(4,`option`,17),PE(5,`Select a favorite MFK`),hc(),eE(6,u7,3,5,`option`,18,z7),hc()()}if(a&2){let c=aE(2);Ky(3),Lp(`ngModel`,c.selectedMfk),BD(),Ky(),hp(`ngValue`,null),Ky(2),tE(c.favoriteMfks)}}function p7(a,l){a&1&&(ni(0,`p`),PE(1,`Please enter an MFK below:`),hc())}function M7(a,l){if(a&1){let c=sE();ni(0,`div`,9)(1,`div`,19),gp(2,`fa-icon`,20),ni(3,`span`,21),PE(4,` You can save this MFK as a favorite MFK for future usage. `),hc()(),ni(5,`div`,22)(6,`div`,23)(7,`label`,24),PE(8,` Please provide an Alias for this MFK if you want to save it as a favorite (otherwise, leave it as empty): `),hc(),ni(9,`input`,25),jD(),Pp(`ngModelChange`,function(i){Bu(c);let r=aE(2);return HE(r.alias,i)||(r.alias=i),Hu(i)}),hc()()()()}if(a&2){let c=aE(2);Ky(2),hp(`icon`,c.faLightbulb),Ky(7),Lp(`ngModel`,c.alias),BD()}}function v7(a,l){if(a&1&&(ni(0,`li`),PE(1),hc()),a&2){let c=l.$implicit;Ky(),Rp(c)}}function L7(a,l){a&1&&(PE(0,` Adding `),gp(1,`loading-bar`))}function g7(a,l){a&1&&PE(0,` Save this MFK as a favorite and use it `)}function h7(a,l){a&1&&PE(0,` Use this MFK `)}function C7(a,l){if(a&1&&Qv(0,g7,1,0)(1,h7,1,0),a&2){let c=aE(2);Xv(c.alias?0:1)}}function b7(a,l){if(a&1){let c=sE();ni(0,`div`,2)(1,`h4`,3),PE(2),hc(),ni(3,`button`,4),vp(`click`,function(){let i=Bu(c).$implicit;return Hu(i.dismiss())}),hc()(),ni(4,`div`,5),Qv(5,d7,8,2,`div`,6)(6,p7,2,0,`p`),ni(7,`div`,7)(8,`uiowa-mfk-input`,8),Pp(`mfkChange`,function(i){Bu(c);let r=aE();return HE(r.mfk,i)||(r.mfk=i),Hu(i)}),vp(`mfkChange`,function(){Bu(c);let i=aE();return Hu(i.updateFavoriteState())}),hc()(),Qv(9,M7,10,2,`div`,9),ni(10,`div`,10)(11,`ul`,11),eE(12,v7,2,1,`li`,null,Jv),hc()()(),ni(14,`div`,12)(15,`button`,13),vp(`click`,function(){let i=Bu(c).$implicit;return Hu(i.close())}),PE(16,`Cancel`),hc(),ni(17,`button`,14),vp(`click`,function(){Bu(c);let i=aE();return Hu(i.save())}),Qv(18,L7,2,0)(19,C7,2,1),hc()()}if(a&2){let c=aE();Ky(2),Rp(c.btnText()),Ky(3),Xv(c.favoriteMfks.length?5:6),Ky(3),Lp(`mfk`,c.mfk),hp(`options`,c.options),Ky(),Xv(c.showAdd?9:-1),Ky(3),tE(c.errorMessages),Ky(5),hp(`disabled`,c.busy()),Ky(),Xv(c.busy()?18:19)}}var q2=class a{svc=v$1(W2);modalService=v$1(nt);btnText=aF(`Add an MFK`);mfkAdded=sF();faLightbulb=p0;favoriteMfks=[];selectedMfk=null;mfk=Xe();options=[new y$1(l.IACT,`6218`,!0)];busy=bo(!1);modalRef;errorMessages=[];showAdd=!1;alias=``;onMfkSelected(l){this.alias=``,this.mfk=l,this.showAdd=!1,this.errorMessages=[]}updateFavoriteState(){this.errorMessages=[];let l=this.favoriteMfks.find(c=>E(c.mfk,this.mfk));this.showAdd=!l&&si(this.mfk).length===0,l?.id!==this.selectedMfk?.id&&(this.selectedMfk=l??null)}open(l){this.svc.getMyFavoriteMfks().subscribe(c=>{this.favoriteMfks=c,this.mfk=Xe(),this.selectedMfk=null,this.showAdd=!1,this.alias=``,this.errorMessages=[],this.modalRef=this.modalService.open(l,{ariaLabelledBy:`modal-title`,size:`lg`,backdrop:`static`})})}add(){this.busy.set(!0),this.svc.validateMfk(this.mfk).pipe(tg(()=>this.busy.set(!1))).subscribe(l=>{l.valid?(this.mfkAdded.emit(this.mfk),this.modalRef?.close()):this.errorMessages.push(l.statusMessage)})}save(){this.errorMessages=si(this.mfk),!this.errorMessages.length&&(this.alias?(this.busy.set(!0),this.svc.addFavoriteMfk(this.alias,this.mfk).pipe(tg(()=>this.busy.set(!1))).subscribe({next:l=>{this.favoriteMfks=[...this.favoriteMfks,l],alert(`New Favorite MFK added.`),this.mfkAdded.emit(this.mfk),this.modalRef?.close()},error:l=>{this.errorMessages.push(l.error||l.message||`Failed adding a new Favorite MFK.`)}})):this.add())}static ɵfac=function(c){return new(c||a)};static ɵcmp=xv({type:a,selectors:[[`app-favorite-mfk-input`]],inputs:{btnText:[1,`btnText`]},outputs:{mfkAdded:`mfkAdded`},decls:4,vars:1,consts:[[`addNewModal`,``],[`type`,`button`,1,`btn`,`btn-link`,`text-nowrap`,`p-0`,3,`click`],[1,`modal-header`],[`id`,`modal-title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[1,`modal-body`,`p-3`],[1,`mb-3`],[1,`ms-3`],[3,`mfkChange`,`mfk`,`options`],[1,`m-3`,`p-2`,`border`],[1,`mt-3`,`mb-5`],[1,`text-danger`],[1,`modal-footer`,`py-2`],[`type`,`button`,1,`btn`,`btn-outline-dark`,`me-2`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`for`,`favorite-select`,1,`fw-bold`,`mb-2`],[`id`,`favorite-select`,1,`form-select`,`w-auto`,`ms-3`,3,`ngModelChange`,`ngModel`],[`disabled`,``,3,`ngValue`],[3,`ngValue`],[1,``],[`aria-hidden`,`true`,1,`text-warning`,3,`icon`],[1,`fst-italic`],[1,`p-3`],[1,`mb-2`],[`for`,`alias`,1,`fw-bold`,`mb-1`],[`type`,`text`,`id`,`alias`,`maxlength`,`50`,1,`form-control`,2,`max-width`,`300px`,3,`ngModelChange`,`ngModel`]],template:function(c,e){if(c&1){let i=sE();ni(0,`button`,1),vp(`click`,function(){Bu(i);let n=gE(3);return Hu(e.open(n))}),PE(1),hc(),up(2,b7,20,7,`ng-template`,null,0,eI)}c&2&&(Ky(),yc(` `,e.btnText(),`
`))},dependencies:[d0,u0,an,Ri,Ti,Ve,rn,Jt,$n,Ke,cn,M0,p],encapsulation:2})};function x7(a,l){a&1&&(ni(0,`p`,1),PE(1,`Selected MFK: `),gp(2,`uiowa-mfk-string`,2),hc()),a&2&&(Ky(2),hp(`mfk`,l))}var v0=class a{mfk=bo(void 0);static ɵfac=function(c){return new(c||a)};static ɵcmp=xv({type:a,selectors:[[`app-add-mfk`]],decls:6,vars:1,consts:[[3,`mfkAdded`],[`id`,`added-mfk`,1,`mt-3`],[3,`mfk`]],template:function(c,e){if(c&1&&(ni(0,`h2`),PE(1,`Add an MFK`),hc(),ni(2,`p`),PE(3,`Favorites are stored only while this demo is open. Validation checks the MFK format only.`),hc(),ni(4,`app-favorite-mfk-input`,0),vp(`mfkAdded`,function(r){return e.mfk.set(r)}),hc(),Qv(5,x7,3,1,`p`,1)),c&2){let i;Ky(5),Xv((i=e.mfk())?5:-1,i)}},dependencies:[q2,x],encapsulation:2})};export{v0 as AddMfk};