import React from 'react'
import Card from './card'
import './App.css'
const App = (props) => {
  return (
    <div className='Parent'>
  < Card User='Person 1' img="https://images.unsplash.com/photo-1740252117044-2af197eea287?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Person 1" />
  < Card User='Person 2' img="https://plus.unsplash.com/premium_photo-1739786996060-2769f1ded135?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Person 2" />
   < Card User='Person 3' img="https://plus.unsplash.com/premium_photo-1739786995552-0a2ccfa62ba5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Person 3" />
    < Card User='Person 4' img="https://plus.unsplash.com/premium_photo-1739786996040-32bde1db0610?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Person 4" />
    </div>
  )
}

export default App