const mongoose = require('mongoose');
const { Schema } = mongoose;

const quoteSchema = new Schema({
  text: { type: String, required: true },
  author: { type: String, default: 'Unknown' },
  // SQL (created_by) -> Mongoose (ref)
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Likes aur Favorites ke liye alag table ki zaroorat nahi
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  favoritedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

module.exports = mongoose.model('Quote', quoteSchema);