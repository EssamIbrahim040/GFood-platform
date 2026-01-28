# GFood Dashboard & Order Management System - Test Guide

## System Overview

This document provides comprehensive testing instructions for the GFood platform with three fully functional dashboards: Restaurant, Admin, and Customer.

---

## Setup Requirements

### Backend Migration
First, run the Prisma migration to update the database schema with new fields:

```bash
cd backend
npx prisma migrate dev --name add_product_and_order_fields
# or
npx prisma db push
```

This adds:
- **Product fields**: `category`, `ingredients`, `preparationTime`, `createdAt`
- **Order fields**: `preparationTime`, `estimatedDeliveryTime`, `customerLocation`, `isConfirmed`, `confirmedAt`, `updatedAt`

### Start Services
```bash
# Backend (Terminal 1)
cd backend
npm run start:dev

# Frontend (Terminal 2)
cd frontend
npm run dev
```

---

## Test Workflow

### Phase 1: Restaurant Account Creation & Product Management

#### Step 1.1: Create Restaurant Account
1. Go to `http://localhost:5173/register`
2. Select **Restaurant Owner** role
3. Fill in credentials:
   - Name: "The Grill House"
   - Email: "restaurant@test.com"
   - Password: "Test123456"
4. Click **Register**
5. **Expected Result**: Redirected to `/restaurant-dashboard`

#### Step 1.2: Verify Restaurant Dashboard
1. Check sidebar displays restaurant name
2. Verify stats section shows "0" active items
3. Confirm "Add New Item" button is visible

#### Step 1.3: Add Menu Items
1. Click **"Add New Item"** button
2. Add 3 items with details:

**Item 1: Grilled Steak Burger**
- Name: `Grilled Steak Burger`
- Price: `14.99`
- Category: `Burgers`
- Description: `Premium beef patty with lettuce, tomato, and special sauce`
- Ingredients: `Beef, Bread, Lettuce, Tomato, Sauce, Cheese`
- Preparation Time: `15`
- Image URL: `https://via.placeholder.com/400x300?text=Steak+Burger`

**Item 2: Crispy Chicken Salad**
- Name: `Crispy Chicken Salad`
- Price: `12.99`
- Category: `Salads`
- Description: `Fresh greens with crispy chicken and house dressing`
- Ingredients: `Chicken, Lettuce, Tomato, Cucumber, Dressing`
- Preparation Time: `10`
- Image URL: `https://via.placeholder.com/400x300?text=Salad`

**Item 3: Classic Margherita Pizza**
- Name: `Classic Margherita Pizza`
- Price: `13.99`
- Category: `Pizzas`
- Description: `Traditional pizza with fresh mozzarella and basil`
- Ingredients: `Dough, Mozzarella, Tomato, Basil, Olive Oil`
- Preparation Time: `20`
- Image URL: `https://via.placeholder.com/400x300?text=Pizza`

3. **Expected Results**:
   - Each item appears in the Menu Items table
   - Stats update: "Active Items" shows `3`
   - All fields (name, price, category, prep time) display correctly

---

### Phase 2: Admin Dashboard & Price Management

#### Step 2.1: Create Admin Account
1. Go to `http://localhost:5173/register`
2. Select **Admin** role
3. Fill in credentials:
   - Name: "Admin User"
   - Email: "admin@test.com"
   - Password: "Admin123456"
4. Click **Register**
5. **Expected Result**: Redirected to `/admin-dashboard`

#### Step 2.2: Verify Admin Dashboard
1. Check that all 3 menu items appear in "All Menu Items" table
2. Verify columns show:
   - Item Name
   - Restaurant Name (should be "The Grill House")
   - Category
   - Price (original prices from restaurant)
   - Prep Time

3. Confirm stats show:
   - Menu Items: `3`

#### Step 2.3: Modify Product Prices
1. Click **Edit** (pencil icon) on the first item "Grilled Steak Burger"
2. Change price from `14.99` to `16.99`
3. Click **checkmark** to save
4. **Expected Result**: Price updates in the table
5. Repeat for second item:
   - "Crispy Chicken Salad": change from `12.99` to `13.99`
6. **Expected Result**: All price changes persist in the table

---

### Phase 3: Customer Account & Order Creation

#### Step 3.1: Create Customer Account
1. Go to `http://localhost:5173/register`
2. Select **Customer** role
3. Fill in credentials:
   - Name: "John Doe"
   - Email: "customer@test.com"
   - Password: "Customer123456"
4. Click **Register**
5. **Expected Result**: Redirected to `/customer-dashboard`
6. **Expected Message**: "No Active Orders - You don't have any active orders"

#### Step 3.2: Verify Customer Dashboard
1. Check navigation shows "Place New Order" button
2. Verify "Active Orders" tab shows no orders
3. Verify "Completed Orders" tab shows no orders

#### Step 3.3: Browse and Select Restaurant
1. Click **"Place New Order"** button or navigate to `/restaurants`
2. **Expected Result**: See "The Grill House" restaurant card
3. Click on restaurant to open details page

#### Step 3.4: Add Items to Cart
1. **Current View**: Restaurant menu items displayed
2. Add to cart:
   - 2x Grilled Steak Burger (updated price: $16.99 each)
   - 1x Crispy Chicken Salad (updated price: $13.99)
   - 1x Classic Margherita Pizza (original price: $13.99)
3. **Expected Results**:
   - Cart sidebar updates
   - Subtotal: $61.96 (calculated correctly with updated prices)
   - Delivery Fee: $5.00
   - Grand Total: $66.96
   - Cart count displays: "4 items"

#### Step 3.5: Enter Delivery Location
1. Click **"Checkout"** button
2. Modal appears asking for delivery address
3. Enter address:
   ```
   456 Oak Ave, Suite 200, New York, NY 10002
   ```
4. Click **"Place Order"**
5. **Expected Result**: Success message "Order Confirmed!"
6. **Redirect**: Automatically goes to `/order-tracking/{orderId}`

#### Step 3.6: Verify Order Confirmation Message
Order Tracking page should display:
- **Green confirmation banner**: "Order Confirmed! Your order has been approved by the restaurant and is being prepared."
- **Order Details**:
  - Order #[ID]
  - Restaurant: "The Grill House"
  - Status: "ACCEPTED" (because it was confirmed)
  - Total: $66.96

#### Step 3.7: Verify Timing Information
- **Preparation Time**: 20 minutes (maximum from all items)
- **Estimated Delivery**: 50 minutes (prep time + 30 min delivery)
- **Delivery By**: Current time + 50 minutes
- **Delivery Address**: "456 Oak Ave, Suite 200, New York, NY 10002"

#### Step 3.8: Verify Order Items
Order Items section shows:
- 2x Grilled Steak Burger ($33.98)
- 1x Crispy Chicken Salad ($13.99)
- 1x Classic Margherita Pizza ($13.99)
- Subtotal: $61.96
- Delivery Fee: $5.00
- **Total: $66.96**

---

## Expected Behaviors Summary

### ✅ Restaurant Dashboard
- [x] Displays restaurant name
- [x] Shows real-time product count
- [x] Add new menu items with all fields
- [x] Display items in table format
- [x] Delete items from menu
- [x] All data persists in database

### ✅ Admin Dashboard
- [x] Display all products across all restaurants
- [x] Show restaurant owner name with each product
- [x] Edit product prices
- [x] Price changes apply immediately
- [x] Display correct menu item count in stats

### ✅ Customer Dashboard
- [x] Show active and completed orders
- [x] Display order status
- [x] Show preparation and delivery times
- [x] Display delivery address
- [x] Show confirmation message for approved orders

### ✅ Customer Ordering Flow
- [x] Browse restaurants
- [x] View menu items with updated prices
- [x] Add/remove items from cart
- [x] Calculate totals with delivery fee
- [x] Enter delivery location
- [x] Place order (creates in PENDING status)
- [x] Automatic order confirmation (updates to ACCEPTED)
- [x] Receive success confirmation message

### ✅ Order Tracking
- [x] Show order details with all items
- [x] Display preparation time
- [x] Calculate estimated delivery time
- [x] Show delivery address
- [x] Display status timeline
- [x] Auto-update order status (polls every 5 seconds)

---

## Database Verification

To verify data was properly saved, you can check the SQLite database:

```bash
cd backend
npx prisma studio
```

Then navigate to the relevant tables to confirm:
- **Restaurant**: "The Grill House" exists
- **Product**: All 3 items with correct details and updated prices
- **Order**: Order record with ACCEPTED status, location, prep time, delivery time

---

## Common Issues & Solutions

### Issue: Items don't appear in Admin Dashboard
**Solution**: Make sure restaurant was created first, then products were added to it.

### Issue: Price changes don't persist
**Solution**: Ensure you click the checkmark button after editing the price.

### Issue: Cart total is incorrect
**Solution**: Clear browser cache and reload. Prices should reflect admin updates.

### Issue: Order won't place
**Solution**: 
- Ensure customer is logged in
- Provide delivery address
- Check browser console for error messages

---

## Additional Notes

- Preparation times are the maximum time from all items in the order
- Estimated delivery is preparation time + 30 minutes
- Orders automatically confirm when placed (transitioned from PENDING to ACCEPTED)
- Admin can only modify prices, not delete or edit other product details
- Restaurant owner can only manage their own menu items

---

## Verification Checklist

- [ ] Restaurant account created successfully
- [ ] Restaurant redirected to dashboard
- [ ] 3 products added with correct details
- [ ] Admin account created
- [ ] Admin can see all 3 products with restaurant name
- [ ] Admin successfully updated 2 product prices
- [ ] Customer account created
- [ ] Customer redirected to dashboard
- [ ] Customer can browse restaurants
- [ ] Cart reflects updated prices
- [ ] Order placed successfully
- [ ] Confirmation message displayed
- [ ] Order tracking page shows all details
- [ ] Preparation time displays (20 min)
- [ ] Estimated delivery time displays (50 min)
- [ ] Delivery address shows correctly
- [ ] All order items listed with correct prices
- [ ] Grand total matches calculations ($66.96)
