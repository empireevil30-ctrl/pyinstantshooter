# Multi Stroke Trading Ltd - Professional Brokerage Website

A modern, responsive brokerage platform built with HTML5, CSS3, and JavaScript. This website provides a complete trading and investment experience with real-time market data, portfolio management, and professional trading tools.

## 📋 Project Structure

```
multi-stroke-trading/
├── index.html                 # Home page with features and CTA
├── market.html               # Markets explorer with live data
├── dashboard.html            # Portfolio dashboard and holdings
├── about.html                # Company information and team
├── contact.html              # Contact form and support info
├── css/
│   └── style.css            # Complete responsive styling
├── js/
│   └── main.js              # Charts, modals, and functionality
├── package.json             # Dependencies and scripts
├── multi-stroke-trading.code-workspace  # VS Code configuration
└── README.md                # This file
```

## ✨ Features

### Home Page
- Eye-catching hero section
- Feature highlights (Real-time Data, Professional Tools, Security, 24/7 Support)
- Call-to-action buttons
- Responsive navigation

### Markets Explorer
- Live market data table with 8+ mock stocks
- Real-time price tracking and percentage changes
- Market search functionality
- Category filtering
- Buy/Sell quick actions
- Detailed market modals
- Market performance charts (Chart.js)

### Portfolio Dashboard
- Portfolio overview cards (Balance, Available Cash, Invested Amount, Daily Changes)
- Interactive portfolio performance charts
- Current holdings table with P&L tracking
- Recent transactions history
- Buy, Sell, Deposit, and Withdraw buttons
- Trade execution modals

### About Us
- Company story and mission
- Mission & Vision statements
- Core values section
- Leadership team profiles
- Key statistics
- Responsive team member cards

### Contact Page
- Contact form with validation
- Business hours and office locations
- Multiple contact methods (phone, email)
- Social media links
- FAQ section
- Responsive contact layout

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or VS Code
- Python 3 or Node.js (optional, for local server)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/empireevil30-ctrl/pyinstantshooter.git
   cd pyinstantshooter
   ```

2. **Open in VS Code:**
   ```bash
   code .
   ```

3. **Start local server (Option 1 - Python):**
   ```bash
   python -m http.server 8000
   # Visit http://localhost:8000
   ```

4. **Start local server (Option 2 - Node.js):**
   ```bash
   npm install
   npm run dev
   ```

5. **Or simply open in browser:**
   - Double-click `index.html` to open directly in your browser

## 📦 Dependencies

### External Libraries
- **Chart.js** (v4.4.0) - For interactive charts and graphs
  - Already included via CDN in HTML files
  - No additional installation needed

### npm Packages
- `chart.js` - Data visualization library
- `live-server` (dev) - Local development server

## ⚙️ Customization Guide

### Branding
Edit these files to customize branding:

**Company Name:**
- Update in `<title>` tags in all HTML files
- Navigation brand in navbar sections
- Footer copyright text

**Colors:**
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #1e3a8a;      /* Main brand color */
    --secondary-color: #3b82f6;    /* Secondary color */
    --accent-color: #10b981;       /* Success/positive color */
    --danger-color: #ef4444;       /* Error color */
}
```

### Market Data
Edit mock data in `js/main.js`:
```javascript
const mockMarkets = [
    { symbol: 'AAPL', price: 195.50, change: 5.50, changePercent: 2.89, volume: '52.3M', marketCap: '3.2T' },
    // Add or modify entries here
];
```

### Contact Information
Update in `contact.html`:
- Office address
- Phone numbers
- Email addresses
- Business hours

### Team Members
Update in `about.html`:
- Add team member cards
- Update names and roles
- Modify descriptions

## 🔧 Development

### File Structure Best Practices
- **HTML**: Keep semantic structure clean
- **CSS**: Use the provided CSS variables for consistent styling
- **JavaScript**: Initialize all functionality in `DOMContentLoaded` event

### Adding New Features

1. **New Page:**
   - Create `pagename.html`
   - Include navbar and footer from other pages
   - Add link in navigation menu

2. **New Chart:**
   - Add canvas element in HTML: `<canvas id="myChart"></canvas>`
   - Create Chart.js configuration in `js/main.js`

3. **New Modal:**
   - Add modal HTML with `class="modal"`
   - Add close button with `class="close"`
   - Add trigger function in JavaScript

### Responsive Design
The website is fully responsive with breakpoints at:
- 768px (tablets)
- 480px (mobile phones)

All media queries are in `css/style.css`

## 🎨 Design Features

- **Modern UI**: Clean, professional design
- **Responsive Layout**: Mobile-first approach
- **Dark Navigation**: Professional dark blue navbar
- **Gradient Effects**: Modern gradient backgrounds
- **Interactive Elements**: Hover effects and animations
- **Accessibility**: Semantic HTML and proper contrast

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Notes

⚠️ **Important**: This is a frontend demo website. For a production brokerage:
- Implement proper backend authentication
- Use HTTPS for all connections
- Add CSRF protection
- Validate all user inputs server-side
- Implement secure API endpoints
- Add rate limiting
- Use environment variables for sensitive data
- Implement proper error handling

## 📊 Performance Optimization

- Minify CSS and JavaScript for production
- Optimize images
- Use lazy loading for charts
- Cache static assets
- Implement CDN for Chart.js library

## 🐛 Troubleshooting

### Charts not displaying
- Ensure Chart.js is loaded: `<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>`
- Check browser console for errors
- Verify canvas elements have proper IDs

### Modals not opening
- Ensure `class="modal"` is present
- Check that close button has `class="close"`
- Verify JavaScript event listeners are initialized

### Styling issues
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file path is correct
- Verify no conflicting CSS rules

## 📚 Resources

- [Chart.js Documentation](https://www.chartjs.org/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [HTML Living Standard](https://html.spec.whatwg.org/)

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👥 Credits

- **Multi Stroke Trading Ltd** - Company branding and content
- **Chart.js** - Data visualization library
- **Modern CSS** - Responsive design patterns

## 📞 Support

For issues, questions, or feature requests:
- Email: support@multistroketrading.com
- Contact: Visit the Contact page
- GitHub Issues: Report issues in the repository

## 🚀 Future Enhancements

- [ ] Real API integration for live market data
- [ ] User authentication system
- [ ] Advanced charting with TradingView widgets
- [ ] Mobile app version
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Watchlist functionality
- [ ] Advanced order types
- [ ] Portfolio analytics

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Active Development

Happy Trading! 📈
