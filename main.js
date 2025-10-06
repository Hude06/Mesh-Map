window.addEventListener("DOMContentLoaded", async () => {
    function createPin(lat, lon,name) {
        const popup = new maplibregl.Popup({offset: 25}).setText(
            name + " : " + lat + ", " + lon
        );

        let marker = new maplibregl.Marker()
            .setLngLat([lon, lat])
            .addTo(map)
            .setPopup(popup);// sets a popup on this marker

    }
    // 1️⃣ Initialize the map
  const map = new maplibregl.Map({
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [-123.10, 44.03],
    zoom: 10,
    container: 'map',
  })
    // 3️⃣ Fetch your API data
    let endpoint = "https://map.w0z.is";
        console.log("try")
        let res = await fetch(endpoint + "/api/map");
        let data = await res.json(); // ✅ await the JSON
        console.log("try2")

        console.log(data);
        for (let i = 0; i < data.length; i++) {
            let node = data[i];
            console.log(node)
            if (node.latitude && node.longitude && node.type === "meshcore") {
                console.log(node.latitude, node.longitude)
                createPin(node.latitude, node.longitude,node.name);
            }
        }

});
