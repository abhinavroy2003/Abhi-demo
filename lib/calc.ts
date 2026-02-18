export const calculateTax = (subtotal: number) => Number((subtotal * 0.08).toFixed(2));
export const calculateShipping = (subtotal: number) => (subtotal > 50 ? 0 : 6.99);
export const calculateDiscount = (subtotal: number, percent = 0) => Number((subtotal * (percent / 100)).toFixed(2));
