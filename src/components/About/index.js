// Write your code here
import ThemeContext from '../../context/ThemeContext'

import Navbar from '../Navbar'
import './index.css'

const About = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const imageColorChange = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/about-dark-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/about-light-img.png'

      const HomeContainer = isDarkTheme
        ? 'Home-container dark'
        : 'Home-container light'

      const heading = isDarkTheme ? 'heading tlight' : 'heading tdark'
      return (
        <div className={HomeContainer}>
          <Navbar />
          <img src={imageColorChange} className="img" alt="about" />
          <h1 className={heading}>About</h1>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default About
