# Code Arena

A competitive coding platform designed to provide a seamless and engaging experience for coders to test their skills, compete with others, and enhance their problem-solving abilities. Code Arena is built to handle live coding challenges with real-time code execution and result evaluation.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License](#license)

---

## Features

1. **Real-Time Code Execution**:
   - Supports multiple programming languages for real-time execution.
   - Displays output and error logs instantly.

2. **Live Coding Competitions**:
   - Host and participate in live coding contests.
   - Tracks participant scores and ranks dynamically.

3. **Problem Management**:
   - Create, edit, and manage coding problems with ease.
   - Categorize problems by difficulty and topic.

4. **User Profiles**:
   - Personalized dashboards displaying user stats, solved problems, and contest history.

5. **Leaderboards**:
   - Real-time leaderboards to showcase top performers.

6. **Responsive Design**:
   - Optimized for desktop and mobile users.

---

## Tech Stack

### Frontend:
- **React.js**: For building the user interface.
- **Tailwind CSS**: For styling and modern UI components.

### Backend:
- **Node.js**: Backend server to manage APIs and logic.
- **Express.js**: For API routing and server configuration.

### Database:
- **MongoDB**: To store user data, problems, and contest results.
- **Redis**: For caching and session management.

### Real-Time Communication:
- **Socket.io**: To enable real-time updates for leaderboards and live contests.

### Deployment:
- **Docker**: For containerized deployment.
- **AWS/Heroku**: For hosting the application.

---

## Installation

### Prerequisites:
- Node.js and npm installed.
- MongoDB installed and running locally or on the cloud.
- Redis installed and running.

### Steps to Run Locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/dipansh17/Code-Arena.git
   cd Code-Arena
   ```

2. **Install dependencies for both frontend and backend:**
   ```bash
   cd client
   npm install

   cd ../server
   npm install
   ```

3. **Set up environment variables:**
   - Create a `.env` file in the `server` directory with the following:
     ```env
     MONGO_URI=<your_mongodb_uri>
     REDIS_URL=<your_redis_url>
     PORT=5000
     ```

4. **Start the backend server:**
   ```bash
   cd server
   npm start
   ```

5. **Start the frontend application:**
   ```bash
   cd client
   npm start
   ```

6. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`.

---

## Project Structure

```
Code-Arena/
├── client/                  # Frontend code
│   ├── public/              # Static files
│   ├── src/                 # React components
│   └── package.json         # Frontend dependencies
├── server/                  # Backend code
│   ├── routes/              # API routes
│   ├── utils/               # Helper functions
│   ├── models/              # MongoDB models
│   └── package.json         # Backend dependencies
├── README.md                # Project documentation
└── .gitignore               # Ignored files
```

---

## Usage

1. Launch the application by following the [installation steps](#installation).
2. Log in or sign up to access your dashboard.
3. Explore problems, solve challenges, or participate in live contests.
4. Track your progress on the leaderboard and analyze your performance.

---

## Future Enhancements

- **Advanced Problem Analytics**:
  - Provide insights into problem-solving efficiency and user performance.
- **Code Review and Feedback**:
  - Allow users to submit code for peer or expert review.
- **Custom Contests**:
  - Enable users to host private contests with customized problems.
- **Integration with IDEs**:
  - Provide plugins/extensions for popular IDEs to submit solutions directly.
- **Cloud-Based Execution**:
  - Shift code execution to the cloud for enhanced scalability.

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature-name`).
3. Make your changes and commit (`git commit -m "Add feature-name"`).
4. Push to the branch (`git push origin feature-name`).
5. Create a pull request.

---

## License

This project is licensed under the [MIT License](LICENSE).
