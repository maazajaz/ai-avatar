import { useState, useRef, useEffect } from "react";
import { useAvatarSelection } from "../hooks/useAvatarSelection";

export const AvatarDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { selectedAvatar, setSelectedAvatar, availableAvatars, isLoading } = useAvatarSelection();
  const dropdownRef = useRef(null);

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

  const handleAvatarSelect = (avatar) => {
    console.log("Selected avatar:", avatar);
    setSelectedAvatar(avatar);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading}
        className={`pointer-events-auto bg-purple-500 hover:bg-purple-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[200px] transition-all duration-200 ${
          isLoading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <div className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <div className="flex-1 text-left">
          <div className="font-semibold text-sm">
            {isLoading ? "Loading..." : selectedAvatar.name}
          </div>
          <div className="text-xs opacity-80">
            {isLoading ? "Switching avatar..." : selectedAvatar.description}
          </div>
        </div>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white bg-opacity-95 backdrop-blur-md rounded-lg shadow-xl border border-white border-opacity-20 z-50 max-h-80 overflow-y-auto">
          {availableAvatars.map((avatar) => (
            <button
              key={avatar.id}
              onClick={() => handleAvatarSelect(avatar)}
              className={`w-full px-4 py-3 text-left hover:bg-purple-100 hover:bg-opacity-50 transition-colors duration-150 flex items-center gap-3 ${
                selectedAvatar.id === avatar.id
                  ? "bg-purple-100 bg-opacity-30"
                  : ""
              } first:rounded-t-lg last:rounded-b-lg`}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-sm font-semibold">
                {avatar.name[0]}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-800 text-sm">
                  {avatar.name}
                </div>
                <div className="text-xs text-gray-600">
                  {avatar.description}
                </div>
              </div>
              {selectedAvatar.id === avatar.id && (
                <svg
                  className="w-4 h-4 text-purple-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
