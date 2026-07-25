// Enums as frozen arrays (plain JS, no TypeScript)
export const CATEGORIES = Object.freeze(['Phones', 'Laptops', 'Audio', 'Wearables', 'Accessories', 'Gaming'])
export const STATUSES   = Object.freeze(['Pending', 'On Process', 'Shipped', 'Delivered', 'Cancelled', 'Returned'])
export const PAYMENT    = Object.freeze(['Paid', 'Pending', 'Refunded'])
export const PRIORITY   = Object.freeze(['Normal', 'Express'])
export const COURIERS   = Object.freeze(['FedEx', 'UPS', 'DHL', 'USPS', 'OnTrac'])

/**
 * Order record shape (JSDoc for IDE support):
 * @typedef {Object} Order
 * @property {string} id           - Unique id (uid)
 * @property {string} sku          - e.g. "PHN-1042"
 * @property {string} productName
 * @property {string} category     - one of CATEGORIES
 * @property {string} status       - one of STATUSES
 * @property {number} price        - USD, two decimal cents (e.g. 1299.00)
 * @property {number} quantity     - units ordered
 * @property {number} stock        - current stock of this product
 * @property {number} orderTotal   - price * quantity (denormalized)
 * @property {string} customer     - customer full name
 * @property {string} orderDate    - ISO date string (YYYY-MM-DD)
 * @property {string} paymentStatus - one of PAYMENT
 * @property {string} courier      - one of COURIERS
 * @property {string} tracking     - tracking number string
 * @property {string} priority     - one of PRIORITY
 */
