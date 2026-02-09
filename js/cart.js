// Shopping Cart Management

const Cart = {
    items: [],

    // Initialize cart from localStorage
    init() {
        this.load();
        this.updateCartBadge();
    },

    // Load cart from localStorage
    load() {
        const saved = localStorage.getItem('miaMoreCart');
        this.items = saved ? JSON.parse(saved) : [];
    },

    // Save cart to localStorage
    save() {
        localStorage.setItem('miaMoreCart', JSON.stringify(this.items));
        this.updateCartBadge();
    },

    // Add item to cart
    add(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity
            });
        }

        this.save();
        this.showNotification(`${product.name} added to cart!`);
    },

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);

        if (item) {
            if (quantity <= 0) {
                this.remove(productId);
            } else {
                item.quantity = quantity;
                this.save();
            }
        }
    },

    // Remove item from cart
    remove(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
    },

    // Clear entire cart
    clear() {
        this.items = [];
        this.save();
    },

    // Get cart total
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);
    },

    // Get item count
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    },

    // Update cart badge in navigation
    updateCartBadge() {
        const badge = document.querySelector('.cart-badge');
        if (badge) {
            const count = this.getItemCount();
            badge.textContent = count;
            badge.style.display = count > 0 ? 'block' : 'none';
        }
    },

    // Show notification
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.textContent = message;
        notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background-color: var(--color-success);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      z-index: var(--z-tooltip);
      animation: slideInRight 0.3s ease-out;
    `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
};

// Initialize cart when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Cart.init());
} else {
    Cart.init();
}
