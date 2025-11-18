import React, { useEffect, useState } from 'react'
import { deleteCommunity, getCommunity, getExpense, updateCommunity } from './Service/allAPI'
import Swal from 'sweetalert2'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { TextField } from '@mui/material';

const History = () => {
  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
const [fundAmount, setFundAmount] = useState(0)
const [expenseMoney, setExpenseMoney] = useState(0)
const [editData,setEditData] = useState({
  id:"",
  headName:"",
  houseName:"",
  houseNo:"",
  address:"",
  phoneNo:"",
  numberOfMembers:"",
  members:"",
  fund:""
})
  const [data,setData] = useState([])
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  useEffect(()=>{
    load()
  },[])

  const load = async () => {

  try {
    let fundResult = await getCommunity()
    let expenseResult = await getExpense()
    if(fundResult.status==200 && expenseResult.status==200){
      setData(fundResult.data)
      let fundMoney = fundResult.data.reduce((acc,curr)=>acc+Number(curr.fund),0)
    let expenseAmount = expenseResult.data.reduce((acc, curr) => {
  const amt = Number(curr.amount);
  return acc + (isNaN(amt) ? 0 : amt);
}, 0);

    setFundAmount(fundMoney)
    setExpenseMoney(expenseAmount)
    }else{
      Swal.fire({ title: "Error", text: "API call failed", icon: "error" })
    }
    
  } catch (error) {
    console.log("error")
  }

}
  
  const onDeleteCommunity = async (id) => {
    let apiResponse = await deleteCommunity(id)
    if(apiResponse.status==200){
      Swal.fire({
          title:"success",
          text:"Successfully deleted",
          icon:"success"
        })
        load()
    }else{
      Swal.fire({
          title:"error",
          text:"Error occurred while deleting",
          icon:"error"
        })
    }
  }

  const onUpdateClick = async () => {
  if (isNaN(Number(editData.fund))) {
    return Swal.fire({
      title: "Error",
      text: "Fund amount must be a number",
      icon: "error"
    });
  }

  const apiResponse = await updateCommunity(editData.id, editData);
  if (apiResponse.status === 200) {
    Swal.fire({
      title: "Success",
      text: "Community updated!",
      icon: "success"
    });
    handleClose();
    load(); 
  } else {
    Swal.fire({
      title: "Error",
      text: "Update failed",
      icon: "error"
    });
  }
};



  return (

    <div className="page-container">
    <div><div><h1 className='text-center mt-5 mb-5'>HISTORY OF ALL FAMILIES</h1></div>
    <h3 className='text-center mb-4'>
  Total Fund Collected: ₹{fundAmount}
</h3>

<h3 className='text-center mb-4 text-danger'>
  Total Expenses: ₹{expenseMoney}
</h3>

<h2 className='text-center mb-5 text-success'>
  {fundAmount - expenseMoney >= 0 ? (
  <h2 className='text-center mb-5 text-success'>
    Available Balance: ₹{fundAmount - expenseMoney}
  </h2>
) : (
  <h2 className='text-center mb-5 text-warning'>
    Deficit: ₹{Math.abs(fundAmount - expenseMoney)} — covered by community support or pending Funds
  </h2>
)}
</h2>


<div className='container'>
  <table className="table">
  <thead>
    <tr>
      <th scope="col">Index</th>
      <th scope="col">Head</th>
      <th scope="col">House Name</th>
      <th scope="col">House Number</th>
      <th scope="col">Address</th>
      <th scope="col">Phone Number</th>
      <th scope="col">Number Of Members</th>
      <th scope="col">Members</th>
      <th scope="col">Fund Amount</th>
      <th scope="col">Actions</th>
    </tr>
  </thead>
  <tbody>
    {
      data.length>0?data.map((eachElement,index)=>(
        <tr key={index}>
      <th scope="row">{index+1}</th>
      <td>{eachElement.headName}</td>
      <td>{eachElement.houseName}</td>
      <td>{eachElement.houseNo}</td>
      <td>{eachElement.address}</td>
      <td>{eachElement.phoneNo}</td>
      <td>{eachElement.numberOfMembers}</td>
      <td>{eachElement.members}</td>
      <td>{eachElement.fund}</td>
      <td><button onClick={()=>{onDeleteCommunity(eachElement.id)}} className='btn btn-warning me-3'>Delete</button><button onClick={()=>{setEditData(eachElement);handleOpen();}
        
       } className='btn btn-success me-3'>Update</button></td>
    </tr>
      ))  : <h1>NO DATA FOUND</h1>
    }
  </tbody>
</table>
<Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
         <TextField  sx={{ mt: 2 }} value={editData.headName} onChange={(e)=>setEditData({...editData,headName:e.target.value})}  id="standard-basic" label="headName" variant="standard"/>
         <TextField  sx={{ mt: 2 }} value={editData.houseName} onChange={(e)=>setEditData({...editData,houseName:e.target.value})}  id="standard-basic" label="houseName" variant="standard"/>
         <TextField  sx={{ mt: 2 }} value={editData.houseNo} onChange={(e)=>setEditData({...editData,houseNo:e.target.value})}  id="standard-basic" label="houseNo" variant="standard"/>
         <TextField  sx={{ mt: 2 }} value={editData.address} onChange={(e)=>setEditData({...editData,address:e.target.value})}  id="standard-basic" label="address" variant="standard"/>
         <TextField  sx={{ mt: 2 }} value={editData.phoneNo} onChange={(e)=>setEditData({...editData,phoneNo:e.target.value})}  id="standard-basic" label="phone number" variant="standard"/>
         <TextField  sx={{ mt: 2 }} value={editData.numberOfMembers}  onChange={(e)=>setEditData({...editData,numberOfMembers:e.target.value})} id="standard-basic" label="number of members" variant="standard"/>
         <TextField  sx={{ mt: 2 }} value={editData.members}  onChange={(e)=>setEditData({...editData,members:e.target.value})} id="standard-basic" label="members" variant="standard"/>
         <TextField  sx={{ mt: 2 }} value={editData.fund}  onChange={(e)=>setEditData({...editData,fund:e.target.value})} id="standard-basic" label="Funds" variant="standard"/>
          <Button onClick={onUpdateClick} className="mt-3" variant="contained">Save Changes</Button>
        </Box>
      </Modal>
</div>

    </div>
  </div>

    
  )
}

export default History