import { Loader } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Leva } from "leva";
import { useState, useEffect } from "react";
import { Experience } from "./components/Experience";
import { UI } from "./components/UI";
import { AVATAR_DATA } from "./components/SimpleAvatarSelector";

function App() {
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_DATA[0]);

  useEffect(() => {
    console.log("App: selectedAvatar changed to:", selectedAvatar);
  }, [selectedAvatar]);

  const handleAvatarChange = (newAvatar) => {
    console.log("App: Avatar changing from", selectedAvatar.name, "to", newAvatar.name);
    console.log("App: Old avatar URL:", selectedAvatar.url);
    console.log("App: New avatar URL:", newAvatar.url);
    setSelectedAvatar(newAvatar);
    console.log("App: Avatar state updated");
  };

  return (
    <>
      <Loader />
      <Leva hidden />
      <UI selectedAvatar={selectedAvatar} onAvatarChange={handleAvatarChange} />
      <Canvas shadows camera={{ position: [0, 0, 1], fov: 30 }}>
        <Experience selectedAvatar={selectedAvatar} />
      </Canvas>
    </>
  );
}

export default App;
