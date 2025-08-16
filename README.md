# AvrioGlobalETR - E-commerce React Native App

A complete e-commerce mobile application built with React Native, featuring authentication, product management, shopping cart, and checkout functionality with location input (no external APIs required).

## Features

### Authentication
- **Login Screen**: Simple login form without validation (users can proceed with any text)
- **Forgot Password**: Password reset functionality with email input

### Product Management
- **Home Page**: Displays a static list of sample products in a grid layout
- **Add Product**: Form to add new products with details (name, price, description, category, optional image URL)
- **Product Details**: Detailed view of products with quantity selection
- **Local Storage**: All product data is saved locally using AsyncStorage

### Shopping Experience
- **Shopping Cart**: Add/remove items, update quantities, view total
- **Product Details**: View product information with "Add to Cart" and "Buy Now" options
- **Checkout Process**: Complete checkout with delivery address and location mapping

### Location & Checkout
- **Location Input**: Simple location details input for delivery (no API required)
- **Address Input**: Text input for delivery address
- **Order Confirmation**: Success page with order details and next steps

## Tech Stack

- **React Native**: 0.81.0
- **TypeScript**: For type safety
- **React Navigation**: For navigation between screens

- **AsyncStorage**: For local data persistence
- **React Native Gesture Handler**: For navigation gestures

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd AvrioGlobalETR
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install iOS dependencies** (iOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start the Metro bundler**
   ```bash
   npm start
   ```

5. **Run the app**
   ```bash
   # For Android
   npm run android
   
   # For iOS
   npm run ios
   ```

## Project Structure

```
src/
├── data/
│   └── sampleProducts.ts      # Sample product data
├── navigation/
│   └── AppNavigator.tsx       # Main navigation configuration
├── screens/
│   ├── LoginScreen.tsx        # Login screen
│   ├── ForgotPasswordScreen.tsx # Forgot password screen
│   ├── HomeScreen.tsx         # Product listing screen
│   ├── AddProductScreen.tsx   # Add product form
│   ├── ProductDetailsScreen.tsx # Product details view
│   ├── CartScreen.tsx         # Shopping cart
│   ├── CheckoutScreen.tsx     # Checkout with location input
│   └── OrderConfirmationScreen.tsx # Order confirmation
├── types/
│   └── index.ts              # TypeScript type definitions
└── utils/
    └── storage.ts            # Local storage utilities
```

## Usage

### Authentication
1. Launch the app
2. Enter any email and password in the login screen
3. Tap "Login" to proceed to the main app
4. Use "Forgot Password" to access the password reset screen

### Shopping
1. **Browse Products**: View products on the home screen
2. **Add Products**: Tap "Add Product" to add new items to the catalog
3. **View Details**: Tap on any product to see detailed information
4. **Add to Cart**: Use "Add to Cart" or "Buy Now" buttons
5. **Manage Cart**: View and modify cart items in the Cart tab

### Checkout
1. **Proceed to Checkout**: From cart or product details
2. **Enter Address**: Input delivery address in the text field
3. **View Location**: See the address plotted on the map
4. **Place Order**: Confirm the order to complete the purchase
5. **Order Confirmation**: View order details and confirmation

## Data Persistence

The app uses AsyncStorage to persist:
- **Products**: Product catalog data
- **Cart**: Shopping cart items
- **Orders**: Order history
- **User**: User authentication data

## Google Maps Integration

The checkout screen includes Google Maps for location visualization:
- Address input updates map coordinates
- Map displays delivery location
- Marker shows exact delivery point

## Development Notes

- **No Real Validation**: Login accepts any text input for demo purposes
- **Mock Geocoding**: Address-to-coordinates conversion is simulated
- **Local Storage**: All data is stored locally, no backend required
- **Sample Data**: App comes with sample products pre-loaded

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Android build issues**
   ```bash
   cd android && ./gradlew clean && cd ..
   ```

### Dependencies

Make sure all required dependencies are installed:
- @react-navigation/native
- @react-navigation/stack
- @react-navigation/bottom-tabs
- react-native-screens
- react-native-gesture-handler
- react-native-maps
- @react-native-async-storage/async-storage

## License

This project is for educational and demonstration purposes.
