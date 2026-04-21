// Write your code here
import ThemeContext from '../../context/ThemeContext'

import Navbar from '../Navbar'
import './index.css'

const Home = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const imageColorChange = isDarkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/home-dark-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/home-light-img.png'

      const HomeContainer = isDarkTheme
        ? 'Home-container dark'
        : 'Home-container light'

      const heading = isDarkTheme ? 'heading light' : 'heading dark'

      return (
        <div className={HomeContainer}>
          <Navbar />
          <img src={imageColorChange} className="img" alt="home" />
          <h1 className={heading}>Home</h1>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default Home
