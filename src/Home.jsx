import React from 'react'
import { Link } from 'react-router-dom'


const Home = () => {
  return (
    <div>
      <h1 className='text-center' style={{marginTop:"200px",marginBottom:"30px"}}>Welcome to the Community</h1>
      <p className='text-center w-50 mx-auto fw-bold'><span style={{fontSize:"30px"}}>A Simple Way to Keep People’s Information Organized</span>
<br />This app is built to store, manage, and access details of people in one place. Whether you’re tracking members of a club, employees in an organization, or residents in a community, it provides a clean and reliable system for maintaining records.
</p><br /><div className='text-center'><Link to="/Add"><button className='btn btn-primary'>Get In</button></Link></div>
    </div>
  )
}

export default Home