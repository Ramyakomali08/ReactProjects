import React, { Component } from 'react'
import './css/Page6.css'

export default class Page6 extends Component {
  render() {
    return (
      <>
          <div id='header'>
               <div className='logo'>
                    My Project Logo
               </div>
          </div>
          <div id='section'>
                    <div className='card'>
                         <img src="images/image5.jpg" alt='image5'></img>
                         <label>BWM</label>
                    </div>
                    <div className='card'>
                         <img src="images/image6.jpg" alt='image6'></img>
                         <label>Audi</label>
                    </div>
                    <div className='card'>
                         <img src="images/image7.jpg" alt='image7'></img>
                         <label>Audi</label>
                    </div>

          </div>
          <div id='footer'>Copyright @ 2025. All rights reserved.</div>

      </>
    )
  }
}