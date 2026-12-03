//faq accordian
const faqToggle = document.querySelectorAll(".faq-question");

faqToggle.forEach((button) => {
	button.addEventListener("click", () => {
		button.closest(".faq-item").classList.toggle("open");
	});
});

// add arrows for carousel navigation aid
const cards = document.querySelector(".cards");
const backButton = document.querySelector("#back");
const nextButton = document.querySelector("#next");

if (cards && backButton && nextButton) {
	const moveCarousel = (direction) => {
		const card = cards.querySelector(".card");

		if (!card) {
			return;
		}

		const gap = Number.parseFloat(getComputedStyle(cards).columnGap) || 0;
		cards.scrollBy({
			left: direction * (card.offsetWidth + gap),
			behavior: "smooth",
		});
	};

	backButton.addEventListener("click", () => moveCarousel(-1));
	nextButton.addEventListener("click", () => moveCarousel(1));
}
