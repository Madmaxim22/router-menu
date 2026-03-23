import './App.css'
import Menu from './components/Menu'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './pages/Home'
import Drift from './pages/Drift'
import TimeAttack from './pages/TimeAttack'
import Forza from './pages/Forza'

function App() {

  return (
    <BrowserRouter basename="/router-menu">
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/drift" element={<Drift />} />
        <Route path="/time-attack" element={<TimeAttack />} />
        <Route path="/forza" element={<Forza />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
