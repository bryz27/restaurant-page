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

function showPage(name) {
    const active = views[name];
    if (!active) return;

    content.replaceChildren(active.render());

    Object.values(views).forEach((view) => {
        const isCurrent = view === active;
        view.button.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
            view.button.setAttribute("aria-current", "page");
        } else {
            view.button.removeAttribute("aria-current");
        }
    });
}

Object.entries(views).forEach(([name, view]) => {
    view.button.addEventListener("click", () => showPage(name));
});

showPage("home");
