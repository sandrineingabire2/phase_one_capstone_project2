export function initCommonUI() {
	// Mobile menu toggle
	const btn = document.getElementById("mobileMenuBtn");
	const menu = document.getElementById("mobileMenu");
	if (btn && menu) {
		btn.addEventListener("click", () => {
			menu.classList.toggle("hidden");
		});
	}

	// Year in footer
	const yearEl = document.getElementById("year");
	if (yearEl) {
		yearEl.textContent = String(new Date().getFullYear());
	}
}

export function el(tag, className = "", children = []) {
	const node = document.createElement(tag);
	if (className) node.className = className;
	for (const child of children) {
		if (typeof child === "string") node.appendChild(document.createTextNode(child));
		else if (child) node.appendChild(child);
	}
	return node;
}


