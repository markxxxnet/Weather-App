# 🌤️ Interactive Weather Dashboard

A modern, responsive weather application that provides real-time weather data and 5-day forecasts. It features an interactive map that allows users to fetch weather details by simply clicking on a location.



## 🚀 Features

* **Real-time Search:** Get current weather conditions for any city worldwide.
* **Interactive Map:** Integrated with **Leaflet.js**. Click anywhere on the map to automatically fetch weather data for those coordinates.
* **5-Day Forecast:** Displays a daily snapshot of upcoming weather conditions.
* **Smart Themes:** * **Day/Night Modes:** Manually toggle between light and dark themes.
    * **Auto-Mode:** Automatically switches themes based on the local time of the searched city.
* **Dynamic Map Tiles:** Map styling changes automatically to match your selected theme (Light vs. Dark tiles).

---

## 🛠️ Technologies Used

* **HTML5 & CSS3:** Modern layout using Flexbox and Glassmorphism effects.
* **JavaScript (ES6+):** For DOM manipulation and asynchronous API handling.
* **Leaflet.js:** An open-source JavaScript library for interactive maps.
* **OpenWeatherMap API:** To retrieve professional-grade weather and forecast data.

---

## 📋 Prerequisites

Before running the project, ensure you have an API key from [OpenWeatherMap](https://openweathermap.org/api).
1.  Sign up for a free account.
2.  Generate an API key.
3.  The key is already included in your `script.js`, but you can replace the `API_KEY` variable if you wish to use your own.

---

## ⚙️ How to Run the Project

Follow these steps to get the project running locally in **VS Code**:

### 1. Clone or Extract
Ensure you have the following three files in the same folder:
* `index.html`
* `style.css`
* `script.js`

### 2. Launch with Live Server (Recommended)
The best way to run this is using the **Live Server** extension in VS Code:
1.  Open VS Code.
2.  Go to the **Extensions** view (click the square icon on the left or press `Ctrl+Shift+X`).
3.  Search for **"Live Server"** and install it (by Ritwick Dey).
4.  Right-click on `index.html` in your file explorer and select **"Open with Live Server"**.

### 3. Alternative Method
Simply double-click the `index.html` file in your computer's file explorer to open it in your default web browser.

---

## 📖 How to Use
1.  **By Search:** Type a city name (e.g., "London" or "Manila") into the search bar and click **Search**.
2.  **By Map:** Scroll and zoom through the map. Click on any landmass or city to drop a pin and instantly see the weather for that specific spot.
3.  **Change Theme:** Use the dropdown menu to select "Day", "Night", or "Auto".

---

## 📁 Project Structure
```text
.
├── index.html   # Main UI structure and API links
├── style.css    # Custom styling and Glassmorphism effects
├── script.js   # Map logic, API fetching, and theme switching
└── README.md    # Documentation