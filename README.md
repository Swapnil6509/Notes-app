# Notes Taking App By HD

---

## 🚀 **For Live Demo, Visit Below**  

<p align="center">
  <a href="https://note-taking-app-by-hd.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/🔗%20Click%20Here%20for%20Live%20Demo-0078D4?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
</p>

---

A modern, full-stack notes taking application built with Next.js 15, featuring secure authentication, OTP verification, comprehensive note management, and seamless backend integration with a beautiful, responsive design.

## 🚀 Features

### Authentication & Security
- **Complete Authentication Flow**: Sign-up and sign-in with email verification
- **OTP Verification**: 6-digit numeric OTP with live validation and error handling
- **JWT Token Management**: Secure token storage and automatic session management
- **Resend OTP**: Smart resend functionality with 60-second countdown timer
- **Session Protection**: Dashboard access control with automatic redirects

### Notes Management
- **Create Notes**: Rich note creation with heading (uppercase) and content (1000 char limit)
- **Real-time Synchronization**: Instant note updates with backend API integration
- **Delete Notes**: Secure note deletion with confirmation and loading states
- **IST Timestamps**: Automatic UTC to IST conversion for Indian users
- **Responsive Note Cards**: Modern card design with proper spacing and typography

### User Experience
- **Advanced Calendar**: Interactive date picker with year/month navigation and future date prevention
- **Loading Spinners**: Beautiful animated loading indicators throughout the app
- **Live Validation**: Real-time form validation with instant error feedback
- **Warning System**: Hosting notice popup with glass morphism and auto-dismiss
- **Thank You Page**: Elegant signout experience with countdown and manual redirect
- **Developer Credits**: Animated typing effect footer with glass styling

### Design & Responsiveness
- **Mobile-First Design**: Optimized for all screen sizes with touch-friendly interactions
- **Glass Morphism**: Modern UI with backdrop blur effects and transparency
- **Consistent Typography**: Geist Sans/Mono fonts with proper hierarchy
- **Color System**: Professional blue accent (#367aff) with neutral palette
- **Smooth Animations**: Micro-interactions and transitions throughout

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, React 18
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Backend Integration**: REST API with JWT authentication
- **State Management**: React hooks with localStorage persistence
- **Fonts**: Geist Sans & Geist Mono from Vercel
- **Icons**: Custom SVG icons and Lucide React
- **Deployment**: Vercel with automatic deployments

## 🌐 Backend API Integration

### Base URL
\`\`\`
https://note-app-backend-uzr0.onrender.com
\`\`\`

### Authentication Endpoints

#### Sign Up
- **POST** `/auth/signup`
- **Request**: `{ "name": "string", "dob": "string", "email": "string" }`
- **Response**: `{ "message": "string", "user": {...} }`

#### OTP Verification
- **POST** `/auth/verify-signin`
- **Request**: `{ "email": "string", "otp": "string" }`
- **Response**: `{ "message": "string", "token": "jwt_token", "user": {...} }`

#### Sign In
- **POST** `/auth/signin`
- **Request**: `{ "email": "string" }`
- **Response**: `{ "message": "OTP sent successfully" }`

#### Resend OTP
- **POST** `/auth/resend-otp`
- **Request**: `{ "email": "string" }`
- **Response**: `{ "message": "A new OTP has been sent successfully" }`

### Notes Endpoints (Requires Authorization Header)

#### Get All Notes
- **GET** `/notes`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: `{ "notes": [...] }`

#### Create Note
- **POST** `/notes`
- **Headers**: `Authorization: Bearer <token>`
- **Request**: `{ "heading": "string", "content": "string" }`

#### Delete Note
- **DELETE** `/notes/:id`
- **Headers**: `Authorization: Bearer <token>`

---

## 🏗️ Project Structure

```bash
├── app/
│   ├── components/
│   │   └── WarningPopup.tsx    # ⚠️ Hosting warning popup
│   ├── dashboard/
│   │   └── page.tsx           # 📝 Notes dashboard with CRUD
│   ├── signin/
│   │   └── page.tsx           # 🔐 Sign-in with OTP verification
│   ├── signup/
│   │   └── page.tsx           # 🗓️ Sign-up with calendar picker
│   ├── thank-you/
│   │   └── page.tsx           # 👋 Sign-out thank-you page
│   ├── globals.css            # 🎨 Tailwind v4 configuration
│   ├── layout.tsx             # 🏗️ Root layout with fonts
│   └── page.tsx               # 🔄 Auto-redirect to signup
│
├── components/ui/             # 🧩 shadcn/ui components
├── hooks/                     # 🪝 Custom React hooks
├── lib/                       # 🛠️ Utility functions
├── public/                    # 📂 Static assets
└── backend/                   # 🗄️ Node.js backend code
````

---

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Quick Start

\`\`\`bash
# Clone the repository
git clone https://github.com/Swapnil6509/Note-Takin-App-By-SWAPNIL.git
cd notes-taking-app-hd

# Install dependencies
npm install

# Start development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the application.



## 🎯 User Journey

### 1. First Visit
- Warning popup about free hosting (30s auto-dismiss)
- Automatic redirect to sign-up page

### 2. Registration Flow
- **Personal Details**: Name input with validation
- **Date of Birth**: Advanced calendar with future date prevention
- **Email Verification**: Email validation and OTP sending
- **OTP Entry**: 6-digit numeric validation with live feedback
- **Account Creation**: JWT token storage and dashboard redirect

### 3. Sign-In Flow
- **Email Entry**: Email validation and OTP request
- **OTP Verification**: 6-digit validation with resend timer
- **Session Management**: Token storage and dashboard access

### 4. Dashboard Experience
- **Welcome Section**: Personalized greeting with user details
- **Note Creation**: Heading and content form with character limits
- **Note Management**: View, create, and delete notes with loading states
- **Signout**: Thank you page with countdown and manual redirect

## 🎨 Design Philosophy

### Visual Hierarchy
- **Primary Actions**: Blue accent color (#367aff) for CTAs
- **Secondary Elements**: Neutral grays for supporting content
- **Error States**: Red indicators with clear messaging
- **Success States**: Green confirmations with proper feedback

### Interaction Design
- **Loading States**: Smooth spinners during API operations
- **Form Validation**: Real-time feedback with error prevention
- **Touch Targets**: Minimum 44px for mobile accessibility
- **Animations**: Subtle transitions for enhanced UX

### Responsive Strategy
- **Mobile First**: Core functionality optimized for small screens
- **Progressive Enhancement**: Desktop features that enhance mobile experience
- **Flexible Layouts**: Flexbox and Grid for adaptive designs
- **Touch Optimization**: Gesture-friendly interactions

## 🚀 Deployment

### Vercel 
\`\`\`bash
# Build the application
npm run build

# Deploy via Vercel CLI
npx vercel --prod
\`\`\`

### Environment Variables
No environment variables required for frontend deployment.

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality
- TypeScript for type safety
- ESLint for code consistency
- Prettier for code formatting
- Tailwind CSS for utility-first styling


## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Implement proper error handling
- Add loading states for async operations
- Ensure mobile responsiveness


## 🔮 Future Enhancements

- [ ] Rich text editor for note content
- [ ] Note categories and tags
- [ ] Search and filter functionality
- [ ] Export notes to PDF/Markdown
- [ ] Collaborative note sharing
- [ ] Dark mode theme toggle
- [ ] Offline support with PWA

---

**Developed with ❤️ by Swapnil**

*Notes Taking App By HD - A modern demonstration of full-stack authentication, responsive design, and seamless user experience.*
