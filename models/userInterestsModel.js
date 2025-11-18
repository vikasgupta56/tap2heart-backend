import mongoose from "mongoose";

const userInterestsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    required: [true, 'User ID is required'],
    unique: true
  },
  selectedInterests: [{
    type: String,
    trim: true,
    enum: [
      'astrology', 'poetry', 'nature', 'coffee', 'coding', 'music',
      'reading', 'yoga', 'sports', 'pets', 'board-games', 'fashion',
      'fitness', 'dancing', 'movies', 'stand-up-comedy', 'acting',
      'science', 'rock-climbing'
    ]
  }],
  customInterests: [{
    type: String,
    trim: true,
    maxlength: [30, 'Interest name cannot exceed 30 characters']
  }]
}, { timestamps: true });

export default mongoose.model('userInterests', userInterestsSchema);