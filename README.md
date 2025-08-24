# AI Avatar - Virtual Girlfriend with Avatar Selection

A React Three.js application featuring an interactive virtual girlfriend with multiple avatar options and real-time avatar switching.

## 🌟 Features

### Avatar Selection System
- **5 Different Avatars**: Choose from Sarah, Emma, Luna, Maya, and Zoe
- **Dropdown Interface**: Elegant purple dropdown with avatar previews
- **Real-time Switching**: Instant avatar changes without page reload
- **Visual Feedback**: Loading states and smooth transitions

### Interactive UI
- **Chat Interface**: Send messages to your virtual girlfriend
- **Camera Controls**: Zoom in/out functionality
- **Green Screen Mode**: For content creation
- **Responsive Design**: Works on different screen sizes

### Technical Features
- **React Three.js**: 3D rendering and animations
- **GLTF Model Loading**: Support for Ready Player Me avatars
- **Animation System**: Facial expressions and body animations
- **Voice Integration**: Text-to-speech capabilities
- **Modern UI**: Glassmorphism effects with Tailwind CSS

## 🚀 Getting Started

![Video Thumbnail](https://img.youtube.com/vi/EzzcEL_1o9o/maxresdefault.jpg)

[Original Video Tutorial](https://youtu.be/EzzcEL_1o9o)

The backend is [here](https://github.com/wass08/r3f-virtual-girlfriend-backend).

### Installation
```bash
# Clone the repository
git clone https://github.com/maazajaz/ai-avatar.git

# Navigate to project directory
cd ai-avatar

# Install dependencies
yarn install

# Start development server
yarn dev
```

## 🎯 Avatar Selection

The application includes 5 unique avatars:

| Avatar | Name | Description |
|--------|------|-------------|
| 👩 | Sarah | Smart and witty |
| 👱‍♀️ | Emma | Professional and elegant |
| 🧑‍🎨 | Luna | Creative and artistic |
| 🏃‍♀️ | Maya | Adventurous and fun |
| 😊 | Zoe | Friendly and cheerful |

### Usage
1. Open http://localhost:5173 in your browser
2. Click the purple dropdown in the top-right corner to select an avatar
3. Use the blue test button for quick avatar switching
4. Chat with your virtual girlfriend using the message input
5. Use camera controls to zoom in/out

## 🛠️ Technical Architecture

### Components
- `Avatar.jsx` - 3D avatar rendering and animations
- `SimpleAvatarSelector.jsx` - Dropdown avatar selection UI
- `UI.jsx` - Main user interface layout
- `Experience.jsx` - 3D scene management
- `App.jsx` - Root component with state management

### Key Technologies
- **React 18** - UI framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React Three.js integration
- **React Three Drei** - Useful helpers
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## 📞 Contact

- GitHub: [@maazajaz](https://github.com/maazajaz)
- Repository: [ai-avatar](https://github.com/maazajaz/ai-avatar)

---

Built with ❤️ using React Three.js
