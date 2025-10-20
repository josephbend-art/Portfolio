// Floating Hamburger Menu Toggle
const floatingHamburger = document.getElementById("floating-hamburger");
const floatingNav = document.getElementById("floating-nav");
const floatingMenu = document.getElementById("floating-menu");

floatingHamburger.addEventListener("click", () => {
  floatingNav.classList.toggle("active");
});

// Scroll animation for floating menu
window.addEventListener("scroll", () => {
  if(window.scrollY > 150) floatingMenu.style.opacity = "1";
  else floatingMenu.style.opacity = "0";
});

// Section scroll animations
const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
}, {threshold:0.1});
sections.forEach(section => observer.observe(section));

// Gallery filter
const filterButtons = document.querySelectorAll(".filter-buttons button");
const artCards = document.querySelectorAll(".art-card");
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    artCards.forEach(card => {
      if(filter === "all" || card.dataset.category === filter) card.style.display = "block";
      else card.style.display = "none";
    });
  });
});

// Testimonials carousel
const testimonials = document.querySelectorAll(".testimonial");
let tIndex = 0;
function showTestimonial() {
  testimonials.forEach(t => t.classList.remove("active"));
  testimonials[tIndex].classList.add("active");
  tIndex = (tIndex + 1) % testimonials.length;
}
showTestimonial();
setInterval(showTestimonial, 5000);

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("caption");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const galleryImages = Array.from(document.querySelectorAll(".art-card img"));
let currentIndex = 0;
let startX=0,endX=0;

galleryImages.forEach((img,index)=>{
  img.addEventListener("click",()=>{
    currentIndex=index;
    openLightbox();
  });
});

function openLightbox(){
  lightbox.classList.add("show");
  updateLightbox();
}
function updateLightbox(){
  const img = galleryImages[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  caption.textContent = img.alt;
}
prevBtn.addEventListener("click",()=>{currentIndex=(currentIndex-1+galleryImages.length)%galleryImages.length;updateLightbox();});
nextBtn.addEventListener("click",()=>{currentIndex=(currentIndex+1)%galleryImages.length;updateLightbox();});
closeBtn.addEventListener("click",()=>{lightbox.classList.remove("show");});
lightbox.addEventListener("click",e=>{if(e.target===lightbox) lightbox.classList.remove("show");});
document.addEventListener("keydown",e=>{
  if(lightbox.classList.contains("show")){
    if(e.key==="ArrowLeft") prevBtn.click();
    if(e.key==="ArrowRight") nextBtn.click();
    if(e.key==="Escape") closeBtn.click();
  }
});
// Touch swipe
lightbox.addEventListener("touchstart",e=>{startX=e.touches[0].clientX;});
lightbox.addEventListener("touchend",e=>{endX=e.changedTouches[0].clientX;if(startX-endX>50) nextBtn.click();if(endX-startX>50) prevBtn.click();});
