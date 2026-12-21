var NUM="966554015335", MSG="السلام عليكم، أريد الاستفسار عن خدمة صيانة وتصليح وتنظيف الأفران";
function wa(t){return "https://wa.me/"+NUM+"?text="+encodeURIComponent(t||MSG)}
document.getElementById("waFloat").href=wa(MSG);
document.getElementById("waFloat").target="_blank";
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.getAttribute("data-wa"));a.target="_blank";a.rel="noopener"});
var w=document.getElementById("welcome");
setTimeout(function(){w.classList.add("show")},2000);
w.querySelector(".x").addEventListener("click",function(){w.classList.remove("show")});
window.addEventListener("load",function(){
  var g=document.getElementById("gallery");
  var shown=Array.prototype.some.call(g.querySelectorAll("figure"),function(f){return f.style.display!=="none"});
  if(!shown)g.style.display="none";
});

/* إبقاء الإضاءة على رابط التنقل الذي تم الضغط عليه */
document.querySelectorAll("nav a").forEach(function(a){
  a.addEventListener("click",function(){
    document.querySelectorAll("nav a.on").forEach(function(o){o.classList.remove("on")});
    a.classList.add("on");
  });
});
