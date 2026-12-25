const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true
    },
    desc: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true
    },
    link: {
      type: String,
      trim: true,
      match: [/^https?:\/\/.+/, 'Link must start with http:// or https://']
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Project', projectSchema)