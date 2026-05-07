import {model, models, Schema} from "mongoose";

const ProductSchema = new Schema({
  name: String,
  currency: String,
  price: Number,
  imageAlt: String,
  imageSrc: String,
});

const Product = models?.Product || model('Product', ProductSchema);

export default Product;