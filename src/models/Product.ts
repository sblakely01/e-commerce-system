// Define a Product class that includes the appropriate properties based on data provided in the API response.
// Include methods displayDetails() and getPriceWithDiscount(), and implement them appropriately based on the provided data.
import calculateDiscount from "../utils/discountCalculator";
import calculateTax from "../utils/taxCalculator";

export class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    adjustedPrice: number;

    constructor(id: number, title: string, description: string, category: string, price: number, discountPercentage: number) {
        this.id = id;
        this.title = title;
        this.description = description;
        this. category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.adjustedPrice = this.getPriceWithDiscount();
    }

    displayDetails(): string {
        return `${this.title} costs $${this.price} and is described as ${this.description} in the ${this.category} category.`
    }

    getPriceWithDiscount(): number {
            // use imported discountCalculator and taxCalculator and calculate total cost of product
            const discount = calculateDiscount(this.price, this.discountPercentage);
            const taxed = calculateTax(this.price - discount, this.category);
            return this.price - discount + taxed;
        }
}






// interface Product {
//     id: number;
//     title: string;
//     description: string;
//     category: string;
//     price: number;
//     discountPercentage: number;
// }

// export function displayDetails(productId: number) {
//     // display details of product on the page
// }

// export function getPriceWithDiscount(productId: number) {
//     // use imported discountCalculator and taxCalculator and calculate total cost of product
//     let discount = calculateDiscount()
// }