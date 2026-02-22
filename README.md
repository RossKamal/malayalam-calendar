# Malayalam Calendar 📅

A beautiful, interactive Malayalam (Kollavarsham) Calendar application built with **React**, **Vite**, and **Capacitor**. This app provides a modern interface for viewing Malayalam dates, Nakshatras, and other astrological details.

## ✨ Features

- **Interactive Calendar**: Seamlessly browse through months and years.
- **Malayalam Date Details**: View Kollavarsham dates alongside Gregorian dates.
- **Nakshatra & Thithi**: Accurate display of daily Nakshatras.
- **Modern UI**: Sleek, responsive design with smooth animations and glassmorphism effects.
- **Cross-Platform**: Built to run as a web app or as a native Android application using Capacitor.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)
- [Android Studio](https://developer.android.com/studio) (for Android development)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/RossKamal/malayalam-calendar.git
   cd malayalam-calendar
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

### Building for Android

1. Build the web app:
   ```bash
   npm run build
   ```

2. Sync with Capacitor:
   ```bash
   npx cap sync android
   ```

3. Open in Android Studio or build via CLI:
   ```bash
   npx cap open android
   ```

## 🛠 Tech Stack

- **Frontend**: React, Vite
- **Styling**: Vanilla CSS (Modern CSS properties)
- **Mobile Bridge**: Capacitor
- **Date Logic**: Custom Malayalam calendar algorithms

## 📄 License

This project is licensed under the MIT License.
