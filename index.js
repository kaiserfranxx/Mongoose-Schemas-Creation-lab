const mongoose = require('mongoose');
const connectDB = require('./db');

connectDB();

const dimensionSchema = new mongoose.Schema({
    width: Number,
    height: Number,
    depth: Number,
    unit: {
        type: String,
        default: 'cm'
    }
});

const productSchema = new mongoose.Schema({
    name: { type: String, required: true},
    price: { type: Number, required: true, min: 0 },
    category: { type: String, default: 'General' },
    description: String,
    createdAt: { type: Date, default: Date.now },
    isAvailable: { type: Boolean, default: true },
    dimensions: dimensionSchema
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

const createProduct = async () => {
    try {
        const product = new Product({
            name: 'HP Victus 15 f4-a56ba',
            price: 61000,
            description: 'A high-performance gaming laptop',
            dimensions: {
                width: 30,
                height: 20,
                depth: 2
            }
        });
        await product.save();
        console.log('Product saved successfully:', product);
    }catch (error) {
        console.error(error);
    }
};
createProduct();