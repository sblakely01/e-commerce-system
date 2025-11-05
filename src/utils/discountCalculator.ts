// Create a calculateDiscount() function to handle discount calculations for products.
// This function should return the dollar amount that a product is discounted by. For example, if a product costs $100 and has a 10% discount, the function should return $10.
// throw custom error for math

export default function calculateDiscount(price: number, discount: number): number {
    let discountedAmount = price * (discount * .01);
    if (discountedAmount > 0 && discountedAmount <= price) {
        return discountedAmount;
    }
    return 0;
}