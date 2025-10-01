// Datei: server.js
const express = require('express');
const app = express();
app.use(express.json());

const cors = require('cors');
app.use(cors());

const { v4: uuidv4} = require('uuid')

let marker = [
  {id: uuidv4(), lng: 11.557777048248, lat: 48.14062621628901},
  {id: uuidv4(), lng: 11.531769726188543, lat: 48.13866997157544}
];


app.get('/marker', (req, res) => {
  res.json(marker);
});

app.post('/marker', (req, res) => {
  const newMarker = req.body.position;
  if (newMarker && typeof newMarker.lng === 'number' && typeof newMarker.lat === 'number') {
    const markerWithId = { id : uuidv4(), ...newMarker};
    marker.push(markerWithId);
    res.json({ success: true, marker });
    console.log('Marker gesetzt:', marker);
  } else {
    res.status(400).json({ success: false, message: 'Ungültige Position' });
  }
});

app.delete('/marker', (req, res) => {
  const id = req.query.id;
  const index = marker.findIndex(m => m.id === id);
  if (index !== -1) {
    marker.splice(index, 1);
    res.json({ success: true, marker });
  } else {
    res.status(404).json({ success: false, message: 'Marker nicht gefunden' });
  }
  console.log('Marker gelöscht:', marker);
});

app.listen(3000, () => console.log('API läuft auf Port 3000'));