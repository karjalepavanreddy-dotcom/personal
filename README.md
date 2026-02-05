# Valentine's Day Website for Navii 🦋💕

A beautiful, romantic Valentine's Day website built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- **Password Protection**: Romantic quiz to prove your love
- **Beautiful Animations**: Framer Motion powered smooth animations
- **Glass Morphism**: Modern glass-effect UI components
- **Floating Particles**: Hearts and butterflies background
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Background Music**: Toggle romantic instrumental music
- **Interactive Elements**: Secret notes, confetti explosions, quote generator
- **Cursor Glow**: Romantic glow effect following your cursor

## Getting Started

### 1. Install Dependencies

```bash
cd valentine-for-navii
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Then open `http://localhost:5173` in your browser.

### 3. Build for Production

```bash
npm run build
```

## Customization Guide

### Change Quiz Answers

Edit `src/components/PasswordProtection.jsx` and update the `correctAnswers` object:

```javascript
const correctAnswers = {
  month: '02',    // Month you met (01-12)
  day: '14',      // Day you met (1-31)
  classYear: '12', // Class/year relationship started
};
```

### Add Your Own Photos

1. Put your photos in the `/public` folder
2. Edit `src/components/sections/MemoryGallery.jsx`
3. Update the `memories` array with your photo paths and captions:

```javascript
const memories = [
  {
    src: '/your-photo-1.jpg',
    caption: 'Our first photo together',
    height: 'tall', // 'tall', 'medium', or 'short'
  },
  // Add more photos...
];
```

### Customize Messages

Edit these files to add your own personal messages:

- `src/components/sections/HowWeMet.jsx` - Your love story
- `src/components/sections/Timeline.jsx` - Relationship milestones
- `src/components/sections/CuteMessages.jsx` - Love notes
- `src/components/sections/WhyILoveYou.jsx` - Reasons you love them
- `src/components/sections/FutureTogether.jsx` - Future dreams
- `src/components/sections/InteractiveFun.jsx` - Secret notes

### Change Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
romantic: {
  dark: '#0f0518',     // Background dark
  deeper: '#1a0a2e',   // Background deeper
  purple: '#2d1b4e',   // Purple accent
  pink: '#e879f9',     // Main pink
  blush: '#f0abfc',    // Light pink
  glow: '#ff6b9d',     // Glow color
  heart: '#ff4d6d',    // Heart red
}
```

### Change Partner's Name

Search for "Navii" and "Butterfly" in the code and replace with your partner's name and nickname.

## File Structure

```
valentine-for-navii/
├── public/
│   └── heart.svg           # Favicon
├── src/
│   ├── components/
│   │   ├── ui/             # UI components
│   │   │   ├── CursorGlow.jsx
│   │   │   ├── FloatingParticles.jsx
│   │   │   ├── MusicToggle.jsx
│   │   │   ├── LoadingScreen.jsx
│   │   │   ├── ConfettiExplosion.jsx
│   │   │   ├── GlassCard.jsx
│   │   │   └── ScrollIndicator.jsx
│   │   ├── sections/       # Main sections
│   │   │   ├── Hero.jsx
│   │   │   ├── HowWeMet.jsx
│   │   │   ├── Timeline.jsx
│   │   │   ├── MemoryGallery.jsx
│   │   │   ├── CuteMessages.jsx
│   │   │   ├── InteractiveFun.jsx
│   │   │   ├── WhyILoveYou.jsx
│   │   │   ├── FutureTogether.jsx
│   │   │   └── FinalProposal.jsx
│   │   └── PasswordProtection.jsx
│   ├── hooks/              # Custom React hooks
│   ├── config/             # Configuration files
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── tailwind.config.js      # Tailwind configuration
└── package.json
```

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

### Netlify

1. Build: `npm run build`
2. Deploy the `dist` folder

### GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/repo-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## Troubleshooting

### Reset Quiz (Clear localStorage)

Open browser console and run:
```javascript
localStorage.removeItem('navii-love-authenticated');
```

### Music Not Playing

- Most browsers require user interaction before audio can play
- Click the music button in the bottom-right corner

## Credits

- Design & Development: Made with love 💕
- Icons: [Lucide](https://lucide.dev/)
- Animations: [Framer Motion](https://www.framer.com/motion/)

---

Made with all my love, for my butterfly 🦋❤️
