# 💝 Love Shop - Romantic Gift Store

A beautiful romantic web application where users collect "love currency" by sharing photos to purchase special items for their loved one. Perfect for Valentine's Day or any romantic occasion!

## ✨ Features

### 1. 🛫 Loading Screen
- Animated plane flying from Thailand to China
- Progress bar showing loading status
- Floating hearts animation
- Romantic gradient background

### 2. 🛍️ Shop Page (Main Store)
- Display of 3 special romantic items
- Each product card includes:
  - High-quality product photo
  - Embedded video showcase
  - Detailed description
  - Price in "loves" (❤️ currency)
  - "Add to Cart" button
- Beautiful hover effects and animations

### 3. 💕 Love Currency System
- **Earn loves by uploading photos**
- Exchange rate: **1 photo = 10 ❤️ loves**
- Photo upload options:
  - 📸 Take photo with camera
  - 🖼️ Upload from device storage
- Current love balance displayed prominently
- Photo gallery showing all deposited photos
- Delete photos to adjust balance

### 4. 🛒 Shopping Cart
- Review selected items
- Show total loves required
- Display current love balance
- Smart checkout button (enabled only with sufficient loves)
- Helpful messages when balance is insufficient

### 5. 🚚 Delivery Tracking
- View all purchased orders
- "In delivery" animation with moving truck
- Estimated delivery date
- Complete order history
- Beautiful order cards with product details

## 🎨 Design Features

- **Valentine's Theme**: Pink, red, and romantic purple color palette
- **Premium Aesthetics**: Glassmorphism, gradients, and smooth animations
- **Mobile-Responsive**: Works perfectly on all devices
- **Beautiful Typography**: Playfair Display for headings, Poppins for body text
- **Smooth Transitions**: Hover effects, floating hearts, and micro-animations
- **Modern UI**: Card-based design with shadows and rounded corners

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

The app is already set up! Just run:

```bash
npm run dev
```

Then open your browser and navigate to:
```
http://localhost:5173/
```

## 📱 How to Use

### Step 1: Earn Love Currency
1. Click on the "📸 Earn Loves" tab
2. Upload photos using either:
   - "📸 Take Photo" - Use your device camera
   - "🖼️ Upload from Device" - Select from gallery
3. Each photo earns you 10 ❤️ loves
4. View your photo gallery and manage your uploads

### Step 2: Shop for Gifts
1. Click on the "🛍️ Shop" tab
2. Browse the 3 romantic items:
   - 💝 Romantic Dinner Set (150 ❤️)
   - 🌹 Luxury Rose Bouquet (200 ❤️)
   - 💍 Diamond Heart Necklace (500 ❤️)
3. Watch the product videos
4. Click "Add to Cart" on items you want

### Step 3: Checkout
1. Click on the "🛒 Cart" tab
2. Review your selected items
3. Check if you have enough loves
4. If insufficient, the app tells you how many more photos to upload
5. Click "💝 Checkout" when ready

### Step 4: Track Delivery
1. Click on the "🚚 Delivery" tab
2. See your order with "In Delivery" status
3. View the animated delivery truck
4. Check estimated delivery date
5. Review all past orders

## 💾 Data Persistence

All your data is saved locally in your browser:
- Love balance
- Uploaded photos
- Shopping cart items
- Order history

Your data persists even after closing the browser!

## 🎯 Technical Stack

- **React.js** - Interactive UI components
- **Vite** - Fast development and build tool
- **CSS3** - Advanced animations and styling
- **LocalStorage** - Data persistence
- **Camera API** - Photo capture functionality
- **FileReader API** - Image upload handling

## 🎨 Color Palette

```css
Primary Pink: #ff6b9d
Secondary Pink: #ffc2d1
Light Pink: #ffe5ec
Deep Red: #c9184a
Romantic Purple: #a44a8e
Soft Peach: #ffb5a7
Cream: #fff5f7
```

## 📦 Project Structure

```
Valentine/
├── src/
│   ├── App.jsx          # Main application component
│   ├── index.css        # Global styles and animations
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies
└── README.md           # This file
```

## 🌟 Key Features Explained

### Loading Animation
- 3.5-second loading screen
- Plane flies across the screen
- Progress bar fills smoothly
- Hearts float from bottom to top
- Fades out to reveal main app

### Photo Upload System
- Supports multiple photo uploads
- Camera integration for mobile devices
- Instant love balance update
- Photo gallery with delete functionality
- Responsive grid layout

### Smart Shopping Cart
- Real-time balance checking
- Prevents duplicate items
- Shows exact deficit when insufficient funds
- Calculates how many photos needed
- Smooth checkout process

### Delivery Tracking
- Unique order IDs
- Animated delivery truck
- 3-day estimated delivery
- Complete order history
- Beautiful order cards

## 🎭 Animations

- **Plane Flight**: Smooth bezier curve animation
- **Floating Hearts**: Staggered infinite loop
- **Progress Bar**: Timed fill animation
- **Hover Effects**: Scale and shadow transforms
- **Delivery Truck**: Left-right movement
- **Card Transitions**: Smooth fade and slide

## 📱 Responsive Design

The app is fully responsive and works on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktop (1440px+)

## 🎁 Product Catalog

### 1. Romantic Dinner Set (150 ❤️)
Beautiful candlelit dinner setup with premium tableware, rose petals, and ambient lighting.

### 2. Luxury Rose Bouquet (200 ❤️)
Premium arrangement of 99 red roses with baby's breath and personalized love note.

### 3. Diamond Heart Necklace (500 ❤️)
Exquisite sterling silver necklace with heart-shaped diamond pendant in luxury gift box.

## 🔧 Customization

You can easily customize:
- Product items in `PRODUCTS` array
- Color scheme in CSS variables
- Exchange rate (currently 1 photo = 10 loves)
- Loading screen duration
- Delivery estimation period

## 💡 Tips

1. **Upload multiple photos at once** to quickly build your love balance
2. **Watch the product videos** to see items in action
3. **Check your balance** before adding expensive items to cart
4. **Save photos** you want to keep - deleting reduces your balance
5. **Track your orders** in the delivery tab

## 🐛 Troubleshooting

**Photos not uploading?**
- Check browser permissions for camera/file access
- Ensure images are in supported formats (JPG, PNG, etc.)

**Balance not updating?**
- Check browser console for errors
- Clear localStorage and refresh if needed

**Videos not playing?**
- Ensure you have a stable internet connection
- Try a different browser

## 🚀 Future Enhancements

Potential features to add:
- User authentication
- Backend database integration
- Real payment processing
- More product categories
- Wishlist functionality
- Share orders with friends
- Notification system
- Multiple currency types

## 📄 License

This project is created for personal use and romantic gestures! 💝

## 💌 Perfect For

- Valentine's Day gifts
- Anniversary celebrations
- Long-distance relationships
- Romantic surprises
- Special occasions
- Expressing love creatively

---

Made with ❤️ for spreading love from Thailand to China 🛫

Enjoy your romantic journey! 💝✨
