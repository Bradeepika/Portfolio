// backend/server.js - Complete working version
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://portfolio_user:portfolio123@portfolioCluster.rvh4vym.mongodb.net/portfolio?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI)
.then(() => {
    console.log('✅ Connected to MongoDB Atlas successfully!');
    console.log('📊 Database: portfolio');
})
.catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
});

// Project Schema
const projectSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    technologies: [String],
    imageUrl: { 
        type: String, 
        default: 'https://via.placeholder.com/400x250?text=Project+Image' 
    },
    githubLink: String,
    liveLink: String,
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

const Project = mongoose.model('Project', projectSchema);

// ============ API ROUTES ============

// GET - Fetch all projects
app.get('/api/projects', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Add a new project
app.post('/api/projects', async (req, res) => {
    try {
        const project = new Project(req.body);
        const savedProject = await project.save();
        res.status(201).json(savedProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Remove a project
app.delete('/api/projects/:id', async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Home route
app.get('/', (req, res) => {
    res.send('🚀 Portfolio API is running! Use /api/projects to get data');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});