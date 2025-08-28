
// const cardsWrapper = document.querySelector(".cards-wrapper");
// const cards = document.querySelectorAll(".item-card");
// const leftArrow = document.querySelector(".arrow.left");
// const rightArrow = document.querySelector(".arrow.right");

// const visibleCards = 3;
// let currentIndex = 0;

// // Calculate width of a single card (including gap)
// const cardStyle = getComputedStyle(cards[0]);
// const cardWidth = cards[0].offsetWidth + parseInt(cardStyle.marginRight || 20);

// // Max index we can go to without showing blank space
// const maxIndex = cards.length - visibleCards;

// function updateSlider() {
//     const scrollAmount = cardWidth * currentIndex;
//     cardsWrapper.style.transform = `translateX(-${scrollAmount}px)`;
// }

// rightArrow.addEventListener("click", () => {
//     currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0; // rotate back to 0
//     updateSlider();
// });

// leftArrow.addEventListener("click", () => {
//     currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex; // rotate back to end
//     updateSlider();
// });
//  const addButtons = document.querySelectorAll(".add-btn");

//   addButtons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//       const orderCountSpan = btn.parentElement.querySelector(".order-count");
//       let count = parseInt(orderCountSpan.textContent, 10);
//       count++;
//       orderCountSpan.textContent = count;
//     });
//   });

// const playButton = document.getElementById('play-btn');
// const promoVideo = document.getElementById('promo-video');

// playButton.addEventListener('click', () => {
//     // Prevent fullscreen on mobile
//     promoVideo.setAttribute('playsinline', '');
//     promoVideo.muted = true;
//     promoVideo.play();

//     // Hide the play button
//     playButton.style.display = 'none';
// });



// document.addEventListener("DOMContentLoaded", () => {
//   const addButtons = document.querySelectorAll(".add-btn");
//   const cartIcon = document.querySelector(".icons span:nth-child(2)");
//   let totalItems = 0;

//   // Add button logic
//   addButtons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//       let count = parseInt(btn.dataset.count || "0");
//       count++;
//       btn.dataset.count = count;
//       totalItems++;
//       updateCartIcon(totalItems);

//       // If there's an order count span (for popular items), update it too
//       const orderCount = btn.closest(".order-section")?.querySelector(".order-count");
//       if (orderCount) {
//         orderCount.textContent = count;
//       }
//     });
//   });

//   // Cart Icon Update
//   function updateCartIcon(count) {
//     cartIcon.textContent = `🛍️ (${count})`;
//   }

//   // Simple Search Alert
//   const searchBtn = document.querySelector(".search-bar button");
//   const searchInput = document.querySelector(".search-bar input");

//   if (searchBtn && searchInput) {
//     searchBtn.addEventListener("click", () => {
//       const query = searchInput.value.trim();
//       if (query) {
//         alert(`Searching for: ${query}`);
//         // In real use: redirect or filter cards
//       }
//     });
//   }

//   // Popular Items Slider
//   const leftArrow = document.querySelector(".arrow.left");
//   const rightArrow = document.querySelector(".arrow.right");
//   const wrapper = document.querySelector(".cards-wrapper");

//   let scrollAmount = 0;
//   const scrollStep = 300;

//   if (leftArrow && rightArrow && wrapper) {
//     leftArrow.addEventListener("click", () => {
//       wrapper.scrollBy({ left: -scrollStep, behavior: "smooth" });
//     });

//     rightArrow.addEventListener("click", () => {
//       wrapper.scrollBy({ left: scrollStep, behavior: "smooth" });
//     });
//   }
// });
document.addEventListener("DOMContentLoaded", () => {
  // Cart item count
  let totalItems = 0;
  const cartIcon = document.querySelector(".icons span:nth-child(2)");

  // Handle all "➕" buttons
  const addButtons = document.querySelectorAll(".add-btn");

  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      let count = parseInt(btn.dataset.count || "0");
      count++;
      btn.dataset.count = count;
      totalItems++;
      updateCartIcon(totalItems);

      // If there's a count display next to it, update that too
      const orderCount = btn.closest(".order-section")?.querySelector(".order-count");
      if (orderCount) {
        orderCount.textContent = count;
      }
    });
  });

  // Update the cart icon count
  function updateCartIcon(count) {
    cartIcon.textContent = `🛍️ (${count})`;
  }

  // Search functionality
  const searchBtn = document.querySelector(".search-bar button");
  const searchInput = document.querySelector(".search-bar input");

  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      const query = searchInput.value.trim().toLowerCase();
      if (query === "") return;

      const cards = document.querySelectorAll(".food-card");
      cards.forEach((card) => {
        const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
        card.style.display = title.includes(query) ? "block" : "none";
      });
    });
  }

  // Horizontal scroll for Popular Items
  const leftArrow = document.querySelector(".arrow.left");
  const rightArrow = document.querySelector(".arrow.right");
  const wrapper = document.querySelector(".cards-wrapper");

  const scrollStep = 300;

  if (leftArrow && rightArrow && wrapper) {
    leftArrow.addEventListener("click", () => {
      wrapper.scrollBy({ left: -scrollStep, behavior: "smooth" });
    });

    rightArrow.addEventListener("click", () => {
      wrapper.scrollBy({ left: scrollStep, behavior: "smooth" });
    });
  }
});
const playButton = document.getElementById('play-btn');
const promoVideo = document.getElementById('promo-video');

playButton.addEventListener('click', () => {
    // Prevent fullscreen on mobile
    promoVideo.setAttribute('playsinline', '');
    promoVideo.muted = true;
    promoVideo.play();

    // Hide the play button
    playButton.style.display = 'none';
});