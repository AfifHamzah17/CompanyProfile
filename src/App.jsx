import { useEffect, useState } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Header    from './components/Header'
import Hero      from './components/Hero'
import Services  from './components/Services'
import About     from './components/About'
import Portfolio from './components/Portfolio'
import Contact   from './components/Contact'
import Footer    from './components/Footer'
import FAB       from './components/FAB'

// Scroll progress bar
function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handler = () => {
      const scrollTop    = window.scrollY
      const docHeight    = document.documentElement.scrollHeight - window.innerHeight
      const scrolled     = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setProgress(scrolled)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <div
      id="scroll-progress"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  )
}

export default function App() {
  return (
    <>
      <ScrollProgress />

      <Header />

      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Contact />
      </main>

      <Footer />

      <FAB />

      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastStyle={{
          borderRadius: '16px',
          fontFamily: '"DM Sans", sans-serif',
          fontSize: '14px',
        }}
      />
    </>
  )
}
