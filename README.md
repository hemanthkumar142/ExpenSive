# Ethereal Estate - Web Application

A luxury real estate property management web application with user authentication and property browsing features.

## Features

- **User Authentication**
  - Login with email and password
  - Sign up for new accounts
  - Password recovery
  - Google OAuth integration (template)

- **Property Browsing**
  - View property details
  - Image gallery with thumbnails
  - Property specifications (bedrooms, bathrooms, price)
  - Amenities list
  - Contact agent functionality

- **Responsive Design**
  - Mobile-friendly interface
  - Smooth animations and transitions
  - Modern UI/UX

## File Structure

```
esthereal/
├── index.html                 # Login page
├── property.html              # Property details page
├── signup.html                # Sign up page
├── forgot-password.html        # Password recovery page
├── package.json               # Project configuration
├── README.md                  # This file
│
├── styles/
│   ├── auth.css              # Authentication pages styling
│   └── property.css          # Property pages styling
│
├── scripts/
│   ├── auth.js               # Authentication logic
│   └── property.js           # Property page logic
│
├── assets/                   # Images and resources
│   ├── logo.png              # Application logo
│   ├── base44-logo.png       # Base44 branding
│   └── property-placeholder.jpg  # Property images
│
└── public/                   # Static public files
```

## Getting Started

### Prerequisites
- A modern web browser
- Python 3 (for running local server) or Node.js

### Installation

1. Navigate to the project directory:
```bash
cd esthereal
```

2. Start a local development server:

**Using Python:**
```bash
python -m http.server 8000
```

**Using Node.js (with http-server):**
```bash
npx http-server
```

3. Open your browser and visit:
```
http://localhost:8000
```

## Pages

### Login Page (index.html)
- Email/password login form
- Google OAuth sign-in option
- Links to sign up and password recovery
- Redirect functionality (from_url parameter)

### Sign Up Page (signup.html)
- User registration form
- Email validation
- Password confirmation
- Google OAuth sign-up option

### Forgot Password Page (forgot-password.html)
- Email-based password recovery
- User-friendly form

### Property Page (property.html)
- Displays property details
- Image gallery with thumbnails
- Property specifications
- Amenities listing
- Contact agent button
- Navigation menu

## Features

### Authentication System
- Client-side form validation
- LocalStorage-based session management
- Email format validation
- Password strength checking

### Property Management
- Dynamic property loading
- Multiple property templates (canyon, beachfront, penthouse)
- URL parameter support for routing
- Redirect after login functionality

### User Experience
- Smooth animations and transitions
- Responsive layout for all screen sizes
- Clean and modern design
- Accessible form inputs

## Usage

### Login
1. Enter your email and password
2. Click "Sign in" or use "Continue with Google"
3. You'll be redirected to the property page

### View Properties
1. Navigate to the property page
2. Browse property details
3. Click on gallery thumbnails to view different images
4. Click "Contact Agent" to inquire

### Sign Up
1. Click "Need an account? Sign up" on the login page
2. Fill in your details
3. Confirm your password
4. Click "Sign Up"

## Customization

### Colors
Edit the CSS variables in `styles/auth.css` and `styles/property.css`:
```css
:root {
    --primary-color: #2c3e50;
    --accent-color: #e74c3c;
    --text-color: #333;
    --light-gray: #f5f5f5;
    --border-color: #ddd;
}
```

### Properties
Add more properties to the `properties` object in `scripts/property.js`

### Styling
Modify CSS files in the `styles/` directory

## Adding Real Backend

To add a real backend:

1. Create API endpoints for:
   - User authentication (`/api/auth/login`, `/api/auth/signup`)
   - Property data (`/api/properties`)
   - User profile (`/api/user/profile`)

2. Update JavaScript files to make fetch requests to your API

3. Replace localStorage with proper session management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Notes

- Images in the `assets/` folder should be added manually
- Update the property data in `scripts/property.js` with real information
- Implement actual backend APIs for production use
- Add Google OAuth credentials for actual Google sign-in functionality
