import {useState, useEffect} from 'react'
import {useHistory} from 'react-router-dom'
import Cookies from 'js-cookie'
import Navbar from '../Navbar'
import './index.css'

const Dashboard = () => {
  const [info, setInfo] = useState(null)
  const [refs, setRefs] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [errMsg, setErrMsg] = useState('')
  const [showModal, setShowModal] = useState(false)
  const history = useHistory()

  useEffect(() => {
    getReferrals('', 'desc')
  }, [])

  useEffect(() => {
    if (isLoading === false) {
      const seen = localStorage.getItem('modalSeen')
      if (seen === null) {
        setShowModal(true)
      }
    }
  }, [isLoading])

  const getReferrals = async (q, s) => {
    setIsLoading(true)
    const token = Cookies.get('jwt_token')
    let url =
      'https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals'
    url = url + '?sort=' + s
    if (q !== '') {
      url = url + '&search=' + q
    }
    const options = {
      method: 'GET',
      headers: {Authorization: 'Bearer ' + token},
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      setInfo(data.data)
      setRefs(data.data.referrals)
      setPage(1)
    } else {
      setErrMsg(data.message)
    }
    setIsLoading(false)
  }

  const onSearchChange = e => {
    setSearch(e.target.value)
    setPage(1)
  }

  const onSortChange = e => {
    const val = e.target.value
    setSort(val)
    getReferrals('', val)
  }

  const onClickRow = id => {
  history.push(`/referral/${id}`)
}

  const onClickCopyLink = () => {
    const box = document.createElement('input')
    box.value = info.referral.link
    document.body.appendChild(box)
    box.select()
    document.execCommand('copy')
    document.body.removeChild(box)
    alert('Link copied!')
  }

  const onClickCopyCode = () => {
    const box = document.createElement('input')
    box.value = info.referral.code
    document.body.appendChild(box)
    box.select()
    document.execCommand('copy')
    document.body.removeChild(box)
    alert('Code copied!')
  }

  const onClickOk = () => {
    localStorage.setItem('modalSeen', 'yes')
    setShowModal(false)
  }

  const getDate = d => {
    const parts = d.split('-')
    return parts[0] + '/' + parts[1] + '/' + parts[2]
  }

  const getProfit = p => {
    const val = p.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    return '$' + val
  }

  const filtered = refs.filter(
    each =>
      each.name.toLowerCase().includes(search.toLowerCase()) ||
      each.serviceName.toLowerCase().includes(search.toLowerCase()),
  )

  const perPage = 10
  const total = filtered.length
  const totalPages = Math.ceil(total / perPage)
  const from = (page - 1) * perPage + 1
  const to = Math.min(page * perPage, total)
  const pageList = filtered.slice((page - 1) * perPage, page * perPage)

  const renderMetrics = () =>
    info.metrics.map(each => (
      <div key={each.id} className="metric-card">
        <div className="icon-box">
          <span className="icon-text">$</span>
        </div>
        <div>
          <p className="metric-label">{each.label}</p>
          <p className="metric-val">{each.value}</p>
        </div>
      </div>
    ))

  const renderRows = () => {
    if (pageList.length === 0) {
      return (
        <tr>
          <td colSpan="4" className="empty-msg">
            No matching entries
          </td>
        </tr>
      )
    }
    return pageList.map(each => (
      <tr key={each.id} className="t-row" onClick={() => onClickRow(each.id)}>
        <td className="t-cell">{each.name}</td>
        <td className="t-cell">{each.serviceName}</td>
        <td className="t-cell">{getDate(each.date)}</td>
        <td className="t-cell">{getProfit(each.profit)}</td>
      </tr>
    ))
  }

  const renderPages = () => {
    if (totalPages <= 1) {
      return null
    }
    const pages = []
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i)
    }
    return (
      <div className="pages-wrap">
        <button
          type="button"
          className="page-btn"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>
        {pages.map(p => (
          <button
            key={p}
            type="button"
            className={`page-btn ${page === p ? 'active-page' : ''}`}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          className="page-btn"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    )
  }

  const renderModal = () => (
    <div className="overlay">
      <div className="modal-card">
        <p className="modal-icon">⚠️</p>
        <h2 className="modal-head">Change your password</h2>
        <p className="modal-para">
          To secure your statistics data logs we kindly advise you to map a new
          password code profile account update context details.
        </p>
        <button type="button" className="ok-btn" onClick={onClickOk}>
          Ok
        </button>
      </div>
    </div>
  )

  if (isLoading === true) {
    return (
      <>
        <Navbar />
        <p className="load-text">Loading dashboard...</p>
      </>
    )
  }

  if (errMsg !== '') {
    return (
      <>
        <Navbar />
        <p className="err-text" role="alert">
          {errMsg}
        </p>
      </>
    )
  }

  return (
    <div className="dash-wrap">
      <Navbar />
      {showModal && renderModal()}
      <div className="dash-body">
        <h1 className="dash-head">Referral Dashboard</h1>
        <p className="dash-sub">
          Track your overall earnings, campaign activity and summary here in one place.
        </p>

        <section aria-label="Overview metrics">
          <h2 className="sec-title">Overview</h2>
          <div className="metrics-wrap">{renderMetrics()}</div>
        </section>

        <section aria-label="Service summary">
          <h2 className="sec-title">Service summary</h2>
          <div className="summary-wrap">
            <div className="sum-item">
              <p className="sum-label">Service</p>
              <p className="sum-val">{info.serviceSummary.service}</p>
            </div>
            <div className="sum-item">
              <p className="sum-label">YOUR REFERRALS</p>
              <p className="sum-val">{info.serviceSummary.yourReferrals}</p>
            </div>
            <div className="sum-item">
              <p className="sum-label">ACTIVE REFERRALS</p>
              <p className="sum-val">{info.serviceSummary.activeReferrals}</p>
            </div>
            <div className="sum-item">
              <p className="sum-label">TOTAL REF. EARNINGS</p>
              <p className="sum-val">{info.serviceSummary.totalRefEarnings}</p>
            </div>
          </div>
        </section>

        <section aria-label="Share referral">
          <h2 className="sec-title">Refer friends and earn more</h2>
          <div className="share-wrap">
            <div className="share-box">
              <p className="share-label">Your Referral Link</p>
              <div className="share-row">
                <input
                  type="text"
                  className="share-input"
                  value={info.referral.link}
                  readOnly
                />
                <button
                  type="button"
                  className="copy-btn"
                  onClick={onClickCopyLink}
                >
                  Copy
                </button>
              </div>
            </div>
            <div className="share-box">
              <p className="share-label">Your Referral Code</p>
              <div className="share-row">
                <input
                  type="text"
                  className="share-input"
                  value={info.referral.code}
                  readOnly
                />
                <button
                  type="button"
                  className="copy-btn"
                  onClick={onClickCopyCode}
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="sec-title">All referrals</h2>
          <div className="table-wrap">
            <div className="table-top">
              <input
                type="text"
                className="search-box"
                placeholder="Search name or service..."
                value={search}
                aria-label="Search referrals"
                onChange={onSearchChange}
              />
              <label className="sort-label" htmlFor="sort">
                Sort by date
                <select
                  id="sort"
                  className="sort-select"
                  value={sort}
                  onChange={onSortChange}
                >
                  <option value="desc">Newest first</option>
                  <option value="asc">Oldest first</option>
                </select>
              </label>
            </div>
            <table className="ref-table">
              <thead>
                <tr>
                  <th className="t-head">Name</th>
                  <th className="t-head">Service</th>
                  <th className="t-head">Date</th>
                  <th className="t-head">Profit</th>
                </tr>
              </thead>
              <tbody>{renderRows()}</tbody>
            </table>
            <div className="table-foot">
              <p className="foot-text">
                Showing {from}–{to} of {total} entries
              </p>
              {renderPages()}
            </div>
          </div>
        </section>

        <footer className="page-footer">
          <p className="foot-brand">Go Business</p>
          <nav aria-label="Footer">
            <a href="#about" className="foot-link">
              About
            </a>
            <a href="#privacy" className="foot-link">
              Privacy
            </a>
          </nav>
          <p className="foot-copy">© 2024 Go Business</p>
        </footer>
      </div>
    </div>
  )
}

export default Dashboard