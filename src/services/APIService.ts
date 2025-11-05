// Create API requests using async/await and Promises.
// Implement functions to fetch product data and handle errors using try/catch.
import { APIError } from "../utils/errorHandler";

const BASE_URL = 'https://dummyjson.com'

// Get all products
export async function getAllProducts(limit: number = 30) {
    try {
        const response = await fetch(`${BASE_URL}/products?limit=${limit}`);
        console.log(response);

        if (!response.ok) {
            throw new APIError('Error fetching products.', response.status);
        }

        const data = await response.json();
        return data.products;
    } catch (e) {
        console.error(e);
    }
}