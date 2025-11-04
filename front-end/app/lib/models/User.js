import { mongoose, Schema } from "mongoose";
import bcrypt from 'bcryptjs';

const UserSchema = new Schema(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, },
    password: { type: String, required: true, trim: true },
    role: {
      type: String,
      enum: ['user', 'admin'], 
      default: 'user',
    },
    favoris: [
      {
        type: Number
      }
    ],
    commentaires: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'Comment',
      }
    ],
  },
  {
    timestamps: true,
  }
);

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

UserSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export default User;
