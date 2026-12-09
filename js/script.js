(() => {
    "use strict";

    const pages = ["home", "guide", "goal", "why", "how", "impact"];
    const issues = document.querySelectorAll(".issue");
    const navButtons = document.querySelectorAll(".nav-btn");
    const navLinks = document.getElementById("navLinks");
    const menuBtn = document.getElementById("menuBtn");
    const checklist = document.getElementById("checklist");
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    function showPage(pageId) {
        if (!pages.includes(pageId)) return;

        issues.forEach((issue) => {
            issue.classList.toggle("active", issue.id === pageId);
        });

        navButtons.forEach((button) => {
            const active = button.dataset.page === pageId;
            button.classList.toggle("active", active);
            button.setAttribute("aria-current", active ? "page" : "false");
        });

        navLinks?.classList.remove("open");
        menuBtn?.setAttribute("aria-expanded", "false");

        const nextHash = `#${pageId}`;
        if (location.hash !== nextHash) {
            history.replaceState(null, "", nextHash);
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    window.showPage = showPage;

    document.querySelectorAll("[data-page]").forEach((el) => {
        el.addEventListener("click", (event) => {
            const pageId = el.dataset.page;
            if (!pageId) return;
            event.preventDefault();
            showPage(pageId);
        });
    });

    menuBtn?.addEventListener("click", () => {
        const isOpen = navLinks?.classList.toggle("open") ?? false;
        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    function updateProgress() {
        if (!checklist || !progressBar || !progressText) return;

        const boxes = checklist.querySelectorAll('input[type="checkbox"]');
        const completed = Array.from(boxes).filter((box) => box.checked).length;
        const total = boxes.length;
        const percent = total ? (completed / total) * 100 : 0;

        progressBar.style.width = `${percent}%`;
        progressText.textContent =
            completed === total && total > 0
                ? "Миссия выполнена: 8 из 8"
                : `Выполнено: ${completed} из ${total}`;
    }

    checklist?.addEventListener("change", updateProgress);
    updateProgress();

    window.addEventListener("hashchange", () => {
        const pageId = location.hash.replace("#", "");
        if (pages.includes(pageId)) showPage(pageId);
    });

    const initialPage = location.hash.replace("#", "");
    if (pages.includes(initialPage)) {
        showPage(initialPage);
    }

    document.addEventListener("keydown", (event) => {
        const current = document.querySelector(".issue.active")?.id;
        const index = pages.indexOf(current);
        if (index < 0) return;

        if (event.key === "ArrowRight" && index < pages.length - 1) {
            showPage(pages[index + 1]);
        }
        if (event.key === "ArrowLeft" && index > 0) {
            showPage(pages[index - 1]);
        }
    });
})();
