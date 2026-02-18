import mongoose, { Schema } from 'mongoose';

const addressSchema = new Schema({
  label: String,
  line1: String,
  city: String,
  zip: String,
  country: String
});

const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
  addresses: [addressSchema]
});

export default mongoose.models.User || mongoose.model('User', userSchema);
