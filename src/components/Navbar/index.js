// Write your code here
import ThemeContext from '../../context/ThemeContext'
import {Link} from 'react-router-dom'
import './index.css'

const Navbar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value

      const logoConverter = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/website-logo-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/website-logo-light-theme-img.png'

      const darkLightThemeConverter = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/light-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/dark-theme-img.png'

      const NavbarContainer = isDarkTheme
        ? 'Navbar-container dark'
        : 'Navbar-container light'

      const onClickThemeCovert = () => {
        toggleTheme()
      }

      return (
        <nav className={NavbarContainer}>
          <img src={logoConverter} className="logo" alt="website logo" />

          <ul className="files-container">
            <li>
              <Link to="/">
                <p className="files-name">Home</p>
              </Link>
            </li>
            <li>
              <Link to="/about">
                <p className="files-name">About</p>
              </Link>
            </li>
          </ul>

          <button
            data-testid="theme"
            type="button"
            onClick={onClickThemeCovert}
            className="button"
          >
            <img
              src={darkLightThemeConverter}
              className="dark-light-coverter"
              alt="theme"
            />
          </button>
        </nav>
      )
    }}
  </ThemeContext.Consumer>
)

export default Navbar
