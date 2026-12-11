(function(){
  "use strict";
  function fallbackCopy(text){
    var ta=document.createElement("textarea");
    ta.value=text;ta.setAttribute("readonly","");
    ta.style.position="fixed";ta.style.top="-1000px";
    document.body.appendChild(ta);ta.select();
    var ok=false;
    try{ok=document.execCommand("copy");}catch(e){ok=false;}
    document.body.removeChild(ta);return ok;
  }
  function mark(btn,state,label){
    btn.dataset.state=state;btn.textContent=label;
    setTimeout(function(){delete btn.dataset.state;btn.textContent="Sao chép";},2200);
  }
  document.addEventListener("click",function(ev){
    var btn=ev.target.closest("button.copy");
    if(!btn)return;
    var box=document.getElementById(btn.dataset.target);
    if(!box)return;
    var text=box.textContent;
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){mark(btn,"done","Đã sao chép");},
        function(){mark(btn,fallbackCopy(text)?"done":"fail",fallbackCopy(text)?"Đã sao chép":"Chưa sao chép được");});
    }else{mark(btn,fallbackCopy(text)?"done":"fail",fallbackCopy(text)?"Đã sao chép":"Chưa sao chép được");}
  });
  // In ra thi mo het cac khoi dang gập de khong mat noi dung.
  window.addEventListener("beforeprint",function(){
    document.querySelectorAll("details").forEach(function(d){d.dataset.wasOpen=d.open?"1":"0";d.open=true;});
  });
  window.addEventListener("afterprint",function(){
    document.querySelectorAll("details").forEach(function(d){if(d.dataset.wasOpen==="0")d.open=false;});
  });
  var here=location.pathname.split("/").pop()||"index.html";
  if(/^(?:hd|ct)-/.test(here))here="huong-dan.html";
  document.querySelectorAll("nav.top a").forEach(function(a){
    if(a.getAttribute("href")===here)a.setAttribute("aria-current","page");
  });
  var fbtns=[].slice.call(document.querySelectorAll(".filters .f-btn"));
  if(fbtns.length){
    var fitems=[].slice.call(document.querySelectorAll("[data-group-item]"));
    var counts={};
    fitems.forEach(function(el){var g=el.dataset.groupItem;counts[g]=(counts[g]||0)+1;});
    fbtns.forEach(function(b){
      var g=b.dataset.group;
      b.textContent=b.textContent+" ("+(g==="all"?fitems.length:(counts[g]||0))+")";
      b.addEventListener("click",function(){
        fbtns.forEach(function(x){x.classList.toggle("on",x===b);});
        fitems.forEach(function(el){el.hidden=!(g==="all"||el.dataset.groupItem===g);});
      });
    });
  }
})();
