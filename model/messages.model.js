const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters']
    },
    status: {
      type: String,
      enum: ['unread', 'read'],
      default: 'unread'
    }
  },
  { timestamps: true }
)

module.exports = mongoose.model('Message', messageSchema)