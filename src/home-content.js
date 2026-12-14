import "./style1.css";

export function createHomeContent() {
    const page = document.createElement("section");
    page.className = "page page-home";
    page.id = "home-content";

    const eyebrow = document.createElement("p");
    eyebrow.className = "page-eyebrow";
    eyebrow.textContent = "Fresh from the kitchen";

    const title = document.createElement("h1");
    title.className = "page-title";
    title.textContent = "Good food, good mood.";

    const lead = document.createElement("p");
    lead.className = "page-lead";
    lead.textContent =
        "Yummy is a cozy neighborhood spot serving honest, seasonal cooking. Take a look around, explore the recipes, and come hungry.";

    const grid = document.createElement("div");
    grid.className = "page-grid";

    const highlights = [
        {
            icon: "\u{1F35C}",
            title: "Made fresh daily",
            text: "Every dish starts with whatever the market has in season.",
        },
        {
            icon: "\u{1F525}",
            title: "Open fire",
            text: "Simple ingredients, treated with respect and a little heat.",
        },
        {
            icon: "\u{1F363}",
            title: "Made to share",
            text: "Our plates are built for the middle of the table.",
        },
    ];

    highlights.forEach(({ icon, title: itemTitle, text }) => {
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
