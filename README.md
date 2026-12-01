# Bliss Full Days — Herbal Shop Website

A complete, modern single-page website for **Bliss Full Days**, showcasing natural herbal products with a clean, professional design.

---

## 📂 Files

- **index.html** — Main HTML structure
- **style.css** — Complete styling with responsive design
- **main.js** — Interactive features and product catalog
- **config.js** — Shop configuration (contact info, WhatsApp, etc.)
- **products.js** — Product catalog (22 products already loaded)

---

## 🎨 Features

✅ **Fully Responsive** — Works perfectly on mobile, tablet and desktop  
✅ **Product Catalog** — 22 herbal products with images, prices, descriptions  
✅ **Search & Filter** — Search products by name or filter by category  
✅ **Product Modal** — Click any product to see full details  
✅ **WhatsApp Integration** — Direct ordering via WhatsApp  
✅ **Contact Form** — Enquiry form (currently redirects to WhatsApp)  
✅ **Modern Design** — Clean green/natural theme with smooth animations  

---

## 🛠️ How to Customize

### 1. Update Shop Information

Edit **config.js**:

```javascript
const SHOP = {
    name: "Bliss Full Days",
    whatsapp: "256700000000",  // ← Change this to your real WhatsApp number
    phone: "+256 700 000 000", // ← Your phone number
    email: "blissfulldays@gmail.com", // ← Your email
    address: "Kampala, Uganda", // ← Your location
    openingHours: "Monday – Saturday: 8:00 AM – 6:00 PM",
};
```

### 2. Add/Edit Products

Edit **products.js** to add more products or change existing ones:

```javascript
{
    id: 23,
    name: "New Product Name",
    category: "Herbal Powders",
    price: 30000,
    image: "new-product.jpeg",  // ← Place image in same folder
    description: "Product description here.",
    use: "How to use this product.",
    featured: true  // Shows on homepage
}
```

### 3. Replace Logo

Add your logo as **logo.jpeg** in the main folder. It will appear in the header automatically.

### 4. Add Real Product Images

The product images are already linked. Just make sure your product image files (like `Moringa_Powder.jpeg`) are in the same folder as `index.html`.

---

## 🚀 How to Launch

1. **Open index.html** in any web browser
2. Or upload all files to a web hosting service (GitHub Pages, Netlify, etc.)

---

## 📱 WhatsApp Integration

All "Order" and "Chat" buttons connect to your WhatsApp number. Make sure to:

1. Update the WhatsApp number in **config.js**
2. Format: `256700000000` (country code + number, no + or spaces)

---

## 🎯 Next Steps

- Replace placeholder phone/email/WhatsApp with real contact info
- Add your actual shop location and hours
- Replace product images if needed
- Consider adding a backend for the contact form (optional)
- Add Google Analytics or tracking (optional)

---

## 💡 Notes

- All 22 products from your folder are already loaded
- Product descriptions are general — customize them as needed
- The website works offline (no external dependencies)
- Form submissions currently redirect to WhatsApp (no backend needed)
- Color scheme: Green/natural theme perfect for herbal products

---

**Built for Bliss Full Days** 🌿
