import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SageChat from './components/SageChat'
import Tutorial from './components/Tutorial'
import Home from './pages/Home'
import IdeaLab from './pages/IdeaLab'
import BuildMode from './pages/BuildMode'
import { MoneyHub } from './pages/Pages'
import { TeamHire } from './pages/Pages'
import { GrowthEngine } from './pages/Pages'
import { FounderSchool } from './pages/Pages'
import Pricing from './pages/Pricing'
import Auth from './pages/Auth'
import { Privacy, Terms } from './pages/Legal'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/idea-lab" element={<IdeaLab />} />
        <Route path="/build-mode" element={<BuildMode />} />
        <Route path="/money-hub" element={<MoneyHub />} />
        <Route path="/team-hire" element={<TeamHire />} />
        <Route path="/growth-engine" element={<GrowthEngine />} />
        <Route path="/founder-school" element={<FounderSchool />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
      <Footer />
      <SageChat />
      <Tutorial />
    </BrowserRouter>
  )
}
