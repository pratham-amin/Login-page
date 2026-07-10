# 🔐 Login & Register UI — React Component

A clean and modern Login and Register UI built with React.js. Features a smooth toggle animation between the Login and Register forms, input icons, remember me checkbox, and a warm beige colour theme — all in a single reusable React component.

![Login Page Preview](public/screenshots/preview.png)

## 🛠️ Built With

- React.js
- Create React App
- CSS3
- React Icons (FaUser, FaEnvelope, FaLock)

## ✨ Features

- 🔄 Smooth toggle animation between Login and Register forms
- 👤 Username, Email and Password input fields with icons
- 🔒 Password field with lock icon
- ☑️ Remember me checkbox on login
- 📋 Terms and conditions checkbox on register
- 🔑 Forgot Password link
- 🔗 Toggle between Login and Register with a single click
- 🎨 Warm beige and brown colour theme
- 📱 Fully responsive design
- ♻️ Single reusable React component architecture

## 📸 Screenshots

### Login Form
![Login](public/screenshots/preview.png)

### Register Form
![Register](public/screenshots/register.png)


## 🚀 Getting Started

### Prerequisites
- Node.js installed
- npm

### Installation

1. Clone the repo
```bash
git clone https://github.com/pratham-amin/login-page
```

2. Navigate to the project folder
```bash
cd login-page
```

3. Install dependencies
```bash
npm install
```

4. Start the development server
```bash
npm start
```

5. Open your browser and visit
```bash
http://localhost:3000
```

### Build for Production
```bash
npm run build
```

## 🔄 How the Toggle Works

The component uses a single `action` state variable to toggle between forms:

```javascript
const [action, setAction] = useState('');

// Switch to Register
const registerlink = () => setAction('active');

// Switch back to Login
const loginlink = () => setAction('');
```

When `action` is `'active'` the wrapper div gets the `active` class which triggers the CSS animation to slide between forms. No page reload needed — pure React state management.

## 🧩 Component Usage

The `Login` component is self-contained with no required props — just import and use:

```javascript
import Login from './components/Login';

function App() {
  return <Login />;
}
```

## 📦 Dependencies

| Package | Purpose |
|---|---|
| react | Core React library |
| react-dom | React DOM rendering |
| react-scripts | Create React App scripts |
| react-icons | FaUser, FaEnvelope, FaLock icons |

Install react-icons separately:
```bash
npm install react-icons
```

## 🎨 Customisation

| What to change | Where |
|---|---|
| Colours and theme | `login.css` — update background and card colours |
| Form fields | `Login.jsx` — add or remove input boxes |
| Icons | `Login.jsx` — swap icons from react-icons library |
| Animation speed | `login.css` — update transition duration |

## 👨‍💻 About the Developer

Built by **Pratham Sathish** — Frontend Developer and MIT student at Deakin University, Burwood.

- 📍 Burwood, VIC, Australia
- 📧 sprathamamin23@gmail.com
- 💼 [LinkedIn](https://linkedin.com/in/pratham-s-5a3856290)
- 💻 [GitHub](https://github.com/pratham-amin)
- 🌐 [Portfolio](https://portfolio-pratham-amin.vercel.app)

