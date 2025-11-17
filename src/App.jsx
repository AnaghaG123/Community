import { Route, Routes } from 'react-router-dom'
import './App.css'
import Head from './Head'
import Home from './Home'
import Add from './Add'
import History from './History'
import Expense from './Expense'
import Foots from './Foots'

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
      <Foots />
    </>
  )
}

export default App
