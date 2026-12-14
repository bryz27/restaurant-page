import "./style3.css";

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

export function createAboutContent() {
    const page = el("section", "page page-about");
    page.id = "about-content";

    page.append(
        el("p", "page-eyebrow", "Project attribution"),
        el("h1", "page-title", "Built by Brynner."),
        el("p", "page-lead", "Credit where it is due.")
    );

    const attribution = el("dl", "about-attribution");
    [
        ["Name", "Brynner Jay A. Antiquesa"],
        ["Course", "The Odin Project"],
        ["Model Used", "Hy4 flash Free (hy4-flash-free), SubQ Savant 1.4 Free (subq-savant-1.4-free)"],
    ].forEach(([label, value]) => {
        const row = el("div", "about-attribution-row");
        row.append(el("dt", "about-attribution-label", label), el("dd", "about-attribution-value", value));
        attribution.appendChild(row);
    });

    page.appendChild(attribution);
    return page;
}
