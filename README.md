# Khao Soi Barber Shop 🪒

[![GitHub stars](https://img.shields.io/github/stars/bossmoonmod/KHAOSOI-BARBER.svg)](https://github.com/bossmoonmod/KHAOSOI-BARBER/stargazers)
[![GitHub license](https://img.shields.io/github/license/bossmoonmod/KHAOSOI-BARBER.svg)](https://github.com/bossmoonmod/KHAOSOI-BARBER/blob/master/LICENSE)
[![PHP Version](https://img.shields.io/badge/PHP-7.4%2B-blue.svg)](https://php.net/)

A modern PHP-based web application for managing a traditional Thai barber shop. Experience authentic Khao Soi style grooming services with our digital platform.

## ✨ Features

- 🏠 **Homepage**: Welcome page with service overview
- 📖 **About Page**: Learn about our story and services
- 📞 **Contact Page**: Business information and hours
- 🎨 **Modern UI**: Responsive design with smooth animations
- 📱 **Mobile Friendly**: Optimized for all devices
- ⚡ **Fast Loading**: Lightweight and efficient

## 🚀 Quick Start

### Prerequisites

- PHP 7.4 or higher
- Web server (Apache/Nginx) or PHP built-in server
- MySQL (optional, for future database features)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bossmoonmod/KHAOSOI-BARBER.git
   cd KHAOSOI-BARBER
   ```

2. **Set up web server**
   - Place files in your web server's root directory
   - Or use PHP's built-in server:
     ```bash
     php -S localhost:8000
     ```

3. **Configure database** (optional)
   - Update `config.php` with your database credentials
   - Run database migrations (future feature)

4. **Access the site**
   - Open `http://localhost:8000` (or your server URL)

## 📖 Usage Guide

### For Customers

1. **Browse Services**: Visit the homepage to see available services
2. **Learn About Us**: Check the About page for our story
3. **Contact Us**: Use the Contact page for business information
4. **Book Appointments**: Click "Book Now" to schedule (future feature)

### For Administrators

1. **Manage Content**: Edit PHP files directly for content updates
2. **Customize Styling**: Modify `static/css/style.css` for appearance
3. **Add Functionality**: Extend JavaScript in `static/js/main.js`

## 🏗️ Project Structure

```
KHAOSOI-BARBER/
├── index.php          # Homepage
├── about.php          # About page
├── contact.php        # Contact page
├── config.php         # Configuration file
├── static/
│   ├── css/
│   │   └── style.css  # Main stylesheet
│   └── js/
│       └── main.js    # JavaScript functionality
├── templates/
│   └── base.html      # Base template (for future use)
├── README.md          # This file
└── .gitignore         # Git ignore rules
```

## 🎨 Customization

### Changing Colors
Edit `static/css/style.css` to modify the color scheme:
```css
header {
    background-color: #your-color;
}
```

### Adding New Pages
1. Create new PHP file (e.g., `services.php`)
2. Add navigation link in header
3. Style as needed

### Database Integration
Future updates will include:
- Customer booking system
- Service management
- User authentication

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Email**: info@khaosoibarber.com
- **Phone**: +66 123 456 789
- **Address**: 123 Khao Soi Street, Bangkok, Thailand

## 🙏 Acknowledgments

- Inspired by traditional Thai barber culture
- Built with modern web technologies
- Community contributions welcome!

---

⭐ **Star this repo** if you find it useful!