# 🎨 Simple Color System

## How It Works

**ONE FILE RULES ALL**: <mcfile name="colors.ts" path="src/config/colors.ts"></mcfile>

1. **Edit colors in `src/config/colors.ts`** - This is your ONLY source of truth
2. **Everything else auto-updates** - CSS, app.json, mobile configs all sync automatically

## Usage

### Change Colors (The Easy Way)
```typescript
// src/config/colors.ts
export const colors = {
  primaryBg: '#6B46C1', // Change this...
  cyanBlue: '#00D4FF',
  // ... and everything updates!
} as const;
```

### Commands
- `npm run sync` - Manual sync (one-time)
- `npm run dev:watch` - Dev server with real-time color watching
- `npm run dev` - Regular dev (syncs once at start)

### Real-Time Watching
When you run `npm run dev:watch`, the system watches `colors.ts` for changes and automatically updates:
- ✅ `src/index.css` (CSS variables)
- ✅ `app.json` (mobile splash/icon colors)

## Why This Is Better

❌ **Before**: Manual sync, multiple files, confusing
✅ **Now**: One file, automatic sync, simple

Change a color → Everything updates instantly. No more manual work!