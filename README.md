# 💰 Idle Capitalist - Business Empire Simulator

A complete, production-ready idle/incremental browser game built with React, TypeScript, and modern web technologies. Build your business empire from a humble lemonade stand to a galactic trade network!

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎮 Game Features

### Core Gameplay
- **Manual Clicking** - Start earning by clicking the money button
- **15 Unique Businesses** - From lemonade stands to galactic trade networks
- **Automated Income** - Hire managers to automate your businesses
- **Exponential Scaling** - Watch your empire grow exponentially
- **Prestige System** - Reset for permanent bonuses
- **100+ Achievements** - Unlock achievements for permanent multipliers

### Business Types
1. 🍋 Lemonade Stand
2. 📰 Newspaper Delivery
3. ☕ Coffee Shop
4. 🍕 Pizza Restaurant
5. 🚗 Car Wash
6. 🎬 Movie Studio
7. 🛢️ Oil Company
8. 🏦 Bank
9. 🤖 Robotics Lab
10. 🧠 AI Corporation
11. ⚛️ Quantum Computing Firm
12. 🚀 Space Mining Facility
13. 🌙 Lunar Colony
14. 🪐 Planetary Terraforming Corp
15. 🌌 Galactic Trade Network

### Progression Systems
- **Upgrades** - Business-specific and global multipliers
- **Managers** - Automate businesses with unique bonuses
- **Prestige** - Reset for permanent prestige points
- **Achievements** - 100+ achievements with rewards
- **Offline Earnings** - Earn while away (with upgrades)
- **Critical Hits** - Chance for bonus profits

### Quality of Life
- **Autosave** - Saves every 10 seconds
- **Export/Import** - Share saves or backup progress
- **Offline Progress** - Detailed offline earnings report
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Notifications** - Achievement and milestone alerts
- **Statistics** - Detailed progress tracking

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm (or yarn/pnpm)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The game will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
idle-capitalist/
├── src/
│   ├── components/          # React components
│   │   ├── BusinessCard.tsx
│   │   ├── ClickButton.tsx
│   │   ├── CurrencyBar.tsx
│   │   ├── ManagerCard.tsx
│   │   ├── UpgradeCard.tsx
│   │   ├── Modal.tsx
│   │   ├── StatsModal.tsx
│   │   ├── PrestigeModal.tsx
│   │   ├── AchievementsModal.tsx
│   │   ├── OfflineModal.tsx
│   │   ├── SettingsModal.tsx
│   │   └── NotificationContainer.tsx
│   ├── data/                # Game data configuration
│   │   ├── businesses.ts
│   │   ├── upgrades.ts
│   │   ├── managers.ts
│   │   └── achievements.ts
│   ├── hooks/               # Custom React hooks
│   │   └── useGameLoop.ts
│   ├── store/               # Zustand state management
│   │   └── gameStore.ts
│   ├── types/               # TypeScript definitions
│   │   └── index.ts
│   ├── utils/               # Utility functions
│   │   ├── formatNumber.ts
│   │   ├── gameCalculations.ts
│   │   └── saveSystem.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎯 Game Mechanics

### Economy Balancing

#### Business Costs
```typescript
Cost = baseCost × growthRate^owned
```

#### Income Calculation
```typescript
Income = owned × baseIncome × businessUpgrades × managerBonus × globalMultiplier
```

#### Prestige Points
```typescript
PrestigePoints = floor(sqrt(lifetimeEarnings / 1 trillion))
```

### Progression Curve

**Early Game (0-1K)**
- Fast progression
- Frequent unlocks
- Manual clicking important

**Mid Game (1K-1M)**
- Automation becomes key
- Strategic upgrade choices
- Manager hiring

**Late Game (1M-1T)**
- Exponential scaling
- Prestige optimization
- Achievement hunting

**End Game (1T+)**
- Prestige loops
- Maximum automation
- Infinite scaling

## 🔧 Technical Details

### Tech Stack
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Storage**: LocalStorage with checksums

### Performance Optimizations
- RequestAnimationFrame game loop
- Delta-time calculations
- Memoized components
- Efficient re-renders
- Optimized animations

### Save System
- Autosave every 10 seconds
- Checksum validation
- Version migration support
- Export/import functionality
- Corruption protection

## 📱 Mobile Support

The game is fully responsive and optimized for:
- ✅ Desktop (1920x1080+)
- ✅ Laptop (1366x768+)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667+)

Touch interactions are fully supported.

## 🎨 Customization

### Adding New Businesses

Edit `src/data/businesses.ts`:

```typescript
{
  id: 'my_business',
  name: 'My Business',
  description: 'Description here',
  icon: '🏪',
  baseCost: 1000,
  baseIncome: 50,
  baseInterval: 5000,
  growthRate: 1.15,
  unlockThreshold: 500,
  category: 'starter',
}
```

### Adding New Upgrades

Edit `src/data/upgrades.ts`:

```typescript
{
  id: 'my_upgrade',
  name: 'My Upgrade',
  description: 'Doubles profit',
  cost: 10000,
  costType: 'cash',
  type: 'business_income',
  target: 'my_business',
  multiplier: 2,
  unlockThreshold: 5000,
  purchased: false,
  rarity: 'rare',
  icon: '⬆️',
}
```

### Adding New Achievements

Edit `src/data/achievements.ts`:

```typescript
{
  id: 'my_achievement',
  name: 'My Achievement',
  description: 'Earn $1M',
  category: 'money',
  requirement: 1000000,
  progress: 0,
  unlocked: false,
  reward: { type: 'multiplier', value: 1.1 },
  hidden: false,
  icon: '🏆',
}
```

## 🚀 Deployment

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### Manual Deployment

```bash
# Build
npm run build

# Upload the 'dist' folder to your hosting provider
```

## 🎮 Gameplay Tips

1. **Early Game**: Click manually and buy lemonade stands
2. **Automation**: Hire managers as soon as possible
3. **Upgrades**: Prioritize global multipliers
4. **Prestige**: Wait until you can get 5+ prestige points
5. **Achievements**: They provide permanent bonuses!
6. **Offline**: Upgrade offline earnings for passive income

## 🐛 Known Issues

None currently! Report issues on GitHub.

## 📝 Future Enhancements

Potential features for future versions:
- Research/skill tree system
- Random events system
- More prestige upgrades
- Seasonal events
- Leaderboards
- Cloud saves
- More achievements
- Sound effects and music
- Particle effects
- Mini-games

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Credits

- Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion
- Inspired by Adventure Capitalist, Cookie Clicker, and Idle Miner Tycoon
- Emoji icons from Unicode standard

## 📞 Support

For questions or support, please open an issue on GitHub.

---

**Enjoy building your empire! 💰🚀**
