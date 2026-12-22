
import React, { useEffect, useState } from 'react'

const App = () => {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function Achange() {
    console.log('A Value is Changing ')
  }

  function Bchange() {
    console.log('B Value is Changing ')
  }

  useEffect(function () {
    Achange()
  }, [a])

  useEffect(function () {
    Bchange()
  }, [b])

  return (
    <div>
      <h1 className="heading">React useEffect Hook 💜</h1>

      <div className="main">
        <h1>A : {a}</h1>
        <h1>B : {b}</h1>

        <button onClick={() => { setA(a + 1) }}>Change A</button>
        <button onClick={() => { setB(b - 1) }}>Change B</button>
      </div>
    </div>
  )
}

export default App
