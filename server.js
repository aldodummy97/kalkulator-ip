// Velastra VPS Server | Created by @farhanalfaizi
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const DB_FILE = path.join(__dirname, 'database.json');

// Inisialisasi Database Lokal (JSON)
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
}

// Endpoint untuk melayani Frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Endpoint Simpan Warna (Pengganti simpanKeSheet)
app.post('/api/save-color', (req, res) => {
    try {
        const { nama, kelas, semester, warna, status } = req.body;
        const db = JSON.parse(fs.readFileSync(DB_FILE));
        
        const newData = {
            timestamp: new Date().toLocaleString('id-ID'),
            nama,
            kelas,
            semester,
            warna,
            status
        };
        
        db.push(newData);
        fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
        
        res.json({ success: true, message: "Kategori warna berhasil disimpan di VPS!" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Velastra IPS Server running on port ${PORT}`);
});