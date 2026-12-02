import { useState } from 'react'
import Board from './components/Board.jsx'
import { FINISH, START, movePlayer, rollDie } from './utils/game.js'

export default function App() {
  const [p1, setP1] = useState(START)
  const [p2, setP2] = useState(START)
  const [turn, setTurn] = useState('P1')
  const [dice, setDice] = useState(0)
  const [lastMove, setLastMove] = useState('')
  const [winner, setWinner] = useState(null)
  const [gameOver, setGameOver] = useState(false)

  const handleRoll = () => {
    if (gameOver) return

    const roll = rollDie()
    const current = turn === 'P1' ? p1 : p2
    const { position, note } = movePlayer(current, roll)

    setDice(roll)
    if (turn === 'P1') setP1(position)
    else setP2(position)
    setLastMove(`${turn} rolled ${roll}${note ? ` (${note})` : ''}`)

    if (position === FINISH) {
      setWinner(turn)
      setGameOver(true)
    } else {
      setTurn(turn === 'P1' ? 'P2' : 'P1')
    }
  }

  const resetGame = () => {
    setP1(START)
    setP2(START)
    setTurn('P1')
    setDice(0)
    setLastMove('')
    setWinner(null)
    setGameOver(false)
  }

  const loser = winner === 'P1' ? 'P2' : 'P1'

  return (
    <main className="app card">
      <h1 className="title">Snake &amp; Ladders</h1>
      <p className="muted">
        Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.
      </p>

      <div className="players">
        <div className={`player player-p1${turn === 'P1' && !gameOver ? ' active' : ''}`}>
          P1: {p1 === START ? 'Start' : p1}
        </div>
        <div className="status">
          <span>Turn: {turn}</span>
          <span className="muted">Dice: {dice || '-'}</span>
        </div>
        <div className={`player player-p2${turn === 'P2' && !gameOver ? ' active' : ''}`}>
          P2: {p2 === START ? 'Start' : p2}
        </div>
      </div>

      {winner ? (
        <div className="result" role="status">
          <span className="result-win">{winner} wins!</span>
          <span className="result-lose">{loser} loses.</span>
        </div>
      ) : (
        lastMove && <p className="muted last-move">{lastMove}</p>
      )}

      <Board p1={p1} p2={p2} />

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={handleRoll} disabled={gameOver}>
          {gameOver ? 'Roll Dice (0)' : 'Roll Dice'}
        </button>
        <button type="button" className="btn btn-outline" onClick={resetGame}>
          Reset
        </button>
      </div>
    </main>
  )
}
