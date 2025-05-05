import React, { useState, useEffect } from "react";
import { Chat } from "./components/Chat";
import { Auth } from "./components/Auth.js";
import { AppWrapper } from "./components/AppWrapper";
import Cookies from "universal-cookie";
import "./App.css";

const cookies = new Cookies();

function ChatApp() {
  const [isAuth, setIsAuth] = useState(cookies.get("auth-token"));
  const [isInChat, setIsInChat] = useState(null);
  const [room, setRoom] = useState("");

  if (!isAuth) {
    return (
      <AppWrapper
        isAuth={isAuth}
        setIsAuth={setIsAuth}
        setIsInChat={setIsInChat}
      >
        <Auth setIsAuth={setIsAuth} />
      </AppWrapper>
    );
  }

  return (
    <AppWrapper isAuth={isAuth} setIsAuth={setIsAuth} setIsInChat={setIsInChat}>
      {!isInChat ? (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
          <div className="glass-effect p-8 rounded-2xl max-w-md w-full space-y-6">
            <h1 className="gradient-title text-4xl font-bold text-center mb-8">
              Enter Chat Room
            </h1>
            <div className="flex flex-col items-center justify-center">
              <input
                onChange={(e) => setRoom(e.target.value)}
                className="code-input w-full mb-100"
                placeholder="Type the Room Code..."
              />
              <button
                onClick={() => setIsInChat(true)}
                className="send-button w-full flex items-center justify-center gap-2"
              >
                Enter Chat
              </button>
            </div>
          </div>
        </div>
      ) : (
        <Chat room={room} />
      )}
    </AppWrapper>
  );
}

export default ChatApp;
