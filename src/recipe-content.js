import "./style2.css";

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

const recipes = [
    {
        title: "Signature ramen bowl",
        emoji: "\u{1F35C}",
        category: "Mains",
        time: "45 min",
        difficulty: "Intermediate",
        description: "Slow broth, springy noodles, and a jammy egg.",
        ingredients: ["Ramen noodles", "Chicken or veg broth", "Soy sauce", "Soft-boiled egg", "Spring onion", "Nori"],
        steps: ["Simmer the broth with soy and aromatics.", "Cook noodles separately until springy.", "Assemble with egg, nori and spring onion."],
    },
    {
        title: "Charred seasonal greens",
        emoji: "\u{1F957}",
        category: "Sides",
        time: "20 min",
        difficulty: "Easy",
        description: "Blistered over high heat with lemon and chili.",
        ingredients: ["Seasonal greens", "Olive oil", "Lemon", "Chili flakes", "Sea salt"],
        steps: ["Heat a dry pan until smoking.", "Char greens in batches.", "Finish with lemon, chili and salt."],
    },
    {
        title: "Open-fire burger",
        emoji: "\u{1F354}",
        category: "Mains",
        time: "30 min",
        difficulty: "Easy",
        description: "Smashed patty, melted cheese, and house sauce.",
        ingredients: ["Beef mince", "Burger buns", "Cheese", "Lettuce", "House sauce"],
        steps: ["Smash patties onto a hot grill.", "Melt cheese over the top.", "Stack with sauce and lettuce."],
    },
    {
        title: "House margherita pizza",
        emoji: "\u{1F355}",
        category: "Mains",
        time: "40 min",
        difficulty: "Intermediate",
        description: "Blistered crust, San Marzano tomato, and basil.",
        ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Fresh basil", "Olive oil"],
        steps: ["Stretch dough thin.", "Top with sauce and mozzarella.", "Bake hot and finish with basil."],
    },
    {
        title: "Crispy chicken tacos",
        emoji: "\u{1F32E}",
        category: "Mains",
        time: "35 min",
        difficulty: "Easy",
        description: "Crunchy chicken, lime slaw, and a little heat.",
        ingredients: ["Chicken thighs", "Corn tortillas", "Cabbage", "Lime", "Chipotle mayo"],
        steps: ["Season and fry the chicken.", "Toss cabbage with lime.", "Load warm tortillas and drizzle with mayo."],
    },
    {
        title: "Creamy mushroom pasta",
        emoji: "\u{1F34D}",
        category: "Mains",
        time: "30 min",
        difficulty: "Easy",
        description: "Silky sauce, wild mushrooms, and plenty of pepper.",
        ingredients: ["Pasta", "Mixed mushrooms", "Cream", "Garlic", "Black pepper", "Parsley"],
        steps: ["Brown mushrooms hard in a wide pan.", "Add garlic and cream, reduce gently.", "Toss with pasta and pepper."],
    },
    {
        title: "Seared salmon bowl",
        emoji: "\u{1F41F}",
        category: "Mains",
        time: "25 min",
        difficulty: "Intermediate",
        description: "Crisp-skinned salmon over rice and market veg.",
        ingredients: ["Salmon fillet", "Rice", "Cucumber", "Soy dressing", "Sesame"],
        steps: ["Sear salmon skin-side down until crisp.", "Flip briefly and rest.", "Build the bowl and dress with soy and sesame."],
    },
    {
        title: "Market garden salad",
        emoji: "\u{1F331}",
        category: "Starters",
        time: "15 min",
        difficulty: "Easy",
        description: "Whatever looks good today, simply dressed.",
        ingredients: ["Leafy greens", "Tomatoes", "Radish", "Herbs", "Vinaigrette"],
        steps: ["Wash and dry the greens.", "Slice veg thinly.", "Dress lightly and toss at the last moment."],
    },
    {
        title: "Sweet potato fries",
        emoji: "\u{1F35F}",
        category: "Sides",
        time: "25 min",
        difficulty: "Easy",
        description: "Crisp edges, soft centres, smoked salt.",
        ingredients: ["Sweet potatoes", "Cornflour", "Smoked salt", "Oil", "Lime"],
        steps: ["Cut into even batons.", "Toss with cornflour and oil.", "Roast hot and finish with salt and lime."],
    },
    {
        title: "Classic cheesecake",
        emoji: "\u{1F370}",
        category: "Desserts",
        time: "60 min",
        difficulty: "Advanced",
        description: "Dense, creamy, and worth every minute.",
        ingredients: ["Cream cheese", "Biscuit base", "Eggs", "Sugar", "Vanilla"],
        steps: ["Blitz biscuits and press into the tin.", "Beat filling until smooth.", "Bake low and chill overnight."],
    },
    {
        title: "Warm chocolate brownie",
        emoji: "\u{1F36B}",
        category: "Desserts",
        time: "35 min",
        difficulty: "Easy",
        description: "Fudgy middle, crackly top, served warm.",
        ingredients: ["Dark chocolate", "Butter", "Eggs", "Sugar", "Flour"],
        steps: ["Melt chocolate and butter.", "Whisk in eggs and sugar.", "Fold in flour and bake until just set."],
    },
    {
        title: "House lemonade",
        emoji: "\u{1F34B}",
        category: "Drinks",
        time: "10 min",
        difficulty: "Easy",
        description: "Fresh lemons, a little sweetness, lots of ice.",
        ingredients: ["Lemons", "Sugar", "Water", "Ice", "Mint"],
        steps: ["Juice the lemons.", "Dissolve sugar in warm water.", "Combine, chill, and serve over ice."],
    },
    {
        title: "Berry smoothie",
        emoji: "\u{1F963}",
        category: "Drinks",
        time: "10 min",
        difficulty: "Easy",
        description: "Market berries blended thick and cold.",
        ingredients: ["Mixed berries", "Banana", "Yogurt", "Milk", "Honey"],
        steps: ["Add everything to the blender.", "Blend until thick.", "Pour and serve immediately."],
    },
    {
        title: "Garlic butter shrimp",
        emoji: "\u{1F365}",
        category: "Starters",
        time: "20 min",
        difficulty: "Intermediate",
        description: "Fast, garlicky, and best with bread.",
        ingredients: ["Shrimp", "Butter", "Garlic", "Lemon", "Parsley"],
        steps: ["Melt butter and soften garlic.", "Sear shrimp until pink.", "Finish with lemon and parsley."],
    },
    {
        title: "Slow-roast beef sandwich",
        emoji: "\u{1F96A}",
        category: "Mains",
        time: "50 min",
        difficulty: "Intermediate",
        description: "Tender beef, sharp mustard, and soft rolls.",
        ingredients: ["Beef joint", "Mustard", "Onion", "Rolls", "Horseradish"],
        steps: ["Roast beef low until tender.", "Rest and slice thin.", "Layer into rolls with mustard and onion."],
    },
    {
        title: "Cinnamon morning rolls",
        emoji: "\u{1F950}",
        category: "Bakery",
        time: "75 min",
        difficulty: "Advanced",
        description: "Soft spirals with a sticky cinnamon glaze.",
        ingredients: ["Bread dough", "Cinnamon", "Brown sugar", "Butter", "Icing sugar"],
        steps: ["Roll dough with cinnamon and sugar.", "Prove until pillowy.", "Bake and glaze while warm."],
    },
];

export function createRecipesContent() {
    const page = el("section", "page page-recipes");
    page.id = "recipes-content";

    page.append(
        el("p", "page-eyebrow", "From our kitchen"),
        el("h1", "page-title", "Recipes worth repeating."),
        el(
            "p",
            "page-lead",
            "The dishes guests ask about most, written down so you can make them at home. Nothing fussy, just good technique and a little patience."
        )
    );

    /* ---------- Search ---------- */
    const search = el("div", "recipe-search");
    const searchIcon = el("span", "recipe-search-icon", "\u{1F50D}");
    searchIcon.setAttribute("aria-hidden", "true");
    const searchInput = el("input", "recipe-search-input");
    searchInput.type = "search";
    searchInput.placeholder = "Search recipes, categories, ingredients...";
    searchInput.setAttribute("aria-label", "Search recipes");
    const count = el("span", "recipe-count", `${recipes.length} recipes`);
    search.append(searchIcon, searchInput, count);
    page.appendChild(search);

    /* ---------- Recipe list ---------- */
    const list = el("div", "recipe-list");
    const rows = [];

    recipes.forEach((recipe, index) => {
        const row = el("button", "recipe-row");
        row.type = "button";
        row.dataset.search = [
            recipe.title,
            recipe.category,
            recipe.description,
            recipe.ingredients.join(" "),
        ].join(" ").toLowerCase();

        const main = el("div", "recipe-row-main");
        const emoji = el("span", "recipe-row-emoji", recipe.emoji);
        emoji.setAttribute("aria-hidden", "true");
        const copy = el("div", "recipe-row-copy");
        copy.append(
            el("span", "recipe-row-index", String(index + 1).padStart(2, "0")),
            el("h2", null, recipe.title),
            el("p", null, recipe.description)
        );
        main.append(emoji, copy);

        const meta = el("div", "recipe-row-meta");
        meta.append(
            el("span", "recipe-tag", recipe.category),
            el("span", "recipe-tag", recipe.time),
            el("span", "recipe-tag is-muted", recipe.difficulty),
            el("span", "recipe-row-arrow", "\u2192")
        );

        row.append(main, meta);
        row.addEventListener("click", () => openModal(recipe));
        list.appendChild(row);
        rows.push(row);
    });

    page.appendChild(list);
    const empty = el("p", "recipe-empty", "No recipes match that search.");
    empty.hidden = true;
    page.appendChild(empty);

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLowerCase();
        let visible = 0;
        rows.forEach((row) => {
            const match = row.dataset.search.includes(query);
            row.hidden = !match;
            if (match) visible += 1;
        });
        empty.hidden = visible !== 0;
        count.textContent = `${visible} of ${recipes.length} recipes`;
    });

    /* ---------- Reusable modal ---------- */
    const modal = el("div", "recipe-modal");
    modal.hidden = true;
    const panel = el("div", "recipe-modal-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "recipe-modal-title");
    panel.tabIndex = -1;

    const closeBtn = el("button", "recipe-modal-close", "\u00D7");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close recipe");
    const modalEmoji = el("div", "recipe-modal-emoji");
    modalEmoji.setAttribute("aria-hidden", "true");
    const modalKicker = el("p", "recipe-modal-kicker");
    const modalTitle = el("h2", "recipe-modal-title");
    modalTitle.id = "recipe-modal-title";
    const modalDesc = el("p", "recipe-modal-desc");
    const ingredientsTitle = el("h3", "recipe-modal-subtitle", "Ingredients");
    const ingredients = el("ul", "recipe-modal-ingredients");
    const stepsTitle = el("h3", "recipe-modal-subtitle", "Method");
    const steps = el("ol", "recipe-modal-steps");
    const doneBtn = el("button", "recipe-modal-done", "Close");
    doneBtn.type = "button";

    panel.append(
        closeBtn,
        modalEmoji,
        modalKicker,
        modalTitle,
        modalDesc,
        ingredientsTitle,
        ingredients,
        stepsTitle,
        steps,
        doneBtn
    );
    modal.appendChild(panel);
    page.appendChild(modal);

    const listCache = new Map();
    let lastFocused = null;

    function openModal(recipe) {
        lastFocused = document.activeElement;
        modalEmoji.textContent = recipe.emoji;
        modalKicker.textContent = `${recipe.category}  /  ${recipe.time}  /  ${recipe.difficulty}`;
        modalTitle.textContent = recipe.title;
        modalDesc.textContent = recipe.description;

        if (!listCache.has(recipe)) {
            listCache.set(recipe, {
                ingredients: recipe.ingredients.map((item) => el("li", null, item)),
                steps: recipe.steps.map((step) => el("li", null, step)),
            });
        }
        const cached = listCache.get(recipe);
        ingredients.replaceChildren(...cached.ingredients);
        steps.replaceChildren(...cached.steps);

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        panel.focus();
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
    panel.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
            return;
        }
        if (event.key !== "Tab") return;
        const focusable = [closeBtn, doneBtn];
        if (event.shiftKey && document.activeElement === focusable[0]) {
            event.preventDefault();
            focusable[focusable.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
            event.preventDefault();
            focusable[0].focus();
        }
    });

    return page;
}
