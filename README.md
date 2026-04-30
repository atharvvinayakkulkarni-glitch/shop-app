Shopping App

This is a shopping app for mobile devices, made with React Native and Expo. It lets you find products, manage your cart easily, and log in securely. You can look for things you like or check on what you’ve bought before. The goal is to keep everything simple and easy to use.

Main Features

I’ve built this app with you in mind. Here’s what you can do:

* Browse Products: Explore our product catalog with a clean, intuitive interface. Each product displays real-time stock status and current discount information so you know exactly what you’re getting.
* Detailed Product Views: Get all the information you need before making a decision. View comprehensive descriptions, customer ratings, stock availability, and see the original price alongside discounted prices for complete transparency.
* Manage Your Cart: Add items, adjust quantities on the fly, and watch your total update in real-time. Your shopping session is saved, so you can come back anytime.
* Secure Authentication: Sign in securely with your Google account through Firebase. Your account keeps track of your profile information and purchase history.
* Track Your Orders: Visit your profile to see all your past purchases, shipping information, and total spending. Everything you need in one place.
* Beautiful Design: We’ve carefully crafted every pixel to ensure the app looks great on any device. The interface adapts perfectly to your screen, and typography is optimized for comfortable reading.

Technology Behind the App

We’ve chosen modern, reliable tools to build this application:

* React Native & Expo: Cross-platform mobile development that works seamlessly on Android and iOS.
* Expo Router: File-based routing for intuitive navigation throughout the app.
* State Management: React Context API for cart and authentication, with TanStack React Query handling data fetching and caching efficiently.
* Firebase Authentication: Secure, industry-standard authentication with Google Sign-in integration.
* Custom Styling: Carefully designed UI components using React Native StyleSheet for a polished, professional look.

Getting Started

What You’ll Need

Before you begin, make sure you have these tools installed:

* Node.js (LTS version recommended)
* Git for version control
* Expo CLI for running the development server

Setting Things Up

Follow these simple steps to get the app running locally:

1. Navigate to the project directory:

cd shopping-app

1. Install all required dependencies:

npm install

1. Configure Firebase authentication:
  * Place your google-services.json file (for Android) in the appropriate directory
  * For iOS, ensure GoogleService-Info.plist is properly configured
  * Update the Google Sign-in webClientId in the auth/AuthContext.tsx file with your credentials
2. Start the development server:

npx expo start

Running the App

Once the development server is running, you have several options:

* Press a to launch on an Android Emulator
* Press i to launch on an iOS Simulator
* Scan the QR code displayed in your terminal using the Expo Go app on your physical device for instant testing

Project Organization

Here’s how the project is structured to help you navigate the codebase:

* app/ - Navigation layers and screen components, including tab-based navigation and dynamic product detail pages
* auth/ - Firebase authentication setup and context for managing user login state
* components/ - Reusable UI components including custom icons, themed views, and scrolling animations
* context/ - State management providers for cart items and user authentication
* hooks/ - Custom React hooks for fetching products, managing theme colors, and other utilities
* types/ - TypeScript type definitions for products, cart items, and API responses
