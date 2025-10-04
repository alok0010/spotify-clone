import React from 'react'

const Navbar = () => {
    return (
        <nav className="spotify-navbar">
      <div className="left-side">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Spotify_App_Logo.svg/800px-Spotify_App_Logo.svg.png"
          alt="Spotify"
          className="spotify-logo"
        />
        <div className="search-bar">
          <input type="text" placeholder="What do you want to play?" />
        </div>
      </div>

      <div className="right-side">
        <a href="#">Premium</a>
        <a href="#">Support</a>
        <a href="#">Download</a>
        <div className="divider" />
        <a href="#">Install App</a>
        <a href="#">Sign up</a>
        <button className="login-btn">Log in</button>
      </div>
    </nav>
    )
}

export default Navbar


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
 */}