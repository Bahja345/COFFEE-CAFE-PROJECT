import React from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  return (
    <div>
      <h1>Sign up</h1>
      <p>Do you have an account? 
        <Link to={'/login'} >
        login
        </Link>
      </p>
    </div>
  )
}

export default Signup
