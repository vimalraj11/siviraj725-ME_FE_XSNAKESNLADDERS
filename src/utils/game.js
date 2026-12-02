export const LADDERS = { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 63: 81, 71: 91 }

export const SNAKES = { 17: 7, 54: 34, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 99: 78 }

export const START = 0
export const FINISH = 100

export const rollDie = () => Math.floor(Math.random() * 6) + 1

/**
 * Works out where a player ends up after a roll.
 * Overshooting 100 means the player stays put; otherwise ladders and snakes are applied.
 */
export function movePlayer(position, roll) {
  const target = position + roll
  if (target > FINISH) return { position, note: `needs exactly ${FINISH - position}` }
  if (LADDERS[target]) return { position: LADDERS[target], note: `ladder ${target} → ${LADDERS[target]}` }
  if (SNAKES[target]) return { position: SNAKES[target], note: `snake ${target} → ${SNAKES[target]}` }
  return { position: target, note: '' }
}

// Board rows from top (91-100) to bottom (1-10), alternating direction like a real board.
export const BOARD_ROWS = Array.from({ length: 10 }, (_, i) => {
  const rowFromBottom = 9 - i
  const start = rowFromBottom * 10 + 1
  const row = Array.from({ length: 10 }, (_, j) => start + j)
  return rowFromBottom % 2 === 0 ? row : row.reverse()
})
