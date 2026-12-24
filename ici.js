/* « Je suis ici » — module autonome. Pour le retirer : supprimer la ligne <script src="ici.js"> d'index.html. */
(function(){
var box=document.getElementById("loc");if(!box)return;
var IMG={"-1":["plans/niveau-moins1.jpg",1132,1379],"3":["plans/niveau-3.jpg",1011,1125]};
function parse(t){var o={};t.split(" ").forEach(function(p){var a=p.split(":"),c=a[1].split(",");o[a[0]]=[+c[0],+c[1]];});return o;}
var S1=parse("01:521,259 02:675,235 03:404,291 03A:363,292 04:511,326 05:504,357 06-07-08:675,335 09-10:757,293 11:433,433 11A:318,367 11B:270,337 11C:370,391 12:527,466 14:657,459 15:810,408 16:866,376 16A:847,348 17:243,444 18:406,507 19:381,531 20:502,550 21:490,578 22:657,574 23-24:693,561 25:773,506 26:908,449 26A:955,411 27:273,554 28:374,633 29:493,660 30:482,692 31:678,664 32:726,639 33:676,698 34:727,672 35:845,582 36:935,533 37:951,568 38:195,679 38A:225,621 39:264,709 40:297,686 41:366,715 42:398,730 43:482,764 44A:655,784 44B:687,771 45:770,729 46:820,710 47:881,675 48:980,641 49:156,751 50:240,758 51-52:243,805 53:319,841 54:353,859 55:409,884 56:445,899 56A:498,929 59:675,933 60:750,900 61:781,884 62:828,863 63:861,841 64:925,809 65:929,773 66A:1012,731 66B:1022,763 67:119,825 68:222,876 69:201,898 70:330,938 71:453,997 72:691,1012 73:827,953 74:924,904 76:990,894 77:1051,818 78:176,971 78B:251,1010 79:314,1032 80:348,1043 81:416,1070 82:448,1085 83:767,1069 84:822,1049 85A:869,1024 85B:903,1011 86:956,989 T1:653,851 T2:699,834 T3:530,870 T4:651,899 T5:691,882 T6:530,901 T7:908,736");
var S3=parse("A:379,208 B:499,206 C:612,202 D:714,291 E:255,352 F:312,379 G:703,378 H:760,353 I:190,444 J:396,541 K:682,513 L:792,458 M:424,689 N:583,689 O:425,798 P:587,797 Q:420,849 R:591,853 S:414,914 T:598,913");
/* liste des repères : [libellé, niveau, x, y] */
var pts=[],groups=[];
function group(name,list){var g=[];list.forEach(function(p){g.push(pts.length);pts.push(p);});groups.push([name,g]);}
group("Entrées et salles",[["Entrée principale (niveau -1)","-1",588,1075],["Entrée principale (niveau 3)","3",502,1000],
["Salle 1","-1",60,980],["Salle 2","-1",184,1122],["Salle 3","-1",70,1130],["Salle 4","-1",427,1278],["Salle 5","-1",1103,1000],["Salle 6","-1",1030,1047],["Salle 7","-1",889,1110],["Salle 8","-1",1060,1134],
["Salle Audiologie","-1",165,1042],["Salle Audioprothèse","-1",362,1190],["Salle Implants Auditifs","-1",743,1276],
["Salle 9","3",224,161],["Salle Chirurgie Orale","3",499,92],["Salle Rééducation oro-faciale","3",687,93],["Salle Orthodontie","3",831,168],["Auditorium Lumière","1"]]);
var ex=[];
[].forEach.call(document.querySelectorAll(".expo li"),function(li){
  var n=li.querySelector("span").textContent,b=li.querySelector("b").textContent;
  var m=b.match(/^(Stand|Table) (.+?) Niv\. (-?\d)$/);if(!m)return;
  var k=m[2].split(" ")[0],c=m[3]==="-1"?S1[k]:m[3]==="3"?S3[k]:null;
  if(c)ex.push([n+" — "+m[1].toLowerCase()+" "+m[2],m[3],c[0],c[1]]);
});
group("Exposants",ex);
var num=[];Object.keys(S1).sort(function(a,b){return a.localeCompare(b,"fr",{numeric:true});}).forEach(function(k){num.push([(k.charAt(0)==="T"?"Table ":"Stand ")+k,"-1",S1[k][0],S1[k][1]]);});
Object.keys(S3).forEach(function(k){num.push(["Stand "+k+" (niveau 3)","3",S3[k][0],S3[k][1]]);});
group("Numéros de stand",num);

var st=document.createElement("style");
st.textContent="#ici{padding:0 14px 10px;}#ici select{width:100%;font-size:16px;padding:8px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--text);}#ici p{margin:6px 0 0;font-size:13px;font-weight:700;color:#0a66d0;}#ici p:empty{display:none;}#loc .me{position:absolute;width:18px;height:18px;border-radius:50%;background:#0a7cff;border:3px solid #fff;box-shadow:0 0 0 7px rgba(10,124,255,.3);transform:translate(-50%,-50%);pointer-events:none;}";
document.head.appendChild(st);
var row=document.createElement("div");row.id="ici";
var sel=document.createElement("select");sel.setAttribute("aria-label","Je suis ici");
sel.add(new Option("🔵 Je suis ici : choisir un repère…",""));
groups.forEach(function(g){var o=document.createElement("optgroup");o.label=g[0];g[1].forEach(function(i){o.appendChild(new Option(pts[i][0],pts[i][0]));});sel.appendChild(o);});
var msg=document.createElement("p");row.appendChild(sel);row.appendChild(msg);
box.insertBefore(row,box.querySelector(".lv"));
var lw=box.querySelector(".lw"),lv=box.querySelector(".lv"),img=box.querySelector("img");
var dot=document.createElement("div");dot.className="me";
function apply(){
  if(dot.parentNode)dot.parentNode.removeChild(dot);
  msg.textContent="";
  var p=pts.filter(function(q){return q[0]===sel.value;})[0];if(!p)return;
  var m=box.querySelector(".lt span").textContent.match(/Niv\.\s*(-?\d)/),target=m?m[1]:null;
  var shown=img.getAttribute("src"),mine=IMG[p[1]];
  if(mine&&shown===mine[0]){
    dot.style.left=(100*p[2]/mine[1])+"%";dot.style.top=(100*p[3]/mine[2])+"%";lw.appendChild(dot);
    lw.classList.remove("z");lv.scrollTop=0;lv.scrollLeft=0;   /* plan entier : on voit les deux points */
    msg.textContent="Point bleu : vous · cercle rouge : la salle (même niveau)";
  }else if(target){
    msg.textContent=target===p[1]?"Vous êtes au bon niveau ("+target+")":"Vous êtes au niveau "+p[1]+", la salle est au niveau "+target;
  }
}
sel.addEventListener("change",function(){try{sessionStorage.setItem("afc27ici",sel.value);}catch(e){}apply();});
try{sel.value=sessionStorage.getItem("afc27ici")||"";if(sel.selectedIndex<0)sel.selectedIndex=0;}catch(e){}
new MutationObserver(function(){if(!box.hidden)apply();}).observe(box,{attributes:true,attributeFilter:["hidden"]});
})();
