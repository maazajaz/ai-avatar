import { useState, useRef, useEffect } from "react";

// Simple avatar data
const AVATAR_DATA = [
  { id: 1, name: "Sarah", url: "/models/64f1a714fe61576b46f27ca2.glb" },
  { id: 2, name: "Emma", url: "https://models.readyplayer.me/68ab3ecbe05b84c2efb163bb.glb" },
  { id: 3, name: "Luna", url: "https://models.readyplayer.me/68ab413e75e83eeb00666d6b.glb" },
  { id: 4, name: "Maya", url: "https://models.readyplayer.me/68ab41ef75e83eeb0066801a.glb" },
  { id: 5, name: "Zoe", url: "https://models.readyplayer.me/68ab423875e83eeb00668731.glb" }
];

export const SimpleAvatarSelector = ({ onAvatarChange, currentAvatarId = 1 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const currentAvatar = AVATAR_DATA.find(a => a.id === currentAvatarId) || AVATAR_DATA[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (avatar) => {
    console.log("SimpleAvatarSelector: selecting avatar", avatar);
    onAvatarChange(avatar);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto bg-purple-500 hover:bg-purple-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[200px] transition-all duration-200 z-50"
      >
        <div className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
          <span className="text-sm font-bold">{currentAvatar.name[0]}</span>
        </div>
        <div className="flex-1 text-left">
          <div className="font-semibold text-sm">{currentAvatar.name}</div>
          <div className="text-xs opacity-80">Click to change</div>
        </div>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white bg-opacity-95 backdrop-blur-md rounded-lg shadow-xl border border-white border-opacity-20 z-[9999] max-h-80 overflow-y-auto">
          {AVATAR_DATA.map((avatar) => (
            <button
              key={avatar.id}
              onClick={() => handleSelect(avatar)}
              className={`w-full px-4 py-3 text-left hover:bg-purple-100 hover:bg-opacity-50 transition-colors duration-150 flex items-center gap-3 pointer-events-auto ${
                currentAvatarId === avatar.id ? "bg-purple-100 bg-opacity-30" : ""
              } first:rounded-t-lg last:rounded-b-lg`}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-semibold">
                {avatar.name[0]}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-800 text-sm">{avatar.name}</div>
                <div className="text-xs text-gray-600">Avatar {avatar.id}</div>
              </div>
              {currentAvatarId === avatar.id && (
                <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export { AVATAR_DATA };
