import { createHomeContent } from "./home-content.js";
import { createRecipesContent } from "./recipe-content.js";
import { createAboutContent } from "./about-content.js";

const content = document.getElementById("content");

const views = {
    home: {
        button: document.querySelector(".btnHome"),
        render: createHomeContent,
    },
    recipes: {
        button: document.querySelector(".btnRecipes"),
        render: createRecipesContent,
    },
    about: {
        button: document.querySelector(".btnAbout"),
        render: createAboutContent,
    },
};

// Build each view once and reuse the nodes instead of recreating the DOM on every click.
const viewCache = new Map();
const names = Object.keys(views);
const buttons = names.map((name) => views[name].button);

function getView(name) {
    if (!viewCache.has(name)) viewCache.set(name, views[name].render());
    return viewCache.get(name);
}

function showPage(name) {
    const active = views[name];
    if (!active) return;

    content.replaceChildren(getView(name));

    buttons.forEach((button) => {
        const isCurrent = button === active.button;
        button.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
            button.setAttribute("aria-current", "page");
        } else {
            button.removeAttribute("aria-current");
        }
    });
}

buttons.forEach((button, index) => {
    button.addEventListener("click", () => showPage(names[index]));
});

showPage("home");
