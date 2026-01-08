# Multilingual Text-to-Speech Web Application

A modern web application that converts text to speech in multiple languages with different accents and voice options.

## Features

- **Multilingual Support**: 14+ languages including English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Hindi, and Arabic
- **Multiple Accents**: Different regional accents for supported languages (US/UK English, Spain/Mexico Spanish, etc.)
- **Voice Selection**: Choose from available system voices for each language
- **Audio Controls**: Adjustable speed, pitch, and volume
- **Playback Controls**: Play, pause, resume, and stop functionality
- **Modern UI**: Responsive design with Bootstrap and custom styling

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Web Speech API)
- **Backend**: Node.js with Express
- **UI Framework**: Bootstrap 5
- **API**: Web Speech API (SpeechSynthesis)

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```
   
   For development with auto-reload:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

1. Enter text in the text area
2. Select your preferred language and accent
3. Choose a voice from the available options
4. Adjust speed, pitch, and volume as needed
5. Click "Speak" to hear the text
6. Use pause/resume and stop controls as needed

## Supported Languages & Accents

- **English**: US, UK, Australia, Canada, India
- **Spanish**: Spain, Mexico, Argentina  
- **French**: France, Canada
- **Portuguese**: Brazil, Portugal
- **Chinese**: Mainland, Taiwan, Hong Kong
- **German, Italian, Russian, Japanese, Korean, Hindi, Arabic**

## Voice Features

- **Multiple Personas**: Different people/speakers for each language
- **Gender Options**: Male and female voices available
- **Accent Variations**: Regional accents automatically detected
- **Voice Quality**: Local (🔊) and cloud-based (☁️) voices
- **Smart Grouping**: Voices organized by accent and gender

## Browser Compatibility

This application uses the Web Speech API, which is supported in:
- Chrome 33+
- Edge 14+
- Safari 7+
- Firefox 49+

## Notes

- Voice availability depends on your operating system and browser
- Some languages may have limited voice options
- Internet connection may be required for some voices