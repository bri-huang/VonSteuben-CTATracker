// Admin Console JavaScript
class AdminConsole {
    constructor() {
        this.credentials = {
            username: 'admin',
            password: 'vonStrong123'
        };
        
        this.defaultSettings = {
            backgroundColor: '#667eea',
            secondaryColor: '#764ba2',
            accentColor: '#3498db',
            customMessage: '',
            useCustomMessage: false
        };
        
        this.currentSettings = { ...this.defaultSettings };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSettings();
        this.syncColorInputs();
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('login-form');
        loginForm.addEventListener('submit', (e) => this.handleLogin(e));

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        logoutBtn.addEventListener('click', () => this.handleLogout());

        // Color inputs
        const colorInputs = document.querySelectorAll('input[type="color"]');
        colorInputs.forEach(input => {
            input.addEventListener('change', (e) => this.handleColorChange(e));
        });

        // Color text inputs
        const colorTextInputs = document.querySelectorAll('.color-text');
        colorTextInputs.forEach(input => {
            input.addEventListener('input', (e) => this.handleColorTextChange(e));
        });

        // Daily message
        const messageTextarea = document.getElementById('daily-message-text');
        messageTextarea.addEventListener('input', (e) => this.handleMessageChange(e));

        const useCustomMessage = document.getElementById('use-custom-message');
        useCustomMessage.addEventListener('change', (e) => this.handleCustomMessageToggle(e));

        // Action buttons
        const saveBtn = document.getElementById('save-settings');
        saveBtn.addEventListener('click', () => this.saveSettings());

        const resetBtn = document.getElementById('reset-settings');
        resetBtn.addEventListener('click', () => this.resetSettings());

        const openDashboardBtn = document.getElementById('open-dashboard');
        openDashboardBtn.addEventListener('click', () => this.openDashboard());

        // Preview iframe
        const previewIframe = document.getElementById('dashboard-preview');
        previewIframe.addEventListener('load', () => this.updatePreview());
    }

    handleLogin(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorElement = document.getElementById('login-error');

        if (username === this.credentials.username && password === this.credentials.password) {
            this.showAdminDashboard();
            errorElement.textContent = '';
        } else {
            errorElement.textContent = 'Invalid username or password';
            document.getElementById('password').value = '';
        }
    }

    handleLogout() {
        this.showLoginScreen();
        document.getElementById('login-form').reset();
        document.getElementById('login-error').textContent = '';
    }

    showLoginScreen() {
        document.getElementById('login-screen').style.display = 'flex';
        document.getElementById('admin-dashboard').classList.add('hidden');
    }

    showAdminDashboard() {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('admin-dashboard').classList.remove('hidden');
        this.updatePreview();
    }

    handleColorChange(e) {
        const colorInput = e.target;
        const textInput = document.getElementById(colorInput.id + '-text');
        
        if (textInput) {
            textInput.value = colorInput.value;
        }
        
        this.updateSettings();
        this.updatePreview();
    }

    handleColorTextChange(e) {
        const textInput = e.target;
        const colorInput = document.getElementById(textInput.id.replace('-text', ''));
        
        // Validate hex color
        const hexRegex = /^#[0-9A-F]{6}$/i;
        if (hexRegex.test(textInput.value)) {
            colorInput.value = textInput.value;
            this.updateSettings();
            this.updatePreview();
        }
    }

    handleMessageChange(e) {
        this.currentSettings.customMessage = e.target.value;
        this.updatePreview();
    }

    handleCustomMessageToggle(e) {
        this.currentSettings.useCustomMessage = e.target.checked;
        this.updatePreview();
    }

    syncColorInputs() {
        const colorInputs = document.querySelectorAll('input[type="color"]');
        colorInputs.forEach(input => {
            const textInput = document.getElementById(input.id + '-text');
            if (textInput) {
                textInput.value = input.value;
            }
        });
    }

    updateSettings() {
        this.currentSettings.backgroundColor = document.getElementById('background-color').value;
        this.currentSettings.secondaryColor = document.getElementById('secondary-color').value;
        this.currentSettings.accentColor = document.getElementById('accent-color').value;
        this.currentSettings.customMessage = document.getElementById('daily-message-text').value;
        this.currentSettings.useCustomMessage = document.getElementById('use-custom-message').checked;
    }

    updatePreview() {
        const iframe = document.getElementById('dashboard-preview');
        if (iframe.contentWindow) {
            try {
                // Send settings to the dashboard iframe
                iframe.contentWindow.postMessage({
                    type: 'UPDATE_SETTINGS',
                    settings: this.currentSettings
                }, '*');
            } catch (error) {
                console.log('Preview iframe not ready yet');
            }
        }
    }

    saveSettings() {
        this.updateSettings();
        localStorage.setItem('dashboardSettings', JSON.stringify(this.currentSettings));
        this.showMessage('Settings saved successfully!', 'success');
    }

    loadSettings() {
        const savedSettings = localStorage.getItem('dashboardSettings');
        if (savedSettings) {
            this.currentSettings = { ...this.defaultSettings, ...JSON.parse(savedSettings) };
        }

        // Update form inputs
        document.getElementById('background-color').value = this.currentSettings.backgroundColor;
        document.getElementById('background-color-text').value = this.currentSettings.backgroundColor;
        
        document.getElementById('secondary-color').value = this.currentSettings.secondaryColor;
        document.getElementById('secondary-color-text').value = this.currentSettings.secondaryColor;
        
        document.getElementById('accent-color').value = this.currentSettings.accentColor;
        document.getElementById('accent-color-text').value = this.currentSettings.accentColor;
        
        document.getElementById('daily-message-text').value = this.currentSettings.customMessage;
        document.getElementById('use-custom-message').checked = this.currentSettings.useCustomMessage;
    }

    resetSettings() {
        if (confirm('Are you sure you want to reset all settings to default?')) {
            this.currentSettings = { ...this.defaultSettings };
            localStorage.removeItem('dashboardSettings');
            
            // Reset form inputs
            document.getElementById('background-color').value = this.defaultSettings.backgroundColor;
            document.getElementById('background-color-text').value = this.defaultSettings.backgroundColor;
            
            document.getElementById('secondary-color').value = this.defaultSettings.secondaryColor;
            document.getElementById('secondary-color-text').value = this.defaultSettings.secondaryColor;
            
            document.getElementById('accent-color').value = this.defaultSettings.accentColor;
            document.getElementById('accent-color-text').value = this.defaultSettings.accentColor;
            
            document.getElementById('daily-message-text').value = this.defaultSettings.customMessage;
            document.getElementById('use-custom-message').checked = this.defaultSettings.useCustomMessage;
            
            this.updatePreview();
            this.showMessage('Settings reset to default!', 'success');
        }
    }

    openDashboard() {
        window.open('index.html', '_blank');
    }

    showMessage(message, type = 'success') {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());

        // Create new message
        const messageElement = document.createElement('div');
        messageElement.className = `message ${type}`;
        messageElement.textContent = message;

        // Add to the last config section
        const lastSection = document.querySelector('.config-section:last-child');
        lastSection.appendChild(messageElement);

        // Remove message after 3 seconds
        setTimeout(() => {
            messageElement.remove();
        }, 3000);
    }
}

// Initialize admin console when page loads
document.addEventListener('DOMContentLoaded', () => {
    new AdminConsole();
}); 