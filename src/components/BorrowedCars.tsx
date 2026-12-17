import "./BorrowedCars.css";

// Map measurements use the boundary polygon and curved road centerlines in createMap().
// Timings are from the December 2026 car comparison, visibility tests and mobile-memory.md.
export default function BorrowedCars() {
  return (
    <section className="engineering" aria-labelledby="world-title">
      <div className="world">
        <figure>
          <img
            src="/art/wrenmere.svg"
            alt="Wrenmere’s street network with the lake circuit highlighted in orange"
            loading="lazy"
          />
          <figcaption>Lake circuit · 7.46 km</figcaption>
        </figure>
        <div>
          <h2 id="world-title">A town at street level</h2>
          <p>
            One lap around the lake takes you along 7.46 km of winding shoreline
            roads. Turn off the circuit and there’s another 32 km of streets to
            explore.
          </p>
          <dl>
            <div>
              <dt>Map area, including water</dt>
              <dd>9.15 km²</dd>
            </div>
            <div>
              <dt>Road network</dt>
              <dd>39.5 km</dd>
            </div>
            <div>
              <dt>Connected road segments</dt>
              <dd>195</dd>
            </div>
            <div>
              <dt>Residential yard layouts</dt>
              <dd>1,384</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="lap">
        <div>
          <h2>How much does a car cost to render?</h2>
          <p>
            I ran two cars through the same lap at Redstart Raceway. The
            fastback had 60 times as many triangles as the race car, yet it
            added only half a millisecond per frame. The rest of the scene
            accounted for 2.3 to 2.6 million triangles.
          </p>
        </div>
        <div>
          <table>
            <caption>Full-lap rendering benchmark</caption>
            <thead>
              <tr>
                <th scope="col">Car</th>
                <th scope="col">Triangles</th>
                <th scope="col">Frame time</th>
                <th scope="col">FPS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Fastback</th>
                <td>~72,000</td>
                <td>9.0 ms</td>
                <td>111</td>
              </tr>
              <tr>
                <th scope="row">Race car</th>
                <td>~1,200</td>
                <td>8.5 ms</td>
                <td>117</td>
              </tr>
            </tbody>
          </table>
          <small>Apple M5 · High quality · 1440 × 900 at 2× · Uncapped</small>
          <small>
            The camera followed a fixed route in identical daylight. This test
            excluded driving physics and tire smoke. Live gameplay varies by
            device and scene.
          </small>
        </div>
      </div>
      <h2>Keeping the frame rate up</h2>
      <div className="techniques">
        <div>
          <h3>Skip hidden geometry</h3>
          <p>
            I split the terrain into 512 m blocks so the renderer can skip whole
            sections outside the camera’s view. A nearby wall can also hide a
            tree or parked car while its shadow stays visible.
          </p>
          <p>
            In development tests, these changes cut triangles per frame by
            21–30%. The extra visibility checks cost time too, so driving FPS
            rose by a more modest 2–4%.
          </p>
        </div>
        <div>
          <h3>Draw detail up close</h3>
          <p>
            From across the lake, the shape of a roof matters more than the trim
            around a window. I grouped house shells into 960 m regions and split
            facade details into smaller 320 m tiles.
          </p>
          <p>
            When the nearest edge of a detail tile is over 650 m away, the
            renderer drops those details and keeps the skyline intact.
          </p>
        </div>
        <div>
          <h3>Free mobile memory</h3>
          <p>
            An iPhone crash led me to duplicate copies of geometry and textures.
            On phones, the game now releases static arrays and canvases after
            uploading them to the GPU. It also uses smaller shadow and minimap
            textures.
          </p>
          <p>
            In a 90-second drive in macOS WebKit simulating a phone, memory use
            fell from 2,097 MB to 1,285 MB and held steady.
          </p>
        </div>
      </div>
      <a
        className="text-link"
        href="https://borrowedcars.hallai.me/?perf"
        target="_blank"
        rel="noreferrer"
      >
        Play with the performance overlay ↗
      </a>
    </section>
  );
}
