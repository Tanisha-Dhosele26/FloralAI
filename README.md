# 🌸 FloralAI – AI-Powered Digital Gifting & Greeting Card Platform

**FloralAI** is a full-stack AI-powered digital gifting platform designed to make expressing emotions more creative, personal, and meaningful.

The platform combines AI-powered flower recommendations, personalized greeting messages, digital bouquet creation, aesthetic greeting cards, and automated occasion reminders into one seamless experience.

Users can create personalized digital bouquets, explore the symbolic meanings of flowers, generate customized messages, design and download greeting cards, save their creations, and receive email reminders with AI-generated greeting card options for upcoming special occasions.

---

## ✨ Key Features

### 🌼 1. AI-Powered Flower Recommendation System

FloralAI provides personalized flower recommendations based on:

- Occasion
- Relationship
- Personality
- Mood and preferred style

**Supported occasions include:**

- Birthdays
- Anniversaries
- Proposals
- Friendship
- Special celebrations

Google Gemini generates context-aware flower recommendations to make every bouquet more meaningful.

Flower images are integrated using the Unsplash API.

### 🌷 2. Flower Encyclopedia

Explore the symbolic and emotional meanings of different flowers.

Features include:

- Flower descriptions and information.
- Symbolic meanings.
- Emotional significance.
- Interactive visual flower cards.

**Examples:**

| Flower    | Symbolic Meaning         |
| --------- | ------------------------ |
| Rose      | Love and Passion         |
| Lily      | Purity and Elegance      |
| Sunflower | Happiness and Positivity |
| Tulip     | Perfect Love             |

### 💌 3. AI-Powered Personalized Message Generator

Generate personalized bouquet messages using Google Gemini.

Messages are customized based on:

- Selected flowers.
- Occasion.
- Relationship.
- Preferred writing style.

Users receive multiple message suggestions and can select their favorite before creating their digital bouquet card.

### 🎨 4. Digital Bouquet & Greeting Card Creation

One of FloralAI's main features is its interactive digital bouquet card creation system.

Users can:

- Create personalized digital bouquet cards.
- Choose from multiple aesthetic card themes.
- Add customized greeting messages.
- Experience theme-based animations and decorations.
- Download completed cards as images.

**Available Card Themes:**

| Theme       | Visual Experience                       |
| ----------- | --------------------------------------- |
| Romantic 💖 | Love-inspired gradients and decorations |
| Elegant ✨   | Minimal and sophisticated designs       |
| Festive 🎉  | Celebration-inspired visuals            |
| Calm 🌿     | Soft and peaceful aesthetics            |
| Luxury 💎   | Premium-looking visual styling          |
| Sunset 🌅   | Warm sunset-inspired gradients          |

**Smart Decoration System**

Cards dynamically incorporate visual elements such as:

- Romantic stickers.
- Sparkles and flowers.
- Theme-specific decorations.
- Celebration effects.
- Decorative animations.

### 🎊 5. Interactive Animations & Visual Effects

FloralAI provides an engaging digital experience through:

- Confetti animations using `canvas-confetti`.
- Smooth hover effects.
- Interactive card scaling.
- Smooth UI transitions.
- Animated components using Framer Motion.
- Theme-based visual effects.

### 🎉 6. Festival Greeting Cards

FloralAI also provides a dedicated festival greeting card experience.

Features include:

- Festival-themed greeting card designs.
- Interactive greeting card interfaces.
- Festive decorations and visual elements.
- Celebration-inspired animations.
- Personalized digital greetings.

Users can explore festival-themed designs and create visually engaging greetings for special celebrations.

### 💐 7. My Bouquets – Saved Designs

Users can access their previously created digital bouquets through their personal collection.

Features include:

- Save created bouquet designs.
- View previously saved bouquets.
- Revisit personalized messages.
- Access saved digital creations.

### 🎂 8. Occasion Reminders & Automated Email Notifications

FloralAI helps users remember important occasions through an automated reminder and email notification system.

**Key Features:**

- Create birthday and anniversary reminders.
- Store reminder details in MongoDB.
- Manage saved occasion reminders.
- Automated backend reminder checking through a scheduler.
- Email notifications for upcoming occasions.
- AI-generated greeting card options included in reminder emails.

**How the Reminder Workflow Works:**

1. Users create a reminder by entering occasion details.
2. Reminder information is stored in the database.
3. A scheduled backend process checks upcoming occasions.
4. FloralAI prepares 2–3 greeting card options.
5. Users receive an email containing the available greeting card options.
6. Users visit the FloralAI platform to select their preferred design.
7. Users can personalize their selected greeting before choosing to send it.

This feature helps users prepare personalized digital greetings for important occasions without forgetting special dates.

### 🔐 9. Authentication & User Dashboard

FloralAI includes a secure authentication system and personalized user dashboard.

**Authentication Features:**

- User registration.
- User login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes.
- Authenticated API requests.

**User Dashboard:**

- Personalized user information.
- Quick navigation.
- Access to My Bouquets.
- Bouquet creation.
- Profile management.
- Logout functionality.

---

## 🛠️ Technology Stack

| Category            | Technologies                   |
| ------------------- | ------------------------------ |
| Frontend            | React.js                       |
| Styling             | Tailwind CSS                   |
| UI Components       | Material UI Icons              |
| Animations          | Framer Motion, canvas-confetti |
| Routing             | React Router DOM               |
| Backend             | Node.js, Express.js            |
| Database            | MongoDB, Mongoose              |
| Authentication      | JWT, bcrypt                    |
| AI Integration      | Google Gemini API              |
| Image Integration   | Unsplash API                   |
| Image Export        | html-to-image                  |
| Scheduled Tasks     | Backend scheduling system      |
| Email Notifications | Backend email integration      |
| Version Control     | Git, GitHub                    |

---

## 🏗️ Application Architecture

FloralAI follows a full-stack MERN architecture.

```text
                   ┌─────────────────────┐
                   │        USER         │
                   └──────────┬──────────┘
                              │
                              ▼
                   ┌─────────────────────┐
                   │   React Frontend    │
                   │                     │
                   │  Bouquet Creation   │
                   │  Greeting Cards     │
                   │  User Dashboard     │
                   │  Occasion Reminders │
                   └──────────┬──────────┘
                              │
                         REST APIs
                              │
                              ▼
                   ┌─────────────────────┐
                   │   Node.js + Express │
                   │      Backend        │
                   └──────────┬──────────┘
                              │
              ┌───────────────┼────────────────┐
              │               │                │
              ▼               ▼                ▼
       ┌────────────┐  ┌────────────┐   ┌────────────┐
       │  MongoDB   │  │ Gemini API │   │ Unsplash   │
       │  Database  │  │            │   │    API     │
       └────────────┘  └────────────┘   └────────────┘
              │
              ▼
       ┌─────────────────────┐
       │ Reminder Scheduler  │
       │                     │
       │ Occasion Checking   │
       │ Greeting Options   │
       │ Email Notifications │
       └─────────────────────┘
```

---

## 📂 Project Structure

```text
FloralAI/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── reminders/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

*Note: This is a high-level representation of the project structure.*

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git
- MongoDB or MongoDB Atlas account
- Google Gemini API key
- Unsplash API access key

### 1. Clone the Repository

```bash
git clone https://github.com/Tanisha-Dhosele26/FloralAI.git

cd FloralAI
```

### 2. Backend Setup

```bash
cd Backend

npm install
```

Create a `.env` file inside the Backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Configure the email service credentials and other environment variables according to the backend implementation.

Start the backend:

```bash
npm run server
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend

npm install
```

Create a `.env` file inside the Frontend directory.

```env
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

Start the frontend:

```bash
npm run dev
```

The frontend will generally run at:

```text
http://localhost:5173
```

---

## 🔒 Security

FloralAI implements several security practices:

- JWT-based user authentication.
- Password hashing using bcrypt.
- Protected backend routes.
- Authenticated API requests.
- Environment-based configuration.
- Secure handling of API credentials.

**Important:** Never commit `.env` files, database credentials, API keys, or other sensitive information to GitHub.

---

## 👩‍💻 Team Contributions

FloralAI was developed collaboratively by three team members, with contributions across frontend development, backend engineering, AI integration, database management, and feature implementation.

### 🌸 Tanisha Dhosele

**Frontend Development | AI Integration | Backend Development**

- Designed and developed the main frontend interface.
- Implemented responsive UI/UX and interactive components.
- Integrated Google Gemini for AI-powered flower recommendations.
- Developed the personalized AI message generation workflow.
- Implemented the digital bouquet and greeting card creation system.
- Developed card themes, decorations, and animations.
- Worked on frontend authentication and user dashboard functionality.
- Contributed to backend development and REST API integration.
- Worked on saved bouquet functionality.
- Contributed to the occasion reminder and automated email notification system.

### 🌿 Vaishnavi Bisen

**Backend Development | Database Management | Reminder System**

- Developed backend functionality using Node.js and Express.js.
- Implemented MongoDB database integration.
- Developed and maintained REST APIs.
- Implemented backend authentication functionality.
- Worked on bouquet storage and database management.
- Contributed to the updated occasion reminder system.
- Implemented backend functionality for automated reminder processing and email notifications.
- Developed the frontend interface for the occasion reminder feature.

### 🌺 Srashti Gupta

**Festival Greeting Cards | Frontend Development**

- Developed the Festival Greeting Cards feature.
- Designed and implemented the festival greeting card frontend.
- Created festival-themed card interfaces and visual elements.
- Implemented interactive greeting card experiences.
- Contributed to the overall digital greeting experience of FloralAI.

---

## 📊 Project Development Status

| Module                          | Status        |
| ------------------------------- | ------------- |
| Frontend UI & Responsive Design | ✅ Completed   |
| Authentication System           | ✅ Completed   |
| AI Flower Recommendation        | ✅ Completed   |
| AI Message Generation           | ✅ Completed   |
| Flower Encyclopedia             | ✅ Completed   |
| Digital Bouquet Card System     | ✅ Completed   |
| Card Themes & Animations        | ✅ Completed   |
| Festival Greeting Cards         | ✅ Completed   |
| My Bouquets / Saved Designs     | ✅ Implemented |
| Occasion Reminder System        | ✅ Implemented |
| Automated Reminder Scheduler    | ✅ Implemented |
| Email Notification Integration  | ✅ Implemented |
| Production Deployment           | 🔄 Ongoing    |

---

## 🚀 Future Enhancements

Potential future improvements include:

- Shareable bouquet and greeting card links.
- Cloud-based image storage.
- More advanced AI-generated bouquet visuals.
- Additional greeting card templates and customization.
- Improved mobile sharing and social media exports.
- Enhanced personalization features.
- Music-based digital greeting experiences.

---

## 🌐 Project Links

**GitHub Repository:**
[FloralAI – ](https://github.com/Tanisha-Dhosele26/FloralAI)

**Live Demo:**
[FloralAI –](https://floral-ai-ten.vercel.app/)

---

## 🎯 Project Vision

FloralAI aims to modernize emotional gifting by bringing together artificial intelligence, personalized floral recommendations, digital greeting cards, and automated occasion reminders.

By combining technology with the emotions behind gifting, FloralAI creates a more meaningful and interactive way to celebrate relationships and special occasions.

---

**Made with 💗 and 🌸 by Team FloralAI**

**Team Members:** Tanisha Dhosele | Vaishnavi Bisen | Srashti Gupta



