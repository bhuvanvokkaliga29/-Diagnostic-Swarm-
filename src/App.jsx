import React from 'react'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Architecture from './components/Architecture'
import TechStack from './components/TechStack'
import FederatedNetwork from './components/FederatedNetwork'
import DiseaseGallery from './components/DiseaseGallery'
import Benefits from './components/Benefits'
import FutureVision from './components/FutureVision'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <div className="bg-gradient-overlay"></div>
      <div className="cyber-grid"></div>
      
      <main>
        <Hero />
        <Problem />
        <Architecture />
        <FederatedNetwork />
        <DiseaseGallery />
        <Benefits />
        <TechStack />
        <FutureVision />
      </main>
      
      <Footer />
    </>
  )
}

export default App
