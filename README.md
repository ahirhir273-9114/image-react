# Image Gallery Application

A simple and interactive image gallery carousel built with React. This application allows users to browse through a collection of images with intuitive navigation controls.

## Features

- **Image Carousel**: Display images one at a time with smooth navigation
- **Navigation Controls**: Back and Next buttons to browse through the image collection
- **Responsive Design**: Clean and user-friendly interface
- **React Hooks**: Uses React's `useState` hook for state management

## Project Structure

```
image/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js           # Main application component
│   ├── App.css          # App styling
│   ├── Image.js         # Image gallery component
│   ├── Image.css        # Image gallery styling
│   ├── index.js         # React entry point
│   ├── index.css        # Global styles
│   ├── App.test.js      # App component tests
│   ├── setupTests.js    # Test configuration
│   └── reportWebVitals.js
├── package.json         # Project dependencies and scripts
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd image
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Available Scripts

### `npm start`
Runs the app in development mode.
- Open [http://localhost:3000](http://localhost:3000) to view it in the browser
- The page will reload when you make changes
- You may also see any lint errors in the console

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder.
- It correctly bundles React in production mode and optimizes the build for the best performance
- The build is minified and the filenames include the hashes

### `npm run eject`
**Note: this is a one-way operation. Once you eject, you can't go back!**

## How to Use

1. Start the application:
   ```bash
   npm start
   ```
2. The image gallery will load with the first image
3. Click the **"Back"** button to view the previous image
4. Click the **"Next"** button to view the next image
5. Navigation is bounded - you cannot go before the first image or after the last image

## Technologies Used

- **React** (v19.2.0) - UI library
- **React DOM** (v19.2.0) - DOM rendering
- **React Scripts** (5.0.1) - Build and configuration tool
- **Testing Library** - Testing utilities
- **Web Vitals** - Performance monitoring

## Dependencies

### Core Dependencies
- `react` - React library
- `react-dom` - React DOM library
- `react-scripts` - Build scripts and configuration

### Testing Dependencies
- `@testing-library/react` - React component testing utilities
- `@testing-library/jest-dom` - Jest DOM matchers
- `@testing-library/dom` - DOM testing utilities
- `@testing-library/user-event` - User interaction simulation
- `web-vitals` - Web performance metrics

## Browser Support

The app supports the following browsers:
- Production: >0.2% market share, excluding dead browsers and Opera Mini
- Development: Latest versions of Chrome, Firefox, and Safari

## Project Configuration

- **ESLint**: Configured to extend `react-app` and `react-app/jest`
- **CSS Modules**: Component-level styling with CSS files

## Future Enhancements

Potential improvements for the project:
- Add image descriptions or titles
- Implement image preloading for better performance
- Add keyboard navigation support (arrow keys)
- Implement image zoom functionality
- Add slideshow auto-play feature
- Add image filtering or categorization
- Transition animations between images

## License

This project is private and for personal use.

## Contact

For questions or feedback about this project, please feel free to reach out.
