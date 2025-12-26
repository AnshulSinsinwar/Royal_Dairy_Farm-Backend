const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { 
        type: String, 
        required: true, 
        enum: ['ghee', 'dairy', 'livestock'] 
    },
    price: { type: Number }, // For Ghee
    weight: { type: String }, // e.g., '1kg', '500ml'
    description: { type: String, required: true },
    images: [{ type: String }],
    stock: { type: Number, default: 0 },
    isDeliverable: { type: Boolean, default: false },
    breedInfo: {
        age: String,
        milkYield: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
