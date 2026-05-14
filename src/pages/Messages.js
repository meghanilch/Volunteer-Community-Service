import React, { useState } from "react";

const sampleMessages = [
  {
    id: 1,
    sender: "Alice Johnson",
    text: "Hey! Are you joining the Beach Cleanup event this weekend?",
    time: "2 hours ago",
  },
  {
    id: 2,
    sender: "Michael Lee",
    text: "Thanks for helping out at the Food Drive yesterday!",
    time: "1 day ago",
  },
  {
    id: 3,
    sender: "Samantha Smith",
    text: "Can you share the details for the Tree Planting event?",
    time: "3 days ago",
  },
  {
    id: 4,
    sender: "John Doe",
    text: "Looking forward to volunteering together at the Animal Shelter!",
    time: "5 days ago",
  },
];

function Messages() {
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  const handleReplyClick = (id) => {
    setReplyingTo(replyingTo === id ? null : id);
    setReplyText("");
  };

  const handleSendReply = (id) => {
    if (!replyText.trim()) return;
    alert(`Reply sent to message ${id}: ${replyText}`);
    setReplyText("");
    setReplyingTo(null);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-blue-800 mb-6">Messages</h2>

      <div className="space-y-6">
        {sampleMessages.map(({ id, sender, text, time }) => (
          <div
            key={id}
            className="bg-white rounded-xl shadow p-5 hover:shadow-md transition relative"
          >
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="w-10 h-10 flex items-center justify-center bg-blue-200 text-blue-800 font-bold rounded-full">
                {sender.split(" ").map((n) => n[0]).join("")}
              </div>

              {/* Message content */}
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-blue-800">{sender}</span>
                  <span className="text-sm text-gray-500">{time}</span>
                </div>

                <p className="text-gray-800 mb-3 bg-gray-100 p-3 rounded-lg">
                  {text}
                </p>

                <button
                  onClick={() => handleReplyClick(id)}
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  {replyingTo === id ? "Cancel" : "Reply"}
                </button>

                {replyingTo === id && (
                  <div className="mt-4">
                    <textarea
                      className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                      rows={3}
                      placeholder={`Reply to ${sender}...`}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        onClick={() => handleSendReply(id)}
                        className="bg-blue-600 text-white text-sm px-4 py-1.5 rounded hover:bg-blue-700 transition"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Messages;
