const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from landing page directories
app.use('/lp-amity', express.static(path.join(__dirname, 'lp-amity')));
app.use('/lp-lpu', express.static(path.join(__dirname, 'lp-lpu')));
app.use('/api', express.static(path.join(__dirname, 'api')));
app.use(express.static(path.join(__dirname, 'public')));

// Serve landing pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/lp-amity', (req, res) => {
    res.sendFile(path.join(__dirname, 'lp-amity', 'index.html'));
});

app.get('/lp-lpu', (req, res) => {
    res.sendFile(path.join(__dirname, 'lp-lpu', 'index.html'));
});

// API: Course-wise fees for Amity University
app.get('/api/amity/fees', (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'api', 'fees-amity.json'), 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: 'Failed to load fees data' });
    }
});

// API: Course-wise fees for LPU
app.get('/api/lpu/fees', (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'api', 'fees-lpu.json'), 'utf8');
        res.json(JSON.parse(data));
    } catch (error) {
        res.status(500).json({ error: 'Failed to load fees data' });
    }
});

// API: Simple JSON response
app.get('/api/simple', (req, res) => {
    res.json({
        message: "Welcome to KolegeApply API",
        status: "active",
        version: "1.0.0"
    });
});

// API: Nested JSON response
app.get('/api/nested', (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'api', 'programs.json'), 'utf8');
        const programs = JSON.parse(data);
        programs.metadata.lastUpdated = new Date().toISOString();
        res.json(programs);
    } catch (error) {
        res.status(500).json({ error: 'Failed to load programs data' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    const baseUrl = `http://localhost:${PORT}`;
    console.log('\n========================================');
    console.log('🚀 Server is running!');
    console.log('========================================\n');
    console.log('📍 Pages:');
    console.log(`   • Home Page:            ${baseUrl}/`);
    console.log(`   • Amity University:      ${baseUrl}/lp-amity`);
    console.log(`   • Lovely Professional:   ${baseUrl}/lp-lpu\n`);
    console.log('🔗 API Endpoints:');
    console.log(`   • Amity Fees:          ${baseUrl}/api/amity/fees`);
    console.log(`   • LPU Fees:            ${baseUrl}/api/lpu/fees`);
    console.log(`   • Simple JSON:         ${baseUrl}/api/simple`);
    console.log(`   • Nested JSON:         ${baseUrl}/api/nested`);
    console.log(`   • Health Check:        ${baseUrl}/api/health\n`);
    console.log('========================================\n');
});

