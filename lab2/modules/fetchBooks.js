const OPEN_LIBRARY_BASE = "https://openlibrary.org";

function buildCoversUrl(coverId, size = "M") {
	if (!coverId) return null;
	return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

function normalizeBook(doc) {
	const id = doc.key || doc.cover_edition_key || doc.edition_key?.[0] || doc.isbn?.[0] || `${doc.title}-${doc.first_publish_year || ""}`;
	return {
		id,
		title: doc.title || "Untitled",
		author: Array.isArray(doc.author_name) ? doc.author_name[0] : doc.author_name || "Unknown",
		year: doc.first_publish_year || null,
		coverUrl: buildCoversUrl(doc.cover_i, "M"),
	};
}

export async function fetchBooksByTitle(query, { limit = 20 } = {}) {
	const safeQuery = encodeURIComponent(query?.trim() || "books");
	const url = `${OPEN_LIBRARY_BASE}/search.json?q=${safeQuery}&limit=${limit}`;
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(`Failed to fetch books (${response.status})`);
	}
	const data = await response.json();
	const docs = Array.isArray(data.docs) ? data.docs : [];
	return docs.map(normalizeBook);
}


