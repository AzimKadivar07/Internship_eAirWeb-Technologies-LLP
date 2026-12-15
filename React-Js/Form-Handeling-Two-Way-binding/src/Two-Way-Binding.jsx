import React, { useState } from 'react'

const Binding = () => {
    const [Title, setTitle] = useState('')
        function Handler(e){
        e.preventDefault();
    console.log("Form Submitted Successfully by",Title)
    setTitle('')
  }
  return (
    <div className='Binding'>
        <h2>Two Way Binding</h2>
        <form onSubmit={ (e) => {
        Handler(e)}}>
        <input type="text" placeholder='Enter Your Name' value={Title} onChange={(e) => {setTitle(e.target.value)}}/>
        <input type="submit"/>
       </form>
    </div>
  )
}
export default Binding