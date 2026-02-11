# 🚀 Quick Start Guide - Cyberlinks

## Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
cd cyberlinks
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: `http://localhost:5173`

---

## What You'll See

### 🏠 Home Page (/)
- Stunning hero section with animated background
- Feature cards explaining the platform
- Call-to-action buttons

### 📚 Books Page (/books)
- **Search Bar**: Search by title, author, or description
- **Genre Filters**: Filter by Sci-Fi, Fiction, Fantasy, etc.
- **Sort Options**: Sort by rating, year, or title
- **Interactive Cards**: Hover over cards to see the flip animation!

### ℹ️ About Page (/about)
- Learn about the project
- Tech stack information
- Feature highlights

---

## Key Interactions to Try

1. **Hover over book cards** - See the awesome 3D flip animation
2. **Try the search** - Type anything to filter books in real-time
3. **Click genre buttons** - Filter books by category
4. **Change sort order** - See books reorder instantly

---

## Customization Tips

### Change Colors
Edit `tailwind.config.js` and modify the `cyber` color palette:
```javascript
colors: {
  cyber: {
    green: '#00ff88',  // Change this!
    cyan: '#00d9ff',   // And this!
  }
}
```

### Add More Books
Edit `src/data/books.js` and add new book objects to the `booksData` array.

### Modify Animations
Edit `tailwind.config.js` in the `animation` and `keyframes` sections.

---

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Build for production:**
```bash
npm run build
npm run preview
```

---

## Next Steps

✅ Get the project running
✅ Explore all three pages
✅ Try the search and filters
✅ Customize the colors
✅ Add your own books
⬜ Integrate with Google Books API
⬜ Add user authentication
⬜ Deploy to Vercel/Netlify

---

**Enjoy building with Cyberlinks! 🎉**
