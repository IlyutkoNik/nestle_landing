// Дождёмся полной загрузки DOM
document.addEventListener("DOMContentLoaded", () => {
  // 1. Наблюдение за секциями (плавное появление)
  const sections = document.querySelectorAll("section:not(#hero)");

  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("section--visible");
          observer.unobserve(entry.target); // чтобы анимация не повторялась
        }
      });
    },
    {
      root: null,
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    },
  );

  // Запускаем наблюдение (без добавления каких-либо hidden-классов)
  sections.forEach((section) => sectionObserver.observe(section));

  // 2. Кнопка в hero – прокрутка к контактам
  const heroCta = document.querySelector(".hero__cta");
  const contactSection = document.getElementById("contact");

  if (heroCta && contactSection) {
    heroCta.addEventListener("click", () => {
      contactSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 3. Обработка формы обратной связи
  const contactForm = document.querySelector(".contact__form");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = contactForm.querySelector('input[type="text"]').value.trim();
      const email = contactForm
        .querySelector('input[type="email"]')
        .value.trim();
      const message = contactForm.querySelector("textarea").value.trim();

      if (!name || !email || !message) {
        alert("Пожалуйста, заполните все поля.");
        return;
      }

      if (!isValidEmail(email)) {
        alert("Введите корректный email.");
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Отправляется...";
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        showFormMessage("Спасибо! Я обязательно отвечу 🍫");
      }, 1500);
    });
  }

  // 4. Изменение тени шапки при скролле
  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
      header.style.padding = "10px 0";
    } else {
      header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
      header.style.padding = "";
    }
  });
});

// Вспомогательные функции (вне DOMContentLoaded, чтобы были доступны)
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showFormMessage(text) {
  const oldMsg = document.querySelector(".form-message");
  if (oldMsg) oldMsg.remove();

  const msgDiv = document.createElement("div");
  msgDiv.className = "form-message";
  msgDiv.textContent = text;
  msgDiv.style.cssText = `
    text-align: center;
    margin-top: 1rem;
    font-weight: 600;
    color: var(--primary);
    opacity: 0;
    transition: opacity 0.5s;
  `;

  const form = document.querySelector(".contact__form");
  form.insertAdjacentElement("afterend", msgDiv);

  setTimeout(() => {
    msgDiv.style.opacity = "1";
  }, 10);

  setTimeout(() => {
    msgDiv.style.opacity = "0";
    setTimeout(() => msgDiv.remove(), 500);
  }, 3000);
}
