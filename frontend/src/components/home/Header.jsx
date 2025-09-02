import React from 'react'
import Nav from "./Nav"
import "./styles/Header.scss"
import { useTheme } from '../../context/themeContext'
const Header = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <header>
      <div className="inner">
        <h4>LOGO</h4>
        <div className="right-wrap">
          <Nav />
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="toggle theme"
          >
            {theme === 'dark' ? '라이트 모드' : '다크 모드'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header