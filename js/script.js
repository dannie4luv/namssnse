document.addEventListener('DOMContentLoaded', function(){

  // Gallery Lightbox
  const galleryItems = document.querySelectorAll('.gallery-item img');
  galleryItems.forEach(img=>{
    img.addEventListener('click', ()=>{
      const overlay=document.createElement('div');
      overlay.id='lightbox-overlay';
      overlay.style.position='fixed';
      overlay.style.top=0;
      overlay.style.left=0;
      overlay.style.width='100%';
      overlay.style.height='100%';
      overlay.style.background='rgba(0,0,0,0.8)';
      overlay.style.display='flex';
      overlay.style.justifyContent='center';
      overlay.style.alignItems='center';
      overlay.style.zIndex=1000;
      document.body.appendChild(overlay);

      const largeImg=document.createElement('img');
      largeImg.src=img.src;
      largeImg.alt=img.alt;
      largeImg.style.maxWidth='90%';
      largeImg.style.maxHeight='90%';
      largeImg.style.borderRadius='10px';
      overlay.appendChild(largeImg);

      overlay.addEventListener('click', ()=>{document.body.removeChild(overlay);});
    });
  });

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  menuToggle.addEventListener('click', ()=>{
    navMenu.querySelector('ul').classList.toggle('show');
  });

  // Slideshow for Hero
  const slides = document.querySelectorAll('.hero .slideshow img');
  let currentSlide = 0;
  slides[currentSlide].style.opacity = 1;
  setInterval(()=>{
    slides[currentSlide].style.opacity = 0;
    currentSlide = (currentSlide+1)%slides.length;
    slides[currentSlide].style.opacity = 1;
  },4000);

});