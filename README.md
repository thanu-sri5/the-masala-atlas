# THE MASALA ATLAS

### Discover India, One Spice at a Time.

A modern, responsive Indian spice e-commerce showcase built using React, TypeScript, and Vite. The Masala Atlas celebrates India's regional spice blends through premium product photography, interactive ingredient exploration, animated promotional banners, and a smooth shopping experience.

---

## 1. Project Overview

The Masala Atlas is a frontend-only e-commerce website prototype designed for a premium Indian masala brand.

The platform focuses on:
- Authentic Indian regional masala products.
- Premium product presentation.
- Interactive shopping experience.
- Animated ingredient exploration.
- Responsive user interface.
- Modern brand identity and visual storytelling.

## 2. Key Features

### Homepage
- Premium brand identity and navigation.
- Animated promotional hero carousel.
- Featured masala product collections.
- Regional spice highlights.
- Recipe recommendations.

### Product Catalogue
- Eight regional masala products.
- Product search functionality.
- Category filtering.
- Price sorting.
- Product details navigation.
- 100g and 200g demonstration pack sizes.

### Interactive Ingredient Exploration
- Explore ingredients through product images.
- Animated floating and rotating spice illustrations.
- Ingredient descriptions and culinary roles.
- Interactive spice exploration experience.

### Shopping Cart & Wishlist
- Add and remove products.
- Update product quantities.
- Automatic subtotal calculation.
- Quantity validation to prevent invalid cart values.
- LocalStorage persistence for cart and wishlist.
- Cart data restoration after browser refresh.

### Discount Coupon System
- Apply the `MASALA10` coupon code to receive a 10% discount.
- Validate coupon codes before applying discounts.
- Display an error message for invalid coupon codes.
- Remove an applied coupon.
- Display the original subtotal separately from the discount.
- Calculate and display the discounted final total.
- Automatically update totals when cart quantities change.

### Additional Pages
- Explore India.
- Product Details.
- Recipes.
- About Us.
- Contact Us.
- Shopping Cart.

## 3. Product Catalogue

The website features eight demonstration masala products:

1. Chicken Biryani Masala
2. Mutton Biryani Masala
3. Donne Biryani Masala
4. Naati Style Biryani Masala
5. Fish Masala
6. Chicken Masala
7. Mutton Masala
8. Andhra Style Masala

## 4. Cart Calculation

The shopping cart calculates the subtotal using product unit prices and quantities.

**Subtotal Formula:**

`Subtotal = Sum of (Unit Price × Quantity)`

**Coupon Discount:**

`Discount = Subtotal × 10%`

**Final Total:**

`Final Total = Subtotal - Discount + Shipping`

Coupon example:

| Description | Amount |
|---|---:|
| Original Subtotal | ₹165.00 |
| MASALA10 Discount (10%) | -₹16.50 |
| Shipping | ₹49.00 |
| Final Total | ₹197.50 |

Shipping is complimentary for original cart subtotals of ₹500 or above. Otherwise, demonstration shipping is ₹49.

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript / TypeScript | Application logic |
| React.js | Frontend development |
| Vite | Development and build tool |
| React Router | Page navigation |
| Tailwind CSS | UI styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| LocalStorage | Cart and wishlist persistence |
| Git & GitHub | Version control |

*Verify that the listed libraries are installed and used in the project.*

## 6. TypeScript and Cart Management

### Product Interface

The TypeScript `Product` interface defines the structure of product information, including product ID, name, category, price, pack options, images, ingredients, and other product details.

An optional `discountPercentage` property is included to support product-level discounts when required.

### React CartContext

The application uses React Context API to manage shared cart and wishlist data.

Important cart functions include:

- `addToCart()` – Adds a product to the cart.
- `removeFromCart()` – Removes a selected product.
- `updateQuantity()` – Updates product quantity with validation.
- `clearCart()` – Clears all cart items.
- `isWishlisted()` – Checks wishlist status.
- `toggleWishlist()` – Adds or removes products from the wishlist.

The custom `useCart()` hook allows components to access and update shared cart information.

### LocalStorage Persistence

Cart and wishlist information are stored in browser LocalStorage.

- `localStorage.setItem()` saves updated information.
- `localStorage.getItem()` retrieves previously saved information.
- `JSON.stringify()` converts JavaScript data into JSON strings.
- `JSON.parse()` restores the saved data.

This allows cart items and quantities to remain available after refreshing the browser.

## 7. Brand Identity

The Masala Atlas uses a premium Indian spice-inspired visual identity.

| Colour | Hex Code |
|---|---|
| Deep Forest Green | #193B2B |
| Warm Gold | #C49A45 |
| Cream | #F7F1E5 |
| Spice Red | #9D352A |
| Dark Charcoal | #25251F |

Typography:
- Playfair Display – Headings.
- DM Sans – Body text.

## 8. Installation & Setup

### Prerequisites
- Node.js 18+
- npm
- Visual Studio Code

### Clone the Repository

```bash
git clone https://github.com/thanu-sri5/the-masala-atlas.git
```

### Navigate to Project Folder

```bash
cd the-masala-atlas
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the website.

### Production Build

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

## 9. Testing Instructions

The following functionality can be tested in the shopping cart:

1. Add products to the shopping cart.
2. Increase and decrease product quantities.
3. Apply the valid coupon code `MASALA10`.
4. Verify the 10% discount calculation.
5. Enter an invalid coupon code and verify the error message.
6. Remove an applied coupon and verify the updated total.
7. Refresh the browser and verify that cart items and quantities remain available.

## 10. Website Screenshots

![Website Screenshot 1](Screenshot%202026-12-07%20143658.png)

![Website Screenshot 2](Screenshot%202026-12-07%20143737.png)

![Website Screenshot 3](Screenshot%202026-12-07%20143826.png)

![Website Screenshot 4](Screenshot%202026-12-07%20143901.png)

Add screenshots of the completed website to showcase its design and functionality.

Recommended screenshots:
- Homepage
- Product Catalogue
- Product Details
- Ingredient Exploration
- Explore India
- Recipes
- About Us
- Contact Us
- Shopping Cart with MASALA10 applied

## 11. Project Structure

```text
the-masala-atlas/
│
├── public/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   ├── context/
│   │   └── CartContext.tsx
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   │   ├── Home
│   │   ├── Shop
│   │   ├── ProductDetails
│   │   ├── ExploreIndia
│   │   ├── Recipes
│   │   ├── About
│   │   ├── Contact
│   │   └── Cart
│   ├── types.ts
│   └── utils/
│
├── package.json
├── package-lock.json
├── index.html
└── README.md
```

*Refer to the actual repository for the complete file structure.*

## 12. Deployment

The application is deployed using Vercel.

Deployment configuration:
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

**Live Website:** https://the-masala-atlas.vercel.app/

**GitHub Repository:** https://github.com/thanu-sri5/the-masala-atlas

## 13. Demonstration Notice

This project is a frontend-only e-commerce demonstration.

All product prices, pack sizes, ingredient descriptions, and shopping information are sample demonstration data.

No real payment gateway, production order processing, or actual customer information collection is implemented.

## 14. Developer

**Project Name:** The Masala Atlas

**Project Type:** E-Commerce Website Development

**Development:** Individual Frontend Project

**Technologies:** React, TypeScript, Vite, HTML5 and CSS3

---

### The Masala Atlas

*Discover India, One Spice at a Time.*