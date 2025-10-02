const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// POST /api/leads
router.post('/', async (req, res) => {
  try {
    const {
      name,
      phoneNumber,
      cuetScore,
      gender,
      category,
      preferredCourse,
      dreamCollege,
    } = req.body;

    // Basic validation
    if (
      !name ||
      !phoneNumber ||
      cuetScore === undefined ||
      !gender ||
      !category ||
      !preferredCourse
    ) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }

    const client = await pool.connect();
    await client.query(
      `INSERT INTO leads
      (name, phone_number, cuet_score, gender, category, preferred_course, dream_college)
      VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [
        name,
        phoneNumber,
        cuetScore,
        gender,
        category,
        preferredCourse,
        dreamCollege || null,
      ],
    );
    client.release();
    
    res.json({ success: true });
  } catch (err) {
    console.error('Leads insertion error:', err);
    res.status(500).json({
      success: false,
      error: 'DB Error',
      details: err.message
    });
  }
});

module.exports = router;