import React from 'react'
import Home from './components/Home'
import Navbar from './Spotify/Navbar'
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./App.css"
import SpotifyLanding from './components/SpotifyLanding';


const App = () => {
  return (
    <div className='main'>
 
      <Navbar />
      
      <Home /> 
    </div>
  )
}

export default App