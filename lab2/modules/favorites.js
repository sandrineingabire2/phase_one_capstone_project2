const STORAGE_KEY = "book-explorer:favorites";

function readFavorites() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}

function writeFavorites(favorites) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export function getFavorites() {
	return readFavorites();
}

export function isFavorite(bookId) {
	return readFavorites().some((b) => b.id === bookId);
}

export function addFavorite(book) {
	const favorites = readFavorites();
	if (!favorites.some((b) => b.id === book.id)) {
		favorites.push(book);
		writeFavorites(favorites);
	}
	return favorites;
}

export function removeFavorite(bookId) {
	const favorites = readFavorites().filter((b) => b.id !== bookId);
	writeFavorites(favorites);
	return favorites;
}

export function toggleFavorite(book) {
	if (isFavorite(book.id)) {
		return removeFavorite(book.id);
	}
	return addFavorite(book);
}


