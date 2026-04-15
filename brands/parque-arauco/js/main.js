gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray(".section").forEach(s=>{
gsap.from(s,{opacity:0,y:50,duration:1,scrollTrigger:{trigger:s,start:"top 80%"}});
});
