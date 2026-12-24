import React from 'react'

import logo from '../assets/images/logo.svg'

const Header = () => (
  <header id="header" className="site-header">
    <a className="wordmark" href="/" aria-label="Clampy-js home">
      <img src={logo} alt="" />
      <span>clampy<span className="wordmark-dots">...</span></span>
    </a>
    <span className="header-note">multiline truncation, made simple</span>
  </header>
)

export default Header
