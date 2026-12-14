const menuButton=document.querySelector(".menu-toggle");
const navigation=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{const open=navigation.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");});
navigation?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navigation.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");menuButton?.setAttribute("aria-label","Open menu");}));
document.querySelector("#year").textContent=new Date().getFullYear();
const slides=[...document.querySelectorAll(".hero-slide")],count=document.querySelector(".slide-count b");let current=0;
function showSlide(index){current=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle("active",i===current));if(count)count.textContent=String(current+1).padStart(2,"0");}
document.querySelector(".slide-prev")?.addEventListener("click",()=>showSlide(current-1));
document.querySelector(".slide-next")?.addEventListener("click",()=>showSlide(current+1));
let slideshow;if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){slideshow=window.setInterval(()=>showSlide(current+1),6500);document.querySelectorAll(".slide-controls button").forEach(button=>button.addEventListener("click",()=>{window.clearInterval(slideshow);slideshow=window.setInterval(()=>showSlide(current+1),6500);}));}
document.querySelectorAll(".gallery-item,.room-card .image-link").forEach(link=>link.addEventListener("click",event=>{event.preventDefault();window.open(link.href,"_blank","noopener");}));