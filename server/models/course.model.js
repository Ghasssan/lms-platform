const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define a schema for a single piece of content (lesson)
const contentSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  contentType: {
    type: String,
    required: true,
    enum: ['video', 'file', 'link'] // Content can only be one of these types
  },
  url: {
    type: String,
    required: true,
    trim: true
  },
  // For files, you might store the S3 key or public URL.
  // For videos, this could be a YouTube/Vimeo embed URL.
  // For links, it's the destination URL.
}, {
  timestamps: true
});

// Define a schema for a module, which contains multiple lessons
const moduleSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  contents: [contentSchema] // A module has an array of content/lessons
}, {
  timestamps: true
});

// Define the main course schema
const courseSchema = new Schema({
  title: {
    type: String,
    required: [true, 'Course title is required.'],
    trim: true,
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Course description is required.'],
    trim: true
  },
  instructor: {
    type: String,
    default: 'Admin'
  },
  thumbnailUrl: {
    type: String,
    trim: true
  },
  modules: [moduleSchema], // A course has an array of modules
  // To make it enterprise-ready, you would add this:
  // organizationId: {
  //   type: Schema.Types.ObjectId,
  //   ref: 'Organization',
  //   required: true
  // }
}, {
  timestamps: true
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
