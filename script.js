/*Home page*/

document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-button')
  const siteNav = document.querySelector('.site-nav')

  if (menuButton && siteNav) {
    menuButton.addEventListener('click', () => {
      const menuIsOpen = siteNav.classList.toggle('is-open')
      menuButton.setAttribute('aria-expanded', menuIsOpen)
    })
  }

  document
    .querySelectorAll('.home-slider, .slider-section')
    .forEach(sliderSection => {
      const slides = sliderSection.querySelectorAll('.slide')
      const dots = sliderSection.querySelectorAll('[data-slide]')
      const previousButton = sliderSection.querySelector('[data-prev]')
      const nextButton = sliderSection.querySelector('[data-next]')

      if (slides.length === 0) return

      let activeSlide = 0

      function showSlide (index) {
        activeSlide = (index + slides.length) % slides.length

        slides.forEach((slide, slideIndex) => {
          slide.classList.toggle('is-active', slideIndex === activeSlide)
        })

        dots.forEach((dot, dotIndex) => {
          dot.classList.toggle('is-active', dotIndex === activeSlide)
        })
      }

      previousButton?.addEventListener('click', () => {
        showSlide(activeSlide - 1)
      })

      nextButton?.addEventListener('click', () => {
        showSlide(activeSlide + 1)
      })

      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => showSlide(index))
      })

      showSlide(activeSlide)
    })
})

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('[data-filter]')
  const productCards = document.querySelectorAll('.product-card')

  function filterProducts (category) {
    productCards.forEach(card => {
      card.hidden = !(category === 'all' || card.dataset.category === category)
    })
    filterButtons.forEach(button => {
      button.classList.toggle('is-active', button.dataset.filter === category)
    })
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', () =>
      filterProducts(button.dataset.filter)
    )
  })

  const params = new URLSearchParams(window.location.search)
  filterProducts(params.get('category') || 'all')
})
/* ===== PRODUCTS PAGE ===== */
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('[data-filter]')
  const productCards = [...document.querySelectorAll('.product-card')]

  const prices = {
    'The Maison Sofa': 890,
    'The Haven Sofa': 760,
    'The Oslo Sofa': 1190,
    'The Sora Sofa': 640,
    'The Tessa Sofa': 720,
    'The Uri Sofa': 980,
    'The Vale Sofa': 1150,
    'The Wilo Sofa': 680,
    'The Xara Sofa': 590,
    'The Yuna Sofa': 810,
    'The Zeno Sofa': 1050,
    'The Luna Bed': 780,
    'The Alma Bed': 820,
    'The Fern Bed': 560,
    'The Mara Bed': 690,
    'The Aurora Bed': 650,
    'The Bella Bed': 540,
    'The Cleo Bed': 880,
    'The Dara Bed': 720,
    'The Elio Bed': 580,
    'The Fiora Bed': 910,
    'The Gaia Bed': 760,
    'The Hana Bed': 600,
    'The Iris Bed': 840,
    'The Jora Bed': 700,
    'The Kira Bed': 570,
    'The Lia Bed': 860,
    'The Mila Bed': 740,
    'The Neva Bed': 620,
    'The Noma Side Table': 180,
    'The Alba Table': 420,
    'The Brio Table': 650,
    'The Coda Table': 380,
    'The Dune Table': 460,
    'The Ember Table': 240,
    'The Faro Table': 720,
    'The Glen Table': 260,
    'The Halo Table': 390,
    'The Iva Table': 880,
    'The Juno Table': 150,
    'The Kora Table': 440,
    'The Lume Table': 410,
    'The Olen Sideboard': 710,
    'The Selma Shelf': 340
  }

  const sizes = {
    sofas: ['180 cm', '220 cm', '260 cm'],
    beds: ['140×200', '160×200', '180×200'],
    tables: ['120 cm', '160 cm', '200 cm'],
    storage: ['80 cm', '120 cm', '160 cm']
  }

  function filterProducts (category) {
    productCards.forEach(card => {
      card.hidden = category !== 'all' && card.dataset.category !== category
    })

    filterButtons.forEach(button => {
      button.classList.toggle('is-active', button.dataset.filter === category)
    })
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterProducts(button.dataset.filter)
    })
  })

  const params = new URLSearchParams(window.location.search)
  filterProducts(params.get('category') || 'all')

  function updateCartCount () {
    const total = Number(localStorage.getItem('cartCount')) || 0

    document.querySelectorAll('.cart-count').forEach(element => {
      element.textContent = total
    })
  }

  updateCartCount()

  let dialog = document.getElementById('product-dialog')

  if (!dialog) {
    dialog = document.createElement('dialog')
    dialog.id = 'product-dialog'
    dialog.className = 'product-dialog'

    dialog.innerHTML = `
      <button class="dialog-close" type="button" aria-label="Close">×</button>
      <img class="dialog-image" id="dialog-image" src="" alt="">
      <p class="eyebrow dark" id="dialog-category"></p>
      <h2 id="dialog-name"></h2>
      <p id="dialog-description"></p>
      <p class="product-meta" id="dialog-meta"></p>
      <p class="dialog-price" id="dialog-price"></p>
      <div id="dialog-options"></div>
      <p id="cart-feedback" aria-live="polite"></p>
    `

    document.body.appendChild(dialog)
  }

  dialog.innerHTML = `
  <a class="back-to-products" href="products.html">← Back to products</a>
  <button class="dialog-close" type="button" aria-label="Close">×</button>
  <img class="dialog-image" id="dialog-image" src="" alt="">
  <p class="eyebrow dark" id="dialog-category"></p>
  <h2 id="dialog-name"></h2>
  <p id="dialog-description"></p>
  <p class="product-meta" id="dialog-meta"></p>
  <p class="dialog-price" id="dialog-price"></p>
  <div id="dialog-options"></div>
  <p id="cart-feedback" aria-live="polite"></p>
`

  productCards.forEach(card => {
    const detailsButton = card.querySelector('.product-details-trigger')
    if (!detailsButton) return

    detailsButton.addEventListener('click', () => {
      const name = card.querySelector('h3').textContent.trim()
      const image = card.querySelector('img')

      document.getElementById('dialog-image').src = image.src
      document.getElementById('dialog-image').alt = image.alt
      document.getElementById('dialog-category').textContent =
        card.dataset.category.toUpperCase()
      document.getElementById('dialog-name').textContent = name
      document.getElementById('dialog-description').textContent =
        card.querySelector('.product-desc').textContent
      document.getElementById('dialog-meta').textContent =
        card.querySelector('.product-meta').textContent

      const price = prices[name]
      document.getElementById('dialog-price').textContent = price
        ? `€${price}`
        : 'Price on request'

      const options = document.getElementById('dialog-options')
      const feedback = document.getElementById('cart-feedback')
      const productSizes = sizes[card.dataset.category] || []

      feedback.textContent = ''

      options.innerHTML = `
        <div class="size-options">
          ${productSizes
            .map(
              (size, index) => `
                <button
                  type="button"
                  class="size-btn${index === 0 ? ' is-selected' : ''}"
                >${size}</button>
              `
            )
            .join('')}
        </div>

        <div class="qty">
          <button type="button" class="qty-minus" aria-label="Decrease quantity">−</button>
          <span class="qty-value">1</span>
          <button type="button" class="qty-plus" aria-label="Increase quantity">+</button>
        </div>

        <button type="button" class="add-cart">Add to cart</button>
      `

      const sizeButtons = options.querySelectorAll('.size-btn')

      sizeButtons.forEach(button => {
        button.addEventListener('click', () => {
          sizeButtons.forEach(item => item.classList.remove('is-selected'))
          button.classList.add('is-selected')
        })
      })

      let quantity = 1
      const quantityValue = options.querySelector('.qty-value')

      options.querySelector('.qty-plus').addEventListener('click', () => {
        if (quantity < 10) quantity++
        quantityValue.textContent = quantity
      })

      options.querySelector('.qty-minus').addEventListener('click', () => {
        if (quantity > 1) quantity--
        quantityValue.textContent = quantity
      })

      options.querySelector('.add-cart').addEventListener('click', () => {
        const total =
          (Number(localStorage.getItem('cartCount')) || 0) + quantity

        localStorage.setItem('cartCount', total)
        updateCartCount()
        feedback.textContent = `${name} u shtua në shportë.`
      })

      dialog.showModal()
    })
  })

  const closeButton = dialog.querySelector('.dialog-close')

  if (closeButton) {
    closeButton.addEventListener('click', () => dialog.close())
  }

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })

  const query = new URLSearchParams(window.location.search)
  const product = query.get('product')

  if (product) {
    const setText = (id, value) => {
      const element = document.getElementById(id)
      if (element) element.textContent = value
    }

    setText('cp-name', product)
    setText('cp-category', (query.get('category') || '').toUpperCase())
    setText('cp-meta', query.get('meta') || '')

    const price = query.get('price')
    setText('cp-price', price ? `€${price}` : '')

    const photo = document.getElementById('cp-img')
    const image = query.get('img')

    if (photo && image && /^images\/[\w.-]+$/.test(image)) {
      photo.src = image
      photo.alt = product
    }

    const message = document.getElementById('message')
    if (message) {
      message.value = `Hello, I am interested in ${product}. Please send me more information.`
    }

    const contactProduct = document.getElementById('contact-product')
    if (contactProduct) contactProduct.hidden = false
  }

  const form = document.getElementById('contact-form')

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault()
      form.hidden = true

      const success = document.getElementById('form-success')
      if (success) success.hidden = false
    })
  }
})
/*  LOGIN PAGE  */

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.password-toggle').forEach(button => {
    button.addEventListener('click', () => {
      const passwordInput = button.parentElement.querySelector('input')
      const shouldShowPassword = passwordInput.type === 'password'

      passwordInput.type = shouldShowPassword ? 'text' : 'password'
      button.textContent = shouldShowPassword ? 'Hide' : 'Show'
      button.setAttribute(
        'aria-label',
        shouldShowPassword ? 'Hide password' : 'Show password'
      )
    })
  })

  document.querySelectorAll('.demo-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault()

      const status = form.querySelector('.form-status')
      if (status) {
        status.textContent =
          'This is a demo. Your information was not sent or saved.'
      }
    })
  })
})

/* ===== REGISTER PAGE ===== */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('register-form')
  const errorBox = document.getElementById('form-error')

  document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.target)
      const show = input.type === 'password'
      input.type = show ? 'text' : 'password'
      button.textContent = show ? 'Hide' : 'Show'
      button.setAttribute('aria-pressed', show)
    })
  })

  form.addEventListener('submit', event => {
    event.preventDefault()
    errorBox.textContent = ''

    const name = form.fullname.value.trim()
    const email = form.email.value.trim()
    const password = form.password.value

    if (!name || !email) {
      errorBox.textContent = 'Please fill in your name and email.'
    } else if (!email.includes('@') || !email.includes('.')) {
      errorBox.textContent = 'Please enter a valid email address.'
    } else if (password.length < 8) {
      errorBox.textContent = 'Your password must have at least 8 characters.'
    } else if (password !== form.confirm.value) {
      errorBox.textContent = 'The two passwords do not match.'
    } else if (!form.terms.checked) {
      errorBox.textContent = 'Please accept the terms and conditions.'
    } else {
      form.hidden = true
      document.getElementById('register-success').hidden = false
    }
  })
})
