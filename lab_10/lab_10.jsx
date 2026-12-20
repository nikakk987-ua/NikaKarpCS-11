
const books = [
  { image: './image/book-1.png', title: 'Book 1', oldPrice: '$50.00', price: '$24.00' },
  { image: './image/book-2.png', title: 'Book 2', oldPrice: '$29.00', price: '$17.00' },
  { image: './image/book-3.png', title: 'Book 3', oldPrice: '$23.00', price: '$12.00' },
  { image: './image/book-4.png', title: 'Book 4', oldPrice: '$25.00', price: '$19.00' },
  { image: './image/book-5.png', title: 'Book 5', oldPrice: '$25.00', price: '$20.00' },
  { image: './image/book-6.png', title: 'Book 6', oldPrice: '$10.00', price: '$7.00' },
];

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Contact', '#contact'],
  ['Book Collection', '#collection'],
  ['featured', '#featured'],
  ['Store', '#collection'],
];

let cartCount = 0;

function brand() {
  return `
    <a class="brand" href="#home" aria-label="Book Store home">
      <img src="./image/logo.png" alt="logo">
    </a>
  `;
}

function bookCard(book) {
  return `
    <article class="book-card">
      <img class="book-cover" src="${book.image}" alt="${book.title} book cover">
      <h3>${book.title}</h3>
      <p class="book-prices">
        <del>${book.oldPrice}</del>
        <strong>${book.price}</strong>
      </p>
      <button class="add-button" type="button">Add to cart</button>
    </article>
  `;
}

document.getElementById('root').innerHTML = `
  <header class="site-header">
    <div class="header-inner">
      ${brand()}
      <nav class="main-navigation" aria-label="Main navigation">
        ${navigation.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}
      </nav>
      <button class="cart-button" type="button" aria-label="Shopping cart, 0 items">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"></path>
          <circle cx="10" cy="20" r="1"></circle>
          <circle cx="18" cy="20" r="1"></circle>
        </svg>
        <span class="cart-count" aria-live="polite">0</span>
      </button>
    </div>
  </header>

  <main>
    <section class="hero page-width" id="home">
      <div class="hero-copy">
        <p class="eyebrow">Over 4000 Amazon Reviews</p>
        <h1>Best selling<br>book</h1>
        <p class="hero-description">
          Our bookstore is a welcoming place for readers, writers, and curious minds.
        </p>
        <a class="primary-button" href="#collection">View more</a>
      </div>
      <img class="hero-image" src="./image/two-new-books-wrappers-4.jpg" alt="Two new books in wrappers">
    </section>

    <section class="collection-section" id="collection">
      <div class="collection-inner">
        <div class="section-heading">
          <p class="eyebrow">Book Collection</p>
          <h2>My Books</h2>
        </div>
        <div class="book-grid">
          ${books.map(bookCard).join('')}
        </div>
      </div>
    </section>

    <div id="about">
      <section class="featured-section page-width" id="featured">
        <article class="feature-story">
          <img class="feature-image" src="./image/book-7.png" alt="Simple Grace and other botanical books">
          <div class="feature-copy">
            <h2>Featured Books for Thoughtful Living</h2>
            <p class="feature-author">By Maya Ellison</p>
            <p>
              Discover a carefully selected collection of inspiring books about personal growth,
              creativity, nature, and the quiet moments that shape everyday life. Each title
              combines thoughtful writing with elegant botanical design, making these books
              meaningful reads and beautiful additions to any home library.
            </p>
            <p class="story-title">The Quiet Season</p>
          </div>
        </article>

        <article class="feature-story feature-story-reverse">
          <img class="feature-image" src="./image/book-8.png" alt="A collection of books about nature and quiet living">
          <div class="feature-copy">
            <h2>Hold Still</h2>
            <p class="feature-author">By Jonah Reeves</p>
            <p>
              Through short essays and personal observations, Hold Still invites readers to
              pause, breathe, and become more present. This thoughtful collection is ideal for
              anyone looking for calm, clarity, and a more intentional approach to daily life.
            </p>
            <p class="book-details">
              <strong>Genre:</strong> Essays &amp; Reflections<br>
              <strong>Price:</strong> $26.00
            </p>
          </div>
        </article>
      </section>
    </div>
  </main>

  <footer class="site-footer" id="contact">
    <div class="footer-inner">
      ${brand()}
      <div class="footer-columns">
        <section>
          <h2>Address</h2>
          <p>Leaf &amp; Letter Books<br>148 Willow Street<br>Portland, OR 97205</p>
        </section>
        <section>
          <h2>Opening Hours</h2>
          <p>Monday–Friday: 9:00 AM–7:00 PM<br>Saturday: 10:00 AM–6:00 PM<br>Sunday: 11:00 AM–5:00 PM</p>
        </section>
        <section>
          <h2>Contact</h2>
          <p>Phone: +1 503 555 0148<br>Email: hello@leafandletterbooks.com</p>
        </section>
        <section>
          <h2>Send Us a Message</h2>
          <p>Looking for a gift, planning a book-club order, or interested in an upcoming event?</p>
        </section>
      </div>
    </div>
  </footer>
`;

const cartCountElement = document.querySelector('.cart-count');
const cartButton = document.querySelector('.cart-button');

document.querySelectorAll('.add-button').forEach(button => {
  button.addEventListener('click', () => {
    cartCount += 1;
    cartCountElement.textContent = String(cartCount);
    cartButton.setAttribute('aria-label', `Shopping cart, ${cartCount} items`);
  });
});
