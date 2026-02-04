# MERN Blog Application

A complete beginner-friendly blog application built with MERN stack (MongoDB, Express.js, React, Node.js).

## Features

✨ **User Authentication**
- User signup and login
- JWT token-based authentication
- Secure password hashing with bcryptjs

📝 **Blog Management**
- Create, read, update, and delete blogs
- Add blog images
- Add required tags (max 5 per blog)
- View blog statistics (views, likes, comments)

❤️ **Engagement Features**
- Like/unlike blogs
- Like counter
- Comments on blogs
- Delete own comments

🔍 **Search & Filter**
- Search blogs by title or content
- Filter blogs by tags
- View all blogs from the home page

👥 **User Experience**
- Responsive design (works on mobile, tablet, desktop)
- User profiles (author information)
- Share blogs feature
- Beautiful and intuitive UI

## Project Structure

```
mern-blog-app/
├── server/                 # Backend (Node.js + Express)
│   ├── models/            # MongoDB schemas
│   │   ├── User.js
│   │   ├── Blog.js
│   │   └── Comment.js
│   ├── routes/            # API endpoints
│   │   ├── authRoutes.js
│   │   ├── blogRoutes.js
│   │   ├── commentRoutes.js
│   │   └── likeRoutes.js
│   ├── middleware/        # Authentication middleware
│   │   └── authMiddleware.js
│   ├── server.js          # Main server file
│   ├── package.json
│   └── .env.example       # Environment variables template
│
└── client/                # Frontend (React)
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/         # Page components
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── CreateBlog.js
    │   │   ├── BlogDetail.js
    │   │   └── UserBlogs.js
    │   ├── components/    # Reusable components
    │   │   ├── Navbar.js
    │   │   └── BlogCard.js
    │   ├── App.js         # Main app component
    │   ├── api.js         # API calls with axios
    │   ├── index.js       # React entry point
    │   └── index.css      # Global styles
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Step 1: Clone or Download the Project

```bash
# If you have git
git clone <repository-url>
cd mern-blog-app

# Or just extract the downloaded files
```

### Step 2: Setup Backend Server

```bash
cd server

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Update .env with your details
# MONGODB_URI=mongodb://localhost:27017/blog-app
# JWT_SECRET=your_super_secret_key_here
# PORT=5000
```

**Make sure MongoDB is running:**

```bash
# If using local MongoDB
mongod

# If using MongoDB Atlas (cloud), your MONGODB_URI should look like:
# mongodb+srv://username:password@cluster.mongodb.net/blog-app
```

**Start the backend server:**

```bash
# Development mode (with auto-restart)
npm run dev

# Or normal mode
npm start
```

Server should run on http://localhost:5000

### Step 3: Setup Frontend

Open a new terminal and navigate to the client folder:

```bash
cd client

# Install dependencies
npm install

# Start the React development server
npm start
```

Frontend should open on http://localhost:3000

## Usage

### Sign Up
1. Click "Signup" in the navbar
2. Enter your name, email, and password
3. Click "Sign Up" button
4. You'll be logged in automatically

### Create a Blog
1. Click "Create Blog" in the navbar (only visible when logged in)
2. Add blog title, content, and image URL
3. Add tags (click "Add Tag" button)
4. Click "Create Blog"

### Read Blogs
1. Go to Home page (default page)
2. Browse all blogs in the grid
3. Click any blog to read full content
4. Use search or filter by tags to find specific blogs

### Like a Blog
1. Open any blog
2. Click the heart icon (❤️) to like
3. The like count updates immediately

### Comment on a Blog
1. Open any blog
2. Scroll down to comments section
3. Write your comment in the textarea
4. Click "Post Comment"

### Delete Your Blog
1. Go to "My Blogs" in the navbar
2. Find your blog
3. Click "Delete" button
4. Confirm deletion

### Delete Your Comment
1. Find your comment on a blog
2. Click the "✕" button
3. Comment will be deleted

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Blogs
- `POST /api/blogs` - Create blog (protected)
- `GET /api/blogs` - Get all blogs
- `GET /api/blogs?tag=javascript` - Search blogs by tag
- `GET /api/blogs?search=text` - Search blogs
- `GET /api/blogs/:id` - Get single blog
- `PUT /api/blogs/:id` - Update blog (protected)
- `DELETE /api/blogs/:id` - Delete blog (protected)
- `GET /api/blogs/author/:authorId` - Get author's blogs

### Comments
- `POST /api/comments` - Add comment (protected)
- `GET /api/comments/blog/:blogId` - Get blog comments
- `DELETE /api/comments/:id` - Delete comment (protected)

### Likes
- `POST /api/likes/:blogId` - Like/unlike blog (protected)
- `GET /api/likes/:blogId` - Check like status (protected)

## Important Notes

⚠️ **For Beginners:**
- This code is intentionally simple and well-commented
- Each file has clear separation of concerns
- Error handling is implemented for learning
- The code follows beginner-friendly patterns

🔐 **Security Considerations:**
- Passwords are hashed with bcryptjs
- JWT tokens expire after 7 days
- Authentication middleware protects routes
- Always validate user input in production

📱 **Mobile Friendly:**
- Responsive CSS media queries
- Touch-friendly buttons
- Mobile-optimized layout

## Common Issues & Solutions

### "Cannot find module" errors
```bash
# Make sure to install dependencies in both folders
cd server && npm install
cd ../client && npm install
```

### MongoDB connection error
- Check if MongoDB is running
- Verify MONGODB_URI in .env file
- For MongoDB Atlas, ensure IP is whitelisted

### Port 3000 already in use (React)
```bash
# Kill the process or use different port
PORT=3001 npm start
```

### Port 5000 already in use (Node)
- Change PORT in .env file

### CORS errors
- Make sure server is running on http://localhost:5000
- Check that client is sending correct API_URL

## Next Steps for Enhancement

🚀 **Future Features to Add:**
1. Edit existing blogs
2. User profiles with bio
3. Follow/unfollow users
4. Category-based organization
5. Rich text editor for blog content
6. Email notifications
7. Admin dashboard
8. Rate limiting
9. Input sanitization
10. File upload instead of URL

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **CORS** - Cross-origin requests

### Frontend
- **React 18** - UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling

## License

This project is open source and available for learning purposes.

## Support

If you encounter any issues:
1. Check the error message in console
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check that both servers are running
5. Review the code comments for guidance

Happy coding! 🚀
