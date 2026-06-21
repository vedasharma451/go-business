import {useState, useEffect} from 'react'
import {useParams, useHistory} from 'react-router-dom'
import Cookies from 'js-cookie'
import Navbar from '../Navbar'
import './index.css'

const ReferralDetails = () => {
  const [item, setItem] = useState(null)
  const [failed, setFailed] = useState(false)
  const {id} = useParams()
  const history = useHistory()

  useEffect(() => {
    getDetail()
  }, [id])

  const getDetail = async () => {
    const token = Cookies.get('jwt_token')
    const url = `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?id=${id}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${token}`},
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const res = data.data
      if (res.id !== undefined) {
        setItem(res)
      } else if (res.referrals !== undefined) {
        const row = res.referrals.find(each => String(each.id) === id)
        if (row !== undefined) {
          setItem(row)
        } else {
          setFailed(true)
        }
      } else {
        setFailed(true)
      }
    } else {
      setFailed(true)
    }
  }

  const onBack = () => {
    history.replace('/')
  }

  const getDate = date => date.split('-').join('/')

  const getProfit = p => {
    const val = p.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    return '$' + val
  }

  if (failed) {
    return (
      <div className="det-wrap">
        <Navbar />
        <div className="det-body">
          <h1 className="nf-head">Referral not found</h1>
          <button type="button" className="back-btn" onClick={onBack}>
            ← Back to dashboard
          </button>
        </div>
      </div>
    )
  }

  if (item === null) {
    return (
      <div className="det-wrap">
        <Navbar />
        <p className="load-msg">Loading...</p>
      </div>
    )
  }

  return (
    <div className="det-wrap">
      <Navbar />
      <div className="det-body">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to dashboard
        </button>
        <h1 className="det-head">Referral Details</h1>
        <p className="det-sub">Full information for this referral partner.</p>
        <div className="det-card">
          <div className="det-top">
            <h2 className="det-name">{item.name}</h2>
            <span className="service-badge">{item.serviceName}</span>
          </div>
          <div className="det-divider" />
          <div className="det-row">
            <span className="det-label">REFERRAL ID</span>
            <span className="det-val">{item.id}</span>
          </div>
          <div className="det-row">
            <span className="det-label">NAME</span>
            <span className="det-val">{item.name}</span>
          </div>
          <div className="det-row">
            <span className="det-label">SERVICE NAME</span>
            <span className="det-val">{item.serviceName}</span>
          </div>
          <div className="det-row">
            <span className="det-label">DATE</span>
            <span className="det-val">{getDate(item.date)}</span>
          </div>
          <div className="det-row">
            <span className="det-label">PROFIT</span>
            <span className="det-val">{getProfit(item.profit)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReferralDetails