import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  

  const [task,setTask]=useState("")

  function handelChange(e){
    setTask(e.target.value)
  }
  function Add(){
    console.log(task)
  }
 

  return (
    <>
    <h2>Todo list</h2>

    <input
    type='text'
     placeholder='Enter your task her '
     value={task}
     onChange={handelChange}
     
     />
    <br/><br/>
    <button 
    onClick={Add}> Add task</button>






    </>
  )
}

export default App
