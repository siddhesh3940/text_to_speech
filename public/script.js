class MultilingualTTS {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voices = [];
        this.currentUtterance = null;
        this.isPaused = false;
        this.languageGroups = {};
        
        this.initializeElements();
        this.loadVoices();
        this.bindEvents();
    }
    
    initializeElements() {
        this.textInput = document.getElementById('textInput');
        this.languageSelect = document.getElementById('languageSelect');
        this.voiceSelect = document.getElementById('voiceSelect');
        this.rateSlider = document.getElementById('rateSlider');
        this.pitchSlider = document.getElementById('pitchSlider');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.rateValue = document.getElementById('rateValue');
        this.pitchValue = document.getElementById('pitchValue');
        this.volumeValue = document.getElementById('volumeValue');
        this.speakBtn = document.getElementById('speakBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.testBtn = document.getElementById('testBtn');
        this.status = document.getElementById('status');
        this.voiceInfo = document.getElementById('voiceInfo');
        this.languageList = document.getElementById('languageList');
        this.voiceCount = document.getElementById('voiceCount');
    }
    
    loadVoices() {
        const loadVoicesHandler = () => {
            this.voices = this.synth.getVoices();
            if (this.voices.length > 0) {
                this.organizeVoicesByLanguage();
                this.populateLanguageSelect();
                this.updateStatistics();
            }
        };
        
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = loadVoicesHandler;
        }
        
        // Multiple fallbacks for different browsers
        setTimeout(loadVoicesHandler, 100);
        setTimeout(loadVoicesHandler, 500);
        setTimeout(loadVoicesHandler, 1000);
    }
    
    organizeVoicesByLanguage() {
        this.languageGroups = {};
        
        this.voices.forEach((voice, index) => {
            const langCode = voice.lang;
            const baseLang = langCode.split('-')[0];
            
            if (!this.languageGroups[langCode]) {
                this.languageGroups[langCode] = {
                    name: this.getLanguageName(langCode),
                    voices: [],
                    baseLang: baseLang
                };
            }
            
            this.languageGroups[langCode].voices.push({
                voice: voice,
                index: index,
                name: voice.name,
                gender: this.detectGender(voice.name),
                quality: voice.localService ? 'Local' : 'Cloud',
                accent: this.getAccent(langCode)
            });
        });
    }
    
    detectGender(voiceName) {
        const name = voiceName.toLowerCase();
        const maleKeywords = ['male', 'man', 'david', 'alex', 'daniel', 'mark', 'paul', 'jorge', 'diego', 'carlos', 'thomas', 'martin'];
        const femaleKeywords = ['female', 'woman', 'samantha', 'victoria', 'karen', 'susan', 'monica', 'paulina', 'marie', 'amelie', 'anna', 'petra'];
        
        if (maleKeywords.some(keyword => name.includes(keyword))) return 'Male';
        if (femaleKeywords.some(keyword => name.includes(keyword))) return 'Female';
        return 'Unknown';
    }
    
    getAccent(langCode) {
        const accents = {
            'en-US': 'US English',
            'en-GB': 'British English',
            'en-AU': 'Australian English',
            'en-CA': 'Canadian English',
            'en-IN': 'Indian English',
            'en-ZA': 'South African English',
            'es-ES': 'Spain Spanish',
            'es-MX': 'Mexican Spanish',
            'es-AR': 'Argentinian Spanish',
            'es-US': 'US Spanish',
            'fr-FR': 'France French',
            'fr-CA': 'Canadian French',
            'pt-BR': 'Brazilian Portuguese',
            'pt-PT': 'European Portuguese',
            'zh-CN': 'Mainland Chinese',
            'zh-TW': 'Taiwanese Chinese',
            'zh-HK': 'Hong Kong Chinese',
            'de-DE': 'German',
            'it-IT': 'Italian',
            'ru-RU': 'Russian',
            'ja-JP': 'Japanese',
            'ko-KR': 'Korean',
            'hi-IN': 'Hindi',
            'ar-SA': 'Arabic'
        };
        
        return accents[langCode] || this.getLanguageName(langCode);
    }
    
    populateLanguageSelect() {
        this.languageSelect.innerHTML = '<option value="">Select a language</option>';
        
        // Sort languages by name
        const sortedLangs = Object.entries(this.languageGroups)
            .sort((a, b) => a[1].name.localeCompare(b[1].name));
        
        sortedLangs.forEach(([langCode, langData]) => {
            const option = document.createElement('option');
            option.value = langCode;
            option.textContent = `${langData.name} (${langData.voices.length} voices)`;
            this.languageSelect.appendChild(option);
        });
    }
    
    populateVoiceSelect() {
        const selectedLang = this.languageSelect.value;
        this.voiceSelect.innerHTML = '<option value="">Select a voice</option>';
        
        if (!selectedLang || !this.languageGroups[selectedLang]) {
            this.voiceInfo.textContent = 'Select a voice';
            return;
        }
        
        const voices = this.languageGroups[selectedLang].voices;
        
        // Group voices by gender
        const maleVoices = voices.filter(v => v.gender === 'Male');
        const femaleVoices = voices.filter(v => v.gender === 'Female');
        const unknownVoices = voices.filter(v => v.gender === 'Unknown');
        
        // Add male voices
        if (maleVoices.length > 0) {
            const maleGroup = document.createElement('optgroup');
            maleGroup.label = `👨 Male Voices (${maleVoices.length})`;
            maleVoices.forEach(voiceData => {
                const option = document.createElement('option');
                option.value = voiceData.index;
                option.textContent = `${voiceData.name} ${voiceData.quality === 'Local' ? '🔊' : '☁️'}`;
                maleGroup.appendChild(option);
            });
            this.voiceSelect.appendChild(maleGroup);
        }
        
        // Add female voices
        if (femaleVoices.length > 0) {
            const femaleGroup = document.createElement('optgroup');
            femaleGroup.label = `👩 Female Voices (${femaleVoices.length})`;
            femaleVoices.forEach(voiceData => {
                const option = document.createElement('option');
                option.value = voiceData.index;
                option.textContent = `${voiceData.name} ${voiceData.quality === 'Local' ? '🔊' : '☁️'}`;
                femaleGroup.appendChild(option);
            });
            this.voiceSelect.appendChild(femaleGroup);
        }
        
        // Add unknown gender voices
        if (unknownVoices.length > 0) {
            const unknownGroup = document.createElement('optgroup');
            unknownGroup.label = `🎤 Other Voices (${unknownVoices.length})`;
            unknownVoices.forEach(voiceData => {
                const option = document.createElement('option');
                option.value = voiceData.index;
                option.textContent = `${voiceData.name} ${voiceData.quality === 'Local' ? '🔊' : '☁️'}`;
                unknownGroup.appendChild(option);
            });
            this.voiceSelect.appendChild(unknownGroup);
        }
    }
    
    updateVoiceInfo() {
        const selectedVoiceIndex = this.voiceSelect.value;
        if (!selectedVoiceIndex) {
            this.voiceInfo.textContent = 'Select a voice';
            return;
        }
        
        const voice = this.voices[selectedVoiceIndex];
        const selectedLang = this.languageSelect.value;
        const voiceData = this.languageGroups[selectedLang].voices.find(v => v.index == selectedVoiceIndex);
        
        this.voiceInfo.innerHTML = `
            <strong>${voiceData.gender}</strong> • 
            <span class="badge bg-${voice.localService ? 'success' : 'info'}">${voiceData.quality}</span> • 
            ${this.getAccent(voice.lang)}
        `;
    }
    
    updateStatistics() {
        const totalLanguages = Object.keys(this.languageGroups).length;
        const totalVoices = this.voices.length;
        
        // Get unique base languages
        const baseLanguages = new Set();
        Object.values(this.languageGroups).forEach(lang => {
            baseLanguages.add(lang.baseLang);
        });
        
        this.languageList.textContent = `${baseLanguages.size} base languages, ${totalLanguages} variants`;
        this.voiceCount.textContent = `${totalVoices} total voices available`;
    }
    
    getLanguageName(langCode) {
        const langNames = {
            'en-US': 'English (US)', 'en-GB': 'English (UK)', 'en-AU': 'English (Australia)',
            'en-CA': 'English (Canada)', 'en-IN': 'English (India)', 'en-ZA': 'English (South Africa)',
            'es-ES': 'Spanish (Spain)', 'es-MX': 'Spanish (Mexico)', 'es-AR': 'Spanish (Argentina)',
            'es-US': 'Spanish (US)', 'fr-FR': 'French (France)', 'fr-CA': 'French (Canada)',
            'de-DE': 'German', 'it-IT': 'Italian', 'pt-BR': 'Portuguese (Brazil)',
            'pt-PT': 'Portuguese (Portugal)', 'ru-RU': 'Russian', 'ja-JP': 'Japanese',
            'ko-KR': 'Korean', 'zh-CN': 'Chinese (Simplified)', 'zh-TW': 'Chinese (Traditional)',
            'zh-HK': 'Chinese (Hong Kong)', 'hi-IN': 'Hindi', 'ar-SA': 'Arabic',
            'nl-NL': 'Dutch', 'sv-SE': 'Swedish', 'da-DK': 'Danish', 'no-NO': 'Norwegian',
            'fi-FI': 'Finnish', 'pl-PL': 'Polish', 'tr-TR': 'Turkish', 'th-TH': 'Thai',
            'he-IL': 'Hebrew', 'cs-CZ': 'Czech', 'hu-HU': 'Hungarian', 'ro-RO': 'Romanian'
        };
        
        if (langNames[langCode]) return langNames[langCode];
        
        const baseLang = langCode.split('-')[0];
        const baseNames = {
            'en': 'English', 'es': 'Spanish', 'fr': 'French', 'de': 'German',
            'it': 'Italian', 'pt': 'Portuguese', 'ru': 'Russian', 'ja': 'Japanese',
            'ko': 'Korean', 'zh': 'Chinese', 'hi': 'Hindi', 'ar': 'Arabic',
            'nl': 'Dutch', 'sv': 'Swedish', 'da': 'Danish', 'no': 'Norwegian',
            'fi': 'Finnish', 'pl': 'Polish', 'tr': 'Turkish', 'th': 'Thai'
        };
        
        return baseNames[baseLang] || langCode.toUpperCase();
    }
    
    bindEvents() {
        this.languageSelect.addEventListener('change', () => {
            this.populateVoiceSelect();
            this.updateVoiceInfo();
        });
        
        this.voiceSelect.addEventListener('change', () => {
            this.updateVoiceInfo();
        });
        
        this.rateSlider.addEventListener('input', (e) => {
            this.rateValue.textContent = parseFloat(e.target.value).toFixed(1);
        });
        
        this.pitchSlider.addEventListener('input', (e) => {
            this.pitchValue.textContent = parseFloat(e.target.value).toFixed(1);
        });
        
        this.volumeSlider.addEventListener('input', (e) => {
            this.volumeValue.textContent = parseFloat(e.target.value).toFixed(1);
        });
        
        this.speakBtn.addEventListener('click', () => this.speak());
        this.pauseBtn.addEventListener('click', () => this.pauseResume());
        this.stopBtn.addEventListener('click', () => this.stop());
        this.testBtn.addEventListener('click', () => this.testVoice());
    }
    
    getTestText(langCode) {
        const testTexts = {
            'en': 'Hello! This is a test of the text-to-speech system.',
            'es': '¡Hola! Esta es una prueba del sistema de texto a voz.',
            'fr': 'Bonjour! Ceci est un test du système de synthèse vocale.',
            'de': 'Hallo! Dies ist ein Test des Text-zu-Sprache-Systems.',
            'it': 'Ciao! Questo è un test del sistema di sintesi vocale.',
            'pt': 'Olá! Este é um teste do sistema de texto para fala.',
            'ru': 'Привет! Это тест системы синтеза речи.',
            'ja': 'こんにちは！これは音声合成システムのテストです。',
            'ko': '안녕하세요! 이것은 텍스트 음성 변환 시스템의 테스트입니다.',
            'zh': '你好！这是文本转语音系统的测试。',
            'hi': 'नमस्ते! यह टेक्स्ट-टू-स्पीच सिस्टम का परीक्षण है।',
            'ar': 'مرحباً! هذا اختبار لنظام تحويل النص إلى كلام.'
        };
        
        const baseLang = langCode.split('-')[0];
        return testTexts[baseLang] || testTexts['en'];
    }
    
    testVoice() {
        const selectedLang = this.languageSelect.value;
        if (!selectedLang) {
            this.showStatus('Please select a language first', 'error');
            return;
        }
        
        const testText = this.getTestText(selectedLang);
        const originalText = this.textInput.value;
        this.textInput.value = testText;
        this.speak();
        
        // Restore original text after a delay
        setTimeout(() => {
            this.textInput.value = originalText;
        }, 1000);
    }
    
    speak() {
        const text = this.textInput.value.trim();
        
        if (!text) {
            this.showStatus('Please enter some text to speak', 'error');
            return;
        }
        
        if (this.synth.speaking) {
            this.synth.cancel();
        }
        
        this.currentUtterance = new SpeechSynthesisUtterance(text);
        
        // Set voice if selected
        const selectedVoiceIndex = this.voiceSelect.value;
        if (selectedVoiceIndex) {
            this.currentUtterance.voice = this.voices[selectedVoiceIndex];
        }
        
        // Set parameters
        this.currentUtterance.rate = parseFloat(this.rateSlider.value);
        this.currentUtterance.pitch = parseFloat(this.pitchSlider.value);
        this.currentUtterance.volume = parseFloat(this.volumeSlider.value);
        
        // Event handlers
        this.currentUtterance.onstart = () => {
            this.showStatus('Speaking...', 'speaking');
            this.updateButtonStates(true, false, false);
            this.isPaused = false;
        };
        
        this.currentUtterance.onend = () => {
            this.showStatus('Finished speaking', '');
            this.updateButtonStates(false, true, true);
        };
        
        this.currentUtterance.onerror = (event) => {
            this.showStatus(`Error: ${event.error}`, 'error');
            this.updateButtonStates(false, true, true);
        };
        
        this.currentUtterance.onpause = () => {
            if (this.isPaused) {
                this.showStatus('Paused', 'paused');
            }
        };
        
        this.currentUtterance.onresume = () => {
            this.showStatus('Speaking...', 'speaking');
        };
        
        this.synth.speak(this.currentUtterance);
    }
    
    pauseResume() {
        if (this.synth.speaking && !this.synth.paused) {
            this.synth.pause();
            this.isPaused = true;
            this.pauseBtn.innerHTML = '▶️ Resume';
        } else if (this.synth.paused) {
            this.synth.resume();
            this.isPaused = false;
            this.pauseBtn.innerHTML = '⏸️ Pause';
        }
    }
    
    stop() {
        if (this.synth.speaking || this.synth.paused) {
            this.synth.cancel();
            this.showStatus('Stopped', '');
            this.updateButtonStates(false, true, true);
            this.isPaused = false;
        }
    }
    
    updateButtonStates(speaking, pauseDisabled, stopDisabled) {
        this.speakBtn.disabled = speaking;
        this.pauseBtn.disabled = pauseDisabled;
        this.stopBtn.disabled = stopDisabled;
        
        if (!speaking) {
            this.pauseBtn.innerHTML = '⏸️ Pause';
        }
    }
    
    showStatus(message, type) {
        this.status.textContent = message;
        this.status.className = type ? `status-${type}` : '';
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if ('speechSynthesis' in window) {
        new MultilingualTTS();
    } else {
        document.getElementById('status').innerHTML = 
            '<div class="alert alert-danger">Speech synthesis not supported in this browser. Please use Chrome, Edge, Safari, or Firefox.</div>';
    }
});