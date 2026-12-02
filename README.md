# XSnakesNLadders

React + Vite two-player snakes and ladders game on a 1-100 board.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- P1 and P2 take turns with Roll Dice (1-6). The status shows "Turn: P1" and the last dice value.
- Ladders and snakes are set in `src/utils/game.js`; landing on one moves the player up or down.
- A roll that would go past 100 leaves the player where they are; exactly 100 wins.
- After a win the button shows "Roll Dice (0)" and is disabled. Reset starts a new game.

## Deploy (Vercel)

```bash
npx vercel --prod
```
