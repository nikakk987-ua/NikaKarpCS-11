import { useState } from 'react'
import Header from './Header/Header'
import Main from './Main/Main'
import Footer from './Footer/Footer'

function App() {
  const [cartCount, setCartCount] = useState(0)

  return (
    <>
      <Header cartCount={cartCount} />
      <Main onAddToCart={() => setCartCount((count) => count + 1)} />
      <Footer />
    </>
  )
}

export default App