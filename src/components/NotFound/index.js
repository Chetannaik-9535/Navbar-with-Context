// Write your code here

import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const NotFound = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value

      const notFoundClass = isDarkTheme
        ? 'NotFound-container dark'
        : 'NotFound-container light'

      const title = isDarkTheme ? 'title dark' : 'title light'

      const description = isDarkTheme ? 'description dark' : 'description light'

      return (
        <div className={notFoundClass}>
          <Navbar />
          <img
            src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
            className="NotFound-image"
            alt="not found"
          />
          <h1 className={title}>Lost Your Way?</h1>
          <p className={description}>
            We cannot seem to find the page
          </p>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default NotFound
