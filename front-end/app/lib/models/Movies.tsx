import mongoose, { Schema, Document, models } from 'mongoose';

export interface IMovie extends Document {
  title: string;
  overview?: string;
  poster_path?: String;
  release_date?: string;
}

// const movieSchema: Schema = new Schema<IMovie>({
//   title: { type: String, required: true },
//   release_date: { type: String, required: true },
//   image_url: { type: String },
//   overview: { type: String, required: false },
//   genre: { type: String, required: false },
//   realisateur_name: { type: String, required: false },
// });

// const MovieModel: Model<IMovie> = mongoose.models.Movie;

// export default MovieModel;



const movieSchema = new Schema<IMovie>({
  id: { type: Number, required: true, unique: true },
  title: String,
  overview: String,
  // genre: String,
  poster_path: String,
  // realisateur_name: String,
  release_date: String,
});

const Movie = models.Movie || mongoose.model<IMovie>("Movie", movieSchema);
export default Movie;