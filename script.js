function createPriceCalculator(discountPercent) {
    return function (price, quantity) {
        if (price < 0 || quantity < 0) {
            return null;
        
        }
        if (quantity === 0) {
            return 0;
        }
        const total = price * quantity;
        return total - (total * discountPercent / 100);
    };
}

const regularPrice = createPriceCalculator(0);
const discountedPrice = createPriceCalculator(10);

console.log(regularPrice(80, 3)); // Output: 200
console.log(discountedPrice(80, 3)); // Output: 180
console.log(regularPrice(80, 3)); // Output: 200


    
