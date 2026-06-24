import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ChatProvider } from "./lib/store";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Chat from "./pages/Chat";
import CreateBot from "./pages/CreateBot";
import Settings from "./pages/Settings";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <ChatProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/create" element={<CreateBot />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/chat/new/:botId" element={<Chat />} />
              <Route path="/chat/:chatId" element={<Chat />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster position="top-center" />
      </ChatProvider>
    </div>
  );
}

export default App;
