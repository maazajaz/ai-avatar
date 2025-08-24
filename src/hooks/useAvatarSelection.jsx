import { createContext, useContext, useState } from "react";

// Available avatars configuration
const AVATARS = [
  {
    id: "avatar1",
    name: "Sarah",
    url: "/models/64f1a714fe61576b46f27ca2.glb",
    description: "Smart and witty"
  },
  {
    id: "avatar2", 
    name: "Emma",
    url: "https://models.readyplayer.me/68ab3ecbe05b84c2efb163bb.glb",
    description: "Professional and elegant"
  },
  {
    id: "avatar3",
    name: "Luna",
    url: "https://models.readyplayer.me/68ab413e75e83eeb00666d6b.glb", 
    description: "Creative and artistic"
  },
  {
    id: "avatar4",
    name: "Maya",
    url: "https://models.readyplayer.me/68ab41ef75e83eeb0066801a.glb",
    description: "Adventurous and fun"
  },
  {
    id: "avatar5",
    name: "Zoe",
    url: "https://models.readyplayer.me/68ab423875e83eeb00668731.glb",
    description: "Friendly and cheerful"
  }
];

const AvatarSelectionContext = createContext(null);

export function AvatarSelectionProvider({ children }) {
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [isLoading, setIsLoading] = useState(false);

  const changeAvatar = (avatar) => {
    console.log("Changing avatar from", selectedAvatar.name, "to", avatar.name);
    setIsLoading(true);
    setSelectedAvatar(avatar);
    // Set loading to false after a brief delay to allow for model loading
    setTimeout(() => {
      setIsLoading(false);
      console.log("Avatar change complete:", avatar.name);
    }, 1000);
  };

  const contextValue = { 
    selectedAvatar, 
    setSelectedAvatar: changeAvatar,
    availableAvatars: AVATARS,
    isLoading
  };

  return (
    <AvatarSelectionContext.Provider value={contextValue}>
      {children}
    </AvatarSelectionContext.Provider>
  );
}

export function useAvatarSelection() {
  const context = useContext(AvatarSelectionContext);
  if (!context) {
    throw new Error("useAvatarSelection must be used within AvatarSelectionProvider");
  }
  return context;
}

export { AVATARS };
