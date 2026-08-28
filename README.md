# 🌙 Moodly — Personal Mood & Reflection Tracker

Moodly is a modern personal mood and self-reflection platform designed to help users understand their emotions, track daily moods, reflect on experiences, identify emotional patterns, and build consistent self-awareness.

The application provides an intuitive SaaS-style interface with mood check-ins, mood history, journaling, calendar tracking, insights, goals, reminders, and weekly reflections — all presented through a clean and calming visual experience.

---

## ✨ Features

### 🏠 Landing Page

* Modern Moodly branding with a purple "M" logo
* Responsive navigation
* Sign In and Get Started actions
* Hero section focused on emotional awareness
* Gradient typography
* Soft purple and pink ambient gradients
* Glassmorphism-inspired UI
* Clear product messaging and call-to-action

### 🔐 Authentication

* Dedicated login page
* Email and password authentication interface
* Pre-filled demo account
* "Fill Demo Account" helper action
* Sign-up navigation
* Clean frosted-glass authentication card

### 📊 Dashboard

* Personalized user greeting
* Current mood overview
* Mood score tracking
* Current streak tracking
* Longest streak tracking
* Total check-ins
* Today's check-in summary
* Reflection notes
* Quick Check-In action
* Mood history navigation
* Personal profile indicator
* Logout functionality

### 📝 Mood & Reflection Tools

* Daily mood check-ins
* Mood scoring
* Reflection notes
* Mood history
* Calendar-based mood tracking
* Personal journal
* Emotional insights
* Personal goals
* Reminders
* Weekly reflections

### 🎨 UI/UX

* Modern SaaS-inspired design
* Soft light theme
* Purple and pink ambient gradients
* Glassmorphism elements
* Rounded cards and containers
* Clear visual hierarchy
* Responsive layout
* Interactive navigation
* Accessible interface structure

---

## 🖥️ Application Screenshots

### 1. Landing Page

**URL:** `http://localhost:3000`

The Moodly landing page introduces the platform with a modern hero section, clear branding, navigation, and a strong call-to-action.

![Moodly Landing Page](./Screenshots/Screenshot%20%28652%29.png)

---

### 2. Login Page

**URL:** `http://localhost:3000/login`

The login screen provides a clean authentication experience with email/password fields, a demo account helper, and navigation to account registration.

![Moodly Login Page](./Screenshots/Screenshot%20%28653%29.png)

---

### 3. Dashboard

**URL:** `http://localhost:3000/dashboard`

The dashboard provides users with an overview of their mood activity, check-ins, streaks, average mood score, and today's reflection.

![Moodly Dashboard](./Screenshots/Screenshot%20%28654%29.png)

---

## 🧭 Main Application Routes

| Page              | Route                | Description                              |
| ----------------- | -------------------- | ---------------------------------------- |
| Landing Page      | `/`                  | Moodly introduction and product overview |
| Login             | `/login`             | User authentication                      |
| Dashboard         | `/dashboard`         | Personal mood overview                   |
| Check-In          | `/check-in`          | Record a daily mood                      |
| Mood History      | `/mood-history`      | Review previous mood entries             |
| Calendar          | `/calendar`          | View mood activity by date               |
| Journal           | `/journal`           | Write and manage reflections             |
| Insights          | `/insights`          | Discover emotional patterns              |
| Goals             | `/goals`             | Manage personal goals                    |
| Reminders         | `/reminders`         | Manage reflection reminders              |
| Weekly Reflection | `/weekly-reflection` | Review weekly emotional activity         |

---

## 💜 Dashboard Overview

The Moodly dashboard is designed around quick emotional awareness and reflection.

It includes:

* **Current Streak** — Tracks consecutive check-in days
* **Average Score** — Displays the user's average mood score
* **Total Check-ins** — Shows the number of recorded check-ins
* **Longest Streak** — Displays the user's highest check-in streak
* **Today's Check-In** — Presents the latest mood and reflection
* **Quick Check-In** — Provides immediate access to mood tracking
* **View History** — Allows users to explore previous entries

---

## 🛠️ Technologies

React, TypeScript, Vite, Tailwind CSS, JavaScript, HTML5, CSS3, Lucide Icons

---

## 📂 Project Structure

```text
moodly/
├── public/
├── src/
│   ├── components/
│   ├── lib/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── index.css
│   ├── vite-env.d.ts
│   ├── App.tsx
│   └── main.tsx
├── Screenshots/
│   ├── Screenshot (652).png
│   ├── Screenshot (653).png
│   └── Screenshot (654).png
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd moodly
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

---

## 🏗️ Build for Production

Run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🔒 Personal Reflection Disclaimer

Moodly is designed as a personal reflection and self-awareness tool.

> **Moodly is a personal reflection tool, not medical advice.**

The application is not intended to diagnose, treat, or prevent any medical or psychological condition.

---

## 🎯 Project Goals

Moodly was designed to provide a simple and engaging way for users to:

* Become more aware of their emotions
* Build consistent reflection habits
* Track mood changes over time
* Record personal experiences
* Identify recurring emotional patterns
* Set personal goals
* Develop healthier self-awareness routines

---

## 📱 Responsive Design

Moodly is designed with responsiveness in mind, allowing the interface to adapt across:

* Desktop computers
* Laptops
* Tablets
* Mobile devices

The dashboard, navigation, cards, forms, and reflection tools are structured to maintain usability across different screen sizes.

---

## 🌟 Future Improvements

Potential future enhancements include:

* User authentication with persistent accounts
* Cloud-based mood synchronization
* Advanced mood analytics
* Interactive mood charts
* AI-powered reflection suggestions
* Personalized emotional insights
* Notification scheduling
* Exportable mood reports
* Dark mode
* Mobile application
* More detailed weekly and monthly analytics

---

## 👩‍💻 Author

**Aneesa Bilal**

Computer Science Undergraduate
Pakistan

---

## 📄 License

This project is developed for educational and portfolio purposes.
