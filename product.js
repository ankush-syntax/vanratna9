/*============GSAP REGISTER==============*/
gsap.registerPlugin(ScrollTrigger);

/*==========HERO INTRO==============*/
const heroTL = gsap.timeline({
    defaults:{
        ease:"power4.out"
    }
});
heroTL
.from(".hero-tag",{
    y:40,
    opacity:0,
    duration:.8
})

.from(".hero-title",{
    y:70,
    opacity:0,
    duration:1
},"-=.4")

.from(".hero-text",{
    y:40,
    opacity:0,
    duration:.8
},"-=.6")

.from(".hero-buttons",{
    y:40,
    opacity:0,
    duration:.8
},"-=.5")

.from(".hero-image",{
    x:120,
    opacity:0,
    scale:.8,
    duration:1.2
},"-=1");

/*========BACKGROUND PARALLAX========*/
gsap.to(".product-hero",{
    backgroundPosition:"50% 80%",
    ease:"none",
    scrollTrigger:{
        trigger:".product-hero",
        start:"top top",
        end:"bottom top",
        scrub:true
    }
});

/*========PRODUCT IMAGE PARALLAX============*/
gsap.to(".hero-image img",{
    y:-80,
    ease:"none",
    scrollTrigger:{
        trigger:".product-hero",
        start:"top top",
        end:"bottom top",
        scrub:true
    }
});

/*================BUTTON HOVER===============*/
document.querySelectorAll(".hero-buttons a").forEach(btn=>{
    btn.addEventListener("mouseenter",()=>{
        gsap.to(btn,{
            scale:1.05,
            duration:.25
        });
    });

    btn.addEventListener("mouseleave",()=>{
        gsap.to(btn,{
            scale:1,
            duration:.25
        });
    });
});

/*==========FLOATING IMAGE===============*/
gsap.to(".hero-image img",{
    y:-18,
    repeat:-1,
    yoyo:true,
    duration:2.8,
    ease:"sine.inOut"
});

/*==========HERO TITLE SHINE===========*/
gsap.to(".hero-title span",{
    color:"#FFE28A",
    repeat:-1,
    yoyo:true,
    duration:2
});

/*==========================================
        OUR COLLECTION
==========================================*/

gsap.registerPlugin(ScrollTrigger);

/* Section Title */
gsap.from(".section-title", {
    scrollTrigger: {
        trigger: ".product-details",
        start: "top 80%",
        toggleActions: "play none none none"
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
});

/* Product Cards */
gsap.from(".product-card", {
    scrollTrigger: {
        trigger: ".product-grid",
        start: "top 75%",
        toggleActions: "play none none none"
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
});

/* Card Hover Animation */
document.querySelectorAll(".product-card").forEach((card) => {

    card.addEventListener("mouseenter", () => {
        gsap.to(card.querySelector(".product-image img"), {
            scale: 1.06,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    card.addEventListener("mouseleave", () => {
        gsap.to(card.querySelector(".product-image img"), {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });

});