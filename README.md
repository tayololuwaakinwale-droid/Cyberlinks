# 🚀 Cyberlinks - Book Recommender System

An interactive web application that helps users discover and explore books based on their interests. Built with React and Tailwind CSS, featuring a cyberpunk-inspired dark theme with green and cyan accents.

![Cyberlinks](https://img.shields.io/badge/React-18.2.0-blue) ![Tailwind](https://img.shields.io/badge/TailwindCSS-3.3.6-38bdf8)

## ✨ Features

- 🎨 **Modern UI/UX**: Beautiful dark theme with green-cyan color scheme
- 🔄 **Smooth Animations**: Interactive book cards with 3D flip effects
- 🔍 **Smart Search**: Real-time filtering by title, author, or description
- 🏷️ **Genre Filtering**: Browse books by genre categories
- 📊 **Sorting Options**: Sort by rating, year, or title
- 📱 **Responsive Design**: Works seamlessly on all devices
- ⚡ **Fast Navigation**: React Router for smooth page transitions

## 🛠️ Tech Stack

- **React** - Component-based UI framework
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Vite** - Fast build tool and dev server

## 📦 Installation

1. **Clone or navigate to the project directory:**
```bash
cd cyberlinks
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
The app will be running at `http://localhost:5173`

## 🎯 Project Structure

```
cyberlinks/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx   # Navigation bar
│   │   └── BookCard.jsx # Animated book cards
│   ├── pages/           # Page components
│   │   ├── Home.jsx     # Landing page
│   │   ├── Books.jsx    # Book catalog
│   │   └── About.jsx    # About page
│   ├── data/            # Mock data
│   │   └── books.js     # Book dataset
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies
```

## 🎨 Key Features Breakdown

### Home Page
- Hero section with animated gradients
- Feature cards highlighting key benefits
- Call-to-action sections

### Books Page
- Real-time search functionality
- Genre-based filtering
- Sort by rating, year, or title
- Animated book cards with flip effect
- Displays book details on hover

### About Page
- Mission statement
- Technology stack showcase
- Feature highlights

### Book Cards
- 3D flip animation on hover
- Front: Book cover, title, author, genre, rating
- Back: Full description and details
- Smooth transitions and glow effects

## 🎨 Color Palette

- **Background**: `#050810` (cyber-darker), `#0a0e17` (cyber-dark)
- **Primary**: `#00ff88` (cyber-green)
- **Secondary**: `#00d9ff` (cyber-cyan)
- **Accent**: `#b94fff` (cyber-purple)
- **Surface**: `#1a1f2e` (cyber-gray)

## 🚀 Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

## 📝 Future Enhancements

- [ ] Integration with Google Books API
- [ ] User authentication and profiles
- [ ] Favorites/reading list functionality
- [ ] Book recommendations based on user preferences
- [ ] Reviews and ratings system
- [ ] Dark/light theme toggle
- [ ] Advanced filtering (by rating range, page count, etc.)

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with ❤️ for book lovers everywhere

---

**Happy Reading! 📚**
