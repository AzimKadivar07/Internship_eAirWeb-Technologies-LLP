
import React from 'react'
import './index.css'

const App = () => {

  function onScrolling(elem) {
    if (elem > 0) {
      console.log('Scrolling Down')
    } else if (elem < 0) {
      console.log('Scrolling Up')
    }
  }

  return (
    <div>

      <div className='Box'>
        <h3 className='heading'>
          When You Enter Text, Each Word Will Be Displayed in the Console
        </h3>

        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e) => console.log(e.target.value)}
        />
      </div>

      <hr />

      <div onWheel={(e) => onScrolling(e.deltaY)}>
        <h3 className='heading'>
          When You Scroll the Page, It Shows Whether You Are Scrolling Up or Down in the Console
        </h3>

        <div className='Page1'>Page 1</div>
        <div className='Page2'>Page 2</div>
        <div className='Page3'>Page 3</div>
      </div>

    </div>
  )
}

export default App
