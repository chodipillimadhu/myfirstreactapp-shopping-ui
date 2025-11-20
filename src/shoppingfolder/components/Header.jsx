import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
        <div className="left">
            <div className="title"><h2>Shopping mall</h2></div>
        </div>
        <div className="center">
            <ul>
                <li>Woman</li>
                <li>Men</li>
                <li>Kids</li>
            </ul>
        </div>
        <div className="search">
            <input type="text" placeholder='Search..' />
        </div>
        <div className="right">
            <div className="siginin">
                Signin / Signup
            </div>
            <div className="cart">
                Cart
            </div>
        </div>
    </div>
  )
}

export default Header