# لحوم المعلم, حياكم - Meat Order Management System

A modern, bilingual (Arabic/English) meat products order management application built with Next.js 15, designed specifically for meat shops and butcher stores to create and manage customer orders.

## 🥩 App Overview

**لحوم المعلم, حياكم** (Welcome to Al-Muallam Meats) is a comprehensive digital solution for meat shop owners to create customer orders, manage product selections, and generate professional order summaries. The app features a clean, professional interface with full Arabic RTL support and English translations.

**App Tagline**: "الكم اللحم والنا العضم" (You take the meet we get the bones)

## ✨ Key Features

### 🛒 Product Selection & Order Creation

- **Interactive Product Grid**: Visual product cards with high-quality images
- **Smart Selection System**: Click-to-select products with visual feedback
- **Quantity Management**: Half-kilo increment controls with +/- buttons
- **Real-time Calculations**: Automatic price calculations as you select products
- **Product Categories**: Beef, Lamb, Chicken, and Goat meat products
- **Bilingual Product Info**: Arabic and English names, descriptions, and pricing

### 📋 Order Management

- **Two-View System**: Product selection view and order summary view
- **Navigation Tabs**: Easy switching between "إنشاء طلب" (Create Order) and "ملخص الطلب" (Order Summary)
- **Order Summary Table**: Professional table layout with product details, quantities, and totals
- **Back Navigation**: Easy return to product selection for modifications

### 📊 Export Capabilities

- **Excel Export**: Generate detailed Excel reports with proper Arabic formatting and RTL support
- **PDF Export**: Create professional PDF invoices with Arabic text and proper layout
- **Timestamped Files**: Automatic file naming with creation timestamps
- **Arabic Headers**: All exports include proper Arabic column headers and formatting

### 🎨 Professional Design

- **Modern UI**: Clean, professional interface with subtle animations and hover effects
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Arabic Typography**: Proper RTL support with Cairo font from Google Fonts
- **Consistent Styling**: Professional color scheme with gray backgrounds and blue accents
- **Visual Feedback**: Selected products highlighted with blue borders and backgrounds

## 🚀 Technology Stack

- **Framework**: Next.js 15.5.2 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with custom CSS variables
- **Images**: Next.js Image optimization with Unsplash integration
- **Export Libraries**:
  - XLSX for Excel export with Arabic formatting
  - jsPDF + html2canvas for PDF generation
- **Fonts**: Google Fonts (Cairo) for Arabic text support
- **React**: React 19.1.0 with modern hooks

## 📱 User Interface

### Main Application Flow

1. **Landing Page**: Welcome message with navigation tabs
2. **Product Selection**: Grid of meat products with selection and quantity controls
3. **Order Summary**: Review selected items, quantities, and total pricing
4. **Export Options**: Download orders as Excel or PDF files

### Key UI Components

- **Product Cards**: Interactive cards with images, names, prices, and descriptions
- **Quantity Controls**: Custom +/- buttons for half-kilo increments
- **Navigation Tabs**: Clean tab interface for switching between views
- **Export Buttons**: Professional export buttons with proper styling
- **Responsive Tables**: Order summary tables that work on all screen sizes

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/MorhafGhziel/meat-inventory-system.git
   cd meat-inventory-system
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run development server**:

   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 📦 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout with Arabic RTL support
│   └── page.tsx           # Main application page
├── components/            # React components
│   ├── OrderSummary.tsx   # Order summary and export functionality
│   ├── ProductForm.tsx    # Product creation/editing form (unused in current flow)
│   ├── ProductGrid.tsx    # Main product selection grid
│   ├── ProductList.tsx    # Product listing component (unused in current flow)
│   └── ProductSelector.tsx # Alternative product selector (unused in current flow)
├── data/                  # Static data
│   └── products.ts        # Meat products database with 10 products
├── types/                 # TypeScript type definitions
│   └── index.ts           # Product, SelectedProduct, and OrderSummary interfaces
└── utils/                 # Utility functions
    └── export.ts          # Excel and PDF export logic
```

## 🎯 Product Database

The app includes 10 pre-configured meat products:

### Beef Products

- **فخذ البقر** (Beef Leg) - 45 SAR/kg
- **رأس البقر** (Beef Head) - 25 SAR/kg
- **ذراع البقر** (Beef Arm) - 40 SAR/kg
- **كتف البقر** (Beef Shoulder) - 38 SAR/kg
- **أضلاع البقر** (Beef Ribs) - 50 SAR/kg

### Lamb Products

- **فخذ الخروف** (Lamb Leg) - 55 SAR/kg
- **كتف الخروف** (Lamb Shoulder) - 48 SAR/kg

### Chicken Products

- **صدر الدجاج** (Chicken Breast) - 35 SAR/kg
- **فخذ الدجاج** (Chicken Thighs) - 28 SAR/kg

### Goat Products

- **لحم الماعز** (Goat Meat) - 42 SAR/kg

## 🌟 Key Benefits

- **Time Saving**: Quick product selection and order creation process
- **Professional Output**: High-quality PDF and Excel exports with proper Arabic formatting
- **Bilingual Support**: Serves both Arabic and English-speaking customers
- **Mobile Ready**: Responsive design works on all devices and screen sizes
- **Easy to Use**: Intuitive interface requiring no training
- **Half-Kilo Precision**: Accurate quantity management for meat products
- **Visual Product Selection**: Easy-to-use product cards with images

## 🎨 Design Philosophy

- **Professional**: Business-appropriate color scheme and typography
- **Accessible**: High contrast text, proper focus states, mobile-friendly touch targets
- **Intuitive**: Clear visual hierarchy and user-friendly interactions
- **Consistent**: Uniform styling across all components and views
- **Arabic-First**: Designed with Arabic RTL layout as the primary consideration

## 📄 License

This project is created for commercial use in meat retail businesses.

---

**لحوم المعلم, حياكم** - Your trusted partner in meat order management! 🥩
