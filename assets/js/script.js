gsap.registerPlugin(ScrollTrigger);

let slides = gsap.utils.toArray(".slide");

// Timeline for horizontal sliding with overlap
let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".section_two",
    pin: true,
    scrub: 1,
    start: "top top",
    end: "+=" + (slides.length * 300),
  }
});

slides.forEach((slide, i) => {
  if (i !== slides.length - 1) {
    tl.to(".slides", { xPercent: -100 * (i + 1) }, "+=0.3"); 
    
  }
});


 

