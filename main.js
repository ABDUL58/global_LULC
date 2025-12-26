import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="header">
    <img src="https://i.postimg.cc/dQgn5wHB/ndma-logo.png" alt="NDMA Logo" class="logo">
    <h1 class="title">Global Land Use and Land Cover Dynamics</h1>
    <div style="position: absolute; right: 10px; top: 10%;
    width: 80px; height: 60px; background: white; border-radius: 3px;
    display: flex; justify-content: center; align-items: center;
    color: rgb(3, 129, 3); font-weight: bold; font-size: 30px;">
G-9
</div>
  </div>
  <div class="content">
    <div class="iframe-container">
      <iframe src="https://livingatlas.arcgis.com/landcoverexplorer/#mapCenter=-77.56371%2C54.31619%2C2.21&mode=step&timeExtent=2017%2C2024&year=2024"
              title="Land Cover Explorer"
              allow="geolocation; fullscreen"
              loading="lazy">
      </iframe>
    </div>
  </div>
  <div class="ticker-container">
    <div class="ticker-content">
      <span class="ticker-text">In the current map display, the most recent and most cloud free scenes from the Landsat archive are prioritized and dynamically fused into a single mosaicked image layer. As you explore, the map continues to dynamically fetch and render the best available scenes.</span>
    </div>
  </div>
`
