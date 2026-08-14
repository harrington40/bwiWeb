// Configuration loader for AI API keys
// This file can load from environment variables or .env file

class ConfigLoader {
    constructor() {
        this.config = {
            OPENAI_API_KEY: '',
            DEEPSEEK_API_KEY: '',
            OPENAI_API_URL: 'https://api.openai.com/v1/chat/completions',
            DEEPSEEK_API_URL: 'https://api.deepseek.com/v1/chat/completions'
        };
        
        this.loadConfig();
    }
    
    loadConfig() {
        // Try to load from environment variables (if using a build system)
        if (typeof process !== 'undefined' && process.env) {
            this.config.OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
            this.config.DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || '';
        }
        
        // For development, you can set keys here directly
        // WARNING: Never commit actual API keys to version control
        // this.config.OPENAI_API_KEY = 'sk-your-key-here';
        // this.config.DEEPSEEK_API_KEY = 'your-key-here';
    }
    
    getConfig() {
        return this.config;
    }
    
    setAPIKey(provider, key) {
        if (provider === 'openai') {
            this.config.OPENAI_API_KEY = key;
        } else if (provider === 'deepseek') {
            this.config.DEEPSEEK_API_KEY = key;
        }
    }
    
    hasOpenAI() {
        return !!this.config.OPENAI_API_KEY;
    }
    
    hasDeepSeek() {
        return !!this.config.DEEPSEEK_API_KEY;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ConfigLoader;
}
