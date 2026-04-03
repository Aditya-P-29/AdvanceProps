import { FaStar, FaUserCircle } from "react-icons/fa";
import { useState } from "react";

// ✅ UserProfileCard component
// Accepts three props: user (object), theme (object), actions (object)
function UserProfileCard({ user, theme, actions }) {
  return (
    <div
      className={`p-6 rounded-xl shadow-md transition-transform hover:scale-[1.02] 
        ${theme.backgroundColor} ${theme.textColor}`}
    >
      {/* Header section with avatar + user info */}
      <div className="flex items-center gap-4 mb-4">
        <div
          className={`w-16 h-16 rounded-full ${theme.avatarBg} flex items-center justify-center text-2xl`}
        >
          {user.avatar} {/* Avatar icon passed in props */}
        </div>
        <div>
          <h3 className="text-xl font-bold">{user.name}</h3>
          <p className="text-sm opacity-80 font-semibold">{user.email}</p>
          {/* Role and status badges */}
          <div className="flex gap-2 mt-2 text-xs font-medium">
            <span className={`px-3 py-1 rounded-full ${theme.badgeBg}`}>
              {user.role}
            </span>
            <span className={`px-3 py-1 rounded-full ${theme.badgeBg}`}>
              {user.status}
            </span>
          </div>
        </div>
      </div>

      {/* Stats section (posts, followers, following) */}
      {user.stats && (
        <div className="grid grid-cols-3 gap-4 text-center mb-4">
          {Object.entries(user.stats).map(([key, value]) => (
            <div key={key}>
              <p className="text-lg font-bold">{value}</p>
              <p className="text-xs opacity-90 capitalize font-bold">{key}</p>
            </div>
          ))}
        </div>
      )}

      {/* Action buttons (primary + secondary) */}
      {actions && (
        <div className="flex gap-3">
          <button
            onClick={actions.primary.onClick}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${actions.primary.className}`}
          >
            {actions.primary.label}
          </button>
          <button
            onClick={actions.secondary.onClick}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${actions.secondary.className}`}
          >
            {actions.secondary.label}
          </button>
        </div>
      )}
    </div>
  );
}

// ✅ ComplexProps demo component
function ComplexProps() {
  const [message, setMessage] = useState(""); // state to show feedback when actions are clicked

  // Array of user objects, each with nested props for user, theme, and actions
  const users = [
    {
      user: {
        name: "Alice Johnson",
        email: "alice@gmail.com",
        avatar: <FaStar />, // icon passed as JSX
        role: "Admin",
        status: "Active",
        stats: {
          posts: 145,
          followers: 201,
          following: 285,
        },
      },
      theme: {
        backgroundColor: "bg-gradient-to-br from-purple-100 to-blue-100",
        textColor: "text-gray-800",
        avatarBg: "bg-purple-300",
        badgeBg: "bg-purple-200",
      },
      actions: {
        primary: {
          label: "View Profile",
          onClick: () => setMessage("Viewing Alice's profile"),
          className: "bg-purple-500 text-white hover:bg-purple-600",
        },
        secondary: {
          label: "Message",
          onClick: () => setMessage("Opening message to Alice"),
          className: "bg-yellow-400 text-white hover:bg-yellow-500",
        },
      },
    },
    {
      user: {
        name: "Brian Lee",
        email: "brian.lee@example.com",
        avatar: <FaUserCircle />,
        role: "Editor",
        status: "Pending",
        stats: {
          posts: 87,
          followers: 120,
          following: 98,
        },
      },
      theme: {
        backgroundColor: "bg-gradient-to-br from-green-100 to-teal-100",
        textColor: "text-gray-900",
        avatarBg: "bg-green-300",
        badgeBg: "bg-green-200",
      },
      actions: {
        primary: {
          label: "Approve User",
          onClick: () => setMessage("Approving Brian’s account"),
          className: "bg-green-500 text-white hover:bg-green-600",
        },
        secondary: {
          label: "Send Reminder",
          onClick: () => setMessage("Sending reminder to Brian"),
          className: "bg-blue-400 text-white hover:bg-blue-500",
        },
      },
    },
  ];

  return (
    <div className="space-y-8 bg-white rounded-xl p-4 pl-4">
      <h2 className="text-2xl font-bold underline mt-5">Complex/Nested Props:</h2>
      <p className="text-lg">
        Props can be arrays or objects containing multiple values. 
        Child components can destructure them for easier access.
      </p>

      <h3 className="text-xl font-bold">User Profile Cards</h3>
      {/* Render each user card by spreading props into UserProfileCard */}
      <div className="grid md:grid-cols-2 gap-6">
        {users.map((userData, index) => (
          <UserProfileCard key={index} {...userData} />
        ))}
      </div>

      {/* Show feedback message when an action button is clicked */}
      {message && (
        <div className="mt-4 p-3 bg-gray-400 rounded-lg text-sm text-black font-semibold">
          {message}
        </div>
      )}
    </div>
  );
}

export default ComplexProps;