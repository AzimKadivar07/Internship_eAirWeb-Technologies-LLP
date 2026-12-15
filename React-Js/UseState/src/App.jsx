import React, { useState } from 'react'

const App = () => {
  const [Num, setNum] = useState(0)
  function IncreaseNum() {
    setNum(Num + 1)
  }
  function DecreaseNum() {
    setNum(Num - 1)
  }
  return (
    <div>
      <div className='Heading'>
        <h2>React State Management – Counter App</h2>

        <div className='Container'>
          <div className='Main'>
            <h1>Value Of Num Is : {Num}</h1>
            <button onClick={IncreaseNum}>Increase Value</button>
            <button onClick={DecreaseNum}>Decrease Value</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App