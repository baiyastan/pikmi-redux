import React from 'react'
import "./Header.css"
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

function Header() {
  const {color} = useSelector((state) => state.count)
  return (
    <div className='header' style={{backgroundColor: color}}>
      Header
      <Link to="/service">Service</Link>
    </div>
  )
}

export default Header
