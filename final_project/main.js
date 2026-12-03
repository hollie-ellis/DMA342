//faq accordian 
const faqToggle = document.querySelectorAll(".faq-question");

faqToggle.forEach((button) => {
    button.addEventListener("click", () => {
        button.closest(".faq-item").classList.toggle("open");
    });
});

