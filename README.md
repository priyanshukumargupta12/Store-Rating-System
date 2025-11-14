# 🏪 Store Rating System

A full-stack web application that allows users to submit ratings for stores registered on the platform. Users can submit ratings ranging from 1 to 5 stars.

## Features

### System Administrator
- ✅ Add new stores, normal users, and admin users
- ✅ Dashboard with total users, stores, and ratings
- ✅ Manage users with full details (Name, Email, Address, Role)
- ✅ Manage stores with average ratings
- ✅ Filter and sort listings by Name, Email, Address, Role
- ✅ View user ratings for store owners

### Normal User
- ✅ Sign up and login
- ✅ Update password
- ✅ Browse all registered stores
- ✅ Search stores by name and address
- ✅ View store names, addresses, overall ratings
- ✅ Submit ratings (1-5 stars) for stores
- ✅ Modify submitted ratings
- ✅ View their own submitted ratings

### Store Owner
- ✅ Login to platform
- ✅ Update password
- ✅ View users who rated their stores
- ✅ See average rating of their store
- ✅ Dashboard with rating analytics

## Tech Stack

### Backend
- **Framework:** Express.js
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator

### Frontend
- **Framework:** React.js
- **Routing:** React Router DOM
- **HTTP Client:** Axios
- **Build Tool:** Vite

## Form Validations

- **Name:** 20-60 characters
- **Email:** Standard email format
- **Password:** 8-16 characters, at least 1 uppercase letter, 1 special character
- **Address:** Maximum 400 characters
- **Rating:** 1-5 stars only

## Database Schema

### Users Table
- id, name, email, password, address, role, created_at, updated_at

### Stores Table
- id, name, email, address, owner_id, created_at, updated_at

### Ratings Table
- id, user_id, store_id, rating (1-5), created_at, updated_at

## Installation

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=store_rating_db
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

Initialize database:
```bash
mysql -u root -p < schema.sql
```

Reset admin password:
```bash
node scripts/resetPassword.js
```

Seed sample data:
```bash
node scripts/seedData.js
```

Start backend:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `PUT /api/auth/update-password` - Update password

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `POST /api/admin/add-user` - Add new user
- `GET /api/admin/users` - Get all users
- `POST /api/admin/add-store` - Add new store
- `GET /api/admin/stores` - Get all stores

### Normal User
- `GET /api/user/stores` - Get all stores with ratings
- `POST /api/user/submit-rating` - Submit or update rating

### Store Owner
- `GET /api/store-owner/dashboard` - Get store dashboard

## Default Credentials

### Admin
- Email: `admin@example.com`
- Password: `Admin@123`

### Normal User
- Email: `rajesh@example.com`
- Password: `User@123`

### Store Owner
- Email: `rajiv@example.com`
- Password: `User@123`

## Project Structure

```
Store-Rating-Systems/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   ├── userController.js
│   │   └── storeOwnerController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── userRoutes.js
│   │   └── storeOwnerRoutes.js
│   ├── utils/
│   │   ├── validation.js
│   │   └── passwordUtils.js
│   ├── scripts/
│   │   ├── resetPassword.js
│   │   └── seedData.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminUsers.jsx
│   │   │   ├── AdminStores.jsx
│   │   │   ├── UserStores.jsx
│   │   │   ├── UserProfile.jsx
│   │   │   └── StoreOwnerDashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
├── README.md
└── LICENSE
```

## Features Implemented

✅ Multi-role authentication (Admin, Normal User, Store Owner)
✅ Comprehensive validation for all inputs
✅ Role-based access control
✅ Store ratings and reviews system
✅ User management dashboard
✅ Filtering and sorting capabilities
✅ Password encryption with bcryptjs
✅ JWT-based session management
✅ Responsive design
✅ Real-time data updates

## Best Practices

- ✅ Secure password hashing with bcryptjs
- ✅ JWT for stateless authentication
- ✅ Input validation on both client and server
- ✅ SQL injection prevention with parameterized queries
- ✅ Role-based access control middleware
- ✅ Error handling and logging
- ✅ Environment variables for sensitive data
- ✅ Modular code structure
- ✅ RESTful API design
- ✅ Component-based React architecture

## Usage

1. **Register** as a normal user
2. **Login** to browse and rate stores
3. **Admin** can manage users and stores
4. **Store Owner** can view ratings and analytics
5. Users can **search, filter, and sort** stores
6. **Update password** from profile

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Author

Priyanshu Kumar

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ using React, Express, and MySQL**
