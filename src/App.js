import {BrowserRouter, Route, Switch, Redirect} from 'react-router-dom'
import LoginForm from './components/LoginForm'
import Dashboard from './components/Dashboard'
import ReferralDetails from './components/ReferralDetails'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/login" component={LoginForm} />
      <ProtectedRoute exact path="/" component={Dashboard} />
      <ProtectedRoute exact path="/referral/:id" component={ReferralDetails} />
      <Route path="/not-found" component={NotFound} />
      <Redirect exact from="/dashboard/referrals" to="/" />
      <Redirect to="/not-found" />
    </Switch>
  </BrowserRouter>
)

export default App