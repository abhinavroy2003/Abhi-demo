import mongoose, { Schema } from 'mongoose';

const orderSchema = new Schema({
  userId: String,
  items: [{ productId: String, quantity: Number }],
  status: { type: String, enum: ['Pending', 'Shipped', 'Delivered'], default: 'Pending' },
  subtotal: Number,
  tax: Number,
  shipping: Number,
  discount: Number,
  total: Number,
  paymentMethod: { type: String, enum: ['Stripe', 'PayPal', 'COD'] }
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model('Order', orderSchema);
