import mongoose from 'mongoose'

const OfferSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  image: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  originalPrice: {
    type: String,
    required: true
  },
  price: {
    type: String,
    required: true
  },
  discount: {
    type: String,
    required: true
  },
  badge: {
    type: String,
    enum: ['HOT DEAL', 'POPULAR', 'BEST VALUE', 'NEW', 'LIMITED', 'TRENDING'],
    default: 'NEW'
  },
  validUntil: {
    type: Date
  },
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
})

export default mongoose.models.Offer || mongoose.model('Offer', OfferSchema)
