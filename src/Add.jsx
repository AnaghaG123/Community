import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Typography } from '@mui/material';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { createCommunity } from './Service/allAPI';
import Swal from 'sweetalert2';

const Add = () => {
  const [inputData, setInputData] = useState({
    headName: "",
    houseName: "",
    houseNo: "",
    address: "",
    phoneNo: "",
    numberOfMembers: "",
    members: "",
    fund : ""
  });

  const addCommunity = async () => {
    if (
      inputData.headName == "" ||
      inputData.houseName == "" ||
      inputData.houseNo == "" ||
      inputData.address == "" ||
      inputData.phoneNo == "" ||
      inputData.numberOfMembers == "" ||
      inputData.members == "" || inputData.fund==""
    ) {
      Swal.fire({
        title: "warning",
        text: "Fill all the details",
        icon: "warning"
      });
    } else {
      try {
        let apiResponse = await createCommunity(inputData);
        if (apiResponse.status == 201) {
          Swal.fire({
            title: "success",
            text: "Successfully Created",
            icon: "success"
          });
          setInputData({
            headName:"",houseName:"",houseNo:"",address:"",phoneNo:"",numberOfMembers:"",members:"",fund:""
          })
        } else {
          Swal.fire({
            title: "error",
            text: "error occurred while calling api",
            icon: "error"
          });
        }
      } catch (error) {
        console.log("API ERROR:", error);
        Swal.fire({
          title: "error",
          text: "error occurred while calling api",
          icon: "error"
        });
      }
    }
  };

  return (
    <div>
      <div className='container w-50 text-center' style={{ marginTop: "100px" }}>
        <Typography variant='h4' className='mb-5'>ADD Details Of The Family</Typography>

        <TextField value={inputData.headName} onChange={(e) => setInputData({ ...inputData, headName: e.target.value })} className='w-100' label="Head Member Name" variant="standard" />
        <TextField value={inputData.houseName} onChange={(e) => setInputData({ ...inputData, houseName: e.target.value })} className='w-100' label="House Name" variant="standard" />
        <TextField value={inputData.houseNo} onChange={(e) => setInputData({ ...inputData, houseNo: e.target.value })} className='w-100' label="House No" variant="standard" />
        <TextField value={inputData.address} onChange={(e) => setInputData({ ...inputData, address: e.target.value })} className='w-100' label="Address" variant="standard" />
        <TextField value={inputData.phoneNo} onChange={(e) => setInputData({ ...inputData, phoneNo: e.target.value })} className='w-100' label="Contact Number" variant="standard" />
        <TextField value={inputData.numberOfMembers} onChange={(e) => setInputData({ ...inputData, numberOfMembers: e.target.value })} className='w-100' label="Number of Family Members" variant="standard" />
        <TextField value={inputData.members} onChange={(e) => setInputData({ ...inputData, members: e.target.value })} className='w-100' label="Members" variant="standard" />

    <TextField value={inputData.fund} onChange={(e) => setInputData({...inputData, fund: e.target.value })} className='w-100' label="Fund Amount" variant="standard" />
        <div className='text-center mt-5'>
          <Button variant="contained" onClick={addCommunity}>Add</Button>
        </div>
      </div>
    </div>
  );
};

export default Add;
