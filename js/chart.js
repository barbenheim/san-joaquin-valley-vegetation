let svg;
let idKey; // Declare idKey in a scope accessible to all functions
let currentData; // Store current data for resizing purposes

const tooltip = d3.select("body").append("div").attr("class", "tooltip"); // Indicates which css file to use for the tooltip

// Helper function to get color based on type for both map and chart
function getChartColor(type) {
  switch (type) {
    case 'Grassland': return '#F7E5D2'; // Light Beige
    case 'Saltbush':  return '#EBAF26'; // Orange/Brown
    case 'Wetlands':  return '#8DD9F2'; // Light Blue
    case 'Riparian':  return '#7A674B'; // Dark Brown
    case 'Valley oak': return '#BDA077'; // Brown
    case 'Water':      return '#30A5DB'; // Blue
    case 'Irrigated':  return '#299434'; // Green
    case 'Urban':      return '#F24447'; // Red
    default:           return '#413e3e'; // Gray for unknown
  }
}

// Here we will reference our CSV variable names.
function initChart(data) {

  currentData = data; // Store the current data for later use in resizing

  const container = document.getElementById("chart");
  const width = container.clientWidth;
  const height = container.clientHeight || 300; // Fallback height if container has no height
  const margin = {top: 20, right: 10, bottom: 20, left: 10}; // Add padding

  svg = d3.select("#chart")
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("preserveAspectRatio", "xMidYMid meet") // Makes the SVG responsive
    .style("height", "100%") // Set height to 100% of container
    .style("width", "100%"); // Set width to 100% of container

  const x = d3.scaleBand()
    .domain(data.map(d => d[idKey]))
    .range([0, width])
    .padding(0.1);

  const y = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.AREA)])
    .range([height - margin.bottom, margin.top]);

  svg.selectAll("rect")
    .data(data)
    .enter()
    .append("rect")
    .attr("x", d => x(d[idKey]))
    .attr("y", d => {
      // Calculate the y position and ensure a minimum height for very small values
      const rawHeight = (height - margin.bottom) - y(+d.AREA);
      if (rawHeight < 4) {
        return height - margin.bottom - 4; // Position for minimum height
      }
      return y(+d.AREA); // Normal position for larger values
    })
    .attr("width", x.bandwidth())
    .attr("height", d => {
      const bestHeight = (height - margin.bottom) - y(+d.AREA);
      return Math.max(bestHeight, 4); // Ensure minimum height of 4px for very small values
    })
    .attr("fill", d => getChartColor(d[idKey]))
    .on("mouseover", (event, d) => {
      highlightChart(d[idKey]);
      highlightMap(d[idKey]); // link to map

      const areaFormatted = d.AREA ? d.AREA.toLocaleString() : "0"; // Format the AREA value with commas

      // TOOLTIP LOGIC
      tooltip.style("opacity", 1)
      .html(`<strong>Type:</strong> ${d[idKey]}<br><strong>Area:</strong> ${areaFormatted} <strong>sq. meters</strong>`);
    })
    .on("mousemove", (event) => {
      // Positions the tooltip next to the cursor
      tooltip.style("left", (event.pageX + 10) + "px")
      .style("top", (event.pageY - 20) + "px");
     })
    .on("mouseout", () => {
      resetChart();
      resetMap();
      tooltip.style("opacity", 0); // Hides tooltip
    });
}

// Highlight chart bars
function highlightChart(type) {
  svg.selectAll("rect")
    .attr("opacity", d => d[idKey] === type ? 1 : 0.3)
    .attr("stroke", d => d[idKey] === type ? "black" : "none")
    .attr("stroke-width", d => d[idKey] === type ? "2px" : "0");
}

// Update chart with new data and force idKey to change
function updateChart(newData, key) {
    // Clear existing SVG elements
    idKey = key; // Explicitly set idKey to the key layer year we passed in
    d3.select("#chart").html("");
    initChart(newData); 
}

// Reset chart
function resetChart() {
  if (svg) {
    svg.selectAll("rect")
    .attr("opacity", 1);
  }
}

window.addEventListener("resize", () => {
  if (currentData) {
    d3.select("#chart").html("");
    initChart(currentData);
  }
});