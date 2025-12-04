import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import Alllisting from './alllisting.jsx'
import Router from './Router'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Login from './components/Login.jsx'
import User from './components/User.jsx'
import IndivisualListing from './IndivisualListing.jsx'
import EditListing from './EditListing.jsx'
import NewListing from './NewListing.jsx'
import SignUp from "./components/SignUp.jsx"
import GetUser from './Test/GetUser.jsx'
function App() {
   useEffect(function hello(){
   
 })
const route = createBrowserRouter([
 
  {
    path : "/alllisting",
    element :<> <Router/> <Alllisting/> </> 
  },
  {
    path : "/alllisting/:id",
    element : <> <Router/> <IndivisualListing/> </> 
  },
  {
    path : "/alllisting/:id/edit",
    element : <><Router/><EditListing/></> 
  },
  {
    path : "/user/:username",
    element : <><Router/><User/></> 
  },
  {
    path : "/alllisting/new",
    element: <> <Router/><NewListing/> </>
  },
  {
    path : "/signup",
    element : <> <SignUp/> </>
  },
  {
  path : "/login",
  element :<> <Login/> </>
 },
 {
  path : "/getuser",
  element : <GetUser/>
 }

])
  return (
    <>
      <RouterProvider router={route} />
    </>
  )
}

export default App
