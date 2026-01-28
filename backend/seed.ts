import { PrismaClient } from '@prisma/client';
import { Role } from './src/common/enums';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding database...');

    // Create an Admin
    const admin = await prisma.user.upsert({
        where: { email: 'admin@gfood.com' },
        update: {},
        create: {
            email: 'admin@gfood.com',
            password: 'password123', // In a real app, hash this
            name: 'Global Admin',
            role: Role.ADMIN,
        },
    });

    // Create a Restaurant Owner
    const owner = await prisma.user.upsert({
        where: { email: 'owner@pizza.com' },
        update: {},
        create: {
            email: 'owner@pizza.com',
            password: 'password123',
            name: 'Mario Rossi',
            role: Role.RESTAURANT_OWNER,
        },
    });

    // Create a Driver
    await prisma.user.upsert({
        where: { email: 'driver@gfood.com' },
        update: {},
        create: {
            email: 'driver@gfood.com',
            password: 'password123',
            name: 'Alex Swift',
            role: Role.DRIVER,
        },
    });

    // Create a Restaurant
    const restaurant = await prisma.restaurant.create({
        data: {
            name: 'Pizza Palace',
            address: '123 Italian St',
            ownerId: owner.id,
            category: 'Italian',
            deliveryTime: '20-30',
            deliveryFee: 2.50,
            rating: 4.8,
            reviews: 124,
            imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
            products: {
                create: [
                    { name: 'Margherita', price: 12.5, description: 'Classic tomato and mozzarella' },
                    { name: 'Pepperoni', price: 15.0, description: 'Spicy pepperoni with cheese' },
                ],
            },
        },
    });

    // Create more Restaurants for variety
    const moreRestaurants = [
        {
            name: 'Burger King',
            address: '456 Fast Lane',
            category: 'Burgers',
            deliveryTime: '15-25',
            deliveryFee: 1.99,
            rating: 4.5,
            reviews: 856,
            imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80',
            products: [
                { name: 'Whopper', price: 8.5, description: 'Flame-grilled beef burger' },
            ],
        },
        {
            name: 'Sushi Heaven',
            address: '789 Sakura Lane',
            category: 'Japanese',
            deliveryTime: '30-45',
            deliveryFee: 3.50,
            rating: 4.9,
            reviews: 432,
            imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
            products: [
                { name: 'Salmon Nigiri', price: 18.0, description: 'Fresh salmon on vinegared rice' },
                { name: 'California Roll', price: 12.00, description: 'Crab, avocado, and cucumber' },
                { name: 'Miso Soup', price: 5.50, description: 'Traditional Japanese soup' },
            ],
        },
        {
            name: 'Taco Bell',
            address: '321 Fiesta Way',
            category: 'Mexican',
            deliveryTime: '10-20',
            deliveryFee: 0.99,
            rating: 4.2,
            reviews: 1250,
            imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80',
            products: [
                { name: 'Beef Taco', price: 3.50, description: 'Crunchy corn shell with seasoned beef' },
                { name: 'Burrito Supreme', price: 7.50, description: 'Large tortilla with beef and beans' },
                { name: 'Nachos BellGrande', price: 6.00, description: 'Chips with cheese and beef' },
            ],
        },
        {
            name: 'Thai Terrace',
            address: '555 Lotus Grove',
            category: 'Thai',
            deliveryTime: '25-40',
            deliveryFee: 2.99,
            rating: 4.7,
            reviews: 215,
            imageUrl: 'https://images.unsplash.com/photo-1559311648-d46f4d8593d9?w=800&q=80',
            products: [
                { name: 'Pad Thai', price: 14.50, description: 'Stir-fried rice noodles' },
                { name: 'Green Curry', price: 16.00, description: 'Spicy curry with coconut milk' },
                { name: 'Mango Sticky Rice', price: 8.00, description: 'Fresh mango with glutinous rice' },
            ],
        },
        {
            name: 'Sweet Delights',
            address: '777 Sugar St',
            category: 'Desserts',
            deliveryTime: '20-35',
            deliveryFee: 1.50,
            rating: 4.9,
            reviews: 567,
            imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80',
            products: [
                { name: 'Chocolate Lava Cake', price: 9.50, description: 'Warm cake with melting center' },
                { name: 'Gelato Scoop', price: 4.50, description: 'Artisan Italian ice cream' },
                { name: 'Strawberry Cheesecake', price: 8.50, description: 'Classic NY style cheesecake' },
            ],
        },
    ];

    for (const resData of moreRestaurants) {
        const { products, ...restaurantInfo } = resData;
        await prisma.restaurant.create({
            data: {
                ...restaurantInfo,
                ownerId: owner.id,
                products: {
                    create: products,
                },
            },
        });
    }

    console.log('Seeding completed!');
    console.log({ admin, restaurant });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
