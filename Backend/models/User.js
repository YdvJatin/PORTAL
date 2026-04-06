import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'candidate' | 'employer';
  profile: {
    bio?: string;
    skills?: string[];
    experience?: string;
    resume?: string;
    profilePicture?: string;
    company?: string;
    location?: string;
  };
  createdAt: Date;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['candidate', 'employer'], required: true },
  profile: {
    bio: String,
    skills: [String],
    experience: String,
    resume: String, // file path
    profilePicture: String, // file path
    company: String, // for employers
    location: String,
  },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IUser>('User', userSchema);