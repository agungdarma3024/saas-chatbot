// Memanggil semua library yang dibutuhkan
require('dotenv').config();
const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Inisialisasi Express dan AI
const app = express();
app.use(express.json()); // Agar server bisa membaca data berformat JSON

// Mengambil API Key dari file .env
const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY);

// Membuat rute (endpoint) untuk menerima pesan dari pelanggan
app.post('/chat', async (req, res) => {
    try {
        // Menangkap pesan yang dikirim oleh pelanggan
        const pesanPelanggan = req.body.pesan;

        if (!pesanPelanggan) {
            return res.status(400).json({ error: "Pesan tidak boleh kosong" });
        }

        console.log(`Pesan masuk: ${pesanPelanggan}`);

        // Memilih model AI yang akan digunakan (gemini-1.5-flash sangat cepat dan murah)
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        // Memberikan instruksi (Prompt System) agar AI bertindak sebagai CS Toko
        const promptSystem = `Kamu adalah Asisten Customer Service untuk sebuah toko online bernama 'Toko A'. 
        Jawablah pertanyaan pelanggan dengan ramah, singkat, dan profesional. 
        Pertanyaan pelanggan: ${pesanPelanggan}`;

        // Mengirim prompt ke AI dan menunggu jawabannya
        const result = await model.generateContent(promptSystem);
        const balasanAI = result.response.text();

        console.log(`Balasan AI: ${balasanAI}`);

        // Mengirimkan balasan kembali ke pelanggan (nantinya ini akan dikirim ke WhatsApp)
        res.json({ 
            status: "sukses",
            balasan: balasanAI 
        });

    } catch (error) {
        console.error("Terjadi kesalahan:", error);
        res.status(500).json({ error: "Gagal memproses pesan" });
    }
});

// Menyalakan server di port 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server Chatbot berjalan di http://localhost:${PORT}`);
});