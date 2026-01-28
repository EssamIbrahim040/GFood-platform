# GFood System Implementation Details

## Architecture Overview

### Database Schema Updates

#### Product Model
```prisma
model Product {
  id               Int     @id @default(autoincrement())
  restaurantId     Int
  categoryId       Int?
  name             String
  description      String?
  price            Float
  imageUrl         String?
  category         String?
  ingredients      String?
  preparationTime  Int?
  createdAt        DateTime @default(now())
  
  restaurant Restaurant @relation(fields: [restaurantId], references: [id])
  categoryRel   Category?  @relation(fields: [categoryId], references: [id])
  orderItems OrderItem[]
}
```

**New Fields**:
- `category`: String category name (e.g., "Burgers", "Salads")
- `ingredients`: Comma-separated ingredient list
- `preparationTime`: Time in minutes to prepare item
- `createdAt`: Timestamp for sorting

#### Order Model
```prisma
model Order {
  id                      Int
  customerId              Int
  restaurantId            Int
  driverId                Int?
  status                  String      @default("PENDING")
  totalAmount             Float
  deliveryFee             Float
  preparationTime         Int?
  estimatedDeliveryTime   Int?
  customerLocation        String?
  isConfirmed             Boolean     @default(false)
  confirmedAt             DateTime?
  createdAt               DateTime    @default(now())
  updatedAt               DateTime    @updatedAt
  
  customer User        @relation("CustomerOrders", fields: [customerId], references: [id])
  restaurant Restaurant @relation(fields: [restaurantId], references: [id])
  driver User?         @relation("DriverOrders", fields: [driverId], references: [id])
  items OrderItem[]
}
```

**New Fields**:
- `preparationTime`: Calculated as max prep time from all items
- `estimatedDeliveryTime`: Preparation time + 30 minutes
- `customerLocation`: Street address for delivery
- `isConfirmed`: Boolean flag, set to true when order is confirmed
- `confirmedAt`: Timestamp when order was confirmed
- `updatedAt`: Updated timestamp for tracking

---

## Backend API Changes

### Product Endpoints

#### GET `/products`
Returns all products with restaurant info
```typescript
// Response
{
  id: number,
  name: string,
  description?: string,
  price: number,
  imageUrl?: string,
  category?: string,
  ingredients?: string,
  preparationTime?: number,
  restaurantId: number,
  restaurant: {
    id: number,
    name: string,
    ownerId: number
  }
}[]
```

#### PATCH `/products/:id/price`
Admin-only endpoint to update product price
```typescript
// Body
{ price: number }

// Response
{ ...product with updated price }
```

#### DELETE `/products/:id`
Restaurant owner deletes their own product
```typescript
// Response
{ deleted product }
```

### Order Endpoints

#### POST `/orders`
Create new order
```typescript
// Body
{
  restaurantId: number,
  customerLocation: string,
  items: [
    { productId: number, quantity: number }
  ]
}

// Response
{
  id: number,
  status: "PENDING",
  totalAmount: number,
  deliveryFee: number,
  preparationTime: number,
  estimatedDeliveryTime: number,
  customerLocation: string,
  isConfirmed: false,
  items: OrderItem[],
  restaurant: Restaurant
}
```

#### POST `/orders/:id/confirm`
Confirm the order (moves from PENDING to ACCEPTED)
```typescript
// Response
{
  id: number,
  status: "ACCEPTED",
  isConfirmed: true,
  confirmedAt: datetime,
  ...rest of order
}
```

#### GET `/orders/:id`
Get detailed order information
```typescript
// Response includes full order with items, restaurant, customer, and driver info
```

---

## Frontend Components & Views

### Restaurant Dashboard (`/restaurant-dashboard`)
**Location**: `frontend/src/views/restaurant/Dashboard.vue`

**Features**:
- Restaurant info header
- Stats grid (orders, items, revenue)
- Modal form to add new menu items
- Table showing all products with actions
- Delete functionality

**State Management**:
```typescript
const products = ref<any[]>([])
const restaurant = ref<any>(null)
const showAddModal = ref(false)
const formData = ref({
  name: '',
  description: '',
  price: 0,
  imageUrl: '',
  category: '',
  ingredients: '',
  preparationTime: 0
})
```

**API Calls**:
- `GET /restaurants` - Fetch all restaurants
- `GET /products/restaurant/{id}` - Get restaurant products
- `POST /products` - Create new product
- `DELETE /products/{id}` - Delete product

---

### Admin Dashboard (`/admin-dashboard`)
**Location**: `frontend/src/views/admin/Dashboard.vue`

**Features**:
- Statistics cards
- All menu items table
- Edit price functionality
- Inline price editing with save/cancel
- Pending actions section

**State Management**:
```typescript
const products = ref<any[]>([])
const editingId = ref<number | null>(null)
const editingPrice = ref<number>(0)
```

**API Calls**:
- `GET /products` - Fetch all products
- `PATCH /products/{id}/price` - Update product price

---

### Customer Dashboard (`/customer-dashboard`)
**Location**: `frontend/src/views/customer/Dashboard.vue`

**Features**:
- Active and completed orders tabs
- Order cards with:
  - Restaurant name and status
  - Preparation time and estimated delivery
  - Delivery address
  - Order items count
  - Confirmation status
- Place new order button

**State Management**:
```typescript
const orders = ref<any[]>([])
const selectedTab = ref<'active' | 'completed'>('active')
```

**API Calls**:
- `GET /orders` - Fetch user's orders

---

### Restaurant Details & Ordering (`/restaurant/:id`)
**Location**: `frontend/src/views/customer/RestaurantDetails.vue`

**Features**:
- Restaurant header with info
- Category-based menu filtering
- Product cards with:
  - Image
  - Price
  - Preparation time
  - Ingredients
  - Add/remove from cart buttons
- Cart sidebar with:
  - Item list
  - Quantity controls
  - Subtotal calculation
  - Delivery fee
  - Grand total
- Checkout button
- Location modal for delivery address

**State Management**:
```typescript
const restaurant = ref<any>(null)
const products = ref<any[]>([])
const cart = ref<Map<number, number>>(new Map())
const customerLocation = ref('')
const showLocationModal = ref(false)
const orderPlaced = ref(false)
```

**Computed Properties**:
```typescript
const cartTotal = computed(() => { /* sum of all items */ })
const grandTotal = computed(() => cartTotal + deliveryFee)
const cartItemCount = computed(() => { /* total items in cart */ })
```

**API Calls**:
- `GET /restaurants/{id}` - Get restaurant details
- `GET /products/restaurant/{id}` - Get menu items
- `POST /orders` - Create order
- `POST /orders/{id}/confirm` - Confirm order

---

### Order Tracking (`/order-tracking/:id`)
**Location**: `frontend/src/views/customer/OrderTracking.vue`

**Features**:
- Order header with status badge
- Confirmation message banner
- Status timeline with:
  - 5-step progression
  - Visual indicators
  - Current status highlight
- Timing section:
  - Preparation time
  - Estimated delivery time
  - Delivery by time
- Delivery address display
- Assigned driver info
- Order items listing
- Order summary with totals

**State Management**:
```typescript
const order = ref<any>(null)
const loading = ref(true)
const statusSteps = [
  { status: 'PENDING', label: 'Order Placed' },
  { status: 'ACCEPTED', label: 'Confirmed' },
  { status: 'PREPARING', label: 'Preparing' },
  { status: 'ON_THE_WAY', label: 'On the Way' },
  { status: 'DELIVERED', label: 'Delivered' }
]
```

**Auto-Update**:
- Polls `/orders/{id}` every 5 seconds
- Updates UI in real-time as order status changes

**Computed Properties**:
```typescript
const currentStepIndex = computed(() => {
  return statusSteps.findIndex(s => s.status === order.value.status)
})
const estimatedDeliveryTime = computed(() => {
  // calculated as createdAt + estimatedDeliveryTime minutes
})
```

---

## Order Service Logic

### Order Creation Process

```typescript
async create(userId: number, dto: CreateOrderDto) {
  // 1. Validate products exist in restaurant
  // 2. Fetch restaurant details
  // 3. Calculate:
  //    - Total amount from product prices
  //    - Max preparation time from all items
  //    - Estimated delivery = prep time + 30 minutes
  // 4. Create order with PENDING status
  // 5. Create order items
  // 6. Return complete order data
}
```

### Order Confirmation Process

```typescript
async confirmOrder(orderId: number) {
  // 1. Find order
  // 2. Update:
  //    - isConfirmed: true
  //    - confirmedAt: current datetime
  //    - status: "ACCEPTED"
  // 3. Return updated order
  // Note: In a real system, this might trigger a restaurant notification
}
```

---

## State Flow

### Customer Registration & First Order

```
Register as CUSTOMER
    ↓
Redirect to /customer-dashboard
    ↓
Navigate to /restaurants
    ↓
Click on restaurant
    ↓
View menu (/restaurant/:id)
    ↓
Add items to cart
    ↓
Click Checkout
    ↓
Enter location
    ↓
Place Order (POST /orders)
    ↓
Confirm Order (POST /orders/:id/confirm)
    ↓
Success Message
    ↓
Redirect to /order-tracking/:id
    ↓
View real-time order status
```

### Restaurant Management Flow

```
Register as RESTAURANT_OWNER
    ↓
Redirect to /restaurant-dashboard
    ↓
Click "Add New Item"
    ↓
Fill product details (name, price, prep time, etc)
    ↓
Submit form (POST /products)
    ↓
Item appears in table
    ↓
Can view, edit prep time, or delete items
```

### Admin Management Flow

```
Register as ADMIN
    ↓
Redirect to /admin-dashboard
    ↓
View all menu items across restaurants
    ↓
Click Edit (pencil icon) on item
    ↓
Change price
    ↓
Click checkmark to save
    ↓
PATCH /products/:id/price
    ↓
Price updates immediately
```

---

## Key Implementation Features

### Price Management
- Prices stored in Product model
- Admin can update without affecting order history
- Orders store price at time of creation for accuracy
- Cart displays current prices, but order confirmation shows final calculation

### Timing Calculation
- Preparation time is **maximum** from all items in order
- Estimated delivery is prep time + 30 minutes (simulated delivery)
- Times displayed to customer before order confirmation
- Actual timing could be replaced with real driver assignment logic

### Order Status Flow
1. **PENDING**: Initial state when order is placed
2. **ACCEPTED**: When customer confirms order (isConfirmed = true)
3. **PREPARING**: When restaurant starts preparing (can be updated via API)
4. **ON_THE_WAY**: When driver picks up order
5. **DELIVERED**: When order reaches customer
6. **CANCELLED**: If order is cancelled

### Delivery Location
- Collected during checkout (modal)
- Stored with order for reference
- Displayed to customer on order tracking
- Could be used for actual delivery routing

### Order Confirmation
- Order created in PENDING status
- Immediately confirmed (POST /orders/:id/confirm)
- Status changes to ACCEPTED
- Confirmation banner shown to customer
- In production, could send SMS/email notification

---

## Error Handling

### Restaurant Dashboard
- Missing restaurant: Shows error message
- Product creation failure: Displays validation errors
- Network errors: Try-catch blocks show console errors

### Admin Dashboard
- Price update failure: Shows error notification
- Fetch products failure: Graceful error handling

### Customer Ordering
- Empty cart validation
- Missing location validation
- Order creation failure: Shows error message
- Auto-redirect to login if not authenticated

### Order Tracking
- Order not found: Shows error message
- Fetch failure: Displays user-friendly error
- Real-time polling with error handling

---

## Testing Checklist

- [x] All three dashboard types created and functional
- [x] Database schema updated with new fields
- [x] Product CRUD operations working
- [x] Price editing working in admin dashboard
- [x] Order creation with location
- [x] Order confirmation with success message
- [x] Preparation and delivery time calculations
- [x] Order tracking with real-time updates
- [x] Cart functionality with price updates
- [x] Role-based access control implemented
- [x] Navigation between all user types working
