import { Routes, Route } from 'react-router'
import { HomePage } from './HomePage'
import { About } from './AboutPage'
import './App.css'

function App() {

  return (
    <Routes>
      <Route path = "/" element = {<HomePage />} />

      <Route path = "/about" element = { <About />} />
    </Routes>
  )
}

export default App
