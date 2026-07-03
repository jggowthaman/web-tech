// import React from 'react'
import './Home.css';

import img from '../../assets/h2.webp'

export default function Homesec4() {
  return (
    <>
<div className='container py-5'>
    <div className='row align-items-center'>

        <div className='col-lg-6 col-md-6 mb-4 p-4'>
            <img src={img} alt="img" className='img-fluid rounded' />
        </div>

        <div className='col-lg-6 col-md-6 mb-4 p-4'>
            <h1 className='display-4'>Content Driven Design</h1>
            <p className='lead text-dark'>Unlike many other templates, Gowthaman Tech is built around user content but not vice versa. Thus you may be sure when you add your own texts and images the template will look same cool and appealing.</p>


        </div>
         
    </div>
</div>
    </>
  )
}
