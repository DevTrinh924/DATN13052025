// assets/js/voucher.js
(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");

      if (question && answer) {
        question.addEventListener("click", () => {
          // Đóng tất cả các item khác
          faqItems.forEach((i) => {
            if (i !== item) {
              i.classList.remove("active");
              const ans = i.querySelector(".faq-answer");
              if (ans) ans.style.maxHeight = "0";
            }
          });

          // Toggle item hiện tại
          item.classList.toggle("active");

          if (item.classList.contains("active")) {
            answer.style.maxHeight = answer.scrollHeight + "px";
          } else {
            answer.style.maxHeight = "0";
          }
        });
      }
    });
  });
})();
