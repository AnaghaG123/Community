import React, { useEffect, useState } from 'react'
import { createExpense, deleteExpense, getExpense, updateExpense } from './Service/allAPI'
import Swal from 'sweetalert2'

const Expense = () => {

    useEffect(()=>{
        loadExpense()
    },[])
    const [value,setValue] = useState({
        expenseTitle:"",
        amount:"",
        date:""
    })
    const [data,setData] = useState([])
    const [editId,setEditId] = useState(null);

    const addExpense = async () => {
        if(value.expenseTitle=="" || value.amount=="" || value.date==""){
            Swal.fire({
                    title: "warning",
                    text: "Fill all the details",
                    icon: "warning"
                  });return;
        }
        else{
           const amountNumber = Number(value.amount);
           if (isNaN(amountNumber)) {
        Swal.fire({
        title: "Error",
        text: "Amount must be a valid number",
        icon: "error"
      });
      return;
    }
            try {
            let apiResponse = await createExpense({...value,amount:amountNumber})
            if(apiResponse.status==201){
                Swal.fire({
                            title: "success",
                            text: "Successfully Created",
                            icon: "success"
                          });
                          setValue({ expenseTitle: "", amount: "", date: "" }); 
                            loadExpense(); 
            }else{
                Swal.fire({
                            title: "error",
                            text: "error occurred while calling api",
                            icon: "error"
                          });
            }
        } catch (error) {
             Swal.fire({
                      title: "error",
                      text: "error occurred while calling api",
                      icon: "error"
                    });
        }
        }
        
    }
    const loadExpense = async () => {
        try {
            let apiResponse = await getExpense()
            if(apiResponse.status==200){
            setData(apiResponse.data)
            }else{
                Swal.fire({
                          title:"error",
                          text:"Error occurred while api calling",
                          icon:"error"
                        })
            }
        } catch (error) {
            console.log("error")
        }
    }
const onDelete = async (id) => {
  try {
    let apiResponse = await deleteExpense(id)
    if (apiResponse.status === 200) {
      Swal.fire({
        title: "Success",
        text: "Successfully Deleted",
        icon: "success"
      });
      loadExpense();
    } else {
      Swal.fire({
        title: "Error",
        text: "Delete failed",
        icon: "error"
      });
    }
  } catch (error) {
    Swal.fire({
                title:"error",
                text:"Error occurred while api calling",
                icon:"error"
              })
  }
}
const onEdit = (obj) => {
  setEditId(obj.id)
  setValue({
    expenseTitle:obj.expenseTitle,
    amount:obj.amount,
    date:obj.date
  })
}
const onClickUpdate = async () => {
  const amountNumber = Number(value.amount);
   if (isNaN(amountNumber)) {
    Swal.fire({ title:"Error", text:"Amount must be a number", icon:"error" });
    return;
  }
  try {
    let apiResponse = await updateExpense(editId,{...value,amount:amountNumber})
    if(apiResponse.status==200){
      Swal.fire({
        title:"Updated",
        text:"Expense updated successfully",
        icon:"success"
      });

      setValue({ expenseTitle:"", amount:"", date:"" });
      setEditId(null);
      loadExpense();

    }
  } catch (error) {

     Swal.fire({title:"Error", 
                text:"Update failed", 
                icon:"error" });
    
  }

}
  return (
    <>

    <div>
    <div className="container w-50" style={{ marginTop: "70px" }}>
        <h1 className='text-center mb-5'>Expenses For Various Programs</h1>

        <div className="bg-secondary container p-5">
            <input value={value.expenseTitle} 
              onChange={(e)=>setValue({...value,expenseTitle:e.target.value})} 
              type="text" placeholder="Expense Title" className="form-control"/>

            <input value={value.amount} 
              onChange={(e)=>setValue({...value,amount:e.target.value})} 
              type="text" placeholder="Amount" className="form-control" style={{marginTop:"30px"}}/>

            <input value={value.date} 
              onChange={(e)=>setValue({...value,date:e.target.value})} 
              type="date" placeholder="Date" className="form-control" style={{marginTop:"30px"}}/>
        </div>

       
        <div className='text-center mt-4'>
          {editId ? (
            <button onClick={onClickUpdate} className='btn btn-warning'>Update</button>
          ) : (
            <button onClick={addExpense} className='btn btn-primary'>Add</button>
          )}
        </div>
    </div>
</div>

    <table className="table container mt-5">
  <thead>
    <tr>
      <th scope="col">Index</th>
      <th scope="col">Program</th>
      <th scope="col">Amount</th>
      <th scope="col">Date</th>
      <th>Actions</th>

    </tr>
  </thead>
  <tbody>
    {
        data.length>0?data.map((eachElement,index)=>(
            <tr key={index}>
      <th scope="row">{index+1}</th>
      <td>{eachElement.expenseTitle}</td>
      <td>{eachElement.amount}</td>
      <td>{eachElement.date}</td>
      <td>
  <button onClick={() => onEdit(eachElement)} className="btn btn-warning btn-sm">Update</button>
  <button onClick={() => onDelete(eachElement.id)} className="btn btn-danger btn-sm ms-2">Delete</button>
</td>

    </tr>
        )):<h1>NO DATA FOUND</h1>
    }
  </tbody>
</table>

    </>
    
  )
}

export default Expense