(function(){
  var BP = 900;
  var root = document.documentElement;
  var toggle = document.getElementById("navtoggle");
  var menu = document.getElementById("mobmenu");
  function closeMenu(){
    if(!menu) return;
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded","false");
    toggle.setAttribute("aria-label","Open menu");
    root.style.overflow = "";
  }
  if(toggle && menu){
    toggle.addEventListener("click", function(){
      var open = !menu.classList.contains("open");
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      root.style.overflow = open ? "hidden" : "";
    });
    window.addEventListener("resize", function(){ if(window.innerWidth > BP) closeMenu(); });
    menu.addEventListener("click", function(e){ if(e.target.tagName === "A") closeMenu(); });
  }
  var drops = document.querySelectorAll(".drop-btn");
  Array.prototype.forEach.call(drops, function(b){
    b.addEventListener("click", function(){
      var li = b.parentNode;
      var open = !li.classList.contains("open");
      Array.prototype.forEach.call(document.querySelectorAll(".navlinks > li.open"), function(x){ x.classList.remove("open"); var xb = x.querySelector(".drop-btn"); if(xb) xb.setAttribute("aria-expanded","false"); });
      li.classList.toggle("open", open);
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function(e){
    if(!e.target.closest || e.target.closest(".navlinks")) return;
    Array.prototype.forEach.call(document.querySelectorAll(".navlinks > li.open"), function(x){ x.classList.remove("open"); });
  });
  function setH(btn, open){
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if(!panel) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
  }
  var qs = document.querySelectorAll(".faq-q");
  Array.prototype.forEach.call(qs, function(btn){
    btn.addEventListener("click", function(){ setH(btn, btn.getAttribute("aria-expanded") !== "true"); });
  });
  window.addEventListener("resize", function(){
    Array.prototype.forEach.call(qs, function(btn){ if(btn.getAttribute("aria-expanded") === "true") setH(btn, true); });
  });
  var fab = document.getElementById("callfab");
  var foot = document.querySelector("footer");
  if(fab && foot && "IntersectionObserver" in window){
    new IntersectionObserver(function(en){
      en.forEach(function(x){ fab.classList.toggle("hide", x.isIntersecting); });
    }, {threshold: 0}).observe(foot);
  }
})();
