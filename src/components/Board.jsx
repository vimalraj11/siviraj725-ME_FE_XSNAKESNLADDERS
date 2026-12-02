import { BOARD_ROWS, LADDERS, SNAKES } from '../utils/game.js'

export default function Board({ p1, p2 }) {
  return (
    <div className="board">
      {BOARD_ROWS.flat().map((n) => {
        const classes = ['square']
        if (LADDERS[n]) classes.push('square-ladder')
        if (SNAKES[n]) classes.push('square-snake')

        return (
          <div key={n} className={classes.join(' ')}>
            <span className="square-num">{n}</span>
            {LADDERS[n] && <span className="square-jump">↑{LADDERS[n]}</span>}
            {SNAKES[n] && <span className="square-jump">↓{SNAKES[n]}</span>}
            <span className="tokens">
              {p1 === n && <span className="token token-p1">P1</span>}
              {p2 === n && <span className="token token-p2">P2</span>}
            </span>
          </div>
        )
      })}
    </div>
  )
}
