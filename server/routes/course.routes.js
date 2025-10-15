const express = require('express');
const router = express.Router();
const Course = require('../models/course.model');

// Middleware to protect routes (a simplified example)
const isAdmin = (req, res, next) => {
  // In a real app, you would verify a JWT and check the user's role
  const { role } = req.user; // Assuming user info is attached to the request
  if (role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Admin privileges required.' });
  }
};


/**
 * @route   POST /api/courses
 * @desc    Create a new course
 * @access  Private (Admin)
 */
// router.post('/', isAdmin, async (req, res) => {
// For this example, we'll remove the auth middleware to keep it simple.
router.post('/', async (req, res) => {
  try {
    const { title, description, modules } = req.body;

    // Basic validation
    if (!title || !description) {
      return res.status(400).json({ message: 'Please provide a title and description.' });
    }

    // Check if a course with the same title already exists
    const existingCourse = await Course.findOne({ title });
    if (existingCourse) {
      return res.status(400).json({ message: 'A course with this title already exists.' });
    }

    const newCourse = new Course({
      title,
      description,
      modules // Modules and their content will come from the request body
    });

    const savedCourse = await newCourse.save();
    res.status(201).json(savedCourse);

  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({ message: 'Server error while creating course.' });
  }
});


/**
 * @route   GET /api/courses
 * @desc    Get all courses
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        const courses = await Course.find().select('-modules'); // Exclude bulky module data
        res.status(200).json(courses);
    } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ message: 'Server error while fetching courses.' });
    }
});


module.exports = router;
