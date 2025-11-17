import React from 'react'
import { Link } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Home = () => {
  return (
    <>
    <div className='one'>
      <div className="overlay-box">
      <h1 className='text-center' style={{marginBottom:"30px"}}>Welcome to the Community</h1>
      <p className='text-center fw-bold'><span style={{fontSize:"30px"}}>A Simple Way to Keep People’s Information Organized</span>
<br />This app is built to store, manage, and access details of people in one place. Whether you’re tracking members of a club, employees in an organization, or residents in a community, it provides a clean and reliable system for maintaining records.
</p><br /><div className='text-center'><Link to="/Add"><button className='btn btn-primary'>Get In</button></Link></div>
      </div>
    </div>
    <div className='two'>

      <h1 className='text-center mt-5 mb-5'>Community Management System</h1>
    <span className='fs-5'>
      A community management system serves as a comprehensive platform designed to organize and maintain all essential information in a simple, structured, and efficient manner. It streamlines financial tracking by recording every incoming fund—whether contributions, donations, or periodic payments—and keeps a clear log of all expenses. With automatic balance calculations, the system ensures that financial transparency is always maintained, making it easy to understand how resources are being utilized over time. Detailed histories of transactions can be viewed whenever needed, helping prevent errors and enabling better planning. <br /> <br />
    In addition to financial management, the system provides a complete solution for organizing people and families within a group or association. Families can be added along with individual members, creating an organized directory that highlights household structures and relationships. Each family entry can hold important information such as names, contact details, and any additional notes that may be helpful for future reference. This structured approach ensures that member records stay updated, easy to access, and well-organized. <br /><br />
    By bringing financial and member management into a single system, it becomes easier to maintain clarity, reduce manual effort, and keep all records accurate. The platform ensures smooth coordination by eliminating scattered data and replacing it with a centralized space where everything is neatly categorized. This helps maintain order, improves accountability, and provides a dependable way to store, view, and manage information for any group or organization, regardless of scale or purpose. With its structured layout and organized data flow, the community management system serves as a reliable tool for maintaining long-term records and supporting efficient management practices.
    </span>
    </div>
    <div className='four'></div>
    <h1 className='text-center mt-5 mb-5'>FEATURES</h1>
    <div className='three'>
      <Card className='me-5' style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://img.freepik.com/free-vector/big-family-meeting_74855-5220.jpg?semt=ais_hybrid&w=740&q=80" />
      <Card.Body>
        <Card.Title>Family Members</Card.Title>
        <Card.Text>
          The system allows easy addition of families by recording each household along with its individual members. This creates a clear and organized directory, making it simple to manage family details, view relationships, and keep member information up-to-date.
        </Card.Text>
        
      </Card.Body>
    </Card>
    <Card className='me-5' style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://tradesmartonline.in/tradeshaala/wp-content/uploads/2022/03/Types-of-mutual-funds.png" />
      <Card.Body>
        <Card.Title>Total Funds</Card.Title>
        <Card.Text>
          The system allows easy monitoring of all funds collected by keeping a well-organized record of every contribution. This helps maintain transparency and ensures that financial details are always up-to-date and simple to access. 
        </Card.Text>
        
      </Card.Body>
    </Card>
    <Card className='me-5' style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://happay.com/blog/wp-content/uploads/sites/12/2022/08/what-is-expense-management.png" />
      <Card.Body>
        <Card.Title>Expense</Card.Title>
        <Card.Text>
         The system keeps detailed records of all expenses, making it easy to log spending and understand how funds are being used. Each entry is organized clearly, ensuring that financial updates remain accurate and easy.
        </Card.Text>
      </Card.Body>
    </Card>
    </div>
    </>
  )
}

export default Home