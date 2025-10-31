# Portfolio CMS

A full-featured personal portfolio management system built with **Node.js**, **Express**, **MongoDB**, and **Pug** templates. Create and manage your professional portfolio with projects, blogs, and a unique public URL.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)

## ✨ Features

- 🔐 **User Authentication** - Secure session-based login and registration
- 📁 **Project Management** - Showcase your work with tech stacks, demos, and repository links
- 📝 **Blog System** - Share insights, tutorials, and thoughts
- 🌐 **Public Portfolio** - Unique URL for each user (`/portfolio/:username`)
- 🎨 **Modern UI** - Responsive design with Bootstrap (Amelia theme)
- 💾 **Session Storage** - MongoDB-backed sessions for persistence

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd WPM_lab_internal_2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Windows PowerShell
   Copy-Item .env.example .env
   
   # macOS/Linux
   cp .env.example .env
   ```

4. **Configure `.env`**
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/portfolio_cms
   # Or use MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio_cms
   
   SESSION_SECRET=your-strong-secret-key-here
   PORT=3000
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📂 Project Structure

```
WPM_lab_internal_2/
├── src/
│   ├── models/          # MongoDB schemas (User, Project, Blog)
│   ├── routes/          # Express route handlers
│   ├── middleware/      # Auth and locals middleware
│   └── app.js           # Main application entry
├── views/               # Pug templates
│   ├── layout.pug       # Base layout
│   ├── index.pug        # Homepage
│   ├── auth/            # Login/Register views
│   ├── dashboard/       # Dashboard views
│   ├── projects/        # Project CRUD views
│   ├── blogs/           # Blog CRUD views
│   └── portfolio/       # Public portfolio view
├── public/              # Static assets
│   ├── css/
│   │   ├── app.css      # Custom styles
│   │   └── bootstrap/   # Bootstrap theme
│   └── js/
│       ├── nav.js       # Navigation scripts
│       └── jquery-1.11.1.min.js
├── .env.example         # Environment template
├── .gitignore
├── package.json
└── README.md
```

## 🛠️ Usage

### Create an Account
1. Navigate to `/auth/register`
2. Fill in username, email, and password
3. You'll be automatically logged in

### Manage Your Portfolio
1. Go to `/dashboard` after logging in
2. Add projects with:
   - Title and description
   - Technologies used (comma-separated)
   - Repository and demo links
3. Create blog posts with:
   - Title and content
   - Tags (comma-separated)

### Share Your Portfolio
- Your public portfolio URL: `/portfolio/:your-username`
- Share this link with employers, clients, or collaborators

## 🔧 Configuration

### MongoDB Options

**Local MongoDB:**
```env
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio_cms
```

**MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio_cms?retryWrites=true&w=majority
```

The app automatically falls back to local MongoDB if Atlas connection fails.

## 🎨 Customization

### Change Bootstrap Theme
Replace `/public/css/bootstrap/amelia.bootstrap.css` with your preferred Bootstrap theme.

### Custom Styles
Edit `/public/css/app.css` to override default styles.

## 📝 API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Homepage |
| GET | `/auth/login` | Login page |
| POST | `/auth/login` | Authenticate user |
| GET | `/auth/register` | Registration page |
| POST | `/auth/register` | Create new user |
| POST | `/auth/logout` | Log out user |
| GET | `/dashboard` | User dashboard |
| GET | `/projects/new` | New project form |
| POST | `/projects` | Create project |
| GET | `/projects/:id/edit` | Edit project form |
| POST | `/projects/:id` | Update project |
| POST | `/projects/:id/delete` | Delete project |
| GET | `/blogs/new` | New blog form |
| POST | `/blogs` | Create blog |
| GET | `/blogs/:id/edit` | Edit blog form |
| POST | `/blogs/:id` | Update blog |
| POST | `/blogs/:id/delete` | Delete blog |
| GET | `/portfolio/:username` | Public portfolio |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- Built as part of Web Programming and Management Lab
- Bootstrap Amelia theme for styling
- Express.js and MongoDB communities

---

**Note:** This is a development/educational project. For production use, consider adding:
- Input validation and sanitization
- Rate limiting
- CSRF protection
- File upload capabilities (Multer + Cloudinary)
- Email verification
- Password reset functionality
- More comprehensive error handling
