Shery.mouseFollower();
Shery.makeMagnet(".magnet");
Shery.hoverWithMediaCircle(".hvr", {videos: [""]})

gsap.to(".fleftelem",{
  scrollTrigger: {
    trigger: '#fimages',
    pin: true,
    start: "top top",
    end: "bottom bottom",
    endTrigger: ".last",
    scrub:1
  },
  y:"-300%",
  ease: Power1
})

let sections = document.querySelectorAll(".fleftelem")
Shery.imageEffect(".images",{
    style: 5,
    config:{onMouse:{value:1}},
    slideStyle: (setscroll) => {
      sections.forEach(function(section){
        ScrollTrigger.create({
            trigger: section,
            start: "top top",
            scrub: 1,
            onUpdate: function(prog){
                setscroll(prog.progress)
            }
        })
      })
    }
})