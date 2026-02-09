# Mia More Cakes 🎂

A premium bakery e-commerce website built with vanilla HTML, CSS, and JavaScript. This project demonstrates modern frontend development practices, clean code architecture, and smooth animations.

## 🎯 Project Overview

**Type:** Student Portfolio Project  
**Purpose:** Educational case study showcasing frontend development skills  
**Tech Stack:** HTML5, CSS3, Vanilla JavaScript (No frameworks)  
**Brand:** Mia More (logo and brand name only - all code and design are original)

## ✨ Features

### 1. **Homepage**
- Premium hero section with brand identity
- Smooth entrance animations (fade, slide, scale)
- Eye-catching birthday cake advertisement section
- Featured products showcase
- Modern, elegant design with premium bakery aesthetic

### 2. **Product Catalog**
- 4 Categories:
  - Birthday Cakes (Customizable)
  - Regular Cakes
  - Pastries
  - Cookies & Biscuits
- 32 total products with realistic Indian pricing (₹)
- Category filtering with smooth transitions
- Product cards with hover effects
- Clean data structure in JavaScript

### 3. **Shopping Cart**
- Add/remove items
- Update quantities
- Real-time price calculation
- localStorage persistence
- Empty cart state handling

### 4. **Checkout Flow**
- Customer details form with validation
- Order summary display
- Auto-generated order IDs (format: MIA-YYYYMMDD-XXXX)
- Delivery date selection
- Special instructions field

### 5. **Order Status Tracking**
Animated timeline with 5 stages:
1. ✓ Order Confirmed
2. 🔥 Baking
3. 📦 Packed
4. 🚚 Out for Delivery
5. 🎉 Delivered

Smooth CSS animations with JavaScript-controlled state progression.

## 📁 Project Structure

```
Mia-More/
├── index.html              # Homepage
├── products.html           # Product catalog
├── cart.html              # Shopping cart
├── checkout.html          # Checkout form
├── order-status.html      # Order tracking
├── css/
│   ├── reset.css          # CSS reset
│   ├── variables.css      # Design tokens
│   ├── global.css         # Global styles
│   ├── components.css     # Reusable components
│   └── animations.css     # Animation utilities
├── js/
│   ├── data.js           # Product data
│   ├── cart.js           # Cart management
│   ├── animations.js     # Animation controllers
│   └── utils.js          # Helper functions
└── images/               # Image assets (to be added)
```

## 🎨 Design System

### Color Palette
- **Primary:** `#d4a574` (Warm gold)
- **Secondary:** `#f5e6d3` (Cream)
- **Accent:** `#c77d58` (Terracotta)
- **Background:** `#ffffff`, `#faf8f5`, `#f5f0eb`

### Typography
- **Primary Font:** Poppins (Sans-serif)
- **Secondary Font:** Playfair Display (Serif)
- **Scale:** 12px - 48px with consistent spacing

### Spacing
- **Scale:** 4px, 8px, 16px, 24px, 32px, 48px, 64px, 96px
- **Consistent use of CSS custom properties**

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- No build tools or dependencies required

### Installation

1. Clone or download the repository
2. Open `index.html` in your browser
3. That's it! No installation needed.

### Usage

1. **Browse Products:** Navigate to Products page and explore categories
2. **Add to Cart:** Click "Add to Cart" on any product
3. **View Cart:** Click the cart icon in navigation
4. **Checkout:** Fill in delivery details and place order
5. **Track Order:** Watch the animated order status timeline

## 💻 Code Highlights

### Clean JavaScript Architecture
```javascript
// Modular cart management
const Cart = {
  items: [],
  init() { /* ... */ },
  add(product, quantity) { /* ... */ },
  updateQuantity(productId, quantity) { /* ... */ },
  remove(productId) { /* ... */ },
  getTotal() { /* ... */ }
};
```

### CSS Custom Properties
```css
:root {
  --color-primary: #d4a574;
  --space-md: 1rem;
  --radius-lg: 0.75rem;
  --transition-base: 250ms ease-in-out;
}
```

### Performance-Optimized Animations
```css
/* GPU-accelerated animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## 🎯 Learning Outcomes

This project demonstrates:
- ✅ Semantic HTML5 structure
- ✅ Modern CSS architecture with custom properties
- ✅ Vanilla JavaScript without frameworks
- ✅ localStorage for data persistence
- ✅ Form validation and handling
- ✅ Responsive design principles
- ✅ CSS animations and transitions
- ✅ Clean, maintainable code structure
- ✅ User experience best practices

## 📱 Responsive Design

- **Desktop:** Full layout with grid systems
- **Tablet:** Adjusted columns and spacing
- **Mobile:** Single-column layout, optimized navigation

## 🔒 Data & Privacy

- All data stored locally in browser (localStorage)
- No backend or database
- No real payment processing
- Frontend-only simulation for educational purposes

## 🎓 Educational Use

This project is created for:
- Portfolio demonstration
- Learning frontend development
- Interview preparation
- GitHub showcase

**Not for commercial use.** Brand name "Mia More" used for educational purposes only.

## 🛠️ Future Enhancements (Optional)

- [ ] Add product search functionality
- [ ] Implement image gallery for products
- [ ] Add user reviews and ratings
- [ ] Create admin panel for product management
- [ ] Integrate with backend API
- [ ] Add payment gateway integration
- [ ] Implement user authentication

## 📄 License

This is an educational project for portfolio purposes. Feel free to use the code structure and concepts for learning.

## 👨‍💻 Author

Created as a frontend development case study to demonstrate HTML, CSS, and JavaScript proficiency.

---

**Note:** This is a frontend-only project. All functionality is simulated using JavaScript and localStorage. No actual orders are processed.
"# bakery-ecommerce-frontend" 
