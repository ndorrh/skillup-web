# Skillup Academy Web Platform

A modern, high-performance web platform for Skillup Academy, designed to showcase tech education programs and manage student registrations. Built with Next.js 16, Tailwind CSS, and Firebase.

## 🚀 Features

### Public Landing Page
- **Immersive Design**: Dark-themed, high-tech aesthetic with glassmorphism effects.
- **Dynamic Animations**: 
  - Interactive particle background in the Hero section.
  - Scroll-triggered animations using **Framer Motion**.
  - Animated "Network" and "Code" visual elements.
- **Content Sections**: 
  - **Programs**: Detailed breakdown of courses (AI Web Builder, WordPress, Brand Design).
  - **Why Us**: Feature grid highlighting key benefits.
  - **Journey**: Visual roadmap of the student experience.
  - **Who Is This For**: Target audience segmentation.
- **Registration**: Integrated multi-step form submitting directly to Firebase Firestore via Server Actions.

### Admin Dashboard (`/admin`)
- **Secure Authentication**: Custom JWT-based authentication with HTTP-only cookies and middleware protection.
- **Student Management (CRUD)**:
  - **View**: Paginated, searchable list of all student registrations.
  - **Create**: Add new students manually via the admin interface.
  - **Update**: Edit student details, payment status, and course info via a modal.
  - **Delete**: Remove student records safely.
- **UI/UX**: 
  - Responsive table layout.
  - Custom-styled modals with `lucide-react` icons.
  - Real-time feedback for actions.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/), [tsparticles](https://particles.js.org/)
- **Backend / DB**: [Firebase Firestore](https://firebase.google.com/) (Client SDK & Admin SDK)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Auth**: `jose` (JWT handling)

## 📦 Getting Started

### Prerequisites
- Node.js 18+ installed.
- A Firebase project set up with Firestore enabled.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ndorrh/skillup-web.git
   cd skillup-web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env.local` file in the root directory with the following variables:

   ```env
   # Firebase Client Config (for Public Form)
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

   # Admin Credentials
   ADMIN_USER=admin
   ADMIN_PASSWORD=secure_password_here
   ADMIN_SECRET=complex_jwt_secret_string_here
   ```

### Running Locally

Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the site.

- **Public Site**: `/`
- **Admin Login**: `/admin/login`

## 📂 Project Structure

```
src/
├── app/
│   ├── admin/           # Admin routes (Dashboard, Login) & Actions
│   ├── layout.tsx       # Root layout with SEO metadata
│   ├── page.tsx         # Landing page assembly
│   └── globals.css      # Tailwind & custom global styles
├── components/
│   ├── admin/           # Admin-specific components (Modal, Table)
│   ├── home/            # Landing page sections (Hero, Programs, etc.)
│   └── registration/    # Registration form components
├── lib/
│   ├── firebase.ts      # Firebase Client initialization
│   └── firebaseAdmin.ts # Firebase Admin (optional/future use)
```

## 📜 Deployment

This project is optimized for deployment on Vercel.

1. Push code to GitHub.
2. Import project into Vercel.
3. Add all Environment Variables in Vercel project settings.
4. Deploy!

## 📄 License

This project is proprietary software for Skillup Academy.
