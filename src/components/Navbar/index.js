import Cookies from 'js-cookie'
import {Link, useHistory} from 'react-router-dom'
import './index.css'

const Navbar = () => {
  const history = useHistory()

  const onLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-bar">
      <Link to="/" className="nav-brand" aria-label="Go to dashboard home">
        Go Business
      </Link>
      <div className="nav-right">
       <button type="button" className="invite-btn">
  Try for free
</button>
        <button type="button" className="logout-btn" onClick={onLogout}>
          Log out
        </button>
      </div>
    </nav>
  )
}

export default Navbar