import { initCommonUI, el } from "./modules/dom.js";
import { fetchBooksByTitle } from "./modules/fetchBooks.js";
import { isFavorite, toggleFavorite } from "./modules/favorites.js";

initCommonUI();

const grid = document.getElementById("booksGrid");
const loading = document.getElementById("loading");
const emptyState = document.getElementById("emptyState");
const feedbackBar = document.getElementById("feedbackBar");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

function showLoading(show) {
	loading?.classList.toggle("hidden", !show);
}

function showEmpty(show) {
	emptyState?.classList.toggle("hidden", !show);
}

function showFeedback(message, type = "info") {
	if (!feedbackBar) return;
	feedbackBar.textContent = message;
	feedbackBar.className = "mb-4 text-sm px-3 py-2 rounded-md ";
	if (type === "error") {
		feedbackBar.className += "bg-red-500/10 text-red-200 border border-red-500/30";
	} else if (type === "success") {
		feedbackBar.className += "bg-emerald-500/10 text-emerald-200 border border-emerald-500/30";
	} else {
		feedbackBar.className += "bg-slate-800 text-slate-200 border border-slate-700";
	}
	feedbackBar.classList.remove("hidden");
	setTimeout(() => feedbackBar.classList.add("hidden"), 2200);
}

function renderBooks(books) {
	if (!grid) return;
	grid.innerHTML = "";
	for (const book of books) {
		grid.appendChild(createBookCard(book));
	}
}

function createBookCard(book) {
	const { id, title, author, year, coverUrl } = book;
	const card = el("article", "group rounded-xl border border-slate-800 bg-slate-900 overflow-hidden hover:border-emerald-400/40 transition-colors");
	const imgWrap = el("div", "aspect-[3/4] bg-slate-800/60 flex items-center justify-center overflow-hidden");
	const img = el("img", "h-full w-full object-cover");
	img.loading = "lazy";
	img.alt = title;
	img.src = coverUrl || "https://placehold.co/300x400/1f2937/94a3b8?text=No+Cover";
	imgWrap.appendChild(img);

	const content = el("div", "p-4");
	const titleEl = el("h3", "font-semibold text-slate-100 line-clamp-2", [title]);
	const meta = el("p", "mt-1 text-sm text-slate-400", [author + (year ? ` • ${year}` : "")]);

	const favBtn = el("button", "mt-3 inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors");
	updateFavBtn(favBtn, id);
	
	favBtn.addEventListener("click", () => {
		const updated = toggleFavorite(book);
		updateFavBtn(favBtn, id);
		showFeedback(isFavorite(id) ? "Added to favorites" : "Removed from favorites", "success");
	});

	content.appendChild(titleEl);
	content.appendChild(meta);
	content.appendChild(favBtn);

	card.appendChild(imgWrap);
	card.appendChild(content);
	return card;
}

function updateFavBtn(btn, bookId) {
	const active = isFavorite(bookId);
	btn.className = "mt-3 inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors " +
		(active ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/20" : "border-slate-700 bg-slate-800 hover:bg-slate-700");
	btn.textContent = active ? "Remove Favorite" : "Add to Favorites";
}

async function load(query = "bestsellers") {
	try {
		showEmpty(false);
		showLoading(true);
		const books = await fetchBooksByTitle(query, { limit: 24 });
		showLoading(false);
		if (!books.length) {
			showEmpty(true);
			return;
		}
		renderBooks(books);
	} catch (err) {
		showLoading(false);
		showEmpty(true);
		showFeedback(err?.message || "Failed to load books", "error");
	}
}

searchForm?.addEventListener("submit", (e) => {
	e.preventDefault();
	const q = searchInput?.value || "";
	load(q.trim() || "books");
});

// Initial load
load();


