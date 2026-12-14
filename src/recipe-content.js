import "./style2.css";

export function createRecipesContent() {
    const page = document.createElement("section");
    page.className = "page page-recipes";
    page.id = "recipes-content";

    const eyebrow = document.createElement("p");
    eyebrow.className = "page-eyebrow";
    eyebrow.textContent = "From our kitchen";

    const title = document.createElement("h1");
    title.className = "page-title";
    title.textContent = "Recipes worth repeating.";

    const lead = document.createElement("p");
    lead.className = "page-lead";
    lead.textContent =
        "A few of the dishes guests ask about most. Nothing fussy, just good technique and a little patience.";

    const grid = document.createElement("div");
    grid.className = "page-grid";

    const recipes = [
        {
            step: "01",
            title: "Signature ramen bowl",
            text: "Slow broth, springy noodles, and a jammy egg.",
        },
        {
            step: "02",
            title: "Charred seasonal greens",
            text: "Blistered over high heat with lemon and chili.",
        },
        {
            step: "03",
            title: "House dessert special",
            text: "Something sweet, changing with the week.",
        },
    ];

    recipes.forEach(({ step, title: itemTitle, text }) => {
        const card = document.createElement("article");
        card.className = "page-card";

        const cardStep = document.createElement("span");
        cardStep.className = "page-card-tag";
        cardStep.textContent = step;

        const cardTitle = document.createElement("h2");
        cardTitle.textContent = itemTitle;

        const cardText = document.createElement("p");
        cardText.textContent = text;

        card.append(cardStep, cardTitle, cardText);
        grid.appendChild(card);
    });

    page.append(eyebrow, title, lead, grid);
    return page;
}
