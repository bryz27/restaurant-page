import "./style3.css";

export function createAboutContent() {
    const page = document.createElement("section");
    page.className = "page page-about";
    page.id = "about-content";

    const eyebrow = document.createElement("p");
    eyebrow.className = "page-eyebrow";
    eyebrow.textContent = "Our story";

    const title = document.createElement("h1");
    title.className = "page-title";
    title.textContent = "A little about Yummy.";

    const lead = document.createElement("p");
    lead.className = "page-lead";
    lead.textContent =
        "We started with one small kitchen and a simple idea: feed people well, without the pretense. That idea still guides everything we do.";

    const grid = document.createElement("div");
    grid.className = "page-grid";

    const details = [
        {
            icon: "\u{1F373}",
            title: "Our kitchen",
            text: "Open, busy, and always smelling like something good.",
        },
        {
            icon: "\u{1F91D}",
            title: "Our people",
            text: "A small team that treats every guest like a regular.",
        },
        {
            icon: "\u{1F30C}",
            title: "Our promise",
            text: "Honest ingredients and a seat waiting for you.",
        },
    ];

    details.forEach(({ icon, title: itemTitle, text }) => {
        const card = document.createElement("article");
        card.className = "page-card";

        const cardIcon = document.createElement("span");
        cardIcon.className = "page-card-icon";
        cardIcon.setAttribute("aria-hidden", "true");
        cardIcon.textContent = icon;

        const cardTitle = document.createElement("h2");
        cardTitle.textContent = itemTitle;

        const cardText = document.createElement("p");
        cardText.textContent = text;

        card.append(cardIcon, cardTitle, cardText);
        grid.appendChild(card);
    });

    page.append(eyebrow, title, lead, grid);
    return page;
}
