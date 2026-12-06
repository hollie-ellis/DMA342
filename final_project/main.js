//faq accordian 
const faqToggle = document.querySelectorAll(".faq-question");

faqToggle.forEach((button) => {
    button.addEventListener("click", () => {
        button.closest(".faq-item").classList.toggle("open");
    });
});

//lightbox for gallery
const lightbox = document.querySelector('.lightbox');
const galleryItems = document.querySelectorAll('.gallery-item');

// only run on a page that has a gallery
if (lightbox && galleryItems.length > 0) {
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  let current = 0;   

  function showPhoto(index) {
    current = (index + galleryItems.length) % galleryItems.length;
    const thumb = galleryItems[current].querySelector('img');
    lightboxImg.src = thumb.src;
    lightboxImg.alt = thumb.alt;
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
  }

  galleryItems.forEach(function (item, index) {
    item.addEventListener('click', function () {
      openLightbox(index);
    });
  });

  nextBtn.addEventListener('click', function () { showPhoto(current + 1); });
  prevBtn.addEventListener('click', function () { showPhoto(current - 1); });
  closeBtn.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (event) {
    if (!lightbox.classList.contains('open')) return;  
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowRight') showPhoto(current + 1);
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
  });
}

//contact form

const form = document.getElementById("contact-form");
const popup = document.getElementById("popup");
const closeButton = document.getElementById("close-popup");

if (form) {
  const quiz = document.getElementById("quiz");
  const status = document.getElementById("form-status");


//popup
form.addEventListener("submit",function(event) {
  event.preventDefault();

  //verification quiz

  if (quiz.value.trim() !== "4") {
    status.textContent = "That answer isn't quite right. Please try again.";
    status.className = "form-status error";
    quiz.focus();
    return;
  }

  status.textContent = "";
  status.className = "form-status";
  form.reset();
  popup.showModal();
});

//close popup
closeButton.addEventListener("click", function() {
  popup.close();
});
}

//NEWS PAGE

//news article popup 
const articleDialog = document.getElementById("article-dialog");
const openButtons = document.querySelectorAll(".post-open");

if (articleDialog && openButtons.length > 0) {
  const dialogImg = articleDialog.querySelector(".article-img");
  const dialogDate = articleDialog.querySelector(".article-date");
  const dialogTitle = articleDialog.querySelector(".article-title");
  const dialogBody = articleDialog.querySelector(".article-body");
  const dialogClose = articleDialog.querySelector(".article-close");

  openButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const post = button.closest(".post");
      const img = post.querySelector("img");

      dialogTitle.textContent = button.textContent;
      dialogDate.textContent = post.querySelector("time").textContent;
      dialogImg.src = img.src;
      dialogImg.alt = img.alt;
      dialogBody.innerHTML = post.querySelector(".post-full").innerHTML;

      articleDialog.showModal();
    });
  });

  dialogClose.addEventListener("click", function () {
    articleDialog.close();
  });
}

//search feature
const searchInput = document.getElementById("news-search");
const posts = document.querySelectorAll(".post");

// only run on a page that has the search box
if (searchInput && posts.length > 0) {
  const count = document.getElementById("news-count");

  function filterPosts() {
    const term = searchInput.value.trim().toLowerCase();
    let visible = 0;

    posts.forEach(function (post) {
      const matches = post.textContent.toLowerCase().includes(term);
      post.hidden = !matches;
      if (matches) visible++;
    });

    if (term === "") {
      count.textContent = "";
    } else if (visible === 0) {
      count.textContent = "No posts found for \"" + searchInput.value.trim() + "\".";
    } else {
      count.textContent = visible + (visible === 1 ? " post found" : " posts found");
    }
  }

  // run the filter every time the visitor types
  searchInput.addEventListener("input", filterPosts);
}

