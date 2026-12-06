(()=>{var Xt=(e,t,r=[])=>{let o=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(s=>{o.setAttribute(s,String(t[s]))}),r.length&&r.forEach(s=>{let l=Xt(...s);o.appendChild(l)}),o},Jt=([e,t,r])=>Xt(e,t,r);var Nr=e=>Array.from(e.attributes).reduce((t,r)=>(t[r.name]=r.value,t),{}),zr=e=>typeof e=="string"?e:!e||!e.class?"":e.class&&typeof e.class=="string"?e.class.split(" "):e.class&&Array.isArray(e.class)?e.class:"",Ur=e=>e.flatMap(zr).map(r=>r.trim()).filter(Boolean).filter((r,o,s)=>s.indexOf(r)===o).join(" "),Hr=e=>e.replace(/(\w)(\w*)(_|-|\s*)/g,(t,r,o)=>r.toUpperCase()+o.toLowerCase()),Ye=(e,{nameAttr:t,icons:r,attrs:o})=>{let s=e.getAttribute(t);if(s==null)return;let l=Hr(s),f=r[l];if(!f)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let n=Nr(e),[u,i,m]=f,x={...i,"data-lucide":s,...o,...n},d=Ur(["lucide",`lucide-${s}`,n,o]);d&&Object.assign(x,{class:d});let h=Jt([u,x,m]);return e.parentNode?.replaceChild(h,e)};var c={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Ze=["svg",c,[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]]];var _e=["svg",c,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var et=["svg",c,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var tt=["svg",c,[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]]];var rt=["svg",c,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var ot=["svg",c,[["path",{d:"M20 6 9 17l-5-5"}]]];var at=["svg",c,[["path",{d:"m15 18-6-6 6-6"}]]];var st=["svg",c,[["path",{d:"m9 18 6-6-6-6"}]]];var Fe=["svg",c,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m9 12 2 2 4-4"}]]];var ft=["svg",c,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var De=["svg",c,[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]]];var lt=["svg",c,[["circle",{cx:"12",cy:"16",r:"1"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3"}]]];var nt=["svg",c,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var it=["svg",c,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];var ut=["svg",c,[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]]];var dt=["svg",c,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var pt=["svg",c,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];var mt=["svg",c,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];var ct=["svg",c,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];var xt=["svg",c,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var Qt=({icons:e={},nameAttr:t="data-lucide",attrs:r={}}={})=>{if(!Object.values(e).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");let o=document.querySelectorAll(`[${t}]`);if(Array.from(o).forEach(s=>Ye(s,{nameAttr:t,icons:e,attrs:r})),t==="data-lucide"){let s=document.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(l=>Ye(l,{nameAttr:"icon-name",icons:e,attrs:r})))}};var v=[{id:1,width:6,height:5,player:[1,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[0,2],[5,2],[0,3],[5,3],[0,4],[1,4],[2,4],[3,4],[4,4],[5,4]],boxes:[[3,2],[3,3]],goals:[[4,2],[2,3]],trees:[],xsb:`########
########
##@   ##
##  $.##
## .$ ##
########
########`},{id:2,width:6,height:6,player:[1,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[4,1],[0,1],[5,1],[0,2],[5,2],[0,3],[3,3],[5,3],[0,4],[5,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5]],boxes:[[2,2],[3,2]],goals:[[1,2],[3,2]],trees:[],xsb:`########
###### #
##@  ###
##.$* ##
##  # ##
##    ##
########
########`},{id:3,width:7,height:6,player:[1,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,1],[0,1],[5,1],[0,2],[6,2],[0,3],[2,3],[6,3],[0,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5]],boxes:[[2,2],[3,2]],goals:[[3,3],[5,3]],trees:[],xsb:`#########
####### #
##@   ###
## $$  ##
## #. .##
##     ##
#########
#########`},{id:4,width:8,height:8,player:[4,6],walls:[[2,0],[3,0],[4,0],[1,1],[4,1],[5,1],[6,1],[7,1],[1,2],[7,2],[0,3],[4,3],[6,3],[0,4],[6,4],[0,5],[7,5],[1,6],[6,6],[2,7],[3,7],[4,7],[5,7],[6,7]],boxes:[[5,3],[2,4],[3,5],[4,5]],goals:[[2,1],[3,1],[4,2],[5,4]],trees:[],xsb:`##########
#  ###   #
# #..#####
# #  .  ##
##   #$# #
## $  .# #
##  $$  ##
# #  @ # #
#  ##### #
##########`},{id:5,width:8,height:8,player:[4,6],walls:[[2,0],[3,0],[4,0],[1,1],[4,1],[5,1],[6,1],[7,1],[1,2],[7,2],[0,3],[4,3],[7,3],[0,4],[3,4],[7,4],[0,5],[7,5],[0,6],[6,6],[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],boxes:[[5,3],[2,4],[3,5],[4,5]],goals:[[2,1],[3,1],[5,4],[1,6]],trees:[],xsb:`##########
#  ###   #
# #..#####
# #     ##
##   #$ ##
## $# . ##
##  $$  ##
##.  @ # #
# ###### #
##########`},{id:6,width:10,height:8,player:[8,1],walls:[[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[2,1],[3,1],[6,1],[9,1],[2,2],[6,2],[9,2],[2,3],[9,3],[2,4],[5,4],[6,4],[9,4],[0,5],[1,5],[2,5],[6,5],[8,5],[9,5],[0,6],[8,6],[0,7],[1,7],[2,7],[3,7],[4,7],[5,7],[6,7],[7,7],[8,7]],boxes:[[3,3],[5,3],[7,3],[4,4],[4,5]],goals:[[1,6],[2,6],[3,6],[4,6],[5,6]],trees:[],xsb:`############
#   ########
#  ##  # @##
#  #   #  ##
#  #$ $ $ ##
#  # $##  ##
#### $ # ###
##.....  # #
########## #
############`},{id:7,width:9,height:7,player:[4,5],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[0,1],[7,1],[0,2],[5,2],[7,2],[8,2],[0,3],[4,3],[8,3],[0,4],[1,4],[8,4],[1,5],[8,5],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6]],boxes:[[3,2],[2,3],[6,3],[2,4],[4,4],[6,4]],goals:[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1]],trees:[],xsb:`###########
######### #
##......# #
##  $ # ###
## $ # $ ##
###$ $ $ ##
# #  @   ##
# #########
###########`},{id:8,width:7,height:7,player:[2,1],walls:[[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[1,1],[5,1],[6,1],[0,2],[3,2],[6,2],[0,3],[6,3],[0,4],[6,4],[0,5],[1,5],[5,5],[6,5],[1,6],[2,6],[3,6],[4,6],[5,6]],boxes:[[2,3],[4,3],[3,3]],goals:[[3,3],[3,4],[3,5]],trees:[],xsb:`#########
# ##### #
###@  ###
##  #  ##
## $*$ ##
##  .  ##
### . ###
# ##### #
#########`},{id:9,width:8,height:6,player:[5,3],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[6,1],[7,1],[0,2],[7,2],[0,3],[7,3],[0,4],[3,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[2,3],[3,3],[4,3]],goals:[[4,2],[5,2],[5,4]],trees:[],xsb:`##########
#######  #
##    ####
##   .. ##
## $$$@ ##
##  # . ##
##########
##########`},{id:10,width:8,height:7,player:[6,4],walls:[[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[1,1],[5,1],[6,1],[7,1],[0,2],[3,2],[7,2],[0,3],[3,3],[5,3],[7,3],[0,4],[7,4],[0,5],[5,5],[6,5],[7,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6]],boxes:[[2,4],[5,2],[5,4]],goals:[[2,1],[2,4],[6,4]],trees:[],xsb:`##########
# #####  #
###.  ####
##  # $ ##
##  # # ##
## *  $+##
##    ####
#######  #
##########`},{id:11,width:7,height:6,player:[1,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[6,1],[0,2],[3,2],[6,2],[6,3],[0,3],[0,4],[5,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5]],boxes:[[2,1],[2,2],[2,3]],goals:[[2,1],[4,3],[1,4]],trees:[],xsb:`#########
####### #
##@*  ###
## $#  ##
## $ . ##
##.   ###
####### #
#########`},{id:12,width:8,height:6,player:[5,4],walls:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[1,1],[6,1],[7,1],[0,2],[7,2],[0,3],[2,3],[7,3],[0,4],[4,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[4,3],[5,3],[6,3]],goals:[[2,2],[3,2],[6,4]],trees:[],xsb:`##########
# ###### #
###    ###
## ..   ##
## # $$$##
##   #@.##
##########
##########`},{id:13,width:7,height:6,player:[2,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[6,1],[0,2],[6,2],[0,3],[4,3],[6,3],[0,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5]],boxes:[[3,1],[1,2],[4,2]],goals:[[1,1],[3,1],[3,4]],trees:[],xsb:`#########
####### #
##.@* ###
##$  $ ##
##   # ##
##  .  ##
#########
#########`},{id:14,width:7,height:7,player:[1,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[0,2],[2,2],[5,2],[6,2],[0,3],[2,3],[6,3],[0,4],[4,4],[6,4],[0,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[3,2],[3,4],[3,5]],goals:[[4,1],[3,1],[3,5]],trees:[],xsb:`#########
####### #
##@ ..# #
## #$ ###
## #   ##
##  $# ##
##  *  ##
#########
#########`},{id:15,width:7,height:7,player:[1,5],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[4,1],[0,2],[2,2],[5,2],[4,2],[6,2],[0,3],[6,3],[0,4],[3,4],[6,4],[0,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[1,3],[3,3],[4,4]],goals:[[2,3],[1,3],[5,5]],trees:[],xsb:`#########
######  #
##   #  #
## # ####
##*.$  ##
##  #$ ##
##@   .##
#########
#########`},{id:16,width:7,height:6,player:[5,1],walls:[[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[1,1],[2,1],[6,1],[0,2],[4,2],[6,2],[0,3],[6,3],[0,4],[5,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5]],boxes:[[3,2],[4,3],[2,4]],goals:[[1,2],[3,2],[3,4]],trees:[],xsb:`#########
#  ######
####  @##
##. *# ##
##   $ ##
## $. ###
####### #
#########`},{id:17,width:8,height:6,player:[1,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[6,1],[0,2],[7,2],[6,2],[0,3],[2,3],[7,3],[0,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[3,2],[4,2],[3,3]],goals:[[2,2],[4,2],[4,3]],trees:[],xsb:`##########
#######  #
##@   ## #
## .$* ###
## #$.  ##
##      ##
##########
##########`},{id:18,width:7,height:7,player:[5,5],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[2,2],[0,2],[5,2],[6,2],[0,3],[6,3],[0,4],[6,4],[0,5],[3,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[2,4],[4,4],[3,4]],goals:[[3,1],[3,2],[3,3]],trees:[],xsb:`#########
####### #
##  . # #
## #. ###
##  .  ##
## $$$ ##
##  # @##
#########
#########`},{id:19,width:7,height:6,player:[5,4],walls:[[0,0],[1,0],[2,0],[3,0],[0,1],[3,1],[4,1],[5,1],[6,1],[6,2],[0,2],[0,3],[4,3],[6,3],[0,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5]],boxes:[[4,2],[3,3],[4,4]],goals:[[4,2],[5,2],[3,4]],trees:[],xsb:`#########
#####   #
##  #####
##   *.##
##  $# ##
##  .$@##
#########
#########`},{id:20,width:8,height:6,player:[3,3],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[6,1],[7,1],[0,2],[4,2],[7,2],[0,3],[2,3],[7,3],[0,4],[4,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[2,2],[3,2],[4,3]],goals:[[3,1],[5,2],[3,4]],trees:[],xsb:`##########
######## #
##  .  ###
## $$#. ##
## #@$  ##
##  .#  ##
##########
##########`},{id:21,width:7,height:7,player:[1,1],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[6,1],[5,1],[0,2],[6,2],[0,3],[1,3],[6,3],[0,4],[4,4],[6,4],[0,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[2,2],[3,2],[4,2]],goals:[[3,3],[5,3],[4,3]],trees:[],xsb:`#########
####### #
##@   ###
## $$$ ##
### ...##
##   # ##
##     ##
#########
#########`},{id:22,width:7,height:7,player:[4,3],walls:[[0,0],[1,0],[2,0],[3,0],[0,1],[3,1],[4,1],[0,2],[4,2],[5,2],[0,3],[5,3],[6,3],[0,4],[3,4],[6,4],[0,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[1,3],[3,3],[4,4]],goals:[[1,4],[3,5],[5,5]],trees:[],xsb:`#########
#####   #
##  ##  #
##   ## #
##$ $@###
##. #$ ##
##  . .##
#########
#########`},{id:23,width:6,height:6,player:[4,2],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[0,2],[5,2],[0,3],[5,3],[3,3],[0,4],[5,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5]],boxes:[[1,2],[3,2],[2,2]],goals:[[4,1],[1,3],[3,4]],trees:[],xsb:`########
########
##   .##
##$$$@##
##. # ##
##  . ##
########
########`},{id:24,width:8,height:6,player:[1,4],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[6,1],[7,1],[0,2],[2,2],[4,2],[7,2],[0,3],[7,3],[0,4],[4,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[5,2],[3,3],[4,3]],goals:[[1,3],[4,3],[6,4]],trees:[],xsb:`##########
######## #
##     ###
## # #$ ##
##. $*  ##
##@  # .##
##########
##########`},{id:25,width:11,height:9,player:[8,7],walls:[[1,0],[3,0],[2,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[1,1],[4,1],[5,1],[9,1],[1,2],[9,2],[1,3],[4,3],[5,3],[6,3],[9,3],[1,4],[3,4],[7,4],[9,4],[0,5],[1,5],[3,5],[7,5],[9,5],[10,5],[0,6],[10,6],[0,7],[6,7],[10,7],[0,8],[10,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8]],boxes:[[5,2],[2,3],[8,3],[2,6],[5,6],[8,6]],goals:[[4,4],[5,4],[6,4],[4,5],[5,5],[6,5]],trees:[],xsb:`#############
# ######### #
# #  ##   # #
# #   $   # #
# #$ ### $# #
# # #...# # #
### #...# ###
## $  $  $ ##
##     # @ ##
#############
#############`},{id:26,width:7,height:6,player:[1,2],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[5,1],[6,1],[0,2],[3,2],[6,2],[0,3],[6,3],[0,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5]],boxes:[[4,2],[4,3],[3,4]],goals:[[4,2],[4,4],[5,4]],trees:[],xsb:`#########
####### #
##    ###
##@ #* ##
##   $ ##
##  $..##
#########
#########`},{id:27,width:8,height:6,player:[2,4],walls:[[3,0],[4,0],[5,0],[6,0],[7,0],[0,1],[1,1],[2,1],[3,1],[7,1],[0,2],[7,2],[0,3],[7,3],[0,4],[5,4],[6,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5]],boxes:[[3,2],[4,3],[5,3]],goals:[[5,1],[4,3],[5,3]],trees:[],xsb:`##########
#   ######
##### . ##
##  $   ##
##   ** ##
## @  ####
#######  #
##########`},{id:28,width:8,height:6,player:[6,2],walls:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[1,1],[6,1],[7,1],[0,2],[7,2],[0,3],[7,3],[2,3],[0,4],[4,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[4,2],[5,2],[5,3]],goals:[[5,1],[4,3],[3,3]],trees:[],xsb:`##########
# ###### #
###   .###
##   $$@##
## #..$ ##
##   #  ##
##########
##########`},{id:29,width:8,height:7,player:[5,4],walls:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,0],[0,1],[6,1],[0,2],[4,2],[7,2],[6,2],[7,3],[2,3],[0,3],[4,4],[7,4],[0,4],[0,5],[4,5],[7,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6]],boxes:[[2,2],[3,3],[5,3]],goals:[[3,1],[1,3],[3,4]],trees:[],xsb:`##########
######## #
##  .  # #
## $ # ###
##.#$ $ ##
##  .#@ ##
##   #  ##
##########
##########`},{id:30,width:7,height:7,player:[5,5],walls:[[1,0],[2,0],[3,0],[4,0],[0,1],[6,1],[4,1],[5,1],[6,2],[0,2],[2,2],[0,3],[6,3],[0,4],[3,4],[6,4],[4,4],[0,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[4,2],[3,3],[2,5]],goals:[[1,1],[3,3],[2,5]],trees:[],xsb:`#########
# ####  #
##.  ####
## # $ ##
##  *  ##
##  ## ##
## *  @##
#########
#########`},{id:31,width:8,height:6,player:[3,2],walls:[[1,0],[2,0],[3,0],[4,0],[0,0],[6,0],[5,0],[0,1],[6,1],[7,1],[0,2],[2,2],[4,2],[7,2],[0,3],[7,3],[4,4],[0,4],[7,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[4,3],[3,3],[2,3]],goals:[[1,3],[5,3],[5,4]],trees:[],xsb:`##########
######## #
##     ###
## #@#  ##
##.$$$. ##
##   #. ##
##########
##########`},{id:32,width:7,height:6,player:[1,1],walls:[[1,0],[2,0],[3,0],[0,0],[0,1],[6,1],[5,1],[3,1],[4,1],[6,2],[0,2],[0,3],[4,3],[6,3],[0,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5]],boxes:[[1,2],[2,2],[2,3]],goals:[[2,1],[1,3],[3,4]],trees:[],xsb:`#########
#####   #
##@.#####
##$$   ##
##.$ # ##
##  .  ##
#########
#########`},{id:33,width:7,height:7,player:[4,5],walls:[[1,0],[2,0],[3,0],[0,0],[4,0],[0,1],[4,1],[0,2],[2,2],[4,2],[5,2],[6,2],[0,3],[6,3],[0,4],[6,4],[4,4],[0,5],[6,5],[3,6],[4,6],[5,6],[6,6],[0,6],[1,6],[2,6]],boxes:[[3,3],[4,3],[3,5]],goals:[[1,3],[1,4],[3,5]],trees:[],xsb:`#########
######  #
##   #  #
## # ####
##. $$ ##
##.  # ##
##  *@ ##
#########
#########`},{id:34,width:8,height:6,player:[5,4],walls:[[1,0],[2,0],[3,0],[5,0],[4,0],[6,0],[1,1],[0,1],[6,1],[7,1],[0,2],[7,2],[0,3],[2,3],[4,3],[7,3],[0,4],[7,4],[6,4],[3,5],[4,5],[5,5],[6,5],[0,5],[1,5],[2,5]],boxes:[[3,2],[4,2],[5,2]],goals:[[2,1],[6,2],[1,4]],trees:[],xsb:`##########
# ###### #
###.   ###
##  $$$.##
## # #  ##
##.   @###
######## #
##########`},{id:35,width:7,height:6,player:[1,4],walls:[[1,0],[2,0],[3,0],[5,0],[4,0],[0,1],[1,1],[5,1],[6,1],[0,2],[6,2],[0,3],[2,3],[6,3],[0,4],[5,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5]],boxes:[[3,2],[4,2],[2,2]],goals:[[2,1],[1,2],[5,3]],trees:[],xsb:`#########
# ##### #
###.  ###
##.$$$ ##
## #  .##
##@   ###
####### #
#########`},{id:36,width:7,height:7,player:[5,5],walls:[[1,0],[2,0],[3,0],[5,0],[4,0],[0,0],[6,0],[5,1],[6,1],[0,1],[4,1],[0,2],[5,2],[6,2],[6,3],[0,3],[2,3],[6,4],[0,4],[4,4],[0,5],[1,5],[6,5],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[4,3],[2,4],[3,4]],goals:[[1,2],[3,3],[3,5]],trees:[],xsb:`#########
#########
##   ####
##.   ###
## #.$ ##
## $$# ##
### . @##
# #######
#########`},{id:37,width:7,height:7,player:[5,5],walls:[[1,0],[2,0],[3,0],[5,0],[4,0],[1,1],[5,1],[0,2],[1,2],[3,2],[5,2],[0,3],[5,3],[6,3],[6,4],[0,4],[2,4],[6,5],[0,5],[2,6],[0,6],[1,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[3,3],[4,4],[3,5]],goals:[[4,1],[4,2],[3,5]],trees:[],xsb:`#########
# ##### #
# #  .# #
### #.# #
##  $ ###
## # $ ##
##  * @##
#########
#########`},{id:38,width:7,height:7,player:[2,5],walls:[[1,0],[2,0],[3,0],[0,0],[4,0],[0,1],[5,1],[4,1],[0,2],[2,2],[5,2],[6,2],[0,3],[6,3],[6,4],[0,4],[3,4],[6,5],[0,5],[2,6],[0,6],[1,6],[3,6],[4,6],[5,6],[6,6]],boxes:[[3,2],[3,3],[3,5],[2,4]],goals:[[1,3],[3,3],[3,5],[1,5]],trees:[],xsb:`#########
######  #
##   ## #
## #$ ###
##. *  ##
## $#  ##
##.@*  ##
#########
#########`},{id:39,width:8,height:7,player:[2,1],walls:[[1,0],[2,0],[3,0],[4,0],[1,1],[4,1],[5,1],[6,1],[7,1],[0,2],[1,2],[7,2],[0,3],[5,3],[7,3],[0,4],[2,4],[7,4],[0,5],[4,5],[5,5],[6,5],[7,5],[0,6],[1,6],[2,6],[3,6],[4,6]],boxes:[[3,3],[2,2],[3,2]],goals:[[4,4],[5,4],[6,4]],trees:[],xsb:`##########
# ####   #
# #@ #####
###$$   ##
##  $ # ##
## # ...##
##   #####
######   #
##########`},{id:40,width:8,height:6,player:[1,1],walls:[[1,0],[2,0],[3,0],[4,0],[0,0],[6,0],[5,0],[6,1],[7,1],[5,1],[0,1],[7,2],[0,2],[2,2],[7,3],[0,3],[5,3],[7,4],[0,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[3,1],[2,3],[3,3]],goals:[[3,1],[1,3],[4,3]],trees:[],xsb:`##########
######## #
##@ * ####
## #    ##
##.$$.# ##
##      ##
##########
##########`},{id:41,width:8,height:7,player:[1,2],walls:[[1,0],[2,0],[3,0],[4,0],[0,0],[6,0],[5,0],[6,1],[7,1],[0,1],[0,2],[7,2],[4,2],[2,3],[7,3],[0,3],[4,4],[7,4],[0,4],[0,5],[4,5],[7,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6]],boxes:[[2,2],[3,3],[4,3]],goals:[[3,1],[4,1],[1,5]],trees:[],xsb:`##########
######## #
##  .. ###
##@$ #  ##
## #$$  ##
##   #  ##
##.  #  ##
##########
##########`},{id:42,width:8,height:7,player:[5,1],walls:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[6,1],[7,1],[0,2],[1,2],[7,2],[0,3],[7,3],[7,4],[0,4],[4,4],[2,4],[0,5],[5,5],[4,5],[7,5],[6,5],[1,6],[2,6],[3,6],[4,6],[0,6]],boxes:[[4,1],[3,2],[5,2],[4,2]],goals:[[3,1],[3,2],[2,3],[3,5]],trees:[],xsb:`##########
# ###### #
##  .$@###
### *$$ ##
## .    ##
## # #  ##
##  .#####
######   #
##########`},{id:43,width:8,height:6,player:[1,3],walls:[[1,0],[2,0],[3,0],[4,0],[0,0],[0,1],[4,1],[6,1],[7,1],[5,1],[0,2],[7,2],[0,3],[7,3],[3,3],[0,4],[7,4],[1,5],[0,5],[2,5],[4,5],[3,5],[6,5],[5,5],[7,5]],boxes:[[1,2],[2,2],[2,3]],goals:[[1,1],[3,1],[2,4]],trees:[],xsb:`##########
######   #
##. .#####
##$$    ##
##@$#   ##
## .    ##
##########
##########`},{id:44,width:8,height:6,player:[1,1],walls:[[1,0],[2,0],[3,0],[4,0],[0,0],[5,0],[0,1],[6,1],[5,1],[7,1],[0,2],[3,2],[7,2],[7,3],[0,3],[4,4],[7,4],[0,4],[0,5],[2,5],[4,5],[3,5],[6,5],[5,5],[7,5],[1,5]],boxes:[[2,3],[4,2],[4,3]],goals:[[2,3],[3,3],[2,4]],trees:[],xsb:`##########
#######  #
##@   ####
##  #$  ##
## *.$  ##
## . #  ##
##########
##########`},{id:45,width:7,height:6,player:[5,3],walls:[[1,0],[2,0],[3,0],[4,0],[0,0],[5,0],[0,1],[6,1],[5,1],[6,2],[0,2],[6,3],[4,3],[0,3],[0,4],[6,4],[1,5],[0,5],[2,5],[4,5],[3,5],[6,5],[5,5]],boxes:[[3,1],[4,2],[4,4],[1,3]],goals:[[2,1],[5,2],[1,4],[3,4]],trees:[],xsb:`#########
####### #
## .$ ###
##   $.##
##$  #@##
##. .$ ##
#########
#########`},{id:46,width:7,height:7,player:[5,1],walls:[[3,0],[4,0],[5,0],[6,0],[1,1],[2,1],[3,1],[6,1],[0,2],[1,2],[6,2],[0,3],[5,3],[6,3],[0,4],[2,4],[5,4],[0,5],[5,5],[0,6],[1,6],[3,6],[2,6],[5,6],[4,6]],boxes:[[3,2],[4,2],[3,3],[2,5]],goals:[[2,2],[5,2],[4,4],[4,5]],trees:[],xsb:`#########
#   #####
# ### @##
###.$$.##
##  $ ###
## # .# #
## $ .# #
####### #
#########`},{id:47,width:7,height:6,player:[4,1],walls:[[3,0],[4,0],[5,0],[2,0],[1,1],[2,1],[0,1],[6,1],[5,1],[0,2],[6,2],[0,3],[2,3],[6,3],[0,4],[6,4],[6,5],[0,5],[1,5],[3,5],[2,5],[5,5],[4,5]],boxes:[[4,2],[3,2],[3,3]],goals:[[3,1],[5,4],[1,4]],trees:[],xsb:`#########
#  #### #
####.@###
##  $$ ##
## #$  ##
##.   .##
#########
#########`},{id:48,width:8,height:6,player:[1,3],walls:[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[4,1],[5,1],[6,1],[7,1],[7,2],[0,2],[0,3],[3,3],[5,3],[7,3],[7,4],[0,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5]],boxes:[[2,2],[2,3],[4,2]],goals:[[3,1],[2,2],[4,4]],trees:[],xsb:`##########
######   #
##  .#####
## * $  ##
##@$# # ##
##   .  ##
##########
##########`},{id:49,width:7,height:7,player:[1,5],walls:[[1,0],[2,0],[3,0],[4,0],[1,1],[6,1],[4,1],[5,1],[0,2],[1,2],[6,2],[0,3],[6,3],[0,4],[2,4],[6,4],[0,5],[4,5],[5,5],[6,5],[2,6],[3,6],[4,6],[0,6],[1,6]],boxes:[[4,2],[2,3],[3,3]],goals:[[3,2],[3,4],[5,4]],trees:[],xsb:`#########
# ####  #
# #  ####
### .$ ##
## $$  ##
## #. .##
##@  ####
######  #
#########`},{id:50,width:7,height:6,player:[1,1],walls:[[1,0],[2,0],[3,0],[4,0],[0,0],[5,0],[0,1],[5,1],[6,1],[0,2],[6,2],[0,3],[6,3],[4,3],[0,4],[6,4],[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5]],boxes:[[2,1],[1,2],[2,2],[3,2]],goals:[[2,1],[1,3],[4,4],[5,4]],trees:[],xsb:`#########
####### #
##@*  ###
##$$$  ##
##.  # ##
##   ..##
#########
#########`}];var $={playerUp:"./assets/playerUp.png",playerDown:"./assets/playerDown.png",playerLeft:"./assets/playerLeft.png",playerRight:"./assets/playerRight.png",floor:"./assets/floor.png",wall:"./assets/wall.png",box:"./assets/box.png",boxGoal:"./assets/boxGoal.png",goal:"./assets/goal.png",tree:"./assets/tree.png",catalogExit:"./assets/catalogExit.mp3",push:"./assets/push.wav",win:"./assets/win.mp3",menu:"./assets/menu.mp3",catalogMusic:"./assets/catalogMusic.mp3",extraMusic:"./assets/extraMusic.mp3",gameMusic:"./assets/gameMusic.mp3",gameStart:"./assets/gameStart.mp3"};var Ee=class extends TypeError{constructor(t){super(`Invalid Sokoban level: ${t.map(r=>r.message).join("; ")}`),this.name="SokobanLevelValidationError",this.issues=Object.freeze([...t])}};function ht(e){if(typeof e!="object"||e===null||Array.isArray(e))return null;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null?e:null}function k(e,t,r){return Object.freeze({code:e,path:t,message:r})}function I(e){return Number.isSafeInteger(e)&&!Object.is(e,-0)}function gt(e,t,r,o,s){if(!Array.isArray(e))return s.push(k(r,t,`${t} must be a dense array of cell keys.`)),null;let l=[],f=new Set;for(let n=0;n<e.length;n++){let u=`${t}[${n}]`;if(!(n in e)){s.push(k(r,u,`${u} must not be sparse.`));continue}let i=e[n];if(!I(i)||i<0||o!==null&&i>=o){s.push(k("invalid-cell-key",u,`${u} must be inside the board.`));continue}if(f.has(i)){s.push(k("duplicate-cell-key",u,`${u} duplicates cell key ${i}.`));continue}f.add(i),l.push(i)}return l.sort((n,u)=>n-u),l}function Yt(e,t){for(let r of e)if(t.has(r))return r;return null}function jr(e,t,r){let o=r%e,s=Math.floor(r/e);return o===0||s===0||o===e-1||s===t-1}function Gr(e,t){return Object.freeze({board:Object.freeze({width:e.width,height:e.height,walls:Object.freeze([...e.walls]),goals:Object.freeze([...e.goals])}),state:Object.freeze({player:t.player,boxes:Object.freeze([...t.boxes])})})}function Te(e){let t=[],r=ht(e);if(!r)return Object.freeze({ok:!1,issues:Object.freeze([k("invalid-level","$","Level must be a plain object.")])});let o=ht(r.board),s=ht(r.state);if(o||t.push(k("invalid-board","$.board","$.board must be a plain object.")),s||t.push(k("invalid-state","$.state","$.state must be a plain object.")),!o||!s)return Object.freeze({ok:!1,issues:Object.freeze(t)});let l=o.width,f=o.height;(!I(l)||l<=0)&&t.push(k("invalid-width","$.board.width","Width must be a positive safe integer.")),(!I(f)||f<=0)&&t.push(k("invalid-height","$.board.height","Height must be a positive safe integer."));let n=null;if(I(l)&&l>0&&I(f)&&f>0){let d=l*f;Number.isSafeInteger(d)?n=d:t.push(k("board-too-large","$.board","Board cell count must be a safe integer."))}let u=gt(o.walls,"$.board.walls","invalid-walls",n,t),i=gt(o.goals,"$.board.goals","invalid-goals",n,t),m=gt(s.boxes,"$.state.boxes","invalid-boxes",n,t),x=s.player;if((!I(x)||x<0||n!==null&&x>=n)&&t.push(k("invalid-player","$.state.player","Player must be inside the board.")),u&&i&&m&&I(l)&&I(f)&&I(x)&&x>=0&&n!==null){let d=new Set(u),h=new Set(m),y=Yt(i,d),L=Yt(m,d);if(y!==null&&t.push(k("wall-goal-overlap","$.board.goals",`Goal ${y} overlaps a wall.`)),d.has(x)&&t.push(k("wall-player-overlap","$.state.player",`Player ${x} overlaps a wall.`)),L!==null&&t.push(k("wall-box-overlap","$.state.boxes",`Box ${L} overlaps a wall.`)),h.has(x)&&t.push(k("player-box-overlap","$.state.player",`Player ${x} overlaps a box.`)),m.length===0&&t.push(k("no-boxes","$.state.boxes","Level must contain at least one box.")),m.length!==i.length&&t.push(k("box-goal-count-mismatch","$.state.boxes",`Box count ${m.length} must equal goal count ${i.length}.`)),t.length===0){for(let S=0;S<n;S++)if(jr(l,f,S)&&!d.has(S)){t.push(k("open-boundary","$.board.walls",`Boundary cell ${S} must be a wall.`));break}}if(t.length===0)return Object.freeze({ok:!0,level:Gr({width:l,height:f,walls:u,goals:i},{player:x,boxes:m})})}return Object.freeze({ok:!1,issues:Object.freeze(t)})}function T(e){let t=Te(e);if(!t.ok)throw new Ee(t.issues);return t.level}var de=Object.freeze(["up","right","down","left"]),Vr=Object.freeze({up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]});function Wr(e){return typeof e=="string"&&de.includes(e)}function bt(e){let t=T(e);return{level:t,walls:new Set(t.board.walls),goals:new Set(t.board.goals),boxes:new Set(t.state.boxes)}}function wt(e,t,r){let{width:o,height:s}=e.board,l=t%o,f=Math.floor(t/o),[n,u]=Vr[r],i=l+n,m=f+u;return i<0||i>=o||m<0||m>=s?null:i+m*o}function oe(e,t){return Object.freeze({ok:!1,code:e,direction:t})}function Zt(e){return Object.freeze(e)}function K(e,t){let r=bt(e);if(!Wr(t))return oe("invalid-direction",null);let{level:o,walls:s,boxes:l}=r,f=o.state.player,n=wt(o,f,t);if(n===null)return oe("outside-board",t);if(s.has(n))return oe("wall",t);if(!l.has(n)){let x=T({board:o.board,state:{player:n,boxes:o.state.boxes}});return Object.freeze({ok:!0,level:x,move:Zt({kind:"walk",direction:t,playerFrom:f,playerTo:n})})}let u=wt(o,n,t);if(u===null)return oe("box-outside-board",t);if(s.has(u))return oe("box-wall",t);if(l.has(u))return oe("box-box",t);let i=o.state.boxes.map(x=>x===n?u:x),m=T({board:o.board,state:{player:n,boxes:i}});return Object.freeze({ok:!0,level:m,move:Zt({kind:"push",direction:t,playerFrom:f,playerTo:n,boxFrom:n,boxTo:u})})}function Oe(e){let{level:t,walls:r,boxes:o}=bt(e),s=new Set([t.state.player]),l=[t.state.player];for(let f=0;f<l.length;f++){let n=l[f];for(let u of de){let i=wt(t,n,u);i===null||s.has(i)||r.has(i)||o.has(i)||(s.add(i),l.push(i))}}return Object.freeze([...s].sort((f,n)=>f-n))}function pe(e){let{level:t,goals:r}=bt(e);return t.state.boxes.every(o=>r.has(o))}var _t=[[0,-1],[1,0],[0,1],[-1,0]],Kr=[..._t,[1,-1],[1,1],[-1,1],[-1,-1]];function er(e,t){return Object.freeze({id:e,forEachNeighbor(r,o,s){for(let l=0;l<t.length;l++){let[f,n]=t[l];s(r+f,o+n,f!==0&&n!==0?Math.SQRT2:1,l)}},distance(r,o,s,l){let f=Math.abs(s-r),n=Math.abs(l-o);return t.length===4?f+n:f+n+(Math.SQRT2-2)*Math.min(f,n)}})}var tr=er("rect4",_t),rr=er("rect8",Kr);var w;(function(e){e[e.Up=0]="Up",e[e.Right=1]="Right",e[e.Down=2]="Down",e[e.Left=3]="Left",e[e.UpRight=4]="UpRight",e[e.DownRight=5]="DownRight",e[e.DownLeft=6]="DownLeft",e[e.UpLeft=7]="UpLeft"})(w||(w={}));var qa=[w.Right,w.Down],$a=[w.Right,w.Down,w.DownRight,w.DownLeft],Xr=[w.Up,w.Right,w.Down,w.Left],Jr=[w.Up,w.Right,w.Down,w.Left,w.UpRight,w.DownRight,w.DownLeft,w.UpLeft];var Ps=Object.freeze({up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]});var Ys=Object.freeze({up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]});function X(e,t,r,o){return Object.freeze({code:e,line:t,column:r,message:o})}function me(e){return Object.freeze({ok:!1,issues:Object.freeze(e)})}function eo(e){let t=e.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`).split(`
`);for(;t[0]==="";)t.shift();for(;t[t.length-1]==="";)t.pop();return t}function kt(e){if(typeof e!="string")return me([X("empty-level",1,1,"Level notation must be a string.")]);let t=eo(e);if(t.length===0||t[0]?.length===0)return me([X("empty-level",1,1,"Level notation must not be empty.")]);let r=t[0].length,o=[];for(let i=0;i<t.length;i++)t[i].length!==r&&o.push(X("ragged-row",i+1,Math.min(t[i].length,r)+1,`Row ${i+1} has width ${t[i].length}; expected ${r}.`));if(o.length>0)return me(o);let s=[],l=[],f=[],n=-1;for(let i=0;i<t.length;i++)for(let m=0;m<r;m++){let x=t[i][m],d=m+i*r;switch(x){case"#":s.push(d);break;case".":l.push(d);break;case"$":f.push(d);break;case"*":f.push(d),l.push(d);break;case"@":case"+":n!==-1?o.push(X("multiple-players",i+1,m+1,"Level must contain exactly one player.")):n=d,x==="+"&&l.push(d);break;case" ":break;default:o.push(X("unknown-symbol",i+1,m+1,`Unknown Sokoban symbol ${JSON.stringify(x)}.`))}}if(n===-1&&o.push(X("missing-player",1,1,"Level must contain one player.")),o.length>0)return me(o);let u=Te({board:{width:r,height:t.length,walls:s,goals:l},state:{player:n,boxes:f}});return u.ok?Object.freeze({ok:!0,level:u.level}):me(u.issues.map(i=>X(i.code,1,1,i.message)))}var ce=class{constructor(t){let r=kt(t.xsb);if(!r.ok)throw Error(`Invalid level ${t.id}`);this.id=t.id,this.initial=r.level,this.restart()}get solved(){return pe(this.level)}get onGoals(){return this.level.state.boxes.filter(t=>this.level.board.goals.includes(t)).length}snapshot(){return{level:this.level,moves:this.moves,pushes:this.pushes,facing:this.facing}}restore(t){Object.assign(this,t)}move(t){if(this.solved)return{ok:!1,code:"inactive"};let r=K(this.level,t);return r.ok&&(this.history.push(this.snapshot()),this.future=[],this.level=r.level,this.moves++,r.move.kind==="push"&&this.pushes++,this.facing=t),r}undo(){return this.history.length?(this.future.push(this.snapshot()),this.restore(this.history.pop()),!0):!1}redo(){return this.future.length?(this.history.push(this.snapshot()),this.restore(this.future.pop()),!0):!1}restart(){this.level=this.initial,this.moves=0,this.pushes=0,this.facing="down",this.history=[],this.future=[]}serialize(){let t=r=>({state:r.level.state,moves:r.moves,pushes:r.pushes,facing:r.facing});return{id:this.id,...t(this.snapshot()),history:this.history.map(t),future:this.future.map(t)}}resume(t){let r=f=>{if(!Number.isSafeInteger(f.moves)||f.moves<0||!Number.isSafeInteger(f.pushes)||f.pushes<0||f.pushes>f.moves||!["up","down","left","right"].includes(f.facing))throw Error("Invalid saved counters");return{level:T({board:this.initial.board,state:f.state}),moves:f.moves,pushes:f.pushes,facing:f.facing}};if(t.id!==this.id||!Array.isArray(t.history)||!Array.isArray(t.future))throw Error("Invalid saved game");let o=r(t),s=t.history.map(r),l=t.future.map(r);this.restore(o),this.history=s,this.future=l}};function xe(e,t){let r=e[t]?.moves;return Number.isSafeInteger(r)&&r>=0}function he(e,t){return t.find(r=>!xe(e,r.id))?.id}function qe(e,t,r){return t.some(o=>o.id===r)&&(xe(e,r)||r===he(e,t))}function ge(e,t,r,o){let s=t.filter(f=>qe(e,t,f.id)),l=s.findIndex(f=>f.id===r);return l<0?void 0:s[l+o]?.id}var Mt={1:13,2:34,3:23,4:27,5:33,6:79,7:89,8:25,9:37,10:59,11:32,12:45,13:26,14:33,15:28,16:34,17:38,18:37,19:30,20:31,21:20,22:31,23:45,24:48,25:170,26:32,27:58,28:7,29:62,30:58,31:54,32:26,33:58,34:65,35:37,36:43,37:37,38:48,39:66,40:53,41:60,42:53,43:75,44:75,45:40,46:25,47:28,48:59,49:48,50:63};var fr=["#f3aa19","#ee5e63","#a062d5","#278fe0","#2baf78","#ed7d32"];var lr=window.matchMedia("(prefers-reduced-motion: reduce)"),J,At;function nr(){return fr[Math.floor(Math.random()*fr.length)]}function D(){J&&(cancelAnimationFrame(At),J.remove(),J=void 0,document.body.classList.remove("win-celebrating"),window.removeEventListener("resize",D),document.removeEventListener("visibilitychange",D))}function ir(){if(D(),lr.matches||document.hidden)return;let e=window.innerWidth,t=window.innerHeight,r=Math.min(window.devicePixelRatio||1,1.5,2560/Math.max(e,t)),o=document.createElement("canvas");o.width=Math.ceil(e*r),o.height=Math.ceil(t*r);let s=o.getContext("2d");if(!s)return;let l=Math.max(.65,Math.min(1.35,t/720)),f=[];for(let m of[-1,1])for(let x=0;x<38;x++)f.push({x:m===1?e*.06:e*.94,y:t*.86,vx:m*e*(.13+Math.random()*.36),vy:-t*(.55+Math.random()*.64),size:(6+Math.random()*7)*l,angle:Math.random()*Math.PI,spin:m*(2+Math.random()*8),color:nr(),delay:Math.random()*.18});let n=[];for(let[m,x,d]of[[.23,.25,.08],[.77,.23,.3],[.5,.15,.55]]){let h=nr();for(let y=0;y<32;y++){let L=(y+Math.random()*.65)*Math.PI/16,S=(75+Math.random()*110)*l;n.push({x:m*e,y:x*t,delay:d,life:.68+Math.random()*.55,vx:Math.cos(L)*S,vy:Math.sin(L)*S,color:y%5===0?"#ffca52":h})}}J=o,J.className="victory-canvas",J.setAttribute("aria-hidden","true"),document.body.append(J),document.body.classList.add("win-celebrating"),window.addEventListener("resize",D),document.addEventListener("visibilitychange",D),s.scale(r,r),s.lineCap="round";let u=performance.now();function i(m){let x=(m-u)/1e3;if(x>=2.35||lr.matches){D();return}s.clearRect(0,0,e,t);for(let d of n){let h=x-d.delay;if(h<0||h>=d.life)continue;let y=h*(1-.28*h),L=d.x+d.vx*y,S=d.y+d.vy*y+38*l*h*h,re=Math.min(.105,h);s.globalAlpha=.94*(1-h/d.life),s.strokeStyle=d.color,s.lineWidth=2.6*l,s.beginPath(),s.moveTo(L-d.vx*re,S-(d.vy+76*l*h)*re),s.lineTo(L,S),s.stroke()}for(let d of f){let h=x-d.delay;if(h<0)continue;let y=d.x+d.vx*(1-Math.exp(-1.6*h))/1.6,L=d.y+d.vy*h+t*.64*h*h;s.globalAlpha=Math.min(.95,(2.35-x)*2.4),s.fillStyle=d.color,s.save(),s.translate(y,L),s.rotate(d.angle+d.spin*h),s.scale(.28+.72*Math.abs(Math.cos(d.angle+h*7)),1),s.fillRect(-d.size/2,-d.size/3,d.size,d.size*.66),s.restore()}At=requestAnimationFrame(i)}At=requestAnimationFrame(i)}var $e={salt:"tGAhgq8jv+M9IqI3G/aOUA==",iterations:6e5,paths:{1:"wkQW5nYBMbUtbWiZWXXP6CfrdC0iLkBOaCUbyes7RaQJ+gy/SprIiC8=",2:"ex9sttYOiAR0qxPR3cjCEmKKqhEfTWXwV+vUew6cdEW68pFbXZ8k6sx9PAdoFimHqaYl3hQ9sojV+5wg/Tc=",3:"I+kP37F3fjVJJ6HTjrgAhAU4oyf3kdAGb6WvETpC2XzWxfEDGVF9qK+nGqIxz0GCHyM7",4:"HaCPMonESjHgoNds1SD6BD24jRPmaspSJiVMCBcB0OR5qxqFGW6nSVBq4+qTMDAsrb7MXSjfzw==",5:"bftDD7qCgYsgB9rpmVJyWaIdMs+ffz9PGYr8VNXG8fLsgR21gjAKQKJ5QrfcrOLjOsaNeDJmE2ksQ5tv6A==",6:"/8cNfqB2FEXJ518lXZbOb70E6JP5Au/Fa8JJzY4tt8ZiK2EQBAFtMFnFN4oe6qJdYFMyv8k7QgiKwgqkwQFevnEQjuqhwiNAkyYbkZbkJ7Mv00DxnZ1xMn4qzSN3eRvv5GsTSNoIIRZifDE=",7:"2cHTmgE7UYevFrrJXc3Hw+zd4y/i322XWC+SCWWkSM6/9iVHwNkAiC38GKdjubbCybYuPXL0nKRfNUHV9b9LEyEq42D98hf9+Tn5rFcuNIbuBP0d6sCdE7d8aL/OANaIFuJ+bQ9pKuMLYXoeONupDLD1g59Q",8:"HfPeHrdUnLL1UbeTzy9LYbeQXHw05sX10PO0rDfO8DuccnozZdkvHzBaEanh7eXgw2OVOwo=",9:"O3V3X7fJ3IfKDVOoe1NSKpazPxfH2NZ7IYenKIHP0n0jbA15dSO26+858Ti023OvCjp+DVvvvwOrNMp2ulKDFfY=",10:"91RvXPMlrzTRJO58Xvm5fEVizgPJNSd7bwJGld5r/2YNjKPUasIOQ9YonnAY0n8LMuRnZiKf6tnHlcIcwEhNpYLbKnocpb00obPKx2rdti2mo8a0rFGR",11:"74SNrw+sSC0Qmat73fjYjGDlQiRmbPUB4ZLR8FbSJ/1vhwW5iKhsFwcMyZB5dVUNgXbLpwXfBfs7S1T7",12:"G/o4yikV7fJCS7O+ZyXiEn7Cwh5k6sceN/UnIEOmasdIwLiJlU1f/JKgtE9TShyHGHzw8Gr7EoDsg1kn9590j6BWjx05kiWV5A==",13:"ngR5dk799IvLgKZ/OwAcIp2PgQ/dHLJx+57tCXu8WxEbEY6CTrh8zg0EIW4EtzOFEv3fWavR",14:"pDRlT1Dqs+TCjx1H5+Raks9B9kd6TFWR1LQyC5YjQEAaLDe2MIf1YEScOOeNP7JAyPCXD4KHcWXqFcpjdg==",15:"wiUweD3Q8y++mgV1mtp/BAlpxsldUuosz2cYSfhObVyZtIHrNKTLc0AWDlfLIL38Ohz8vn5YN7o=",16:"lyDRDNLXMvefbwqCd+PwvwiNpMYzeFqV2n4728RZ3ONb4rmIE7hC6SHs0l+h7mfuz5cp/xdQFQ29X3rnjfI=",17:"C0Oda3LQd0I7Rba3RtUzb28ryay/zG39vv37tF+l650aoCKmroXrgWBf2i5RDPNt3sQJ+I8dWDqOPaUcY+8jQ4O/",18:"idi+amQHeuM7FHVTeiQG6OJJi6Suss79LZXLrrT3PGUPdsHMsJnIIzJ7Aneb4TY7irM6CA//cTSueHMtRcKvA+U=",19:"79PifTsOGTd7RRw0ohegduzl45S4feTG2rEXvK6gRvfDXv6nyK+HFvMaZlBN2aid7oKTP+Xd+b8XAg==",20:"N5ZyTmue/T0ywiiZ6EQgLHAWz8BNPG2fPBzIkXcx3ZGp+i9MkN62u/xx2F+ArNlpDwTcXaotc0VFCvM=",21:"gln6irijKh7EKsva+pbr6kwOpDzR/pez7C18qUdD3noO0EYv8uPl2uLANJG3SOqf",22:"9FFi5cHOkAgaUMsoF4FPdAzWkSHjUEsAW4PboUNIpJi558GAdxL2WVwQL2e0In+4nR686u6mAXMJl3A=",23:"smKeiyr0Hy2dCh21IYQbwjnsX1OFbGBgKJXw1pqA6oS5t5TQTHmNq7vEdILIlpNAXjJPTljPnbpNyYfgY6Chky1Ps0bYkfA6IA==",24:"7bGCjBBM/ASph4Knf2Q9jyalmu3y0H4J/Um7aTtlB3gD5u0Dtq/u6G+kFaskgBQcYPy200TQvfEUqqYZvjtSBNnukU5YE+hie8Huzg==",25:"ftTzbpq4ZKvNGst2Uvudg2wFutl7rTzJIwLaF2hBQx18cfjEkh8YuQBTPYwGUdzyEFOywSwReDuE7L3FBwLb4bjVblHvikcr1x9hRvYtXffNk+f58LTDLBnfrM9iS2vKgEEQdabgCR+4jzDqqorUAD+hlY8feCAI/W2mDf9InXsb28jo6lwVgKAFO7VmoDSrtWruzaalGlCI8zyb+u71xLSFosd2YZS0XidBegJ02kKfPxc+fDSd4FD15rcyItO1GD6A40t9",26:"5KWovA/XsdDh/EbOp4Q1GHSmp8sgb0/o9c5yWEhith6XwOc2ZaXDZSGdfurPnuikeXq5MJYVlB1xA1Jj",27:"hjYM8I6Md4S/jnG8/WwR+eSizWT+hswP/SgURKunZFJN8S0T7WJU04dLDmLcZqFAD4Bav9DIFKAY1mWaP7gF4WBC0GrfmHy32iBzjdHDxAz4ybNGVWA=",28:"tb45PD6m5QK8AwVizosiDSL3nO6IgmG2db3RkoenKqm8bRM=",29:"j8bPSvP69GIH3ltnC4Q1SlyKAZswreU9MpZAsiY64PlMPKIs/fu/6WG0AH1S/aLmrvOFnhWQFFdPhgkyJwI21uXR44uKiou9dvDo3I9+WctPzmYrVjcWHvCN",30:"QjffZTa/L1BHtuKg3G1Ofruvyr5OuCGyV2KjqUoAm09OQGrYCmbhLKwMj/IU/7BrMBr9d1aqAHM2JLJTOeOfITLe05xO+VIiJRnLWa7vn3p7cjdD2NQ=",31:"Qi7FVL4D0JgPQO5Hn8vQvMUSyXtBpvDlff71Lmj6ScxF43Yy3jwcnGFw+7hSc9eqMSj+OgJVSTd8IJmYz0wqUBYhMj6iBWiEQWB1qg4MNbFxuA==",32:"Xx6m/medmNRVWtaFntHFsGy9uO/VLFR85y6JnHl+p0zxyqPYqpWoTaUuoOPFkgDMFLg7so6E",33:"sNqdrqEiBNeF8U3O0GhCBcm2qPB+WWF9dvExcR49lk0YAwp2In+VpLimuMkh+MsURDfcQZ7V6GowGCa4Qd35HCP6Vfobwr58Demz5DflUQzDF+wMd1M=",34:"/44kRXrT9QIN14tfIXErERAsywYaCqrAoQ+4Zzem222ak2RO8vqieKqM6zQdff5FuI2+gcY3WOUhhRPIOWrKoEnNSV9KyqlhNpJ51oef6fTjQ5xnWX6d9CQxJOA4",35:"UfG9Z3PFwPJ54WBdM71uKtVeEOJ63+LLDppdBXJfs6rA1lpGW4lDqCvc6nyB9ImbZ/xQxaVFMeW+yFqORCK3/Rg=",36:"5yYCYAReXo0ElEQif3RjLs+ENLgTSrvBZWtBOIvyzJ1q9UVqt0Rgrtxyc9pOZ4WGEEvMetfCsW4moZEnGAoRoj8Z5Wl5DVk=",37:"omCwzR16pjFKyMQmqPt7KWKx4TH1cJ/8PHP+ScFiHKZzZssvgZ+y+q9zC09s8PIlBKrbrtlV1oC7sD7WyByDLEk=",38:"TjtD4a/CrmGlNcy2mYARJuKVAtJseAYBeDUOBUXzPfEWHtlrCrt3Sbkczx8gPLm75imlcLc5+ctfhXoOMSU+0Ghw/Syic8/fUzJFeg==",39:"k2UbOBWi4x9OrgZPeEpYoI/m0r6N4NcM9HpBReUoNOxNfc0GwBH87CSfAh77X0A48Gh7UZuPyow78wU1v7eqIalmBmP2mG8QqZ7CWEglbMDJWnhNJanS0aZzfcQdZw==",40:"zSs1p+fyscv5+p8+F/ovbT/k1fW5XJpGJ93rRtMIMhrKeR5HKF9TdBQiprLDy0THblxfqMk5NFvbd+hGnad1ZFv605YVzFpMGnkl9S9TAiK8",41:"oIKTovhb23nl7JaIaA1sZ0tAUjvJjwOd03Hfkucl3AoAnXuv4eIHz+J4/VtEmSU29R6J4IC8W6oCZRySiQvleDhB3R0+yB3fg4+EyeQAHNjFwM1T9zdV3g==",42:"Q0EIrKf3ynYbZ+fHl1F0G2ryRUirk7c64XjvsLx7wPmwkczENf18v7Q4yi2Ve+WnhgifUl5ZsAEwLnGHYdGcww2mQq9iQc2XNa1SDv9+GF6K",43:"5wuP6RQ75Qs28Ql7eS+cYrpGrYidjFm2Z6Or59ipFrmjQHrNLCZWg3/y2eheCHwvQ9Fp7hUCsQI+tr931BuLXFC2TBMSm1U34kKHkClhzPrpLPh/087HY93BD113erXPuG3rgj3ecw==",44:"aDdgpWOMQmT2Ufdq/PERnYfTGBtp9HGt9CP0b2lDcXBiArW14tFK1YZ5z4Cdjpt+hXe90HnE6a5SpFcmV8Y8VXff8StBp3EUZO6+elnPZsUIDPvryyTq5V51CD2m1ZmNh/DXlKwETg==",45:"kx6RZRfQjiVI1VrkGPAMjzVMuC34yHSvEvEPnV6yqyEiVtpMBDSXHskDWdnrkM5zTt4TxJw5UsPCXitu94jIVI/6BTA=",46:"B/qF4XaKQDGT2Un33FynOGyZA8smNEiD+aGVdOzXF9yxggIOSM9wbulVoWPlDZtbeczTo2Y=",47:"6grObnuGtFTS92X1hvl+vH5RiMtopOiH06jAcg6Mdd+ulfXtC+1JKwD9MccvZeqEHJHqFMBnE/Q=",48:"Aa8FugFATPYVNHrIWXNXChvLD3DO3PMlx0IiEhLg+HQohqd7EkuIUs6RAfwcmKWSN+5MMEV/Bpj2PagqWRAi1pazZNmDKOoy0gf6sCRDRL1GoxZzpq17",49:"VbDzrf6rpa5bnHyncRYxnow9l3SAKVDtuUH4Ypd0LYvI1zp5KL9DEyPMefH6lGdIgFShGJCPxRt1hMaHpc8QvV9xsrrabWdL9DvaNA==",50:"itMTDP6twK4EBgKnF4gdrxM6ntwDVzP3v4msP9XGULsowQ0lwpb8FHzcNZFdj2acVR1mAQ2iIco2zTQKbjnvgqwh1LUOxKJ+llcsKc7ZD36243z6KjTLmquukg=="}};var to={u:"up",r:"right",d:"down",l:"left"},ur=e=>Uint8Array.from(atob(e),t=>t.charCodeAt(0));async function dr(e,t){let r=window.crypto.subtle,o=new TextEncoder,s=await r.importKey("raw",o.encode(t),"PBKDF2",!1,["deriveKey"]),l=await r.deriveKey({name:"PBKDF2",salt:ur($e.salt),iterations:$e.iterations,hash:"SHA-256"},s,{name:"AES-GCM",length:256},!1,["decrypt"]),f=ur($e.paths[e]),n=await r.decrypt({name:"AES-GCM",iv:f.slice(0,12),additionalData:o.encode(String(e))},l,f.slice(12));return Array.from(new TextDecoder().decode(n),u=>to[u])}var pr=e=>`${e.player}:${e.boxes.slice().sort((t,r)=>t-r).join(",")}`,N=new Map,Pt,mr,ae,se;function z(){clearTimeout(mr),ae&&ae.terminate(),ae=void 0}function Lt(){z(),se&&URL.revokeObjectURL(se),se=void 0,Pt=void 0,N.clear()}function cr(e,t,r){z(),e!==Pt&&(Pt=e,N.clear());let o=pr(t.state);if(N.has(o)){r(N.get(o));return}r({status:"searching"}),mr=setTimeout(()=>{let s;try{se||(se=URL.createObjectURL(new Blob([`(()=>{var U=["up","right","down","left"];function _(g,{maxExpanded:j=1/0,maxStates:F=1/0,maxMs:H=1/0}={}){var T;let J=Date.now(),{width:c,height:v,walls:L,goals:m}=g.board,f=c*v,N=new Set(L),p=Array.from({length:f},(o,t)=>{let n=t%c,e=Math.floor(t/c);return[e>0?t-c:-1,n+1<c?t+1:-1,e+1<v?t+c:-1,n>0?t-1:-1].map(r=>N.has(r)?-1:r)}),O=m.map(o=>{let t=Array(f).fill(1/0),n=[o];t[o]=0;for(let e=0;e<n.length;e++){let r=n[e];for(let a=0;a<4;a++){let s=p[r][a];s<0||p[s][a]<0||t[s]!==1/0||(t[s]=t[r]+1,n.push(s))}}return t}),I=new Map,C=o=>String.fromCharCode(...o);function q(o,t){if(I.has(t))return I.get(t);let n=Array(1<<m.length).fill(1/0);n[0]=0;for(let r=0;r<n.length-1;r++){if(n[r]===1/0)continue;let a=0;for(let s=r;s;s&=s-1)a++;for(let s=0;s<m.length;s++){if(r&1<<s)continue;let h=r|1<<s;n[h]=Math.min(n[h],n[r]+O[s][o[a]])}}let e=n[n.length-1];return I.set(t,e),e}let i=[],k=(o,t)=>o.f<t.f||o.f===t.f&&o.g>t.g;function D(o){let t=i.length;for(i.push(o);t;){let n=t-1>>1;if(!k(o,i[n]))break;i[t]=i[n],t=n}i[t]=o}function P(){let o=i[0],t=i.pop();if(i.length){let n=0;for(;n*2+1<i.length;){let e=n*2+1;if(e+1<i.length&&k(i[e+1],i[e])&&e++,!k(i[e],t))break;i[n]=i[e],n=e}i[n]=t}return o}let d=new Uint8Array(f),l=new Int16Array(f),A=new Int16Array(f),K=new Int16Array(f),z=new Int8Array(f);function B(o,t){d.fill(0),l.fill(-1);for(let e of o)d[e]=1;let n=1;A[0]=t,l[t]=0;for(let e=0;e<n;e++){let r=A[e];for(let a=0;a<4;a++){let s=p[r][a];s<0||d[s]||l[s]>=0||(A[n++]=s,l[s]=l[r]+1,K[s]=r,z[s]=a)}}}let y=g.state,E=C(y.boxes),G=E+String.fromCharCode(y.player),b=new Map([[G,0]]),M=q(y.boxes,E);if(M===1/0)return{status:"unsolvable"};D({...y,key:G,g:0,h:M,f:M});let u=0;for(;i.length;){let o=P();if(o.g===b.get(o.key)){if(o.h===0){let t=[];for(let n=o;n.parent;n=n.parent){t.push(U[n.dir]),B(n.parent.boxes,n.parent.player);for(let e=n.stand;e!==n.parent.player;e=K[e])t.push(U[z[e]])}return t.reverse(),{status:"solved",moves:o.g,path:t,expanded:u}}if(u>=j||b.size>=F||(u&1023)===0&&Date.now()-J>=H)return{status:"limit",expanded:u};u++,B(o.boxes,o.player);for(let t of o.boxes)for(let n=0;n<4;n++){let e=p[t][n],r=p[t][(n+2)%4];if(e<0||r<0||d[e]||l[r]<0)continue;let a=o.boxes.map(x=>x===t?e:x).sort((x,Q)=>x-Q),s=C(a),h=s+String.fromCharCode(t),w=o.g+l[r]+1;if(w>=((T=b.get(h))!=null?T:1/0))continue;let S=q(a,s);S!==1/0&&(b.set(h,w),D({boxes:a,player:t,key:h,g:w,h:S,f:w+S,parent:o,dir:n,stand:r}))}}}return{status:"unsolvable",expanded:u}}self.onmessage=({data:g})=>{try{self.postMessage(_(g,{maxExpanded:9e5,maxStates:14e5,maxMs:12e3}))}catch{self.postMessage({status:"error"})}};})();
`],{type:"text/javascript"}))),s=new Worker(se),ae=s,s.onmessage=({data:l})=>{if(ae===s){if(z(),N.size>4096&&N.clear(),l.status==="solved"){let f=t;for(let[n,u]of l.path.entries())N.set(pr(f.state),{status:"solved",direction:u,remaining:l.path.length-n}),f=K(f,u).level}else l.status==="unsolvable"&&N.set(o,l);r(N.get(o)||l)}},s.onerror=()=>{ae===s&&(z(),r({status:"error"}))},s.postMessage(t)}catch{z(),r({status:"error"})}},45)}var b=e=>document.getElementById(e),ro="./sokoban-api/",hr="sokoban-account-pending",xr=new Map,P,Rt;async function gr(e,t,r){let o={method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",body:JSON.stringify(t),keepalive:e==="progress"};r&&(o.headers.Authorization=`Bearer ${r}`);let s=await fetch(ro+e,o),l=await s.json().catch(()=>({}));if(!s.ok){let f=Error(l.error||(s.status===429?"\u64CD\u4F5C\u592A\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002":"\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5\u3002"));throw f.status=s.status,f}return l}function wr(){try{return JSON.parse(sessionStorage.getItem(hr))||{}}catch{return{}}}function br(e){let t=wr();e.scores.size?t[e.id]=Object.fromEntries(e.scores):delete t[e.id];try{sessionStorage.setItem(hr,JSON.stringify(t))}catch{}}async function fe(e){if(!e.saving){e.saving=!0;try{for(;e.scores.size;){let[t,r]=e.scores.entries().next().value,o=await gr("progress",{level:t,moves:r},e.token);e.scores.get(t)===r&&e.scores.delete(t),br(e),P===e&&e.onBest(t,o.moves)}}catch(t){P===e&&(clearTimeout(Rt),t.status===401?e.onError("\u901A\u5173\u8BB0\u5F55\u5F85\u540C\u6B65\uFF0C\u8BF7\u91CD\u65B0\u767B\u5F55"):(e.onError("\u901A\u5173\u8BB0\u5F55\u5F85\u540C\u6B65\uFF0C\u8054\u7F51\u540E\u4F1A\u91CD\u8BD5"),Rt=setTimeout(()=>fe(e),12e3)))}finally{e.saving=!1}}}function yr(e,t){P&&(P.scores.set(e,Math.min(t,P.scores.get(e)||1/0)),br(P),fe(P))}function Sr({onGuest:e,onLogin:t,onBest:r,onError:o}){return;function Gt(){W++,f.textContent="\u9009\u62E9\u8EAB\u4EFD",m.textContent="",i.reset(),n.hidden=!1,u.hidden=i.hidden=!0,b("profile-back").hidden=!re}function Vt(C){W++,S=C;let R=S==="register";f.textContent=R?"\u6CE8\u518C":"\u767B\u5F55",n.hidden=b("profile-back").hidden=!0,u.hidden=i.hidden=!1,m.textContent="",d.value=h.value="",d.autocomplete=R?"new-password":"current-password",b("profile-confirm-field").hidden=!R,h.required=R,y.disabled=!1,y.textContent=R?"\u6CE8\u518C\u5E76\u8FDB\u5165":"\u767B\u5F55",L.textContent=R?"\u5DF2\u6709\u8D26\u53F7\uFF0C\u53BB\u767B\u5F55":"\u6CE8\u518C\u8D26\u53F7",x.focus()}function Wt(){Gt(),s.showModal(),f.focus()}function Kt(C){if(W++,clearTimeout(Rt),P&&P!==C&&fe(P),P=C,C){for(let[R,O]of C.scores){let q=C.records[R];(!q||O<q.moves)&&(C.records[R]={moves:O})}t(C.records),fe(C)}else e();re=!0,l.textContent=C?C.id:"\u6E38\u5BA2",l.title=C?`\u8D26\u53F7 ${C.id}\uFF0C\u5207\u6362\u8EAB\u4EFD`:"\u6E38\u5BA2\uFF0C\u5207\u6362\u8EAB\u4EFD",i.reset(),s.close()}}var oo={ArrowUp:tt,ArrowDown:Ze,ArrowLeft:_e,ArrowRight:et,ChevronLeft:at,ChevronRight:st,Undo2:pt,Redo2:ut,RotateCcw:dt,Grid2x2:De,VolumeX:ct,Volume2:mt,Maximize:nt,Minimize:it,Footprints:ft,Box:rt,CircleCheck:Fe,Check:ot,LockKeyhole:lt,X:xt},a=e=>document.getElementById(e),ne=v.length===1,Ne=ne?"sokoban-first-level-v1":"sokoban-web-v1",He=window.matchMedia("(max-width:680px)"),A={},M=!0,V,Dt=!0,ee=0,j=0,ye=!1,Y=!1;function Et(e){try{return JSON.parse(e)||{}}catch{return{}}}function Tt(e){return Number.isSafeInteger(e.currentVersion)&&e.currentVersion>0?e.currentVersion:0}function Pr(){A={},M=!0,V=void 0,ee=0;try{let e=Et(localStorage.getItem(Ne));e.records&&typeof e.records=="object"&&!Array.isArray(e.records)&&(A=e.records),M=e.muted!==!1,V=e.current,ee=Tt(e)}catch{Dt=!1}}Pr();var p,E,le,Se=0,Ft,Cr,g,we=0,Lr,Z=!1,B,Ce,Me=!1,ve,ke,_=new Map,ze=new Set,H=new Map,Ot={push:new Audio($.push),win:new Audio($.win)},Rr=ne?{game:new Audio($.gameMusic)}:{game:new Audio($.gameMusic),catalog:new Audio($.catalogMusic)};for(let e of Object.values(Rr))e.loop=!0,e.volume=.18,e.preload="none";Ot.push.volume=.16;Ot.win.volume=.32;function Bt(e){if(M)return;let t=Ot[e];t.currentTime=0,t.play().catch(()=>{})}function je(){let e=Ae()?"catalog":"game";for(let[t,r]of Object.entries(Rr))M||document.hidden||p?.solved||t!==e?r.pause():r.play().catch(()=>{})}function Ae(){return!ne&&He.matches&&a("catalog").classList.contains("open")}function te(e){e=e&&!ne&&He.matches,a("catalog").classList.toggle("open",e),a("catalog-toggle").setAttribute("aria-expanded",String(e)),e&&g?.playing&&Je(),je(),e||setTimeout($t,0)}function qt(e,t){let r=A[e];return be(e)&&!(t.moves<r.moves||t.moves===r.moves&&t.pushes<(r.pushes??1/0))?!1:(A[e]=t,!0)}function Fr(e){let t=!1;if(e)for(let{id:r}of v)xe(e,r)&&qt(r,e[r])&&(t=!0);t&&Le()}function ie(){if(clearTimeout(Ft),!Y&&!(!j&&!ye))try{let e=Et(localStorage.getItem(Ne)),t=Tt(e),r=j>=t&&j>0;Fr(e.records);let o=r?j:t;localStorage.setItem(Ne,JSON.stringify({records:A,muted:ye?M:e.muted!==!1,current:r?p.serialize():e.current,currentVersion:o})),ee=Math.max(ee,o),j=0,ye=!1}catch{Dt=!1}}function Pe(){Y||(j=Math.max(Date.now(),ee+1,j+1),clearTimeout(Ft),Ft=setTimeout(ie,180))}function F(e,t=2600){clearTimeout(Cr),a("status").classList.remove("is-hint"),a("status").textContent=e,e&&t&&(Cr=setTimeout(()=>a("status").textContent="",t))}function Ge(){Qt({icons:oo})}function Ve(e,t,r){e.innerHTML=`<i data-lucide="${t}"></i>`,e.title=r,e.setAttribute("aria-label",r),Ge()}function be(e){return xe(A,e)}function Le(){let e=v.filter(o=>be(o.id)).length;a("completed-count").textContent=e;let t=Math.round(e/v.length*100);a("completion-percent").textContent=`${t}%`,a("completion-bar").style.width=`${t}%`,document.querySelectorAll("[data-page]").forEach(o=>o.setAttribute("aria-selected",String(Number(o.dataset.page)===Se)));let r=document.createDocumentFragment();for(let o of v.slice(Se*25,Se*25+25)){let s=document.createElement("button"),l=!qe(A,v,o.id);if(s.className=`level-cell${be(o.id)?" completed":""}${p.id===o.id?" active":""}`,s.textContent=String(o.id).padStart(2,"0"),s.disabled=l,l){let f=document.createElement("i");f.dataset.lucide="lock-keyhole",f.className="lock-icon",s.append(f),s.title=`\u5148\u5B8C\u6210\u7B2C ${he(A,v)} \u5173`}s.setAttribute("aria-label",`\u7B2C ${o.id} \u5173${l?"\uFF0C\u672A\u89E3\u9501":be(o.id)?"\uFF0C\u5DF2\u901A\u5173":""}`),s.setAttribute("aria-current",p.id===o.id?"true":"false"),s.addEventListener("click",()=>ue(o.id)),r.append(s)}a("level-grid").replaceChildren(r),a("personal-best").textContent=be(p.id)?`\u672C\u5173\u6700\u4F73 ${A[p.id].moves} \u6B65`:"\u8FD8\u672A\u901A\u5173",a("previous").disabled=ge(A,v,p.id,-1)===void 0,a("next").disabled=ge(A,v,p.id,1)===void 0,Ge()}function Ie(e){let t=document.createElement("img");return t.src=$[e],t.alt="",t.draggable=!1,t}function Ue(e,t,r){e.style.setProperty("--x",t),e.style.setProperty("--y",r)}var ao={up:{label:"\u5411\u4E0A",dx:0,dy:-1,angle:-90},right:{label:"\u5411\u53F3",dx:1,dy:0,angle:0},down:{label:"\u5411\u4E0B",dx:0,dy:1,angle:90},left:{label:"\u5411\u5DE6",dx:-1,dy:0,angle:180}};function G(e){let t=a("status");!e&&!t.classList.contains("is-hint")||(F(e,0),t.classList.toggle("is-hint",!!e))}function Dr(e){if(e.status==="searching"){G("A* \u6B63\u5728\u8BA1\u7B97\u2026");return}if(e.status==="unsolvable"){G("\u5F53\u524D\u68CB\u5C40\u65E0\u89E3\uFF0C\u53EF\u4EE5\u64A4\u56DE\u6216\u91CD\u5F00");return}if(e.status==="limit"){G("\u5DF2\u8FBE\u5230\u641C\u7D22\u4E0A\u9650\uFF0C\u53EF\u64A4\u56DE\u6216\u6362\u4E00\u6B65\u518D\u8BD5");return}if(e.status!=="solved"){G("\u6682\u65F6\u65E0\u6CD5\u8BA1\u7B97 A* \u63D0\u793A");return}let{label:t,dx:r,dy:o,angle:s}=ao[e.direction],{board:l,state:f}=p.level;B=document.createElement("span"),B.className="hint-marker",B.setAttribute("aria-hidden","true"),B.innerHTML="<span><b>\u279C</b></span>",B.style.setProperty("--hint-angle",`${s}deg`),Ue(B,f.player%l.width-1+r,Math.floor(f.player/l.width)-1+o),a("board").append(B),Ce=document.querySelector(`[data-direction="${e.direction}"]`),Ce.classList.add("is-hint"),G(`A* \u5EFA\u8BAE${t} \xB7 \u6700\u5C11\u8FD8\u9700 ${e.remaining} \u6B65`)}function so(){let{boxes:e}=p.level.state,t=Oe(p.level);return`${p.id}:${e.slice().sort((r,o)=>r-o).join(",")}:${t[0]}`}function $t(){!Me||g||document.hidden||p.solved||Ae()||_.get(ke)!=="unsolvable"||ze.has(ke)||document.querySelector("dialog[open]")||(ze.add(ke),a("deadlock-undo").disabled=!p.history.length,a("deadlock-dialog").showModal())}function vr(e,t){ve=void 0,e.status!=="searching"&&(_.size>=2048&&_.clear(),_.set(t,e.status)),Z?Dr(e):G({searching:"\u6B63\u5728\u68C0\u67E5\u662F\u5426\u8FD8\u80FD\u901A\u5173\u2026",solved:"\u5F53\u524D\u68CB\u5C40\u4ECD\u53EF\u901A\u5173",unsolvable:"\u5F53\u524D\u68CB\u5C40\u5DF2\u65E0\u6CD5\u901A\u5173",limit:"\u6682\u672A\u5224\u65AD\u5B8C\u6210\uFF0C\u5DF2\u8FBE\u5230\u641C\u7D22\u4E0A\u9650",error:"\u6682\u65F6\u65E0\u6CD5\u68C0\u67E5\u5F53\u524D\u68CB\u5C40"}[e.status]),$t()}function Re(){if(B&&B.remove(),Ce&&Ce.classList.remove("is-hint"),B=Ce=void 0,!Z&&!Me||g||p.solved||document.hidden){z(),ve=void 0,G("");return}let e=so();if(ke=e,!Z){if(_.has(e)){z(),vr({status:_.get(e)},e);return}if(ve===e)return}ve=e,cr(p.id,p.level,t=>{if(t.status==="searching"){Z?Dr(t):G("\u6B63\u5728\u68C0\u67E5\u662F\u5426\u8FD8\u80FD\u901A\u5173\u2026");return}vr(t,e)})}function It(e){Z=e,a("hint-toggle").setAttribute("aria-pressed",String(e)),!e&&!Me&&Lt(),Re()}function Nt(e){Me=e,a("deadlock-toggle").setAttribute("aria-pressed",String(e)),e||(a("deadlock-dialog").open&&a("deadlock-dialog").close(),Z||Lt()),Re()}function We(e=p){let t=a("board"),r=e.level.board.width,o=new Set(e.level.board.walls),s=new Set(e.level.board.goals),l=document.createDocumentFragment();for(let f=0;f<E.height;f++)for(let n=0;n<E.width;n++){let u=(f+1)*r+n+1,i=document.createElement("div");if(i.className=`tile${o.has(u)?" wall":s.has(u)?" goal":""}`,Ue(i,n,f),i.append(Ie(o.has(u)?"wall":"floor")),s.has(u)){let m=Ie("goal");m.className="goal-image",i.append(m)}l.append(i)}le=document.createElement("div"),le.className="piece player",le.append(Ie("playerDown")),l.append(le),t.replaceChildren(l),H.clear(),zt()}function zt(){if(!E)return;let e=a("board-stage"),t=He.matches;if(t){let s=e.getBoundingClientRect().top+window.scrollY,l=document.querySelector(".bottom-controls").offsetHeight,f=(e.clientWidth-24)*E.height/E.width+24,n=window.innerHeight-s-l-24,u=Math.ceil(Math.max(160,Math.min(f,n)));e.style.height!==`${u}px`&&(e.style.height=`${u}px`)}else e.style.height="";let r=Math.max(1,Math.floor(Math.min((e.clientWidth-(t?24:32))/E.width,(e.clientHeight-(t?24:36))/E.height,t?66:96))),o=a("board");o.style.setProperty("--cell",`${r}px`),o.style.width=`${r*E.width}px`,o.style.height=`${r*E.height}px`}function U(e,t=p){let r=t.level.board.width,o=a("board"),s=new Set(t.level.board.goals);if(e?.kind==="push"){let n=H.get(e.boxFrom);n&&(H.delete(e.boxFrom),H.set(e.boxTo,n))}let l=new Set(t.level.state.boxes);for(let[n,u]of H)l.has(n)||(u.remove(),H.delete(n));for(let n of l){let u=H.get(n);u||(u=document.createElement("div"),u.className="piece crate",u.append(Ie(s.has(n)?"boxGoal":"box")),o.append(u),H.set(n,u)),Ue(u,n%r-1,Math.floor(n/r)-1);let i=$[s.has(n)?"boxGoal":"box"];u.firstChild.getAttribute("src")!==i&&(u.firstChild.src=i)}let f=t.level.state.player;Ue(le,f%r-1,Math.floor(f/r)-1),le.firstChild.src=$[`player${t.facing[0].toUpperCase()+t.facing.slice(1)}`],a("moves").textContent=t.moves,a("pushes").textContent=t.pushes,a("goals").textContent=`${t.onGoals} / ${l.size}`,a("board").setAttribute("aria-label",`\u7B2C ${t.id} \u5173\uFF0C${t.moves} \u6B65\uFF0C${t.onGoals} \u4E2A\u7BB1\u5B50\u5F52\u4F4D\uFF0C\u5171 ${l.size} \u4E2A`),t===p&&(a("undo").disabled=!p.history.length,a("redo").disabled=!p.future.length,document.querySelectorAll("[data-direction]").forEach(n=>n.disabled=p.solved),je(),Re())}function ue(e,t,r=!0){if(!qe(A,v,e)){if(p){F("\u8BE5\u5173\u5361\u5C1A\u672A\u89E3\u9501");return}e=he(A,v)||v[0].id,t=void 0}let o=v.find(s=>s.id===e);if(z(),ve=ke=void 0,_.clear(),ze.clear(),a("deadlock-dialog").open&&a("deadlock-dialog").close(),Qe(!1),E=o,p=new ce(o),t)try{p.resume(t)}catch{F("\u5B58\u6863\u5DF2\u91CD\u7F6E")}Se=Math.floor((o.id-1)/25),te(!1),D(),a("success").open&&a("success").close(),a("level-number").textContent=String(o.id).padStart(2,"0"),a("optimal-moves").textContent=Mt[o.id],We(),U(),Le(),r&&Pe()}function Er(e=!1){qt(p.id,{moves:p.moves,pushes:p.pushes}),Y&&yr(p.id,p.moves),ie(),Le(),Bt("win"),ne?e&&F("\u5168\u90E8\u5F52\u4F4D\uFF01"):(a("success-stats").textContent=`\u7B2C ${String(p.id).padStart(2,"0")} \u5173 \xB7 ${p.moves} \u6B65 \xB7 ${p.pushes} \u6B21\u63A8\u52A8`,a("success-next").innerHTML=p.id===50?'\u8FD4\u56DE\u9009\u5173 <i data-lucide="grid-2x2"></i>':'\u4E0B\u4E00\u5173 <i data-lucide="arrow-right"></i>',Ge(),a("success").showModal()),e&&ir()}function Ut(e){if(g||a("deadlock-dialog").open||a("profile-dialog").open||a("solution-lock").open||a("success").open||Ae())return;let t=p.move(e);t.ok&&(F(""),U(t.move),Pe(),p.solved?Er(!0):t.move.kind==="push"&&Bt("push"))}function Ht(){g||p.undo()&&(D(),F(""),U(),Pe())}function Tr(){g||p.redo()&&(U(),Pe(),p.solved&&Er())}function Or(e){let t=a("solution-controls");t.hidden=!e,t.parentElement.classList.toggle("is-demonstrating",e),document.querySelector(".tools").hidden=e,document.querySelector(".dpad").hidden=e,a("show-solution").disabled=e,a("hint-toggle").disabled=e,a("deadlock-toggle").disabled=e}function Ke(){let{view:e,steps:t,playing:r}=g,o=e.moves===t.length;a("solution-progress").textContent=`${o?"\u6F14\u793A\u5B8C\u6210":"\u6700\u4F18\u89E3\u6F14\u793A"} \xB7 ${e.moves} / ${t.length} \u6B65`,a("solution-play").textContent=r?"\u6682\u505C\u6F14\u793A":o?"\u91CD\u64AD":"\u7EE7\u7EED\u6F14\u793A",a("solution-step").disabled=o}function Xe(){g.timer=setTimeout(Br,Number(a("solution-speed").value))}function Je(){clearTimeout(g.timer),g.playing=!1,Ke()}function Br(){let{view:e,steps:t}=g;if(e.moves>=t.length)return;let r=e.move(t[e.moves]);if(!r.ok){Qe(),F("\u672C\u5173\u89E3\u6CD5\u6570\u636E\u6709\u8BEF");return}U(r.move,e),e.moves===t.length&&(g.playing=!1),Ke(),g.playing&&Xe()}function Qe(e=!0){g&&(clearTimeout(g.timer),g=void 0,Or(!1),e&&(We(),U(),a("show-solution").focus()))}function jt(e){Lr=e,we++,a("solution-form").reset(),a("solution-error").textContent="",a("solution-unlock").disabled=!1,a("solution-title").textContent=e==="deadlock"?"\u6B7B\u5C40\u63D0\u9192":e==="hint"?"A* \u8F85\u52A9":"\u6700\u4F18\u89E3\u6F14\u793A",a("solution-password-label").textContent=e==="demo"?"\u6F14\u793A\u5BC6\u7801":"\u8F85\u52A9\u5BC6\u7801",a("solution-unlock").textContent=e==="demo"?"\u89E3\u9501\u5E76\u64AD\u653E":"\u89E3\u9501\u5E76\u5F00\u542F",a("solution-lock").showModal()}a("show-solution").addEventListener("click",()=>jt("demo"));a("hint-toggle").addEventListener("click",()=>{Z?It(!1):jt("hint")});a("deadlock-toggle").addEventListener("click",()=>{Me?Nt(!1):jt("deadlock")});a("deadlock-undo").addEventListener("click",()=>{a("deadlock-dialog").close(),Ht()});a("deadlock-restart").addEventListener("click",()=>{a("deadlock-dialog").close(),a("restart").click()});a("deadlock-dismiss").addEventListener("click",()=>a("deadlock-dialog").close());document.querySelectorAll("dialog").forEach(e=>e.addEventListener("close",()=>setTimeout($t,0)));a("solution-cancel").addEventListener("click",()=>a("solution-lock").close());a("solution-form").addEventListener("submit",async e=>{e.preventDefault();let t=a("solution-lock"),r=a("solution-password"),o=a("solution-error"),s=a("solution-unlock");if(s.disabled)return;if(!window.crypto||!window.crypto.subtle){o.textContent="\u8BF7\u901A\u8FC7 HTTPS \u6216\u672C\u5730\u6587\u4EF6\u6253\u5F00\u8BFE\u4EF6\u3002";return}let l=++we,f=E,n=Lr;s.disabled=!0,o.textContent="\u6B63\u5728\u9A8C\u8BC1\u2026";let u=r.value;r.value="";let i;try{i=await dr(f.id,u)}catch{l===we&&t.open&&(o.textContent="\u5BC6\u7801\u4E0D\u6B63\u786E\uFF0C\u8BF7\u91CD\u8BD5\u3002",r.focus());return}finally{l===we&&(s.disabled=!1)}if(!(l!==we||!t.open||f!==E)){if(i.length!==Mt[f.id]||i.some(m=>!m)){o.textContent="\u672C\u5173\u89E3\u6CD5\u6570\u636E\u6709\u8BEF\u3002";return}if(t.close(),te(!1),n==="hint"){It(!0),a("hint-toggle").focus();return}if(n==="deadlock"){Nt(!0),a("deadlock-dialog").open||a("deadlock-toggle").focus();return}D(),F(""),g={view:new ce(f),steps:i,playing:!0},Re(),Or(!0),We(g.view),U(void 0,g.view),Ke(),a("solution-play").focus(),Xe()}});a("solution-play").addEventListener("click",()=>{if(g.playing){Je();return}let{view:e,steps:t}=g;e.moves===t.length&&(e.restart(),We(e),U(void 0,e)),g.playing=!0,Ke(),Xe()});a("solution-step").addEventListener("click",()=>{Je(),Br()});a("solution-speed").addEventListener("change",()=>{g.playing&&(clearTimeout(g.timer),Xe())});a("solution-exit").addEventListener("click",()=>Qe());a("undo").addEventListener("click",Ht);a("redo").addEventListener("click",Tr);a("restart").addEventListener("click",()=>{g||(ze.clear(),D(),p.restart(),F(""),U(),Pe())});a("previous").addEventListener("click",()=>ue(ge(A,v,p.id,-1)));a("next").addEventListener("click",()=>ue(ge(A,v,p.id,1)));a("success").addEventListener("close",()=>{a("success").open||D()});a("success-close").addEventListener("click",()=>a("success").close());a("success-next").addEventListener("click",()=>{ne?(a("success").close(),a("restart").click()):p.id<50?ue(p.id+1):(a("success").close(),te(!0))});a("sound").addEventListener("click",()=>{M=!M,ye=!0,a("sound").setAttribute("aria-pressed",String(!M)),Ve(a("sound"),M?"volume-x":"volume-2",M?"\u5F00\u542F\u97F3\u6548":"\u5173\u95ED\u97F3\u6548"),M||Bt("push"),je(),ie()});a("fullscreen").addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{F("\u5F53\u524D\u6D4F\u89C8\u5668\u6682\u4E0D\u652F\u6301\u5168\u5C4F")}});document.addEventListener("fullscreenchange",()=>Ve(a("fullscreen"),document.fullscreenElement?"minimize":"maximize",document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"));a("catalog-toggle").setAttribute("aria-expanded","false");a("catalog-toggle").addEventListener("click",()=>te(!Ae()));a("catalog-close").addEventListener("click",()=>te(!1));document.querySelectorAll("[data-page]").forEach(e=>e.addEventListener("click",()=>{Se=Number(e.dataset.page),Le()}));document.querySelectorAll("[data-direction]").forEach(e=>e.addEventListener("click",()=>Ut(e.dataset.direction)));var kr={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right"};document.addEventListener("keydown",e=>{if(e.ctrlKey||e.metaKey||e.altKey||["INPUT","TEXTAREA","SELECT"].includes(e.target.tagName)||a("deadlock-dialog").open||a("profile-dialog").open||a("success").open||a("solution-lock").open)return;if(Ae()){e.key==="Escape"&&te(!1);return}if(g){e.key==="Escape"&&Qe();return}let t=e.key.length===1?e.key.toLowerCase():e.key;kr[t]?(e.preventDefault(),Ut(kr[t])):t==="z"?(e.preventDefault(),Ht()):t==="y"?(e.preventDefault(),Tr()):t==="r"&&!e.repeat&&(e.preventDefault(),a("restart").click())});var Q;a("board-stage").addEventListener("pointerdown",e=>{e.pointerType==="mouse"||g||p.solved||(Q={x:e.clientX,y:e.clientY,id:e.pointerId},e.isTrusted&&a("board-stage").setPointerCapture(e.pointerId))});a("board-stage").addEventListener("pointerup",e=>{if(!Q||Q.id!==e.pointerId)return;let t=e.clientX-Q.x,r=e.clientY-Q.y;Q=null,!(Math.max(Math.abs(t),Math.abs(r))<24)&&Ut(Math.abs(t)>Math.abs(r)?t>0?"right":"left":r>0?"down":"up")});a("board-stage").addEventListener("pointercancel",()=>Q=null);window.addEventListener("pagehide",ie);document.addEventListener("visibilitychange",()=>{document.hidden&&(g&&Je(),ie()),je(),Re()});window.addEventListener("storage",e=>{if(Y||e.key!==Ne||e.storageArea!==localStorage)return;let t=Et(e.newValue);ee=Math.max(ee,Tt(t)),Fr(t.records)});var Mr;new ResizeObserver(()=>{cancelAnimationFrame(Mr),Mr=requestAnimationFrame(zt)}).observe(a("board-stage"));window.addEventListener("resize",()=>{!He.matches&&a("catalog").classList.contains("open")&&te(!1),zt()});Ve(a("sound"),M?"volume-x":"volume-2",M?"\u5F00\u542F\u97F3\u6548":"\u5173\u95ED\u97F3\u6548");a("sound").setAttribute("aria-pressed",String(!M));ue(Number.isInteger(V?.id)?V.id:1,V,!1);Dt||F("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u8FDB\u5EA6");Ge();function Ar(e){ie(),j=0,ye=!1,It(!1),Nt(!1),Y=!!e,Y?(A=e,V=void 0):Pr(),F(""),Ve(a("sound"),M?"volume-x":"volume-2",M?"\u5F00\u542F\u97F3\u6548":"\u5173\u95ED\u97F3\u6548"),a("sound").setAttribute("aria-pressed",String(!M));let t=V?.id||(Y?he(A,v):1)||v[0].id;ue(t,V,!1)}Sr({onGuest:()=>Ar(null),onLogin:Ar,onBest:(e,t)=>{qt(e,{moves:t})&&Le()},onError:e=>F(e,0)});})();
/*! Bundled license information:

lucide/dist/esm/createElement.js:
lucide/dist/esm/replaceElement.js:
lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/icons/arrow-down.js:
lucide/dist/esm/icons/arrow-left.js:
lucide/dist/esm/icons/arrow-right.js:
lucide/dist/esm/icons/arrow-up.js:
lucide/dist/esm/icons/box.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/chevron-left.js:
lucide/dist/esm/icons/chevron-right.js:
lucide/dist/esm/icons/circle-check.js:
lucide/dist/esm/icons/footprints.js:
lucide/dist/esm/icons/grid-2x2.js:
lucide/dist/esm/icons/lock-keyhole.js:
lucide/dist/esm/icons/maximize.js:
lucide/dist/esm/icons/minimize.js:
lucide/dist/esm/icons/redo-2.js:
lucide/dist/esm/icons/rotate-ccw.js:
lucide/dist/esm/icons/undo-2.js:
lucide/dist/esm/icons/volume-2.js:
lucide/dist/esm/icons/volume-x.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
