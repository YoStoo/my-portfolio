(function () {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

    function showAll() {
        revealItems.forEach(function (item) {
            item.classList.add("is-visible");
        });
    }

    if (reduceMotion) {
        showAll();
        return;
    }

    function revealPassedItems() {
        var triggerLine = window.innerHeight + 80;
        revealItems.forEach(function (item) {
            if (item.classList.contains("is-visible")) {
                return;
            }
            if (item.getBoundingClientRect().top < triggerLine) {
                item.classList.add("is-visible");
            }
        });
    }

    revealPassedItems();
    window.addEventListener("scroll", revealPassedItems, { passive: true });
    window.addEventListener("resize", revealPassedItems);
    window.addEventListener("hashchange", function () {
        window.setTimeout(revealPassedItems, 50);
    });
})();
