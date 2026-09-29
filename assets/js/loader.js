(function () {
    // Elements
    const loader = document.getElementById('site-loader');
    const percentEl = document.getElementById('loader-percentage');
    const srEl = document.getElementById('loader-sr');
    const progressCircle = document.querySelector('.loader-ring circle.progress');

    // Circle configuration
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    if (progressCircle) {
        progressCircle.style.strokeDasharray = circumference;
        progressCircle.style.strokeDashoffset = circumference;
    }

    // Utility to set percentage (0-100)
    function setProgress(p) {
        const pct = Math.max(0, Math.min(100, Math.round(p)));
        const offset = circumference - (pct / 100) * circumference;
        if (progressCircle) progressCircle.style.strokeDashoffset = offset;
        if (percentEl) percentEl.textContent = pct + '%';
        if (srEl) srEl.textContent = 'Loading ' + pct + ' percent';
    }

    // Gather loadable resources (images, videos, and stylesheets are tricky but images/videos are main)
    const images = Array.from(document.images);
    const videos = Array.from(document.getElementsByTagName('video'));
    const resources = [];

    images.forEach(img => {
        // ignore images with no src set
        if (img.src) resources.push({ el: img, type: 'image' });
    });
    videos.forEach(video => {
        const srcAttr = video.currentSrc || video.getAttribute('src') || (video.querySelector('source') && video.querySelector('source').src);
        if (srcAttr) resources.push({ el: video, type: 'video' });
    });

    // If no resources, rely on window load event and a minimal animation
    let loadedCount = 0;
    const total = Math.max(1, resources.length);

    // When one resource finishes, increment
    function onResourceLoaded() {
        loadedCount++;
        const pct = (loadedCount / total) * 95; // cap at 95% until window load
        setProgress(pct);
    }

    // Attach listeners
    resources.forEach(r => {
        if (r.type === 'image') {
            if (r.el.complete) {
                onResourceLoaded();
            } else {
                r.el?.addEventListener('load', onResourceLoaded, { once: true });
                r.el?.addEventListener('error', onResourceLoaded, { once: true });
            }
        } else if (r.type === 'video') {
            // treat 'loadedmetadata' as a sign
            if (r.el.readyState >= 1) {
                onResourceLoaded();
            } else {
                r.el?.addEventListener('loadedmetadata', onResourceLoaded, { once: true });
                r.el?.addEventListener('error', onResourceLoaded, { once: true });
            }
        }
    });

    // safety: incremental animation if resources are slow to register
    let fakeProgress = 0;
    const fakeInterval = setInterval(() => {
        if (loadedCount === total) {
            clearInterval(fakeInterval);
            return;
        }
        fakeProgress = Math.min(60, fakeProgress + Math.random() * 4); // slowly grow up to 60%
        setProgress(fakeProgress);
    }, 400);

    // When window fully loads, finalize to 100% and hide loader
    window.addEventListener('load', () => {
        clearInterval(fakeInterval);
        let current = parseInt(percentEl.textContent, 10) || 0;
        const step = () => {
            current = Math.min(100, current + Math.max(1, Math.round((100 - current) / 8)));
            setProgress(current);
            if (current < 100) requestAnimationFrame(step);
            else {
                // Animate loader zoom-in blur fade out only on loader
                loader.classList.add('exiting');

                loader?.addEventListener('animationend', () => {
                    if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
                });
            }
        };
        step();
    });

    // In case the page never fires load (rare), hide after 10s
    setTimeout(() => {
        if (document.getElementById('site-loader')) {
            setProgress(100);
            loader.classList.add('hidden');
            setTimeout(() => {
                if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
            }, 450);
        }
    }, 10000);
})();
