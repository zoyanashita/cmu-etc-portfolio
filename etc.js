// ETC portfolio page: nav toggle, project count, lightbox for every [data-lightbox] button.
(function () {
    // ---------- mobile nav ----------
    const toggle = document.querySelector(".nav__toggle");
    const links = document.getElementById("nav-links");
    if (toggle && links) {
        toggle.addEventListener("click", () => {
            const open = links.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(open));
        });
        links.addEventListener("click", (e) => {
            if (e.target.closest("a")) {
                links.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    // ---------- small housekeeping ----------
    const count = document.getElementById("project-count");
    if (count) count.textContent = document.querySelectorAll(".etc-projects > li").length;
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    // ---------- contact form: opens the visitor's email app, pre-filled ----------
    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = form.elements.name.value.trim();
            const msg = form.elements.message.value.trim();
            const subject = "Portfolio message from " + name;
            window.location.href = "mailto:" + form.dataset.to +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(msg + "\n\n— " + name);
        });
    }

    // ---------- lightbox ----------
    const box = document.getElementById("lightbox");
    if (!box || typeof box.showModal !== "function") return;
    const body = box.querySelector(".lightbox__body");
    const title = box.querySelector(".lightbox__title");

    function frame(src, label) {
        const wrap = document.createElement("div");
        wrap.className = "yt";
        const f = document.createElement("iframe");
        f.src = src;
        f.title = label;
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        wrap.appendChild(f);
        return wrap;
    }

    function fallback(href, text) {
        const a = document.createElement("a");
        a.className = "lightbox__fallback";
        a.href = href; a.target = "_blank"; a.rel = "noopener";
        a.textContent = text;
        return a;
    }

    function open(btn) {
        const type = btn.dataset.type;
        const label = btn.dataset.title || "";
        title.textContent = label;
        body.replaceChildren();

        if (type === "image") {
            const img = document.createElement("img");
            img.src = btn.dataset.src;
            const thumb = btn.querySelector("img");
            img.alt = thumb ? thumb.alt : label;
            body.appendChild(img);
        } else if (type === "video") {
            const v = document.createElement("video");
            v.src = btn.dataset.src;
            v.controls = true; v.autoplay = true; v.playsInline = true; v.loop = true;
            // data-muted: start muted and snap back to muted if someone turns the volume up
            if (btn.hasAttribute("data-muted")) {
                v.muted = true;
                v.addEventListener("volumechange", () => { if (!v.muted) v.muted = true; });
            }
            body.appendChild(v);
        } else if (type === "youtube") {
            const id = btn.dataset.youtubeId;
            body.appendChild(frame("https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0", label));
            body.appendChild(fallback("https://www.youtube.com/watch?v=" + id, "Open on YouTube ↗"));
        } else if (type === "drive") {
            const id = btn.dataset.driveId;
            body.appendChild(frame("https://drive.google.com/file/d/" + id + "/preview", label));
            body.appendChild(fallback("https://drive.google.com/file/d/" + id + "/view", "Open in Google Drive ↗"));
        }
        box.showModal();
    }

    document.querySelectorAll("[data-lightbox]").forEach((btn) => {
        btn.addEventListener("click", () => open(btn));
    });

    // Clearing the body stops any video or iframe that is still playing
    box.addEventListener("close", () => body.replaceChildren());
    box.querySelector(".lightbox__close").addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
})();