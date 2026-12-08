document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-button");
  const siteNav = document.querySelector(".site-nav");

  if (menuButton && siteNav) {
    menuButton.addEventListener("click", () => {
      const menuIsOpen = siteNav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", menuIsOpen);
    });
  }

  document
    .querySelectorAll(".home-slider, .slider-section")
    .forEach((sliderSection) => {
      const slides = sliderSection.querySelectorAll(".slide");
      const dots = sliderSection.querySelectorAll("[data-slide]");
      const previousButton = sliderSection.querySelector("[data-prev]");
      const nextButton = sliderSection.querySelector("[data-next]");

      if (slides.length === 0) return;

      let activeSlide = 0;

      function showSlide(index) {
        activeSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
          slide.classList.toggle("is-active", slideIndex === activeSlide);
        });

        dots.forEach((dot, dotIndex) => {
          dot.classList.toggle("is-active", dotIndex === activeSlide);
        });
      }

      previousButton?.addEventListener("click", () => {
        showSlide(activeSlide - 1);
      });

      nextButton?.addEventListener("click", () => {
        showSlide(activeSlide + 1);
      });

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => showSlide(index));
      });

      showSlide(activeSlide);
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const productCards = document.querySelectorAll(".product-card");

  function filterProducts(category) {
    productCards.forEach((card) => {
      card.hidden = !(category === "all" || card.dataset.category === category);
    });
    filterButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.filter === category);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () =>
      filterProducts(button.dataset.filter),
    );
  });

  const params = new URLSearchParams(window.location.search);
  filterProducts(params.get("category") || "all");
});
/* ===== PRODUCTS PAGE ===== */
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const productCards = document.querySelectorAll(".product-card");

  function filterProducts(category) {
    productCards.forEach((card) => {
      card.hidden = !(category === "all" || card.dataset.category === category);
    });
    filterButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.filter === category);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () =>
      filterProducts(button.dataset.filter),
    );
  });

  const params = new URLSearchParams(window.location.search);
  filterProducts(params.get("category") || "all");

  const prices = {
    "The Maison Sofa": 890,
    "The Haven Sofa": 760,
    "The Oslo Sofa": 1190,
    "The Sora Sofa": 640,
    "The Tessa Sofa": 720,
    "The Uri Sofa": 980,
    "The Vale Sofa": 1150,
    "The Wilo Sofa": 680,
    "The Xara Sofa": 590,
    "The Yuna Sofa": 810,
    "The Zeno Sofa": 1050,
    "The Luna Bed": 780,
    "The Alma Bed": 820,
    "The Fern Bed": 560,
    "The Mara Bed": 690,
    "The Aurora Bed": 650,
    "The Bella Bed": 540,
    "The Cleo Bed": 880,
    "The Dara Bed": 720,
    "The Elio Bed": 580,
    "The Fiora Bed": 910,
    "The Gaia Bed": 760,
    "The Hana Bed": 600,
    "The Iris Bed": 840,
    "The Jora Bed": 700,
    "The Kira Bed": 570,
    "The Lia Bed": 860,
    "The Mila Bed": 740,
    "The Neva Bed": 620,
    "The Noma Side Table": 180,
    "The Alba Table": 420,
    "The Brio Table": 650,
    "The Coda Table": 380,
    "The Dune Table": 460,
    "The Ember Table": 240,
    "The Faro Table": 720,
    "The Glen Table": 260,
    "The Halo Table": 390,
    "The Iva Table": 880,
    "The Juno Table": 150,
    "The Kora Table": 440,
    "The Lume Table": 410,
    "The Olen Sideboard": 710,
    "The Selma Shelf": 340,
  };

  productCards.forEach((card) => {
    const name = card.querySelector("h3").textContent.trim();
    const link = card.querySelector(".text-link");
    const data = new URLSearchParams({
      product: name,
      category: card.dataset.category,
      meta: card.querySelector(".product-meta").textContent.trim(),
      img: card.querySelector("img").getAttribute("src"),
      price: prices[name] || "",
    });
    link.href = "contact.html?" + data.toString();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const query = new URLSearchParams(window.location.search);
  const product = query.get("product");
  const img = query.get("img");

  if (product) {
    document.getElementById("cp-name").textContent = product;
    document.getElementById("cp-category").textContent = (
      query.get("category") || ""
    ).toUpperCase();
    document.getElementById("cp-meta").textContent = query.get("meta") || "";

    const price = query.get("price");
    document.getElementById("cp-price").textContent = price ? "€" + price : "";

    const photo = document.getElementById("cp-img");
    if (img && /^images\/[\w.-]+$/.test(img)) {
      photo.src = img;
      photo.alt = product;
    }

    document.getElementById("message").value =
      "Hello, I am interested in " +
      product +
      ". Please send me more information.";
    document.getElementById("contact-product").hidden = false;
  }

  const form = document.getElementById("contact-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.hidden = true;
    document.getElementById("form-success").hidden = false;
  });
});

/*  LOGIN PAGE  */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".password-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const passwordInput = button.parentElement.querySelector("input");
      const shouldShowPassword = passwordInput.type === "password";

      passwordInput.type = shouldShowPassword ? "text" : "password";
      button.textContent = shouldShowPassword ? "Hide" : "Show";
      button.setAttribute(
        "aria-label",
        shouldShowPassword ? "Hide password" : "Show password",
      );
    });
  });

  document.querySelectorAll(".demo-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const status = form.querySelector(".form-status");
      if (status) {
        status.textContent =
          "This is a demo. Your information was not sent or saved.";
      }
    });
  });
});

/* ===== REGISTER PAGE ===== */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("register-form");
  const errorBox = document.getElementById("form-error");

  document.querySelectorAll(".toggle-password").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      button.textContent = show ? "Hide" : "Show";
      button.setAttribute("aria-pressed", show);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorBox.textContent = "";

    const name = form.fullname.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!name || !email) {
      errorBox.textContent = "Please fill in your name and email.";
    } else if (!email.includes("@") || !email.includes(".")) {
      errorBox.textContent = "Please enter a valid email address.";
    } else if (password.length < 8) {
      errorBox.textContent = "Your password must have at least 8 characters.";
    } else if (password !== form.confirm.value) {
      errorBox.textContent = "The two passwords do not match.";
    } else if (!form.terms.checked) {
      errorBox.textContent = "Please accept the terms and conditions.";
    } else {
      form.hidden = true;
      document.getElementById("register-success").hidden = false;
    }
  });
});
