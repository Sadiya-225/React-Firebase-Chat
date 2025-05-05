# React Firebase Chat App

## Description

This is a real-time chat application built with React and Firebase. It allows users to sign in with their Google account, join chat rooms by entering a room code, and send messages in real-time. The app uses Firebase Authentication for user sign-in and Firestore for storing and syncing chat messages.

## Features

- Google Authentication for secure sign-in
- Real-time chat rooms with room-based messaging
- Responsive and user-friendly interface
- Message display with sender identification

## Technologies Used

- React
- Firebase Authentication
- Firebase Firestore
- CSS for styling

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Sadiya-125/React-Firebase-Chat.git
   ```

2. Navigate to the project directory:

   ```bash
   cd React-Firebase-Chat
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## Usage

1. Open the app in your browser (usually at `http://localhost:3000`).
2. Sign in using your Google account.
3. Enter a chat room code to join a specific chat room.
4. Send and receive messages in real-time with other users in the same room.

## Folder Structure

```
react-firebase-chat-app/
├── public/                 # Static files and assets
├── src/
│   ├── components/         # React components (Auth, Chat, AppWrapper)
│   ├── styles/             # CSS stylesheets
│   ├── firebase-config.js  # Firebase configuration and initialization
│   ├── App.js              # Main app component
│   ├── index.js            # React app entry point
│   └── App.css             # Global styles
├── package.json            # Project metadata and dependencies
├── package-lock.json       # Dependency lock file
└── README.md               # Project documentation
```
