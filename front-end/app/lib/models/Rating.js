import mongoose from "mongoose";

const RatingSchema = new mongoose.Schema(
  {
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    movieId: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true,
  }
);

RatingSchema.index({ user: 1, movieId: 1 }, { unique: true });

const Rating = mongoose.models.Rating || mongoose.model("Rating", RatingSchema);

export default Rating;