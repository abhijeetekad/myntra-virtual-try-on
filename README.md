# Myntra Virtual Try-On Chrome Extension

A Chrome Extension (Manifest V3) that enhances online shopping by integrating Google's Gemini API for virtual try-on capabilities on Myntra. Try on clothes virtually while browsing!

## 🎯 Why This Extension?

Online shopping faces a fundamental challenge: customers can't try on clothes before buying. This leads to:
- High return rates in fashion e-commerce
- Customer hesitation in making purchases
- Uncertainty about how items will look

Our extension provides a simple solution: real-time, AI-powered virtual try-ons.

## 🤖 Why Gemini API?

We chose Google's Gemini 1.5 Flash because:

1. **Powerful Image Generation**
   - Excellent image-to-image transformation
   - Maintains clothing details and patterns
   - Preserves product authenticity

2. **Free Tier Benefits**
   - 60 requests per minute free quota
   - No credit card required
   - Perfect for personal use and testing

3. **Simple Integration**
   - Straightforward REST API
   - Clear documentation
   - Active community support

## 🛠️ Tech Stack

### Frontend (React)
- **React 18**
  - Component-based architecture
  - Hooks for state management
  - Context API for global state

- **Styling**
  - CSS Modules for component styles
  - Material-UI for UI components
  - Responsive design

### Chrome Extension
- **Manifest V3**
  - Service Workers for background tasks
  - Enhanced security
  - Modern APIs

### Storage
- **Chrome Storage API**
  - `chrome.storage.local` for data persistence
  - Simple and effective
  - Built-in quota management

### AI Integration
- **Gemini API**
  - REST API calls
  - Basic retry mechanism
  - Error handling

## 📁 Project Structure

```
myntra-virtual-try-on/
├── src/
│   ├── components/
│   │   ├── Popup/
│   │   │   ├── PhotoUpload.tsx
│   │   │   ├── Preview.tsx
│   │   │   └── Settings.tsx
│   │   └── Common/
│   │       ├── Button.tsx
│   │       └── Loading.tsx
│   ├── contexts/
│   │   └── PhotoContext.tsx
│   ├── hooks/
│   │   ├── useStorage.ts
│   │   └── useGemini.ts
│   ├── services/
│   │   ├── geminiAPI.ts
│   │   └── storageService.ts
│   └── utils/
│       ├── imageProcessing.ts
│       └── constants.ts
├── public/
│   ├── manifest.json
│   └── icons/
└── scripts/
    ├── content.ts
    └── background.ts
```

## 🔧 Development Setup

1. **Prerequisites**
   ```bash
   node >= 16.0.0
   npm >= 7.0.0
   ```

2. **Installation**
   ```bash
   git clone [repository-url]
   cd myntra-virtual-try-on
   npm install
   ```

3. **Development**
   ```bash
   npm run dev     # Start development
   npm run build   # Create production build
   ```

## 📥 Installation Guide

### For Development/Testing

1. Clone the repository
2. Run `npm install && npm run build`
3. Open Chrome and go to `chrome://extensions/`
4. Enable "Developer mode" (top-right)
5. Click "Load unpacked"
6. Select the `dist` folder from your build

### For Users (Free Distribution)

The extension is available for free! You can install it in two ways:

1. **Direct Download from GitHub**
   - Go to our GitHub Releases page
   - Download the latest `.zip` file
   - Extract the folder
   - Load in Chrome using Developer Mode (steps above)

2. **Build from Source**
   - Clone the repository
   - Follow the development setup steps
   - Load the built extension

Note: We're keeping this free and open source! No Chrome Web Store fees required.

## 🔑 API Key Handling

### Current Method (Phase 1)
Currently, the extension requires a simple one-time setup of your Gemini API key:

1. **Get Your Free API Key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a free account (no credit card needed)
   - Generate your API key

2. **Configure the Extension**
   - Copy `config/config.example.js` to `config.js`
   - Open `config.js` in any text editor
   - Paste your API key where indicated
   - Save the file and build the extension

This method is currently active and works well for developers and technical users.

### Planned Improvement (Phase 2)
In an upcoming release, we'll make API key management more user-friendly:

1. **Easy Setup**
   - New Settings tab in the extension popup
   - Simple input field for your API key
   - One-click save functionality

2. **Better Security**
   - API key stored securely in `chrome.storage.local`
   - No file editing required
   - No rebuilding needed

3. **User Experience**
   - Clear instructions in the UI
   - Validation of API key format
   - Instant feedback on key validity

This improvement will make the extension more accessible for all users. Stay tuned for this update!

## 💡 Key Features

### Photo Management
- Upload your photo
- See instant preview
- Simple reset option

### Try-On Process
1. **Detection**
   - Finds product images on Myntra
   - Maintains original image quality

2. **Processing**
   - Sends to Gemini API
   - Applies try-on effect
   - Shows result instantly

## 🔒 Privacy & Security

- Photos stored only in your browser
- No external servers except Gemini API
- API calls are secure and encrypted
- Data cleared when extension is removed

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📚 Documentation & Demo

### GitHub Pages (Free Hosting)
We host our documentation directly from our repository using GitHub Pages. Visit [project-url].github.io for:
- Live demos
- Usage guides
- API documentation
- Installation instructions

### Local Documentation
Detailed documentation is available in the `/docs` folder of the repository.

## 🎯 Future Plans (v1.x)

1. **Core Improvements**
   - Better image processing
   - Faster API response handling
   - Enhanced UI/UX
   - User-friendly API key management (Phase 2)

2. **Feature Ideas**
   - Support for more product types
   - Basic image adjustments
   - Simple preferences saving

## 📄 License

MIT License - see LICENSE.md

## 🙋‍♂️ Support

- GitHub Issues for bug reports
- Discussions tab for questions
- Pull Requests welcome!

---

**Note**: This is a free, open-source project not affiliated with Myntra or Google.