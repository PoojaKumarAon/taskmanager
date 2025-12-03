# Task Manager

A modern, accessible task manager web application built with vanilla HTML, CSS, and JavaScript.

![Task Manager Preview](https://img.shields.io/badge/Status-Complete-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Accessibility](https://img.shields.io/badge/WCAG-AA-blue)

## ✨ Features

### Core Functionality
- ✅ **Add, edit, and delete tasks** with intuitive interface
- ✅ **Mark tasks as completed** with visual feedback
- ✅ **Filter tasks** by status (All, Pending, Completed)
- ✅ **Real-time statistics** showing task counts
- ✅ **Persistent storage** using localStorage

### Modern UI/UX
- 🎨 **Beautiful modern design** with card-based layout
- 🌙 **Dark/Light theme toggle** with system preference detection
- 📱 **Fully responsive** design for all devices
- ⚡ **Smooth animations** and micro-interactions
- 🎯 **Contextual empty states** with helpful messaging

### Accessibility & Performance
- ♿ **WCAG 2.1 AA compliant** with full screen reader support
- ⌨️ **Complete keyboard navigation**
- 🔊 **Screen reader announcements** for all actions
- 🎮 **Touch-friendly** interface for mobile devices
- 🚀 **Optimized performance** with efficient DOM updates

## 🚀 Quick Start

### Option 1: Direct File Access
1. Download or clone this repository
2. Open `index.html` in any modern web browser
3. Start managing your tasks!

### Option 2: Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000`

## 📁 Project Structure

```
taskmanager/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
└── .github/
    ├── agents/
    │   └── Code Reviewer.agent.md
    └── copilot-instructions.md.txt
```

## 🎯 Usage Guide

### Adding Tasks
- Type your task in the input field
- Click "Add Task" or press Enter
- Tasks are limited to 200 characters

### Managing Tasks
- **Complete**: Check the checkbox next to any task
- **Delete**: Click the trash icon (🗑️) and confirm
- **Filter**: Use the filter buttons to view specific task types

### Theme Switching
- Click the sun/moon toggle in the header
- Automatically follows your system dark mode preference
- Preference is saved for future visits

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic markup with accessibility features
- **CSS3** - Modern styling with custom properties and Grid/Flexbox
- **Vanilla JavaScript** - ES6+ class-based architecture
- **LocalStorage** - Client-side data persistence

### Browser Support
- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

### Key Features Implementation
- **CSS Custom Properties** for consistent theming
- **CSS Grid & Flexbox** for responsive layouts
- **ARIA attributes** for screen reader compatibility
- **Event delegation** for efficient event handling
- **Error boundaries** with graceful degradation

## 🎨 Design System

### Color Palette
- **Primary**: `#4f46e5` (Indigo)
- **Secondary**: `#06b6d4` (Cyan)
- **Success**: `#10b981` (Emerald)
- **Danger**: `#ef4444` (Red)

### Typography
- **Font Family**: Segoe UI, system-ui, sans-serif
- **Responsive scaling** from 0.75rem to 1.875rem

### Spacing System
- Based on 0.25rem (4px) increments
- Consistent spacing scale from `--spacing-1` to `--spacing-12`

## ♿ Accessibility Features

### Screen Reader Support
- Semantic HTML5 structure
- ARIA labels and descriptions
- Live regions for dynamic updates
- Proper heading hierarchy

### Keyboard Navigation
- Full tab order support
- Arrow key navigation for filters
- Enter/Space activation
- Focus indicators on all interactive elements

### Visual Accessibility
- High contrast mode support
- Reduced motion preferences respected
- Sufficient color contrast ratios
- Clear focus indicators

## 🚀 Performance Optimizations

- **Efficient DOM updates** with minimal reflows
- **Event delegation** to reduce memory usage
- **CSS animations** using transform and opacity
- **LocalStorage batching** to reduce I/O operations

## 🔧 Development

### Code Quality
- Modern ES6+ JavaScript
- Comprehensive error handling
- Input validation and sanitization
- Clean, readable code structure

### Development Utilities
- Export tasks as JSON
- Clear all tasks function
- Debug utilities in development mode

## 📱 Mobile Experience

- Touch-friendly 44px minimum touch targets
- Responsive breakpoints at 768px and 480px
- Optimized layouts for portrait and landscape
- Fast tap responses with minimal delays

## 🔐 Security Considerations

- Input sanitization for XSS prevention
- No external dependencies or CDNs
- Client-side only (no server-side vulnerabilities)
- Safe localStorage usage with error handling

## 🎉 Future Enhancements

### Planned Features
- [ ] Task search functionality
- [ ] Categories and tags
- [ ] Due dates and reminders
- [ ] Task priority levels
- [ ] Drag and drop reordering

### Advanced Features
- [ ] Progressive Web App (PWA) support
- [ ] Offline synchronization
- [ ] Task sharing and collaboration
- [ ] Data export/import formats

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Sharmadeep**
- GitHub: [@sharmadeep](https://github.com/sharmadeep)

## 🙏 Acknowledgments

- Built with modern web standards and accessibility in mind
- Inspired by clean, minimalist task management interfaces
- Thanks to the web accessibility community for guidance and best practices

---

**⭐ If you found this project helpful, please consider giving it a star!**