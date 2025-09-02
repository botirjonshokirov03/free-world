# Weather World — React Native & Expo Final Project

A cross-platform weather application built with **React Native**, **Expo**, and **Redux**, as a final assignment for the *Mobile Devices Programming Languages* course. This project demonstrates modern mobile development practices, clean architecture, and responsive design using TypeScript.

---

## Student Info

* **Name**: Damirjon Fozilov
* **Student ID**: 42170
* **Course**: Mobile Devices Programming Languages
* **Group**: L

---

## Project Overview

Free World allows users to search for weather updates by city name **or by their current location**. On first launch, the app asks for **geolocation permission** and, if granted, fetches weather data based on the device’s coordinates. It also supports saving multiple favorite locations locally with **AsyncStorage** and Redux integration.

The app provides real-time weather data including temperature, humidity, wind speed, visibility, and forecasts. It uses **WeatherAPI**.

---

## Implemented Requirements (All Covered)

| #  | Requirement                                      | Implemented |
| -- | ------------------------------------------------ | ----------- |
| 1  | App architecture using Redux + Context           | Yes         |
| 2  | Responsive UI with Flexbox and Size Matters      | Yes         |
| 3  | Clean code with ESLint & Prettier                | Yes         |
| 4  | Unit tests with Jest                             | Yes         |
| 5  | Well-documented code and README                  | Yes         |
| 6  | Native features (Geolocation, AsyncStorage)      | Yes         |
| 7  | Async operations with async/await                | Yes         |
| 8  | Navigation using React Navigation                | Yes         |
| 9  | Performance optimized with FlatList              | Yes         |
| 10 | UI/UX with React Native Paper                    | Yes         |
| 11 | State management via Redux + Context API         | Yes         |
| 12 | Error handling for API/network issues            | Yes         |
| 13 | Offline mode with local storage                  | Yes         |
| 14 | Input validation & secure storage                | Yes         |
| 15 | App built and deployed with EAS                  | Yes         |
| 16 | Geolocation prompt & weather results by location | Yes         |

---

## Tech Stack

* **React Native + Expo SDK 53**
* **TypeScript** — for static typing and safe code
* **Redux Toolkit** — for scalable state management
* **React Native Paper** — for consistent UI components
* **React Navigation** — for screen transitions
* **React Native Size Matters** — for responsive layout
* **WeatherAPI** — for real-time weather data
* **AsyncStorage + Expo Location** — for native integration
* **Jest + Testing Library** — for unit testing

---

## Folder Structure Highlights

```
/components         → Reusable UI components
/screens            → App screens (Home, LocationPage, AboutCreator, etc.)
/features           → Redux slices and setup
/constants          → Fonts, dimensions, colors
/types              → TypeScript types
```

---

## Getting Started

### Prerequisites

* Node.js (v16 or higher)
* Expo CLI (`npm install -g expo-cli`)
* Npm
* Git

### Installation

1. Clone the repo:

   ```bash
   git clone repo
   cd FreeWorld
   ```

2. Install dependencies:

   ```bash
   npm install
   ```
   or
      ```bash
   npm install --force
   ```

3. Create a `.env` file in the root and add your WeatherAPI key:

   ```
   WEATHER_API_KEY=your_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run start
   ```

5. Open on device:

   * Scan QR code with Expo Go app
   * Or run on emulator:

     ```bash
     npm run android
     # or
     npm run ios
     ```

6. To build with EAS:

   ```bash
   eas build --platform android
   eas build --platform ios
   ```

---

## Acknowledgements

* **Expo** — for the fast dev workflow
* **Redux** — for efficient state management
* **React Native Paper** — for polished UI
* **WeatherAPI** — for weather data
* **React Native Community** — for open source tools

