import React, { useState } from 'react'
import Pads from './Pad'
import data from './data'

export default function App() {
  const [padData, setPadData] = useState(data)
  console.log(padData)

  const PadElements = padData.map(pad =>
    <Pads key={pad.id} id={pad.id} onClick={toggle} color={pad.color} on={pad.on} />
  )

  function toggle(id) {
    setPadData(prevPadData => {
      return prevPadData.map(pad => {
        return ( pad.id === id 
          ? {...pad, on: !pad.on} 
          : pad )
      })
    })
  }

  return (
    <>
      <main>
        <div className='pad-container'>
          {PadElements}
        </div>
      </main>
      
    </>
  )
}
