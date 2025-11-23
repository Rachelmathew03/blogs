import { useState } from 'react'
import './App.css'

function App() {


  return (
    <>
    <h1>WELCOME TO MY BLOG PAGE</h1>
    <div className='container'>
    <div style={{display:'flex' ,justifyContent:'space-between'}}>
      <button className=" buttonclick" onClick={buttonclick} >signup</button>
      <button className=" buttonclick" onClick={buttonclick}>create new account</button>
    </div>
    </div>
    
    </>
  )
}

export default App
