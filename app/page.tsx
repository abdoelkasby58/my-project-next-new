"use client";

import Navbar from "@/components/NavBar";
import { createConnection, sendMessage } from "./chart";
import { useEffect, useState } from "react";

const serverUrl = "http://localhost:3000/";

function Chatroom({ roomId }: { roomId: string }) {
  const [massege, setMassege] = useState("");

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.connect();

    return () => connection.disconnect();
  }, [roomId]);

  function handleSendClick() {
    sendMessage(massege);
    setMassege("");
  }

  return (
    <div className="mt-6 w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
      <h1 className="mb-4 text-xl font-bold text-teal-900">
        Welcome to the{" "}
        <span className="text-teal-600">{roomId}</span> room!
      </h1>

      <div className="flex gap-3">
        <div className="flex flex-col">
        <input
          value={massege}
          onChange={(e) => setMassege(e.target.value)}
          placeholder="Write your message..."
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
        />
<span className="p-1 text-xs text-red-700">Error is name</span>
</div>
        <button
          onClick={handleSendClick}
          className="rounded-lg bg-teal-700 px-5 py-2 text-white transition hover:bg-teal-800"
        >
          Send
        </button>
      </div>
    </div>
  );
}

function Home() {
  const [show, Setshow] = useState(false);
  const [roomId, setRoomId] = useState("general");

  return (
    <section className="min-h-screen bg-teal-900 px-4">
      <Navbar />

      <div className="mx-auto mt-10 flex max-w-md flex-col items-center gap-5 rounded-xl bg-teal-800 p-6 shadow-xl">

        <label className="flex w-full flex-col gap-2 text-white">
          <span className="font-semibold">
            Choose the chat room:
          </span>

          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-800 outline-none focus:border-teal-500"
          >
            <option value="general">General</option>
            <option value="travel">Travel</option>
            <option value="music">Music</option>
          </select>
        </label>

        <button
          onClick={() => Setshow(!show)}
          className="w-full rounded-lg bg-white px-5 py-3 font-semibold text-teal-900 transition hover:bg-teal-100"
        >
          {show ? "Close chat" : "Open chat"}
        </button>

        {show && <Chatroom roomId={roomId} />}
      </div>
    </section>
  );
}

export default Home;
