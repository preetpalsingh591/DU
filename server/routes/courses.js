const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET /api/courses
router.get('/', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query(
      'SELECT DISTINCT program_name FROM du_ug_admission_cutoff_2025 ORDER BY program_name ASC',
    );
    client.release();
    
    // Return array of course names
    const courses = result.rows.map((r) => r.program_name).filter(Boolean);
    res.json({ success: true, courses });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;