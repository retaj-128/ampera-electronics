# Ampera Electronics

A complete multi-page website for a small electronics shop in Alexandria, built from scratch with HTML, CSS and JavaScript. No framework, no template, no backend.

This is the project for the **Web Workshop front-end assignment**: five or more pages around one idea, one visual identity, Flexbox and Grid layouts, responsive at mobile, tablet and desktop, and real JavaScript for the form and the interactions.

---

## The idea

Ampera is a fictional independent electronics shop. The idea behind the design is that a small shop has a short catalogue: twelve products across four categories, each one explained in plain language instead of a wall of numbers. Every page keeps that voice, so the site reads like one shop rather than six unrelated pages.

The catalogue lives in one file, `js/data.js`. The shop page, the product page and the cart all read from it, which is why a product only has to be written once.

---

## Pages

| File | Page | What is on it |
| --- | --- | --- |
| `index.html` | Home | Hero, delivery and returns strip, the four categories, four best sellers, a weekly offer and the shop's three promises |
| `products.html` | Shop | All twelve products with live search, category filters, a budget filter and sorting |
| `product.html` | Product detail | One product with its price, stock, quantity box, tabs for description, specification and reviews, and three related products. Reads `?id=` from the address, for example `product.html?id=nimbus-68` |
| `about.html` | About | The story of the shop, four rules, a timeline, and an FAQ accordion |
| `contact.html` | Contact | Address, phone, email, opening hours and a message form with validation |
| `cart.html` | Cart | The saved cart, quantity controls, the order summary, a delivery form and an order confirmation |

Every page has the same navigation bar and the same footer, with the current page marked in the nav. Each page also has its own `<title>` and its own meta description.

---

## Technologies

- **HTML5**: semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`), a `<table>` for the specification, ARIA attributes on the tabs, the accordion and the form errors.
- **CSS3**: custom properties for the colour and spacing tokens, Flexbox for the header, hero and card internals, CSS Grid for the product grid, the shop layout, the form grid and the footer, `clamp()` for fluid type, media queries at 1024px, 900px and 640px.
- **JavaScript (ES5-compatible, no libraries)**: DOM selection and rendering, event delegation, form validation, `localStorage` for the cart and the theme, `URLSearchParams` for the product page.
- **Git, GitHub and GitHub Pages** for version control and hosting.

---

## File structure

```
ampera-electronics/
├── index.html            home page
├── products.html         shop page with filters
├── product.html          product detail page
├── about.html            about and FAQ
├── contact.html          contact form
├── cart.html             cart and checkout
├── README.md
├── css/
│   └── style.css         the whole stylesheet, in sections
├── js/
│   ├── data.js           the product catalogue (12 products)
│   ├── main.js           theme, mobile menu, cart storage, toast, accordion
│   ├── products.js       search, filters, sorting and the product grid
│   ├── product.js        product page, tabs and quantity box
│   ├── cart.js           cart page, totals and the delivery form
│   ├── validation.js     the form validator shared by both forms
│   └── contact.js        the contact form
└── images/               twelve product images, the hero image and the favicon
```

---

## JavaScript interactions

1. **Mobile menu**: the hamburger button opens the navigation under 900px, and it closes on a link, on Escape, or on a click outside it.
2. **Live search and filters**: the shop page filters as you type, by category and by maximum price, with a running result count and an empty state when nothing matches.
3. **Sorting**: featured order, price low to high, price high to low, best rated, name A to Z.
4. **Cart in localStorage**: add from any product card, change the quantity, remove a line, see the subtotal, the delivery cost and the total. The header badge and the cart page stay in sync, and the cart survives a page reload.
5. **Form validation**: both the contact form and the delivery form check the email format, the required fields and the message length in JavaScript. Each invalid field gets its own message underneath it, the first invalid field takes focus, and a valid submit shows a success message.
6. **Tabs** on the product page, with arrow-key support.
7. **FAQ accordion** on the about page, driven by `aria-expanded`.
8. **Dark mode**: the button in the header switches the theme, remembers the choice in `localStorage`, and respects the system preference on the first visit.
9. **Toast messages** confirm when something is added to or removed from the cart.

---

## How to run it

There is no build step and nothing to install.

1. Download or clone the folder.
2. Open `index.html` in any browser. Double-clicking the file is enough: the fonts and the images are inside the folder, so nothing has to be downloaded.

If you prefer a local server (some editors offer one), open the folder in VS Code and use the Live Server extension, or run `python3 -m http.server` inside the folder and visit `http://localhost:8000`.

The cart and the theme are stored per browser, so they will not follow you to another computer, and clearing the site data empties the cart.

---

## How to publish it on GitHub Pages

1. Create a free account on github.com.
2. Create a new **public** repository called `ampera-electronics`. Do not add a README, because one is already in this folder.
3. Upload the contents of this folder to the repository: `index.html` must sit at the top level of the repository, next to `css/`, `js/` and `images/`.
4. Open **Settings → Pages**.
5. Under **Source**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
6. Wait a minute or two, then reload the page. GitHub shows the address: `https://YOUR-USERNAME.github.io/ampera-electronics/`.
7. Open that address on a phone as well as a computer, and paste both links into the submission: the live site and the repository.

---

## Notes on the images and fonts

- The product images and the hero image are **original illustrations** made for this project. They were drawn as SVG shapes, rendered to 800 × 800 and 1600 × 900, and saved as WebP. Every file is under 20 KB, and every `<img>` has descriptive alt text.
- The fonts are **Space Grotesk** (headings) and **Inter** (body text), both under the SIL Open Font License. They are embedded inside `css/style.css` as base64, so the site makes no request to any other server and the design looks the same when `index.html` is opened straight from a folder.
- The colours are three: ink `#0e1420`, electric blue `#3b6bf5` and paper `#f6f8fc`. Dark mode swaps ink and paper and keeps the same blue.

---

## Project

Web Workshop course project, December 2026.

A front-end exercise: HTML, CSS and JavaScript with no backend, no framework and no downloaded template. The shop, its products and its contact details are invented for the exercise.
