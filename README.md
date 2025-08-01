# Von Steuben CTA Tracker

A real-time web dashboard for displaying CTA bus arrival times at Von Steuben Metropolitan Science Center in Chicago, IL.

## 🚌 Features

### Real-Time Bus Tracking
- **Route #82 Kimball-Homan** (Northbound & Southbound)
- **Route #92 Foster** (Westbound & Eastbound) 
- **Route #93 California/Dodge** (Northbound & Southbound)
- **Brown Line** (Kimball Station)

### Weather Information
- Real-time weather data for Chicago
- Temperature, humidity, wind speed, and conditions
- Fallback to demo data if API unavailable

### Admin Console
- Secure login system (username: `admin`, password: `vonStrong123`)
- Customize dashboard colors and themes
- Set custom daily messages
- Live preview of changes

### Responsive Design
- Optimized for various screen sizes
- Special optimization for 1920x440 wide displays
- Mobile-friendly interface

## 📍 Location
**Von Steuben Metropolitan Science Center**  
5039 N. Kimball Avenue, Chicago, IL

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **APIs**: CTA Bus Tracker API, OpenWeather API
- **Styling**: CSS Grid, Flexbox, Responsive Design
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Roboto)

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Local web server (optional, for development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/VonStueben-CTATracker.git
   cd VonStueben-CTATracker
   ```

2. **Start a local server**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server -p 8000
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open in browser**
   Navigate to `http://localhost:8000`

## 📁 Project Structure

```
VonStueben-CTATracker/
├── index.html          # Main dashboard page
├── admin.html          # Admin console page
├── styles.css          # Main stylesheet
├── admin-styles.css    # Admin console styles
├── script.js           # Main dashboard JavaScript
├── admin.js           # Admin console JavaScript
└── README.md          # Project documentation
```

## 🔧 Configuration

### API Keys
The dashboard uses the following APIs:
- **CTA Bus Tracker API**: For real-time bus arrival data
- **OpenWeather API**: For weather information

> **Note**: The current API key in the code is for demonstration. For production use, you'll need valid API keys.

### Customization
- **Colors**: Modify CSS variables in `styles.css`
- **Routes**: Update route configuration in `script.js`
- **Messages**: Edit daily messages in `script.js`

## 🎨 Features

### Dashboard Components
- **Header**: School logo, title, and current date/time
- **Weather Panel**: Real-time weather conditions
- **Daily Message**: Rotating inspirational messages
- **Bus Arrivals**: Real-time arrival times for all routes
- **Admin Console**: Configuration interface

### Responsive Breakpoints
- **Desktop**: Full layout with side-by-side panels
- **Tablet**: Stacked layout with responsive grid
- **Mobile**: Single column layout
- **Wide Display**: Optimized for 1920x440 resolution

## 🔐 Admin Console

Access the admin console at `http://localhost:8000/admin.html`

**Login Credentials:**
- Username: `admin`
- Password: `vonStrong123`

**Features:**
- Change background colors
- Set custom daily messages
- Live preview of changes
- Save settings to localStorage

## 🚌 Bus Routes

| Route | Direction | Stops |
|-------|-----------|-------|
| #82 Kimball-Homan | Northbound | Kimball & Carmen |
| #82 Kimball-Homan | Southbound | Kimball & Carmen |
| #92 Foster | Westbound | Foster & Kimball |
| #92 Foster | Eastbound | Foster & Kimball |
| #93 California/Dodge | Northbound | Foster & Kimball |
| #93 California/Dodge | Southbound | Foster & Kimball |
| Brown Line | Kimball Station | Kimball Station |

## 🎯 Future Enhancements

- [ ] Real-time notifications for bus arrivals
- [ ] Historical data tracking
- [ ] Multiple location support
- [ ] Mobile app version
- [ ] Integration with school calendar
- [ ] Accessibility improvements

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **CTA (Chicago Transit Authority)** for providing the Bus Tracker API
- **OpenWeather** for weather data
- **Von Steuben Metropolitan Science Center** for the inspiration
- **Font Awesome** for the icons
- **Google Fonts** for typography

## 📞 Support

For support or questions, please contact the development team or create an issue in the GitHub repository.

---

**Built with ❤️ for the Von Steuben Metropolitan Science Center community** 