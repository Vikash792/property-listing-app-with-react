import { NavLink } from "react-router-dom"
import "./Router.css"
export default function Router() {

  return (
    <nav className="Router">
      <NavLink style={{ textDecoration: 'none', color: 'white' }} className={(e) => { return e.isActive ? "red" : "" }} to="/alllisting" end> <li>home</li></NavLink>
      <NavLink style={{ textDecoration: 'none', color: 'white' }} className={(e) => { return e.isActive ? "red" : "" }} to="/alllisting/new"><li>New Listing</li></NavLink>
      <NavLink style={{ textDecoration: 'none', color: 'white' }} className={(e) => { return e.isActive ? "red" : "" }} to="/user/Vikash"><li>User</li></NavLink>
      <NavLink style={{ textDecoration: 'none', color: 'white' }} className={(e) => { return e.isActive ? "red" : "" }} to="/login"><li>Login</li></NavLink>
      <NavLink style={{ textDecoration: 'none', color: 'white' }} className={(e) => { return e.isActive ? "red" : "" }} to="/signup"><li>Sign Up</li></NavLink>

    </nav>
  )
}