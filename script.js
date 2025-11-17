document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    const heroVideo = document.querySelector(".hero-video");
    const line1 = document.querySelector(".line1");
    const line2 = document.querySelector(".line2");

    const heroTL = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true
        }
    });

    heroTL.to(heroVideo, {
        width: "40%",
        height: "20%",
        top: "50%",
        left: "50%",
        borderRadius: "40px",
        xPercent: -50,
        yPercent: -50,
        duration: 1,
        ease: "power1.out"
    });

    heroTL.fromTo(line1, { x: "-100%" }, { x: "100%", ease: "linear", duration: 1 }, "<");
    heroTL.fromTo(line2, { x: "100%" }, { x: "-100%", ease: "linear", duration: 1 }, "<");
});

document.addEventListener("DOMContentLoaded", () => {

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    const services = gsap.utils.toArray(".service");

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const service = entry.target;
            const imgContainer = service.querySelector(".img");

            ScrollTrigger.create({
                trigger: service,
                start: "bottom bottom",
                end: "top top",
                scrub: true,
                onUpdate: (self) => {
                    let progress = self.progress;
                    let newWidth = 30 + 70 * progress;
                    gsap.to(imgContainer, {
                        width: newWidth + "%",
                        duration: 0.1,
                        ease: "none",
                    });
                },
            });

            ScrollTrigger.create({
                trigger: service,
                start: "top bottom",
                end: "top top",
                scrub: true,
                onUpdate: (self) => {
                    let progress = self.progress;
                    gsap.to(imgContainer, {
                        height: (210 + 300 * progress) + "px",
                        duration: 0.1,
                        ease: "none"
                    });
                },
            });

            obs.unobserve(service);
        });
    }, { threshold: 0.1 });

    services.forEach(service => observer.observe(service));
});
