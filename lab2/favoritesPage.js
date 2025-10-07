import { initCommonUI, el } from "./modules/dom.js";
import { getFavorites, removeFavorite } from "./modules/favorites.js";

initCommonUI();

const grid = document.getElementById("favoritesGrid");
const empty = document.getElementById("favoritesEmpty");

function render() {
	if (!grid || !empty) return;
	const favorites = getFavorites();
	grid.innerHTML = "";
	if (!favorites.length) {
		empty.classList.remove("hidden");
		return;
	}
	empty.classList.add("hidden");
	for (const book of favorites) {
		grid.appendChild(card(book));
	}
}

function card(book) {
	const { id, title, author, year, coverUrl } = book;
	const article = el("article", "group rounded-xl border border-slate-800 bg-slate-900 overflow-hidden");
	const imgWrap = el("div", "aspect-[3/4] bg-slate-800/60 flex items-center justify-center overflow-hidden");
	const img = el("img", "h-full w-full object-cover");
	img.loading = "lazy";
	img.alt = title;
	img.src = coverUrl || "https://placehold.co/300x400/1f2937/94a3b8?text=No+Cover";
	imgWrap.appendChild(img);

	const content = el("div", "p-4");
	const titleEl = el("h3", "font-semibold text-slate-100 line-clamp-2", [title]);
	const meta = el("p", "mt-1 text-sm text-slate-400", [author + (year ? ` • ${year}` : "")]);
	const removeBtn = el("button", "mt-3 inline-flex items-center gap-2 rounded-md border border-red-400/40 bg-red-400/10 text-red-200 px-3 py-1.5 hover:bg-red-400/20 text-sm", ["Remove"]);
	removeBtn.addEventListener("click", () => {
		removeFavorite(id);
		render();
	});

	content.appendChild(titleEl);
	content.appendChild(meta);
	content.appendChild(removeBtn);

	article.appendChild(imgWrap);
	article.appendChild(content);
	return article;
}

render();


