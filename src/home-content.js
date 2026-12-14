import "./style1.css";
import foodImage from "./hero-food.svg";
import underwaterImage from "./hero-underwater.svg";

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

const modalViews = {
    menu: {
        eyebrow: "The menu",
        title: "Fresh off the pass.",
        body: "A short menu done properly. Seasonal plates, open-fire cooking, and a dessert that changes with the market.",
        bullets: [
            "Small plates made for the middle of the table",
            "Fire-grilled mains that rotate with the season",
            "Something sweet worth saving room for",
        ],
    },
    reserve: {
        eyebrow: "Reservations",
        title: "Save your seat.",
        body: "Walk-ins are always welcome, but booking ahead means a table waiting with your name on it.",
        bullets: [
            "Friday and Saturday nights fill up fast",
            "Groups of six or more, give us a call",
            "Private dining available on request",
        ],
    },
    story: {
        eyebrow: "Our story",
        title: "Built by people who love feeding people.",
        body: "We started with one small kitchen and a simple idea: feed people well, without the pretense. That idea still runs the place.",
        bullets: [
            "In-house kitchen, no outside crews",
            "Ingredients from neighbors we know by name",
            "A room that feels like coming home",
        ],
    },
    catering: {
        eyebrow: "Catering & events",
        title: "Bring Yummy to your table.",
        body: "From office lunches to celebrations, we bring the same kitchen to your place, built around what you need.",
        bullets: [
            "Drop-off and full-service options",
            "Menus tailored to your crowd",
            "One team from planning to cleanup",
        ],
    },
};

export function createHomeContent() {
    const page = el("section", "page page-home");
    page.id = "home-content";

    /* ---------- Hero: full-viewport underwater scene ---------- */
    const hero = el("div", "home-hero");

    const heroBg = el("img", "home-hero-bg");
    heroBg.src = underwaterImage;
    heroBg.alt = "";
    heroBg.setAttribute("aria-hidden", "true");

    const foodArt = el("img", "home-hero-food");
    foodArt.src = foodImage;
    foodArt.alt = "Anime-style illustration of ramen, pizza, a burger and other dishes dropping";

    const heroHeading = el("div", "home-hero-heading");
    const heroTitle = el("h1", "home-hero-title");
    heroTitle.append(
        el("span", "home-hero-title-line", "Welcome to"),
        el("span", "home-hero-title-line is-accent", "Yummy.")
    );
    heroHeading.append(
        el("p", "home-hero-kicker", "Kitchen & Bar"),
        heroTitle,
        el("p", "home-hero-subtitle", "Good food, good mood. Pull up a seat.")
    );

    hero.append(heroBg, foodArt, heroHeading);
    page.appendChild(hero);

    /* ---------- Trust strip ---------- */
    const strip = el("div", "home-strip");
    ["Seasonal ingredients", "Open-fire cooking", "Made from scratch", "Good company"].forEach((item) => {
        strip.appendChild(el("span", "home-strip-item", item));
    });
    page.appendChild(strip);

    /* ---------- Offerings ---------- */
    const offeringsSection = el("section", "home-section");
    offeringsSection.setAttribute("aria-labelledby", "home-offerings-title");
    offeringsSection.appendChild(el("p", "page-eyebrow", "Our expertise & offerings"));
    const offeringsTitle = el("h2", "home-section-title", "What's on the pass");
    offeringsTitle.id = "home-offerings-title";
    offeringsSection.appendChild(offeringsTitle);
    offeringsSection.appendChild(
        el(
            "p",
            "page-lead",
            "From the first plate to the last bite, everything is handled in-house. No shortcuts, no runaround, just food we are proud to put in front of you."
        )
    );

    const offeringsGrid = el("div", "home-offerings");
    [
        {
            icon: "\u{1F35C}",
            title: "Signature plates",
            text: "The dishes we are known for, made with whatever the season gives us.",
            modal: "menu",
        },
        {
            icon: "\u{1F525}",
            title: "Open-fire cooking",
            text: "Simple ingredients, treated with respect and a little heat.",
            modal: "story",
        },
        {
            icon: "\u{1F37B}",
            title: "Craft drinks",
            text: "A short, sharp list of cocktails and local pours to match the food.",
            modal: "menu",
        },
        {
            icon: "\u{1F389}",
            title: "Catering & events",
            text: "Bring the Yummy kitchen to your place, your way.",
            modal: "catering",
        },
    ].forEach(({ icon, title, text, modal }, index) => {
        const card = el("article", "home-offering");
        const detailBtn = el("button", "text-btn", "View details \u2192");
        detailBtn.type = "button";
        detailBtn.dataset.modal = modal;
        card.append(
            el("span", "home-offering-index", String(index + 1).padStart(2, "0")),
            el("span", "home-offering-icon", icon),
            el("h3", null, title),
            el("p", null, text),
            detailBtn
        );
        offeringsGrid.appendChild(card);
    });
    offeringsSection.appendChild(offeringsGrid);
    page.appendChild(offeringsSection);

    /* ---------- About ---------- */
    const about = el("section", "home-about");
    const aboutArt = el("div", "home-about-art");
    aboutArt.setAttribute("aria-hidden", "true");
    aboutArt.append(
        el("div", "home-about-art-glow"),
        el("div", "home-about-art-emoji", "\u{1F468}\u200D\u{1F373}"),
        el("div", "home-about-art-label", "Made by people who love feeding people")
    );
    const aboutCopy = el("div", "home-about-copy");
    const storyBtn = el("button", "hero-btn hero-btn-secondary", "Read our story");
    storyBtn.type = "button";
    storyBtn.dataset.modal = "story";
    aboutCopy.append(
        el("p", "page-eyebrow", "Our story"),
        el("h2", "home-section-title", "Rooted in the neighborhood."),
        el(
            "p",
            "page-lead",
            "Whether it is a quick lunch or a night you want to remember, we are equipped to handle the whole experience, start to finish."
        ),
        el(
            "p",
            "home-body",
            "We do the work ourselves, and we do it with integrity. No runaround and no shortcuts. Just good cooking from a team that knows the neighborhood and stands by every plate."
        ),
        storyBtn
    );
    about.append(aboutArt, aboutCopy);
    page.appendChild(about);

    /* ---------- Why choose us ---------- */
    const why = el("section", "home-section");
    why.setAttribute("aria-labelledby", "home-why-title");
    why.appendChild(el("p", "page-eyebrow", "Why choose Yummy"));
    const whyTitle = el("h2", "home-section-title", "Built different. Served better.");
    whyTitle.id = "home-why-title";
    why.appendChild(whyTitle);
    const features = el("div", "home-features");
    [
        {
            icon: "\u{1F373}",
            title: "One kitchen, start to finish.",
            text: "No outside crews and no mixed messages. One team from the first prep to the final plate.",
        },
        {
            icon: "\u{1F331}",
            title: "Seasonal, never stale.",
            text: "We cook with what is good right now, so the menu moves with the market.",
        },
        {
            icon: "\u{1F91D}",
            title: "Regulars for a reason.",
            text: "Good food, fair prices, and a room that remembers your name.",
        },
    ].forEach(({ icon, title, text }) => {
        const feature = el("article", "home-feature");
        feature.append(
            el("span", "home-feature-icon", icon),
            el("h3", null, title),
            el("p", null, text)
        );
        features.appendChild(feature);
    });
    why.appendChild(features);
    page.appendChild(why);

    /* ---------- Service area ---------- */
    const area = el("section", "home-service-area");
    const areaCopy = el("div", "home-service-copy");
    areaCopy.append(
        el("p", "page-eyebrow", "Proudly serving the area"),
        el("h2", "home-section-title", "Close to home."),
        el(
            "p",
            "page-lead",
            "We are based in the heart of the neighborhood and serve folks all around town. Need us farther out? We are always willing to talk."
        )
    );
    const planBtn = el("button", "hero-btn hero-btn-primary", "Plan a visit");
    planBtn.type = "button";
    planBtn.dataset.modal = "reserve";
    areaCopy.appendChild(planBtn);
    const pills = el("div", "home-pills");
    ["Downtown", "Riverside", "North End", "Westside", "The Lake"].forEach((name) => {
        pills.appendChild(el("span", "home-pill", name));
    });
    area.append(areaCopy, pills);
    page.appendChild(area);

    /* ---------- Testimonial ---------- */
    const testimonial = el("section", "home-testimonial");
    testimonial.append(
        el("p", "page-eyebrow", "What our guests say"),
        el("p", "home-quote-mark", "\u201C"),
        el(
            "blockquote",
            "home-quote",
            "Yummy is the kind of place you tell a friend about, then wonder why you waited so long to go. Everything just works."
        ),
        el("p", "home-quote-author", "Maya R. \u2014 regular since 2016")
    );
    page.appendChild(testimonial);

    /* ---------- Gallery ---------- */
    const gallery = el("section", "home-section");
    gallery.setAttribute("aria-labelledby", "home-gallery-title");
    gallery.appendChild(el("p", "page-eyebrow", "From the pass"));
    const galleryTitle = el("h2", "home-section-title", "A look inside");
    galleryTitle.id = "home-gallery-title";
    gallery.appendChild(galleryTitle);
    const galleryGrid = el("div", "home-gallery-grid");
    [
        ["\u{1F35C}", "The signature bowl"],
        ["\u{1F525}", "Off the fire"],
        ["\u{1F957}", "Market greens"],
        ["\u{1F37B}", "House pours"],
        ["\u{1F370}", "Something sweet"],
        ["\u{1F568}", "A seat for you"],
    ].forEach(([icon, caption]) => {
        const tile = el("div", "home-gallery-tile");
        tile.append(el("span", "home-gallery-emoji", icon), el("span", "home-gallery-caption", caption));
        galleryGrid.appendChild(tile);
    });
    gallery.appendChild(galleryGrid);
    page.appendChild(gallery);

    /* ---------- Closing CTA ---------- */
    const cta = el("section", "home-cta");
    cta.id = "reservations";
    const ctaBtn = el("button", "hero-btn hero-btn-light", "Reserve a table");
    ctaBtn.type = "button";
    ctaBtn.dataset.modal = "reserve";
    cta.append(
        el("p", "page-eyebrow", "Come as you are"),
        el("h2", "home-cta-title", "Come hungry. Leave happy."),
        el(
            "p",
            "home-cta-copy",
            "Whether it is a quick lunch or a night to remember, there is a seat with your name on it. Get in touch and let us bring your plan to life."
        ),
        ctaBtn
    );
    page.appendChild(cta);

    /* ---------- Footer ---------- */
    const footer = el("footer", "home-footer");
    const footerTop = el("div", "home-footer-top");
    const footerBrand = el("div", "home-footer-brand");
    footerBrand.append(
        el("span", "home-footer-mark", "\u{1F35C}"),
        el("span", "home-footer-name", "YUMMY."),
        el("span", "home-footer-tagline", "Good food, good mood.")
    );
    const footerLinks = el("div", "home-footer-col");
    footerLinks.appendChild(el("h3", null, "Quick links"));
    [
        ["Menu", "menu"],
        ["Reservations", "reserve"],
        ["Our story", "story"],
        ["Catering", "catering"],
    ].forEach(([label, key]) => {
        const link = el("button", "home-footer-link", label);
        link.type = "button";
        link.dataset.modal = key;
        footerLinks.appendChild(link);
    });
    const footerContact = el("div", "home-footer-col");
    footerContact.appendChild(el("h3", null, "Find us"));
    const phone = el("a", "home-footer-link", "(555) 014-2024");
    phone.href = "tel:+15550142024";
    footerContact.append(phone, el("p", "home-footer-note", "18 Market Street, Downtown"));
    const topBtn = el("button", "home-footer-link", "Back to top \u2191");
    topBtn.type = "button";
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    footerContact.appendChild(topBtn);
    footerTop.append(footerBrand, footerLinks, footerContact);
    footer.append(footerTop, el("p", "home-footer-bottom", "\u00A9 2026 Yummy. Kitchen & Bar. All rights reserved."));
    page.appendChild(footer);

    /* ---------- Reusable modal ---------- */
    const modal = el("div", "home-modal");
    modal.hidden = true;
    const modalPanel = el("div", "home-modal-panel");
    modalPanel.setAttribute("role", "dialog");
    modalPanel.setAttribute("aria-modal", "true");
    modalPanel.setAttribute("aria-labelledby", "home-modal-title");
    modalPanel.tabIndex = -1;

    const modalEyebrow = el("p", "page-eyebrow", "");
    const modalTitle = el("h2", "home-modal-title", "");
    modalTitle.id = "home-modal-title";
    const modalBody = el("p", "home-modal-body", "");
    const modalList = el("ul", "home-modal-list");
    const closeBtn = el("button", "home-modal-close", "\u00D7");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close dialog");
    const doneBtn = el("button", "hero-btn hero-btn-primary", "Sounds good");
    doneBtn.type = "button";
    modalPanel.append(closeBtn, modalEyebrow, modalTitle, modalBody, modalList, doneBtn);
    modal.appendChild(modalPanel);
    page.appendChild(modal);

    let lastFocused = null;
    const modalBullets = new Map();

    function openModal(key, trigger) {
        const view = modalViews[key];
        if (!view) return;
        modalEyebrow.textContent = view.eyebrow;
        modalTitle.textContent = view.title;
        modalBody.textContent = view.body;
        if (!modalBullets.has(key)) {
            modalBullets.set(key, view.bullets.map((bullet) => el("li", null, bullet)));
        }
        modalList.replaceChildren(...modalBullets.get(key));
        lastFocused = trigger || null;
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        modalPanel.focus();
    }

    function closeModal() {
        if (modal.hidden) return;
        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    }

    closeBtn.addEventListener("click", closeModal);
    doneBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });
    modalPanel.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
            return;
        }
        if (event.key !== "Tab") return;
        const focusable = [closeBtn, doneBtn];
        if (
            event.shiftKey &&
            (document.activeElement === focusable[0] || document.activeElement === modalPanel)
        ) {
            event.preventDefault();
            focusable[focusable.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
            event.preventDefault();
            focusable[0].focus();
        }
    });

    page.querySelectorAll("[data-modal]").forEach((button) => {
        button.addEventListener("click", () => openModal(button.dataset.modal, button));
    });

    return page;
}
