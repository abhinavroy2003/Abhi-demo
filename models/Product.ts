import mongoose, { Schema } from 'mongoose';

const productSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  image: String,
  category: String,
  stock: Number,
  featured: Boolean
});

export default mongoose.models.Product || mongoose.model('Product', productSchema);
