mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
    accessToken: process.env.MAP_TOKEN,
    container: 'map', // container ID
    style: 'mapbox://styles/mapbox/streets-v12',
    center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 13.5 // starting zoom
    
});


// 1. Add your standard red marker and popup at the listing's coordinates
const marker2 = new mapboxgl.Marker({ color: "red" })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 })
            .setHTML(`<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`)
    )
    .addTo(map);

// 2. Define the pulsing dot custom style image interface
const size = 125;
const pulsingDot = {
    width: size,
    height: size,
    data: new Uint8Array(size * size * 4),

    onAdd: function () {
        const canvas = document.createElement('canvas');
        canvas.width = this.width;
        canvas.height = this.height;
        this.context = canvas.getContext('2d');
    },

    render: function () {
        const duration = 1000;
        const t = (performance.now() % duration) / duration;

        const radius = (size / 2) * 0.3;
        const outerRadius = (size / 2) * 0.7 * t + radius;
        const context = this.context;

        // Draw the outer circle.
        context.clearRect(0, 0, this.width, this.height);
        context.beginPath();
        context.arc(
            this.width / 2,
            this.height / 2,
            outerRadius,
            0,
            Math.PI * 2
        );
        context.fillStyle = `rgba(255, 200, 200, ${1 - t})`;
        context.fill();

        // Draw the inner circle.
        context.beginPath();
        context.arc(
            this.width / 2,
            this.height / 2,
            radius,
            0,
            Math.PI * 2
        );
        context.fillStyle = 'rgba(255, 100, 100, 1)';
        context.strokeStyle = 'white';
        context.lineWidth = 2 + 4 * (1 - t);
        context.fill();
        context.stroke();

        // Update image data from canvas
        this.data = context.getImageData(0, 0, this.width, this.height).data;

        // Continuously repaint the map for a smooth animation
        map.triggerRepaint();

        return true;
    }
};

// 3. Add the pulsing dot image and layer when the map loads
map.on('load', () => {
    map.addImage('pulsing-dot', pulsingDot, { pixelRatio: 2 });

    map.addSource('dot-point', {
        'type': 'geojson',
        'data': {
            'type': 'FeatureCollection',
            'features': [
                {
                    'type': 'Feature',
                    'geometry': {
                        'type': 'Point',
                        'coordinates': listing.geometry.coordinates // Uses your dynamic listing coordinates
                    }
                }
            ]
        }
    });

    map.addLayer({
        'id': 'layer-with-pulsing-dot',
        'type': 'symbol',
        'source': 'dot-point',
        'layout': {
            'icon-image': 'pulsing-dot'
        }
        
    });
});

// 4. Add the animated orbiting marker (marker3)
const marker3 = new mapboxgl.Marker({
    color: '#F84C4C' // Red color for the moving marker
});

function animateMarker(timestamp) {
    // Offset scale factor to keep the orbit tight around your listing coordinates
    // (Adjusting longitude/latitude offsets slightly for a small visual loop)
    const offsetLng = 0.001 * Math.cos(timestamp / 1000);
    const offsetLat = 0.001 * Math.sin(timestamp / 1000);

    // Orbit around the listing's coordinates instead of [0, 0]
    marker3.setLngLat([
        listing.geometry.coordinates[0] + offsetLng,
        listing.geometry.coordinates[1] + offsetLat
    ]);

    marker3.addTo(map);

    requestAnimationFrame(animateMarker);
}

// Start the animation loop
requestAnimationFrame(animateMarker);



//for map styling
const layerList = document.getElementById('menu');
    const inputs = layerList.getElementsByTagName('input');

    for (const input of inputs) {
        input.onclick = (layer) => {
            const layerId = layer.target.id;
            map.setStyle('mapbox://styles/mapbox/' + layerId);
        };
    }

// Creates a new scale control to measure the map
    const scale = new mapboxgl.ScaleControl({
        maxWidth: 120, // the max pixel width of the scale bar to be rendered on the map (default is 100 pixels)
        unit: 'imperial' // The type of measurement displayed, options are: 'imperial', 'metric', 'nautical' (default it metric)
    });

    // Adds the new scale control to the map
    map.addControl(scale);