// Import the product classes, tax calculator, and API service.
// Create instances of Product by fetching product data from the API.
// Use asynchronous functions to fetch product data and display it.
// Demonstrate error handling and OOP principles in action.

import { Product } from "./models/Product";
import { getAllProducts } from "./services/APIService";

async function init() {
    try {
        console.log("Fetching product data...");
        const productData = await getAllProducts(10);

        if (!productData) {
            throw new Error("No products to fetch.")
        }

        const products = productData.map(
            (product: any) => new Product(product.id, product.title, product.description, product.category, product.price, product.discountPercentage)
        );

        products.forEach((product: Product) => {
            console.log(product.displayDetails());
            console.log(`Discounted + taxed price: $${product.getPriceWithDiscount().toFixed(2)}`);
            console.log('-----------');
        });
    } catch (error) {
        console.error("Something went wrong: ", error);
    }
}

init();