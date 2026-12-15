import React from 'react'

const Handeling = () => {

    function Handler(e){
        e.preventDefault();
    console.log("Form Submitted Successfully")
  }

  return (
    <div className='Handeling'>
       <h2>Form Handeling</h2>
       <form onSubmit={ (e) => {
        Handler(e)}}>
        <input type="text" placeholder='Enter Your Name'/>
        <input type="submit"/>
       </form>
    </div>
  )
}

export default Handeling