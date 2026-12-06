# Clicker

A simple browser-based clicker game built with vanilla HTML, CSS, and JavaScript. Click the monster to deal damage and earn coins, then spend your coins in the shop to buy upgrades that increase your damage and coin income. Defeat all three monster stages to win.

## 🎮 How to Play

1. Open `clicker.html` in any modern web browser.
2. Click the monster to deal damage — each click reduces its HP and awards coins.
3. When a monster's HP reaches 0, it progresses to the next stage with more HP.
4. Click the **МАГАЗИН** (Shop) button to spend coins on upgrades.
5. Use **СБРОСИТЬ** (Restart) to reset the game progress.

## 📁 Project Structure

```
Clicker/
├── clicker.html          # Main game page (monster clicker)
├── clicker-logic.js      # Game logic: clicking, damage, coins, HP, session storage
├── clicker-style.css     # Styles for the main game page
├── shop.html             # Shop / upgrades page
├── shop-logic.js         # Shop logic: buying improvements, persistence
├── shop-style.css        # Styles for the shop page
├── clicker-bg.png        # Background image for the main game
├── clickerBg.avif        # Alternative background (AVIF) for the main game
├── shopBg.avif           # Background image for the shop page
├── monster_1.png         # Stage 1 monster sprite
├── monster_2.png         # Stage 2 monster sprite
├── monster_3.png         # Stage 3 monster sprite
└── README.md             # This file
```

## 🔧 Tech Stack

- **HTML5** — markup
- **CSS3** — styling (CSS animations, gradients, flexbox/grid)
- **Vanilla JavaScript** — game logic, no frameworks or build tools
- **sessionStorage** — persists HP, coins, monster stage, and purchased upgrades across page reloads

No installation or build step required — just open `clicker.html` in a browser.

## 🛠 Features

### Main Game (`clicker.html`)
- Clickable monster with visual feedback on click
- HP bar that shrinks as you deal damage
- Coin counter
- Three monster stages with increasing HP
- Win screen when all monsters are defeated
- Restart button clears all progress
- Progress autosaved to `sessionStorage`

### Shop (`shop.html`)
- View current coin balance (synced from the main game)
- Purchase improvements with coins
- Purchased upgrades are disabled and visually marked
- Back button returns to the main game
- Upgrade persistence via `sessionStorage`

### Upgrades

| # | Name | Description | Cost | Effect |
|---|------|-------------|------|--------|
| 1 | Улучшение 1 | наносить в 2 раза больше урона | 5 coins | Damage ×2 |
| 2 | Улучшение 2 | получать в два раза больше монет за один клик | 10 coins | Coins per click ×2 |
| 3–8 | Улучшение 3–8 | (placeholders) | — | Not implemented yet |

> **Note:** The shop HTML defines 8 improvement slots, but `shop-logic.js` currently wires up only improvements 1 and 2. Slots 3–8 are present in the markup but commented out in the JavaScript.

## 🗣 Language

All user-facing text is in Russian (buttons, upgrade names, descriptions, alerts).

## 📜 License

This project is provided as-is for learning and personal use. No license specified.

---

*Built as a small clicker-game exercise.*
