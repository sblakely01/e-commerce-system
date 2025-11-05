// Create a calculateTax() function to handle tax calculations for products.
// This function should return the dollar amount that a product is taxed at. For example, if a product costs 
// 100 and is taxed at 10, the function should return $10.
// Note that the product data returned from the API does not include a taxPercentage field like it includes a discountPercentage field. Apply a default standard tax rate of 4.75% to each product; however, products with a category of “groceries” should only be taxed at 3%.
// throw custom error for math

export default function calculateTax(price: number, category: string): number {
    let taxRate = (category === "groceries") ? .03 : .0475;
    let taxAmount = price * taxRate;
    return taxAmount;
}