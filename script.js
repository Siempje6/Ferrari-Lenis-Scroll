document.addEventListener("DOMContentLoaded", () => {

    // LENIS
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

            // WIDTH ANIMATION (30% → 100%)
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

            // HEIGHT ANIMATION (210px → 510px)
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
