import {useHistory} from 'react-router-dom'
import './index.css'

const NotFound = () => {
  const history = useHistory()

  const onBack = () => {
    history.replace('/')
  }

  return (
    <div className="nf-wrap">
      <h1 className="nf-num">404</h1>
      <p className="nf-msg">Page not found</p>
      <button type="button" className="nf-back" onClick={onBack}>
        Back to dashboard
      </button>
    </div>
  )
}

export default NotFound