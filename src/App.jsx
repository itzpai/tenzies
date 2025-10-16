import { nanoid } from 'nanoid'
import Confetti from 'react-confetti'
import { useState, useEffect, useRef } from 'react'
import Die from './components/Die'

export default function App() {
  const [dice, setDice] = useState(generateAllNewDice())
  const newGameRef = useRef(null)

  const gameWon = dice.every(die => die.value === dice[0].value)
    && dice.every(die => die.isHeld === true)

  useEffect(() => {
    if(gameWon && newGameRef.current){
      newGameRef.current.focus();
    }
  }, [gameWon])

  function generateAllNewDice() {
    return new Array(10)
      .fill(0)
      .map(() => ({
        id: nanoid(),
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
      }))
  }

  function hold(id) {
    setDice(dice.map(die =>
      die.id === id ? { ...die, isHeld: !die.isHeld } : die
    ))
  }

  function roll() {
    if (!gameWon) {
      setDice(dice.map(die =>
        die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
      ))
    }
    else {
      setDice(generateAllNewDice())
    }
  }

  const diceElements = dice.map(die =>
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      hold={() => hold(die.id)}
    />
  )

  return (
    <>
      <main>
        {gameWon && <Confetti />}
        <div className='text-container'>
          <h1>Tenzies</h1>
          <p>Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
        </div>
        {gameWon && <p className='congrats' aria-live='polite'>Congratulations! You have won the game.</p>}
        <div className='dice-container'>
          {diceElements}
        </div>
        <button ref={newGameRef} onClick={roll} className='rollBtn'>
          {gameWon ? "New Game" : "Roll"}
        </button>
      </main>
    </>
  )
}
