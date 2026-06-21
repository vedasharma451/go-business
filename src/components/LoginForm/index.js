import {useState} from 'react'
import Cookies from 'js-cookie'
import {Redirect, useHistory} from 'react-router-dom'
import './index.css'

const LoginForm = () => {
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [errMsg, setErrMsg] = useState('')
  const history = useHistory()

  const onSuccess = token => {
    Cookies.set('jwt_token', token)
    history.replace('/')
  }

  const onFailure = () => {
    setErrMsg('Invalid email or password')
  }

  const onSubmit = async e => {
    e.preventDefault()
    if (email === '' || pass === '') {
      setErrMsg('Email and password are required')
      return
    }
    const details = {email, password: pass}
    const url =
      'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin'
    const options = {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(details),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      onSuccess(data.data.token)
    } else {
      onFailure()
    }
  }

  const token = Cookies.get('jwt_token')
  if (token !== undefined) {
    return <Redirect to="/" />
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <h1 className="brand-name">Go Business</h1>
        <p className="brand-sub">Sign in to open your referral dashboard.</p>
        <form onSubmit={onSubmit}>
          <div className="field-wrap">
            <label className="field-label" htmlFor="email">
              Email
            </label>
            <input
              type="text"
              id="email"
              className="field-input"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="field-wrap">
            <label className="field-label" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="field-input"
              value={pass}
              onChange={e => setPass(e.target.value)}
            />
          </div>
          <button type="submit" className="sign-in-btn">
            Sign in
          </button>
          {errMsg !== '' && <p className="err-msg">{errMsg}</p>}
        </form>
      </div>
    </div>
  )
}

export default LoginForm