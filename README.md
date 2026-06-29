# 🍽️ Namma Bites

![Namma Bites Hero Banner](assets/images/hero_food_spread_1782651096456.jpg)

**Namma Bites** is a premium, highly interactive food delivery web application that brings the legendary flavors of Karnataka straight to your screen. From the iconic Masala Dosas of Vidyarthi Bhavan to the fiery Biryanis of Empire Restaurant, Namma Bites offers an immersive browsing experience designed for food lovers.

---

## ✨ Features

- **📍 Dynamic District Selection**: Automatically detect your location or manually select between major Karnataka districts (Bangalore, Mysore, Mangalore, Hubli, Mandya, Belgaum).
- **🥘 Segmented Food Categories**: Browse flawlessly categorized menus including Pure Jain Delights, South Indian classics, North Indian & Biryani, Continental, and Desserts.
- **🔍 Smart Search & Filtering**: Instantly filter out restaurants by Veg, Non-Veg, or Jain dietary preferences. Search globally for any restaurant or dish.
- **🖼️ High-Quality Visuals**: Features 100% true-to-life, verified imagery fetched from the Wikimedia Commons API to ensure every dish and restaurant looks as good as it tastes.
- **📱 Responsive UI & Animations**: A premium, glassmorphism-inspired design with buttery-smooth micro-animations, parallax scrolling, and an interactive item detail modal.
- **🛒 Fully Functional Cart System**: Add items, adjust quantities, calculate delivery fees, and "checkout" dynamically without leaving the page.

---

## 🚀 Tech Stack

Namma Bites is built with a focus on speed, performance, and clean code without the overhead of heavy frameworks:

- **HTML5**: Semantic structure and accessibility.
- **Vanilla CSS3**: Custom properties (variables), Flexbox/Grid layouts, custom scrollbars, and keyframe animations for a modern, sleek aesthetic.
- **Vanilla JavaScript (ES6+)**: Event delegation, Intersection Observers for scroll animations, DOM manipulation, and dynamic array filtering.
- **Node.js**: Backend scripts used to programmatically generate the exact JSON dataset by querying the Wikipedia API for perfect image matching.

---

## 🛠️ Installation & Setup

Since Namma Bites is built with pure HTML/CSS/JS, running it locally is incredibly simple.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

2. **Navigate into the project:**
   ```bash
   cd YOUR_REPO_NAME
   ```

3. **Run the project:**
   You can open `index.html` directly in your browser, or for the best experience, use a local server like `Live Server` in VS Code.

---

## 📂 Project Structure

```text
📁 namma-bites/
├── 📄 index.html          # Main application structure
├── 📄 index.css           # All styling and responsive layouts
├── 📄 script.js           # Core application logic, cart system, and interactivity
├── 📄 data.js             # Statically generated dataset of 40 dishes & 30 restaurants
├── 📄 generate_data.js    # Node script that fetches Wikipedia images and builds data.js
└── 📁 assets/
    └── 📁 images/         # Fallback placeholder images
```

---

## 💡 How It Was Built

The data for this application was meticulously hand-coded to ensure quality. To avoid mismatched or AI-generated photos, the `generate_data.js` script was written to query the **Wikipedia API** for the exact names of 40 classic dishes (e.g., *Masala Dosa*, *Palak Paneer*, *Mysore Pak*) and pull the official `thumbnail` source URL. This guarantees that what you see is a perfect, real-world representation of the food.

---

<div align="center">
  <i>Made with ❤️ for the love of Karnataka's legendary food.</i>
</div>
