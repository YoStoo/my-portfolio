(function () {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    var progressBar = document.querySelector(".scroll-progress-bar");
    var navToggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
    var tiltCards = Array.prototype.slice.call(document.querySelectorAll(".tilt-card"));
    var ticking = false;

    function showAll() {
        revealItems.forEach(function (item) {
            item.classList.add("is-visible");
        });
    }

    function setProgress() {
        if (!progressBar) {
            return;
        }
        var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressBar.style.transform = "scaleX(" + Math.min(1, Math.max(0, ratio)) + ")";
    }

    function setActiveNav() {
        var marker = Math.min(220, window.innerHeight * 0.42);
        var currentId = "home";
        sections.forEach(function (section) {
            if (section.getBoundingClientRect().top <= marker) {
                currentId = section.id;
            }
        });
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 12 && sections.length) {
            currentId = sections[sections.length - 1].id;
        }
        navLinks.forEach(function (link) {
            var isActive = link.getAttribute("href") === "#" + currentId;
            link.classList.toggle("is-active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function closeMenu() {
        if (!navToggle || !nav) {
            return;
        }
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
    }

    function openMenu() {
        if (!navToggle || !nav) {
            return;
        }
        navToggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("nav-open");
    }

    function revealPassedItems() {
        var triggerLine = window.innerHeight + 80;
        revealItems.forEach(function (item) {
            if (item.classList.contains("is-visible")) {
                return;
            }
            if (item.getBoundingClientRect().top < triggerLine) {
                item.classList.add("is-visible");
                window.setTimeout(function () {
                    item.style.transitionDelay = "0ms";
                }, 520);
            }
        });
    }

    function animateCounter(el) {
        if (el.getAttribute("data-counted") === "true") {
            return;
        }
        el.setAttribute("data-counted", "true");
        var target = Number(el.getAttribute("data-count"));
        if (!isFinite(target)) {
            return;
        }
        if (reduceMotion) {
            el.textContent = String(target);
            return;
        }
        var start = performance.now();
        var duration = 1100;
        el.textContent = "0";

        function tick(now) {
            var t = Math.min(1, (now - start) / duration);
            var eased = 1 - Math.pow(1 - t, 3);
            el.textContent = String(Math.round(target * eased));
            if (t < 1) {
                window.requestAnimationFrame(tick);
            } else {
                el.textContent = String(target);
            }
        }

        window.requestAnimationFrame(tick);
    }

    function watchCounters() {
        counters.forEach(function (el) {
            if (el.getBoundingClientRect().top < window.innerHeight + 40) {
                animateCounter(el);
            }
        });
    }

    function onScrollFrame() {
        ticking = false;
        setProgress();
        setActiveNav();
        if (!reduceMotion) {
            revealPassedItems();
            watchCounters();
        }
    }

    function requestTick() {
        if (ticking) {
            return;
        }
        ticking = true;
        window.requestAnimationFrame(onScrollFrame);
    }

    function bindTilt(card) {
        var frame = 0;
        var nextEvent = null;

        function applyTilt() {
            frame = 0;
            if (!nextEvent) {
                return;
            }
            var rect = card.getBoundingClientRect();
            var px = (nextEvent.clientX - rect.left) / rect.width;
            var py = (nextEvent.clientY - rect.top) / rect.height;
            var rotateX = (0.5 - py) * 7;
            var rotateY = (px - 0.5) * 9;
            card.style.setProperty("--spot-x", (px * 100).toFixed(2) + "%");
            card.style.setProperty("--spot-y", (py * 100).toFixed(2) + "%");
            card.style.transform = "perspective(1000px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg) translateY(-8px)";
        }

        card.addEventListener("pointerenter", function () {
            card.classList.add("is-tilting");
        });

        card.addEventListener("pointermove", function (event) {
            nextEvent = event;
            if (!frame) {
                frame = window.requestAnimationFrame(applyTilt);
            }
        });

        card.addEventListener("pointerleave", function () {
            nextEvent = null;
            card.classList.remove("is-tilting");
            card.style.transform = "";
        });
    }

    revealItems.forEach(function (item, index) {
        item.style.setProperty("--reveal-delay", ((index % 5) * 55) + "ms");
    });

    if (navToggle && nav) {
        navToggle.addEventListener("click", function () {
            if (navToggle.getAttribute("aria-expanded") === "true") {
                closeMenu();
            } else {
                openMenu();
            }
        });

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                closeMenu();
                link.blur();
            });
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                closeMenu();
            }
        });
    }

    if (reduceMotion) {
        showAll();
        counters.forEach(function (el) {
            el.textContent = el.getAttribute("data-count") || el.textContent;
        });
    } else {
        revealPassedItems();
        watchCounters();
        if (finePointer) {
            tiltCards.forEach(bindTilt);
        }
    }

    setProgress();
    setActiveNav();
    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick);
    window.addEventListener("hashchange", function () {
        window.setTimeout(requestTick, 50);
        closeMenu();
    });
})();
