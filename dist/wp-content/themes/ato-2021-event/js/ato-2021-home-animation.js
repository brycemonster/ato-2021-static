document.addEventListener("DOMContentLoaded", function(event) {
    // console.clear();
    gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

    gsap.defaults({
        overwrite: 'auto'
    });

    // hide container and all astros
    gsap.set([".single-astros", "#mercury","#gemini", "#apollo", "#moonwalk", "#escape", "#future", "#hearts"], {autoAlpha: 0});
    
    // Show container
    gsap.set(".single-astros", {autoAlpha: 1});
    gsap.to("#mercury", {autoAlpha: 1, duration: 1})
    gsap.to("#hearts", {autoAlpha: 1, duration: 1, delay: 1})

    
    // hearts
    var heartTL = gsap.timeline({repeat: -1});
    // heart 1
    heartTL.to('#heart1', { rotation: 20, duration: 3, repeat: -1, transformOrigin:"center center", yoyo: true, ease: "sine.inOut" }, 0);
    heartTL.to('#heart1', { scale: 1.5, duration: 3, repeat: -1, transformOrigin:"center center", yoyo: true, ease: "sine.inOut" }, 0);
    // heart 2
    heartTL.to('#heart2', { x: -25, y: -30, duration: 5, ease: "sine.inOut", repeat: -1, transformOrigin:"center center", yoyo: true }, 0);
    // heart 3
    heartTL.to('#heart3', { duration: 40, motionPath: { path: "#heart3path path", autoRotate: false, align: "#heart3path path", alignOrigin: [0.5, 0.5], start: 1, end: 0 }, repeat: -1, transformOrigin:"center center", ease: "none" }, 0);
    // heart 4
    heartTL.to('#heart4', { duration: 30, motionPath: { path: "#heart4path path", autoRotate: false, align: "#heart4path path", alignOrigin: [0.5, 0.5], }, repeat: -1, transformOrigin:"center center", ease: "none" }, 0);
    heartTL.to('#heart4', { duration: 5, rotation: -45, repeat: -1, yoyo: true, transformOrigin:"center center", ease: "none" }, 0);
    // heart 5
    heartTL.to('#heart5', { x: -25, y: -50, duration: 7, rotation: -40, repeat: -1, yoyo: true, transformOrigin:"center center", ease: "sine.inOut" }, 0);


    // hearts Finale
    var finaleHeartTL = gsap.timeline({repeat: -1});
    finaleHeartTL.to('#group-heart1', { rotation: 20, duration: 3, repeat: -1, transformOrigin:"center center", yoyo: true, ease: "sine.inOut" }, 0);
    finaleHeartTL.to('#group-heart2', { scale: 1.5, duration: 3, repeat: -1, transformOrigin:"center center", yoyo: true, ease: "sine.inOut" }, 0);
    finaleHeartTL.to('#group-heart3', { x: -25, y: -30, duration: 5, ease: "sine.inOut", repeat: -1, transformOrigin:"center center", yoyo: true }, 0);
    finaleHeartTL.to('#group-heart4', { duration: 5, rotation: -45, repeat: -1, yoyo: true, transformOrigin:"center center", ease: "none" }, 0);
    finaleHeartTL.to('#group-heart5', { x: -25, y: -50, duration: 7, rotation: -40, repeat: -1, yoyo: true, transformOrigin:"center center", ease: "sine.inOut", delay: 0.2 }, 0);
    finaleHeartTL.to('#group-heart6', { rotation: 20, duration: 3, repeat: -1, transformOrigin:"center center", yoyo: true, ease: "sine.inOut" }, 0);
    finaleHeartTL.to('#group-heart7', { scale: 1.5, duration: 3, repeat: -1, transformOrigin:"center center", yoyo: true, ease: "sine.inOut" }, 0);
    finaleHeartTL.to('#group-heart8', { x: -25, y: -30, duration: 5, ease: "sine.inOut", repeat: -1, transformOrigin:"center center", yoyo: true }, 0);
    finaleHeartTL.to('#group-heart9', { duration: 5, rotation: -45, repeat: -1, yoyo: true, transformOrigin:"center center", ease: "none" }, 0);
    finaleHeartTL.pause();
    
    
    ScrollTrigger.matchMedia({
	
        // desktop
        "(min-width: 800px)": function() {
            // Mercury to Gemini
            ScrollTrigger.create({
                trigger: "#mercury2gemini",
                start: "top top",
                end: "bottom bottom",
                onUpdate: function (self) {
                    fadeAstros('#mercury', '#gemini', self.direction);
                }
            });

            // Gemini to Apollo
            ScrollTrigger.create({
                trigger: "#gemini2apollo",
                start: "top top",
                end: "bottom bottom",
                onUpdate: function (self) {
                    // console.log("gemini 2 apollo")
                    fadeAstros('#gemini', '#apollo', self.direction);
                }
            });

            // Apollo to Moonwalk
            ScrollTrigger.create({
                trigger: "#apollo2moonwalk",
                start: "top top",
                end: "bottom bottom",
                onUpdate: function (self) {
                    // console.log("apollo 2 moonwalk")
                    fadeAstros('#apollo', '#moonwalk', self.direction);
                }
            });

            // Apollo to Moonwalk
            ScrollTrigger.create({
                trigger: "#moonwalk2escape",
                start: "top top",
                end: "bottom bottom",
                onUpdate: function (self) {
                    // console.log("moonwalk 2 escape")
                    fadeAstros('#moonwalk', '#escape', self.direction);
                }
            });

            // Escape to Future
            ScrollTrigger.create({
                trigger: "#escape2future",
                start: "top top",
                end: "bottom bottom 20%",
                onUpdate: function (self) {
                    // console.log("escape2future")
                    fadeAstros('#escape', '#future', self.direction);
                }
            });

            // Escape to Future
            ScrollTrigger.create({
                trigger: "#futureout",
                start: "top top",
                end: "bottom bottom",
                onUpdate: function (self) {
                    // console.log("escape 2 future")
                    fadeAstros('#future', null, self.direction);
                    fadeHearts(self.direction);
                }
            });

            ScrollTrigger.create({
                trigger: "#finale",
                start: "top bottom",
                // markers: true,
                onUpdate: function () {
                    finaleHeartTL.play();
                }, 
                onLeaveBack: function () {
                    finaleHeartTL.pause();
                },
                onLeave: function () {
                    finaleHeartTL.pause();
                }
            });

            // play hearts
            heartTL.play();
        },

        // mobile
        "(max-width: 799px)": function() {
            // stop hearts
            heartTL.pause();
            finaleHeartTL.pause();
            
        },

        // all 
        "all": function() {
            
        }
    });
    

    function fadeHearts (direction) {
        if (direction === -1) {
            gsap.to('#hearts', { autoAlpha: 1, duration: 1, overwrite: true, onComplete: function () {
                heartTL.play();
            } })
        } else {
            gsap.to('#hearts', { autoAlpha: 0, duration: 0.25, overwrite: true, onComplete: function () {
                heartTL.pause();
            } })
        }
    }

    function fadeAstros (ref1, ref2, direction) {
        if (direction === -1) {
            if (ref1 !== null) gsap.to(ref1, {autoAlpha: 1, duration: 1.5});
            if (ref2 !== null) gsap.to(ref2, {autoAlpha: 0, duration: 0.5});
        } else {
            if (ref1 !== null) gsap.to(ref1, {autoAlpha: 0, duration: 0.5});
            if (ref2 !== null) gsap.to(ref2, {autoAlpha: 1, duration: 1.5});
        }   
    }

});