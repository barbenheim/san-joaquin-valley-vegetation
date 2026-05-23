# Tracking 70 Years of Vegetation Shifts in the San Joaquin Valley (1885–1945)

I built this web app as a foundational piece of my master's thesis. The goal is pretty straightforward: let people interactively explore how different plant communities and land uses changed across the valley floor over a seven-decade window. Connecting the interactive map container directly to dynamic charts means you can watch the historical environmental metrics shift in real time as you navigate around.

---

## Core Features
* **Interactive Map**: Built directly on top of a topographic basemap to bring out the region's natural landforms.
* **Timeline Toggling**: Switch back and forth between the 1885 and 1945 data layers to see structural changes over time.
* **Live Charting**: A sidebar bar chart recalculates and updates vegetation acreage numbers on the fly as you use the map.
* **Mobile-Ready Layout**: Swaps out desktop mouse-hover events for touch-friendly tap controls on phone screens.
* **PWA Setup**: Service worker integration handles asset caching for faster loading times.

---

## Running the App Locally

Since the map runs entirely on static files (just basic HTML, CSS, and JavaScript), you don't have to install databases or spin up a complicated backend server environment to review it.

* **What to use**: Open the folder using **VS Code** with the popular **Live Server** extension turned on.

### Step-by-Step Setup

1. **Open the Project Folder**  
   Unzip the files and open the main `Chapter10` directory inside your VS Code workspace.

2. **Start the Local Web Server**  
   * Right-click on your `index.html` file inside the VS Code explorer panel.
   * Click **"Open with Live Server"**.

3. **View the Application**  
   Your browser should open the map interface automatically. If it doesn't pop up right away, open a tab and head to:  
   `http://127.0.0.1:5500/index.html`

---

## Project Structure

```text
├── index.html            # Main HTML structure and UI layout
├── README.md             # This setup guide
├── manifest.json         # PWA configuration settings
├── css/
│   └── style.css         # Layout styling and mobile media queries
├── js/
│   ├── main.js           # App initializer script
│   ├── map.js            # Leaflet configuration, bounds, and GIS layer controls
│   ├── chart.js          # Logic to calculate acreage and render the bar chart
│   └── sw.js             # Service worker managing offline asset caching
└── data/
    ├── SJV_1885.geojson  # 1885 valley vegetation vector polygons
    ├── SJV_1945.geojson  # 1945 valley vegetation vector polygons
    ├── boundaries.geojson# GIS boundary shape for the main study region
    ├── .boundaries.geojson
    ├── SJV1885Table.csv  # Supplementary historical data tables
    ├── SJV1945Table.csv  # Supplementary mid-century data tables
    ├── data.csv
    ├── schema.ini
    └── SJV1945Table.csv.xml
```