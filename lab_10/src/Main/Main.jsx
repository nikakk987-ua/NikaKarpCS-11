import './Main.css'
import book1 from '../assets/book-1.png'
import book2 from '../assets/book-2.png'
import book3 from '../assets/book-3.png'
import book4 from '../assets/book-4.png'
import book5 from '../assets/book-5.png'
import book6 from '../assets/book-6.png'
import book7 from '../assets/book-7.png'
import book8 from '../assets/book-8.png'
import heroImage from '../assets/two-new-books-wrappers-4.jpg'

const books = [
  { image: book1, title: 'Book 1', oldPrice: '$50.00', price: '$24.00' },
  { image: book2, title: 'Book 2', oldPrice: '$29.00', price: '$17.00' },
  { image: book3, title: 'Book 3', oldPrice: '$23.00', price: '$12.00' },
  { image: book4, title: 'Book 4', oldPrice: '$25.00', price: '$19.00' },
  { image: book5, title: 'Book 5', oldPrice: '$25.00', price: '$20.00' },
  { image: book6, title: 'Book 6', oldPrice: '$10.00', price: '$7.00' },
]

function Main({ onAddToCart }) {
  return (
    <main>
      <section className="hero page-width" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Over 4000 Amazon Reviews</p>
          <h1>Best selling<br />book</h1>
          <p className="hero-description">
            Our bookstore is a welcoming place for readers, writers, and curious minds.
          </p>
          <a className="primary-button" href="#collection">View more</a>
        </div>
        <img
          className="hero-image"
          src={heroImage}
          alt="Two new books in wrappers"
        />
      </section>

      <section className="collection-section" id="collection">
        <div className="collection-inner">
          <div className="section-heading">
            <p className="eyebrow">Book Collection</p>
            <h2>My Books</h2>
          </div>
          <div className="book-grid">
            {books.map((book) => (
              <article className="book-card" key={book.title}>
                <img className="book-cover" src={book.image} alt={`${book.title} book cover`} />
                <h3>{book.title}</h3>
                <p className="book-prices">
                  <del>{book.oldPrice}</del>
                  <strong>{book.price}</strong>
                </p>
                <button className="add-button" type="button" onClick={onAddToCart}>
                  Add to cart
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div id="about">
        <section className="featured-section page-width" id="featured">
          <article className="feature-story">
            <img
              className="feature-image"
              src={book7}
              alt="Simple Grace and other botanical books"
            />
            <div className="feature-copy">
              <h2>Featured Books for Thoughtful Living</h2>
              <p className="feature-author">By Maya Ellison</p>
              <p>
                Discover a carefully selected collection of inspiring books about personal growth,
                creativity, nature, and the quiet moments that shape everyday life. Each title
                combines thoughtful writing with elegant botanical design, making these books
                meaningful reads and beautiful additions to any home library.
              </p>
              <p className="story-title">The Quiet Season</p>
            </div>
          </article>

          <article className="feature-story feature-story-reverse">
            <img
              className="feature-image"
              src={book8}
              alt="A collection of books about nature and quiet living"
            />
            <div className="feature-copy">
              <h2>Hold Still</h2>
              <p className="feature-author">By Jonah Reeves</p>
              <p>
                Through short essays and personal observations, Hold Still invites readers to
                pause, breathe, and become more present. This thoughtful collection is ideal for
                anyone looking for calm, clarity, and a more intentional approach to daily life.
              </p>
              <p className="book-details">
                <strong>Genre:</strong> Essays &amp; Reflections<br />
                <strong>Price:</strong> $26.00
              </p>
            </div>
          </article>
        </section>
      </div>
    </main>
  )
}

export default Main