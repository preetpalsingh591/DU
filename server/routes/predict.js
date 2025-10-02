const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// Helper: Normalize for string matching
function normalizeStr(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function predictColleges(
  cuetScore,
  gender,
  category,
  preferredCourse,
  dreamCollege,
  useMockData = false,
) {
  let data;
  try {
    const client = await pool.connect();
    const result = await client.query(
      'SELECT * FROM du_ug_admission_cutoff_2025',
    );
    data = result.rows;
    client.release();
  } catch (error) {
    console.error('Database query error:', error);
    data = [];
  }

  const categoryColumns = {
    UR: 'ur',
    OBC: 'obc',
    SC: 'sc',
    ST: 'st',
    EWS: 'ews',
    PwBD: 'pwbd',
  };
  const cutoffColumn = categoryColumns[category] || 'ur';

  const normCourse = normalizeStr(preferredCourse);
  const normDream = normalizeStr(dreamCollege);

  // Guarantee college_name and program_name fields
  const records = data
    .map((row) => ({
      ...row,
      college_name: row.college_name || row['COLLEGE NAME'] || '',
      program_name: row.program_name || row['PROGRAM NAME'] || '',
      norm_college: normalizeStr(row.college_name || row['COLLEGE NAME']),
      norm_program: normalizeStr(row.program_name || row['PROGRAM NAME']),
      required_score: parseFloat(row[cutoffColumn]),
    }))
    .filter((row) => !isNaN(row.required_score));

  let results = [];

  if (normDream && normCourse) {
    const dreamQualified = records.filter(
      (r) =>
        r.norm_college === normDream &&
        r.norm_program === normCourse &&
        r.required_score <= cuetScore,
    );
    if (dreamQualified.length)
      results.push({
        priority: 'Dream College - Qualified',
        colleges: dreamQualified.map((c) => ({
          college_name: c.college_name,
          program_name: c.program_name,
          required_score: c.required_score,
        })),
      });

    const dreamReach = records.filter(
      (r) =>
        r.norm_college === normDream &&
        r.norm_program === normCourse &&
        r.required_score > cuetScore,
    );
    if (dreamReach.length)
      results.push({
        priority: 'Dream College - Reach',
        colleges: dreamReach.map((c) => ({
          college_name: c.college_name,
          program_name: c.program_name,
          required_score: c.required_score,
        })),
      });
  }

  if (normCourse) {
    const courseQualified = records.filter(
      (r) =>
        r.norm_program === normCourse &&
        (!normDream || r.norm_college !== normDream) &&
        r.required_score <= cuetScore,
    );
    if (courseQualified.length)
      results.push({
        priority: 'Preferred Course - Qualified',
        colleges: courseQualified.map((c) => ({
          college_name: c.college_name,
          program_name: c.program_name,
          required_score: c.required_score,
        })),
      });

    const courseReach = records.filter(
      (r) =>
        r.norm_program === normCourse &&
        (!normDream || r.norm_college !== normDream) &&
        r.required_score > cuetScore,
    );
    if (courseReach.length)
      results.push({
        priority: 'Preferred Course - Reach',
        colleges: courseReach.map((c) => ({
          college_name: c.college_name,
          program_name: c.program_name,
          required_score: c.required_score,
        })),
      });
  }

  const fallbackQualified = records.filter(
    (r) =>
      (!normDream || r.norm_college !== normDream) &&
      (!normCourse || r.norm_program !== normCourse) &&
      r.required_score <= cuetScore,
  );
  if (fallbackQualified.length)
    results.push({
      priority: 'Other Qualified Colleges',
      colleges: fallbackQualified.map((c) => ({
        college_name: c.college_name,
        program_name: c.program_name,
        required_score: c.required_score,
      })),
    });

  return results;
}

// POST /api/predict
router.post('/', async (req, res) => {
  try {
    const { cuetScore, gender, category, preferredCourse, dreamCollege } = req.body;

    if (
      cuetScore === undefined ||
      gender === undefined ||
      category === undefined ||
      !preferredCourse
    ) {
      return res.status(400).json({
        error: 'Missing or invalid fields'
      });
    }

    if (isNaN(Number(cuetScore)) || cuetScore < 0 || cuetScore > 1250) {
      return res.status(400).json({
        error: 'CUET score must be between 0 and 1250'
      });
    }

    const predictions = await predictColleges(
      Number(cuetScore),
      gender,
      category,
      preferredCourse,
      dreamCollege,
    );

    res.json({
      success: true,
      predictions,
      studentInfo: {
        cuetScore: Number(cuetScore),
        gender,
        category,
        preferredCourse,
        dreamCollege,
      },
    });
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({
      error: 'Internal server error',
      details: error.message
    });
  }
});

module.exports = router;