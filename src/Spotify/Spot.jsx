import React from 'react'
import './Spoti.css';
import Footer from './Footer';
import { albums, chitr, galary, photos, picture } from '../data.js/ImgData';
import Navbar from './Navbar';


const Spot = () => {


  return (
    <div className="home-main">
      {/* <div className="logo">
        <i className="bi bi-spotify"></i> <span>Spotify </span>
        <nav className='navbar'>
          <input type="text" placeholder='what do you want to play                               |' />
          <h6 id='primi'> Premium Suport Download </h6>
          <i id='down' className="bi bi-download"></i>
          <h6 id='instal'>InstallApp</h6>
          <h6 id='sign'>Sign up</h6>
          <div className="login"></div><button style={{ color: 'black', backgroundColor: 'white', fontWeight: 'bold', position: 'absolute', borderRadius: '30px', border: 'none', right: '-1080px', top: '-1.9px', height: '36px', width: '90px' }}>Log in</button>
        </nav>
      </div>
      <i id='serach' className="bi bi-search"></i>
      <i id='shop' className="bi bi-shop"></i> */}
      <nav className="menu">
        <div className="menu-item"><i className="bi bi-house-door-fill"></i> Home</div>
        <div id='libery' className="menu-item"><i className="bi bi-collection"></i> Your Library + </div>
        <div className="container">  <h5> Create your first playlist</h5>
          <h6>it's easy,we'll help you</h6>
          <button>Create playlist</button>
        </div>
        <div className="containers2">  <h5> Lets find podcasts to follow</h5>
          <h6>We'll keep you updated on new Episodes</h6>
          <button>Browse Podcasts</button>
        </div>
      </nav>



      <div className="playlist">
        <div className="playlist-item">My Playlist</div>

        <div className="playlist-item">Liked Songs</div>
        <div className="playlist-item">Daily Mix 1</div><br /><br />
        <div className="object">
          Legal   Safety&Privacy   Privacy <br /> <br />
          Cookies  AboutAds  Accessblity</div>

      </div>
      <div className="cooky">
        <h4>Cookies</h4>
      </div>

      <div className="lastpart">
        <div className="trend"><h3>Trending now</h3></div><br /><br /><br />
        <div className="slider">
          {albums.map((album, index) => (
            <div key={index} className="album-card">
              <img src={album.img} alt={album.title} />
              <i className='bi bi-play-circle-fill play-icon'></i>
              <p>{album.title}</p>
            </div>
          ))}
        </div>

        <div className="trend"><h3>Popular Artist</h3></div><br /><br /><br />
        <div className="sliders2">
          {photos.map((photos, index) => (
            <div key={index} className="album-carder">
              <img src={photos.img} alt={photos.title} />
              <i className='bi bi-play-circle-fill plays1-icon'></i>
              <p>{photos.title}</p>
            </div>
          ))}
        </div>



        <div className="trend"><h3>Popular albums and singles</h3></div><br /><br /><br />
        <div className="sliders3">
          {galary.map((galary, index) => (
            <div key={index} className="popular-card">
              <img src={galary.img} alt={galary.title} />
              <i className='bi bi-play-circle-fill player-icon'></i>
              <p>{galary.title}</p>
            </div>
          ))}
        </div>
        <div className="trend"><h3>Featured Charts</h3></div><br /><br /><br />
        <div className="sliders4">
          {picture.map((picture, index) => (
            <div key={index} className="album-carded">
              <img src={picture.img} alt={picture.title} />
              <i className='bi bi-play-circle-fill play-iconnic'></i>
              <p>{picture.title}</p>
            </div>
          ))}
        </div>
        <div className="trend"><h3>India's best</h3></div><br /><br /><br />
        <div className="sliders5">
          {chitr.map((chitr, index) => (
            <div key={index} className="album-carding">
              <img src={chitr.img} alt={chitr.title} />
              <i className='bi bi-play-circle-fill play-icontic'></i>
              <p>{chitr.title}</p>
            </div>
          ))}
        </div>
        <div className="divider">
        </div>
        <br />
        <Footer />
      </div>




    </div>



  )
}

export default Spot