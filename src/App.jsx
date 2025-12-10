import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Footer from './components/Layout/Footer'
import Navbar from './components/Layout/Navbar'
import Accueil from './pages/Accueil'
import Apropos from './pages/Apropos'
import Services from './pages/Services'
import Realisations from './pages/Realisations'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      <div>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Accueil/>}/>
          <Route path='/about' element={<Apropos/>}/>
          <Route path='/services' element={<Services/>}/>
          <Route path='/realisation' element={<Realisations/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
        <Footer/>
      </div>
    </Router>
  )
}

export default App