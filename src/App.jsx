import { Route, Routes } from 'react-router-dom'
import './App.css'
import Head from './Head'
import Home from './Home'
import Add from './Add'
import Foot from '../Foot'
import History from './History'
import Expense from './Expense'

function App() {

  return (
    <>
    <Head />
<Routes>
    
  <Route path='/' element={<Home />}/>
  <Route path='/Add' element={<Add />} />
  <Route path='/History' element={<History />} />
  <Route path='/Expense' element={<Expense />} />
</Routes>
      <Foot />
    </>
  )
}

export default App
