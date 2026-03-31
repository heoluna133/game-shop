GameShop: A Full-Stack Game Selling Website Using React, Node.js, Express, and MongoDB
==================================================================================================================================================================
Project Description :
GameShop is a full-stack web application designed as an online game store where users can browse, search, and purchase digital games. The system provides a modern and user-friendly interface for customers while also supporting administrative management features.
==================================================================================================================================================================
The application allows users to:
Browse and search for games
Filter and sort products
View detailed game information
Add games to wishlist
Add games to shopping cart
Proceed to checkout and payment via VNPAY

Additionally, the system includes role-based access control:
Normal users can perform shopping-related actions
Admin users can manage game data (add, edit, delete)

The project is built using a MERN-like stack with separate frontend and backend, ensuring scalability and maintainability.
==================================================================================================================================================================
Installation Guide
1. Clone the Repository
git clone https://github.com/your-username/gameshop.git
cd gameshop
2. Backend Setup
cd backend
npm install

Create a .env file in the backend folder and add:
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/gameshop
JWT_SECRET=your_secret_key
VNP_TMN_CODE=your_code
VNP_HASH_SECRET=your_secret
VNP_URL=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html
VNP_RETURN_URL=http://localhost:5000/api/vnpay/return
FRONTEND_URL=http://localhost:3000

Run backend server:
npm run dev

3. Frontend Setup
cd frontend
npm install

Run frontend:
npm start

The application will run at:
Frontend: http://localhost:3000  
Backend: http://localhost:5000

4. Default Admin Account (Optional)
If seed data is configured, you can log in as admin.
Otherwise, manually update a user role in MongoDB:

{
  "role": "admin"
}
Technologies Used
Frontend
React.js
React Router DOM
Axios
CSS
Backend
Node.js
Express.js
MongoDB (Mongoose)
JWT (Authentication)
bcryptjs (Password hashing)
Payment Integration
VNPAY Sandbox
Testing
Manual Testing
Selenium IDE (for automated UI testing)
Features
User Authentication (Register/Login)
Role-based Authorization (User/Admin)
Game Browsing and Searching
Advanced Filtering and Sorting
Wishlist Management
Shopping Cart System
Checkout and Payment Integration
Admin Game Management (CRUD)
Project Structure
gameshop/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── App.js
│   └── index.js
==================================================================================================================================================================
Notes
Make sure MongoDB is running locally before starting the backend.
VNPAY is running in sandbox mode for testing purposes.
Authentication token is stored in localStorage.
Author
Group 6 – GameShop Web Application
Built for learning full-stack development
