import React from 'react'
import "./Navstyle.css"

 const Nav = () => {
  return (
    <div id='Nav'>
        <div className="brand"> 
            <div className="hamburger">
                <img src="https://placehold.co/24x24/e0e0e0/e0e0e0"/>
            </div>
            <div className="logo">
                <img src="https://placehold.co/97x20/e0e0e0/e0e0e0"/>
            </div>
        </div>
        <div className='center'>
            <div className='search'>
               <div className='search-box'>
                <input type='text' className='search-input'/>
                </div>
                <div className='btn'>q</div>
            </div>
            <div className='voice'></div>


        </div>
        <div className='end'>
            <div className='end-item'>x</div>
            <div className='end-item'>x</div>
            <div className='end-item'>x</div>
        </div>


    </div>
  )
}

export default Nav
