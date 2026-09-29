document.addEventListener("DOMContentLoaded", () => {
    // Ensure GSAP and ScrollTrigger are loaded
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn("GSAP or ScrollTrigger is not loaded.");
        return;
    }

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const container = document.querySelector("#product-highlight-scroll");

    if (!container) return; // Exit if the section is not on the page

    const textPanels = gsap.utils.toArray(".ph-text-panel");
    const imgPanels = gsap.utils.toArray(".ph-img-panel");

    // Initial state setup
    // Panel 1 is visible immediately.
    gsap.set(textPanels[0], { opacity: 1, visibility: "visible", y: "0%" });
    gsap.set(imgPanels[0], { opacity: 1, visibility: "visible", y: "0%" });

    // Other panels are hidden, texts start from BOTTOM, images from TOP
    gsap.set(textPanels.slice(1), { opacity: 0, visibility: "hidden", y: "100%" });
    gsap.set(imgPanels.slice(1), { opacity: 0, visibility: "hidden", y: "-100%" });

    // Create a timeline pinned to the container
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: container,
            start: "top top",      // pin when the top of the container hits the top of the viewport
            // Extended end distance to account for the extra pauses at the end and in-between panels
            end: () => `+=${container.offsetHeight * (textPanels.length * 1.75)}`, // Scroll duration based on prolonged pauses
            scrub: 1,              // smooth scrubbing, takes 1 second to "catch up" to the scrollbar
            pin: true,             // pin the container
            anticipatePin: 1,      // helps avoid jumpiness
            snap: {
                snapTo: "labels",  // snap to the closest label in the timeline
                duration: { min: 0.2, max: 0.6 }, // snapping animation duration depending on distance
                delay: 0.1,        // wait to snap after scrolling stops
                ease: "power1.inOut"
            }
        }
    });

    // Build the animations
    // Add a label for the first panel which is already in view, then add a pause
    tl.addLabel("panel0");
    tl.to({}, { duration: 0.75 }); // Pause on panel 0

    // Loop through panels starting from the second one (index 1)
    textPanels.forEach((panel, i) => {
        if (i === 0) return; // Skip the first as it's already in view

        // Use the current timeline duration to sync all transitions
        const animStart = tl.duration();

        // Animate CURRENT text out (move UP [-100%] and fade out)
        tl.to(textPanels[i - 1], {
            y: "-100%",
            opacity: 0,
            ease: "power1.inOut",
            duration: 1
        }, animStart);

        // Animate NEXT text in (move from BOTTOM [100%] to 0 and fade in)
        tl.to(textPanels[i], {
            y: "0%",
            opacity: 1,
            visibility: "visible",
            ease: "power1.inOut",
            duration: 1
        }, animStart);

        // Animate CURRENT image out (move DOWN [100%] and fade out)
        tl.to(imgPanels[i - 1], {
            y: "100%",
            opacity: 0,
            ease: "power1.inOut",
            duration: 1
        }, animStart);

        // Animate NEXT image in (move from TOP [-100%] to 0 and fade in)
        tl.to(imgPanels[i], {
            y: "0%",
            opacity: 1,
            visibility: "visible",
            ease: "power1.inOut",
            duration: 1
        }, animStart);

        // Add a target label when this next panel is fully in view (for snapping)
        tl.addLabel("panel" + i);

        // Add a dummy period so the panel stays in the middle of the screen during scroll longer.
        tl.to({}, { duration: 0.75 });
    });
});
