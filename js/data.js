// Product Data Structure

const productData = {
    birthdayCakes: {
        id: 'birthday-cakes',
        name: 'Birthday Cakes',
        products: [
            {
                id: 'bc-001',
                name: 'Chocolate Truffle Birthday Cake',
                price: 850,
                weight: '1kg',
                description: 'Rich chocolate layers with truffle cream',
                flavors: ['Chocolate', 'Dark Chocolate', 'White Chocolate'],
                customizable: true,
                image: 'images/products/birthday-cakes/chocolate-truffle.jpg'
            },
            {
                id: 'bc-002',
                name: 'Vanilla Butterscotch Birthday Cake',
                price: 750,
                weight: '1kg',
                description: 'Classic vanilla with butterscotch chips',
                flavors: ['Vanilla', 'Butterscotch'],
                customizable: true,
                image: 'images/products/birthday-cakes/vanilla-butterscotch.jpg'
            },
            {
                id: 'bc-003',
                name: 'Red Velvet Birthday Cake',
                price: 950,
                weight: '1kg',
                description: 'Velvety red cake with cream cheese frosting',
                flavors: ['Red Velvet'],
                customizable: true,
                image: 'images/products/birthday-cakes/red-velvet.jpg'
            },
            {
                id: 'bc-004',
                name: 'Black Forest Birthday Cake',
                price: 900,
                weight: '1kg',
                description: 'Chocolate cake with cherries and cream',
                flavors: ['Chocolate', 'Cherry'],
                customizable: true,
                image: 'images/products/birthday-cakes/black-forest.jpg'
            },
            {
                id: 'bc-005',
                name: 'Pineapple Birthday Cake',
                price: 700,
                weight: '1kg',
                description: 'Fresh pineapple with vanilla sponge',
                flavors: ['Pineapple', 'Vanilla'],
                customizable: true,
                image: 'images/products/birthday-cakes/pineapple.jpg'
            },
            {
                id: 'bc-006',
                name: 'Strawberry Birthday Cake',
                price: 850,
                weight: '1kg',
                description: 'Fresh strawberries with whipped cream',
                flavors: ['Strawberry', 'Vanilla'],
                customizable: true,
                image: 'images/products/birthday-cakes/strawberry.jpg'
            },
            {
                id: 'bc-007',
                name: 'Mango Birthday Cake',
                price: 800,
                weight: '1kg',
                description: 'Seasonal mango with vanilla cream',
                flavors: ['Mango', 'Vanilla'],
                customizable: true,
                image: 'images/products/birthday-cakes/mango.jpg'
            },
            {
                id: 'bc-008',
                name: 'Rainbow Birthday Cake',
                price: 1100,
                weight: '1kg',
                description: 'Colorful layers with vanilla buttercream',
                flavors: ['Vanilla', 'Mixed Fruit'],
                customizable: true,
                image: 'images/products/birthday-cakes/rainbow.jpg'
            }
        ]
    },

    regularCakes: {
        id: 'regular-cakes',
        name: 'Regular Cakes',
        products: [
            {
                id: 'rc-001',
                name: 'Classic Chocolate Cake',
                price: 650,
                weight: '500g',
                description: 'Rich chocolate cake for any occasion',
                flavors: ['Chocolate'],
                customizable: false,
                image: 'images/products/regular-cakes/chocolate.jpg'
            },
            {
                id: 'rc-002',
                name: 'Vanilla Sponge Cake',
                price: 550,
                weight: '500g',
                description: 'Light and fluffy vanilla sponge',
                flavors: ['Vanilla'],
                customizable: false,
                image: 'images/products/regular-cakes/vanilla.jpg'
            },
            {
                id: 'rc-003',
                name: 'Fruit Cake',
                price: 700,
                weight: '500g',
                description: 'Mixed fruits with rich cake base',
                flavors: ['Mixed Fruit'],
                customizable: false,
                image: 'images/products/regular-cakes/fruit.jpg'
            },
            {
                id: 'rc-004',
                name: 'Coffee Walnut Cake',
                price: 750,
                weight: '500g',
                description: 'Coffee-flavored with crunchy walnuts',
                flavors: ['Coffee'],
                customizable: false,
                image: 'images/products/regular-cakes/coffee-walnut.jpg'
            },
            {
                id: 'rc-005',
                name: 'Lemon Cake',
                price: 600,
                weight: '500g',
                description: 'Tangy lemon with sweet glaze',
                flavors: ['Lemon'],
                customizable: false,
                image: 'images/products/regular-cakes/lemon.jpg'
            },
            {
                id: 'rc-006',
                name: 'Carrot Cake',
                price: 700,
                weight: '500g',
                description: 'Moist carrot cake with cream cheese',
                flavors: ['Carrot'],
                customizable: false,
                image: 'images/products/regular-cakes/carrot.jpg'
            },
            {
                id: 'rc-007',
                name: 'Marble Cake',
                price: 650,
                weight: '500g',
                description: 'Chocolate and vanilla swirl',
                flavors: ['Chocolate', 'Vanilla'],
                customizable: false,
                image: 'images/products/regular-cakes/marble.jpg'
            },
            {
                id: 'rc-008',
                name: 'Coconut Cake',
                price: 680,
                weight: '500g',
                description: 'Fresh coconut with vanilla base',
                flavors: ['Coconut'],
                customizable: false,
                image: 'images/products/regular-cakes/coconut.jpg'
            }
        ]
    },

    pastries: {
        id: 'pastries',
        name: 'Pastries',
        products: [
            {
                id: 'p-001',
                name: 'Chocolate Éclair',
                price: 80,
                weight: 'piece',
                description: 'Choux pastry with chocolate cream',
                flavors: ['Chocolate'],
                customizable: false,
                image: 'images/products/pastries/eclair.jpg'
            },
            {
                id: 'p-002',
                name: 'Vanilla Puff',
                price: 60,
                weight: 'piece',
                description: 'Crispy puff with vanilla custard',
                flavors: ['Vanilla'],
                customizable: false,
                image: 'images/products/pastries/vanilla-puff.jpg'
            },
            {
                id: 'p-003',
                name: 'Fruit Tart',
                price: 120,
                weight: 'piece',
                description: 'Fresh fruits on pastry cream',
                flavors: ['Mixed Fruit'],
                customizable: false,
                image: 'images/products/pastries/fruit-tart.jpg'
            },
            {
                id: 'p-004',
                name: 'Chocolate Croissant',
                price: 90,
                weight: 'piece',
                description: 'Buttery croissant with chocolate',
                flavors: ['Chocolate'],
                customizable: false,
                image: 'images/products/pastries/croissant.jpg'
            },
            {
                id: 'p-005',
                name: 'Danish Pastry',
                price: 100,
                weight: 'piece',
                description: 'Flaky pastry with fruit filling',
                flavors: ['Mixed Fruit'],
                customizable: false,
                image: 'images/products/pastries/danish.jpg'
            },
            {
                id: 'p-006',
                name: 'Cream Horn',
                price: 70,
                weight: 'piece',
                description: 'Cone-shaped pastry with cream',
                flavors: ['Vanilla'],
                customizable: false,
                image: 'images/products/pastries/cream-horn.jpg'
            },
            {
                id: 'p-007',
                name: 'Apple Turnover',
                price: 85,
                weight: 'piece',
                description: 'Puff pastry with apple filling',
                flavors: ['Apple'],
                customizable: false,
                image: 'images/products/pastries/apple-turnover.jpg'
            },
            {
                id: 'p-008',
                name: 'Cheese Pastry',
                price: 95,
                weight: 'piece',
                description: 'Savory pastry with cheese filling',
                flavors: ['Cheese'],
                customizable: false,
                image: 'images/products/pastries/cheese.jpg'
            }
        ]
    },

    cookies: {
        id: 'cookies',
        name: 'Cookies & Biscuits',
        products: [
            {
                id: 'ck-001',
                name: 'Chocolate Chip Cookies',
                price: 180,
                weight: '250g',
                description: 'Classic cookies with chocolate chips',
                flavors: ['Chocolate'],
                customizable: false,
                image: 'images/products/cookies/choco-chip.jpg'
            },
            {
                id: 'ck-002',
                name: 'Butter Cookies',
                price: 150,
                weight: '250g',
                description: 'Melt-in-mouth butter cookies',
                flavors: ['Butter'],
                customizable: false,
                image: 'images/products/cookies/butter.jpg'
            },
            {
                id: 'ck-003',
                name: 'Oatmeal Raisin Cookies',
                price: 160,
                weight: '250g',
                description: 'Healthy oats with sweet raisins',
                flavors: ['Oatmeal'],
                customizable: false,
                image: 'images/products/cookies/oatmeal.jpg'
            },
            {
                id: 'ck-004',
                name: 'Almond Biscotti',
                price: 200,
                weight: '250g',
                description: 'Crunchy Italian biscuits with almonds',
                flavors: ['Almond'],
                customizable: false,
                image: 'images/products/cookies/biscotti.jpg'
            },
            {
                id: 'ck-005',
                name: 'Coconut Macaroons',
                price: 190,
                weight: '250g',
                description: 'Sweet coconut cookies',
                flavors: ['Coconut'],
                customizable: false,
                image: 'images/products/cookies/macaroons.jpg'
            },
            {
                id: 'ck-006',
                name: 'Ginger Snaps',
                price: 140,
                weight: '250g',
                description: 'Spicy ginger cookies',
                flavors: ['Ginger'],
                customizable: false,
                image: 'images/products/cookies/ginger.jpg'
            },
            {
                id: 'ck-007',
                name: 'Shortbread Cookies',
                price: 170,
                weight: '250g',
                description: 'Classic Scottish shortbread',
                flavors: ['Butter'],
                customizable: false,
                image: 'images/products/cookies/shortbread.jpg'
            },
            {
                id: 'ck-008',
                name: 'Peanut Butter Cookies',
                price: 180,
                weight: '250g',
                description: 'Rich peanut butter cookies',
                flavors: ['Peanut Butter'],
                customizable: false,
                image: 'images/products/cookies/peanut-butter.jpg'
            }
        ]
    }
};

// Helper function to get all products
function getAllProducts() {
    const allProducts = [];
    Object.values(productData).forEach(category => {
        category.products.forEach(product => {
            allProducts.push({
                ...product,
                category: category.name,
                categoryId: category.id
            });
        });
    });
    return allProducts;
}

// Helper function to get product by ID
function getProductById(productId) {
    const allProducts = getAllProducts();
    return allProducts.find(product => product.id === productId);
}

// Helper function to get products by category
function getProductsByCategory(categoryId) {
    return productData[categoryId] ? productData[categoryId].products : [];
}
