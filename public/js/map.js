
mapboxgl.accessToken = mapToken;    

const map = new mapboxgl.Map({
    container: 'map', 
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [15.621282,77.273777],
    zoom: 9
});
