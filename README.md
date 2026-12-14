# Mihir's Birthday Surprise Website ❤️

A high-end, romantic, and interactive birthday website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, combining the best visual and interactive concepts from the 3 Instagram Reel references.

---

## 🌟 Features Implemented

1. **Surprise Reveal Envelope Modal**
   - Interactive wax-sealed envelope with floating hearts and ambient starfield.
   - Triggers celebratory confetti bursts (`canvas-confetti`) upon opening and automatically fades in the romantic serenade.
2. **Soft Romantic Background Melody (Spotify-style Floating Pill)**
   - Persistent floating glassmorphic music pill with animated equalizer bars.
   - Built-in acoustic romantic piano chord synthesizer (Web Audio API) ensuring uninterrupted, offline-ready background music.
   - Play/pause toggle, mute/unmute, and volume slider.
3. **Hero Section**
   - Emotional typography and glowing relationship badges (*"My Safe Place"*, *"Best Fiancé Ever 💍"*).
   - Polaroid-style portrait showcase with washi-tape aesthetic and romantic drop-shadows.
4. **Live Milestones & Heartbeat Counter**
   - Real-time live counter tracking Days, Hours, Minutes, and Seconds together.
   - Toggle button between detailed time breakdown and total heartbeat seconds.
5. **Photo Story & Polaroid Memory Lane**
   - Staggered Polaroid gallery with realistic tilt rotations, washi-tape decorations, and category tabs (*"All Memories"*, *"Sweet Moments"*, *"Adventures"*, *"Forever Promises"*).
   - Interactive click-to-open Lightbox modal with story caption and heart counter.
6. **"Reasons I Love You, Mihir" (3D Flip Cards)**
   - 6 interactive flip cards that smoothly rotate in 3D when clicked to reveal private, personal love notes.
7. **Virtual Birthday Cake & Candle**
   - Realistic candle flame flicker animation.
   - "Tap to Blow Out Candle" interaction: flame extinguishes, rising smoke animation appears, and an explosion of celebratory fireworks confetti triggers.
   - Interactive wish-lock box where Mihir can type his secret birthday wish.
8. **Chapters of Our Love Story**
   - Illuminated vertical milestone timeline tracing the journey from the first encounter to engagement and forever.
9. **Sweet Couple Mini-Quiz**
   - Cute interactive questions with heartwarming instant answer reveals.
10. **Handwritten Love Letter to Mihir**
    - Vintage parchment stationery styling with wax seal badge and elegant script font.
    - Interactive reply field where Mihir can type his response and save it locally in the browser.
11. **Grand Finale & Replay**
    - Replay button that smoothly returns to the top and re-opens the surprise envelope.
    - Click-to-float animated hearts particle trail across the screen.

---

## 📸 How to Replace the Temporary Images with Your Own Photos

All images, text, dates, and milestones are neatly organized in a single configuration file:
👉 **`src/data/content.ts`**

### Step 1: Add your photos
Place your images inside the folder:
`public/images/` (e.g. `public/images/hero.jpg`, `public/images/photo1.jpg`, etc.)

### Step 2: Update `src/data/content.ts`
Open `src/data/content.ts` and update the paths:

```ts
// For the Hero photo:
heroImage: "/images/hero.jpg",

// For the Gallery photos:
gallery: [
  {
    id: "photo-1",
    title: "Our Favorite Day",
    caption: "The day we knew this was forever.",
    date: "Summer 2024",
    category: "sweet-moments",
    imageUrl: "/images/photo1.jpg",
    badge: "Pure Joy",
  },
  // Add more photos as you like...
]
```

### Step 3: Customize Dates & Text
In the same file:
- Change `storyStartDate: "2023-04-14T19:00:00"` to the exact date you met or got engaged.
- Edit the love letter paragraphs to add any private inside jokes or memories.

---

## 🚀 Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```
Website is running live at: **http://localhost:3001**
