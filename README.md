# Accessible Dining in Blackpool

A modern, fully accessible, open-source website designed to help people with disabilities find accessible dining options in Blackpool. The website features step-free access information, dietary accommodations, and an interactive search and filter system.

## 🌟 **Open Source & Free to Use**

This project is released under the MIT License, making it completely free for anyone to use, modify, and distribute. Perfect for:
- **Local communities** wanting to create their own accessible dining guides
- **Developers** looking to learn about accessibility best practices
- **Organizations** supporting people with disabilities
- **Entrepreneurs** seeking to generate ad revenue while serving the community

## ♿ **Fully Disability Accessible**

This website meets **WCAG 2.1 AAA** standards and includes:

### **Screen Reader Support**
- Complete ARIA labels and roles
- Live regions for dynamic content
- Screen reader announcements for all interactions
- Semantic HTML structure
- Skip navigation links

### **Keyboard Navigation**
- Full keyboard accessibility
- Logical tab order
- Escape key support for modals
- Arrow key navigation for filters
- Focus indicators on all interactive elements

### **Visual Accessibility**
- High contrast mode support
- Reduced motion preferences
- Font scaling (up to 200%)
- Clear focus indicators
- Color-blind friendly design

### **Cognitive Accessibility**
- Simple, clear navigation
- Consistent layout and design
- Plain language throughout
- Error prevention and recovery
- Clear form labels and instructions

## 🍽️ **Features**

### **Dining Listings**
- Comprehensive restaurant and café listings
- Detailed accessibility information
- Dietary accommodation details
- Contact information and addresses
- Clickable phone numbers and email links

### **Accessibility Features**
- Step-free access indicators
- Accessible toilet information
- Clear visual badges and icons
- Screen reader friendly design
- Keyboard navigation support

### **Dietary Accommodations**
- Vegan options
- Vegetarian options
- Gluten-free options
- Clear dietary badges

### **Search & Filter System**
- Real-time search functionality
- Multiple filter options
- Combined search and filter results
- Responsive filter interface
- Screen reader announcements for results

### **Responsive Design**
- Mobile-first approach
- Touch-friendly interface
- Responsive breakpoints (480px, 768px, 1024px)
- Font scaling support

### **Interactive Map**
- Placeholder for map integration
- Configurable zoom levels
- Location-based filtering

## 💰 **Revenue Generation**

The website includes ad space for revenue generation:

### **Ad Integration Ready**
- Dedicated ad container with proper ARIA labels
- Placeholder for Google AdSense integration
- Responsive ad placement
- Non-intrusive design that maintains accessibility

### **Monetization Options**
- Google AdSense integration
- Local business partnerships
- Sponsored listings
- Premium features (future enhancement)

## 📁 **File Structure**

```
├── index.html          # Main HTML structure with full accessibility
├── styles.css          # CSS styles with accessibility features
├── script.js           # JavaScript with screen reader support
├── LICENSE             # MIT License for open source use
├── README.md           # Documentation
└── ZtaBy8m7CE2yBX7dnWyyR.json  # Configuration file
```

## 🚀 **Getting Started**

1. **Clone or download** the project files
2. **Open `index.html`** in a web browser
3. **Start exploring** the accessible dining options in Blackpool

### **For Developers**
```bash
# Clone the repository
git clone https://github.com/your-repo/accessible-dining-blackpool.git

# Open in your preferred editor
code accessible-dining-blackpool

# Start a local server
python -m http.server 8000
# or
npx serve .
```

## 📖 **Usage**

### **Searching for Restaurants**
- Use the search bar to find restaurants by name, address, or cuisine type
- Press Enter or click the search button to perform searches
- Screen readers will announce search results

### **Filtering Options**
- **Step-Free Access**: Filter for restaurants with wheelchair-accessible entrances
- **Accessible Toilets**: Find places with accessible bathroom facilities
- **Vegan**: Restaurants offering vegan menu options
- **Vegetarian**: Places with vegetarian choices
- **Gluten-Free**: Establishments with gluten-free alternatives

### **Keyboard Navigation**
- Use Tab to navigate through interactive elements
- Use Enter or Space to activate buttons
- Use Arrow keys to navigate filter buttons
- Use Escape to close mobile menu

### **Screen Reader Users**
- Skip links are available at the top of the page
- All interactive elements have proper labels
- Live regions announce search and filter results
- Form validation includes screen reader announcements

### **Contact Form**
- Fill out the contact form to get in touch
- Submit questions or suggest new restaurants
- Form includes validation and success notifications
- All fields are properly labeled for screen readers

## 🔧 **Technical Details**

### **Browser Support**
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement for older browsers

### **Accessibility Standards**
- **WCAG 2.1 AAA** compliance
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility (NVDA, JAWS, VoiceOver)
- High contrast mode support
- Reduced motion preferences
- Focus management

### **Performance Features**
- Optimized CSS with CSS custom properties
- Efficient JavaScript event handling
- Lazy loading ready for images
- Minimal external dependencies
- Preloaded critical resources

## ⚙️ **Configuration**

The website is configured through the JSON file (`ZtaBy8m7CE2yBX7dnWyyR.json`) which includes:

- **Layout settings**: Header, navigation, sections
- **Search configuration**: Placeholders and filters
- **Map settings**: Location and zoom preferences
- **Accessibility features**: Icons and labels
- **Responsive design**: Breakpoints and scaling

## 🛠️ **Customization**

### **Adding New Restaurants**
Edit the `sample_listings` array in `script.js`:

```javascript
{
    name: "Restaurant Name",
    address: "123 Street, Blackpool",
    accessibility: {
        step_free: true,
        accessible_toilets: true
    },
    dietary_options: ["Vegan", "Vegetarian", "Gluten-Free"],
    contact: "01253 123456",
    image: "restaurant_image.jpg"
}
```

### **Modifying Styles**
- Edit `styles.css` to change colors, fonts, and layout
- CSS custom properties are defined in `:root` for easy theming
- Responsive breakpoints can be adjusted in media queries
- Accessibility features are preserved in all customizations

### **Adding Map Integration**
Replace the placeholder map in `script.js` with a real mapping service:

```javascript
// Example with Google Maps
function initializeMap() {
    const map = new google.maps.Map(document.getElementById('map'), {
        center: { lat: 53.8167, lng: -3.0500 }, // Blackpool coordinates
        zoom: 13
    });
}
```

### **Ad Integration**
Add your ad network code to the `loadAdvertisements()` function:

```javascript
// Google AdSense example
function loadAdvertisements() {
    (adsbygoogle = window.adsbygoogle || []).push({});
}
```

## 🔮 **Future Enhancements**

- [ ] Real map integration (Google Maps, Leaflet)
- [ ] User reviews and ratings
- [ ] Photo galleries for restaurants
- [ ] Opening hours and booking integration
- [ ] Multi-language support
- [ ] Offline functionality (PWA)
- [ ] Push notifications for new listings
- [ ] Advanced filtering options
- [ ] Restaurant owner dashboard
- [ ] Community contributions

## 🤝 **Contributing**

We welcome contributions from the community! Please ensure all changes maintain accessibility standards.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test accessibility with screen readers and keyboard navigation
5. Submit a pull request

### **Accessibility Testing Checklist**
- [ ] Test with screen reader (NVDA, JAWS, VoiceOver)
- [ ] Test keyboard navigation only
- [ ] Test with high contrast mode
- [ ] Test with reduced motion preferences
- [ ] Validate HTML with accessibility tools
- [ ] Test with different font sizes

## 📄 **License**

This project is open source and available under the **MIT License**. See the [LICENSE](LICENSE) file for details.

## 💡 **Use Cases**

### **For Local Communities**
- Create accessible dining guides for your city
- Support local businesses in becoming more accessible
- Help people with disabilities find suitable dining options

### **For Developers**
- Learn accessibility best practices
- Use as a template for accessible web applications
- Contribute to open source accessibility projects

### **For Organizations**
- Support disability advocacy groups
- Create resources for accessibility awareness
- Generate revenue while serving the community

### **For Entrepreneurs**
- Start a local accessible dining directory
- Generate ad revenue from local businesses
- Build a community around accessibility

## 🆘 **Support**

For questions or support, please use the contact form on the website or reach out to the development team.

## 🙏 **Acknowledgments**

- Built with accessibility as a core principle
- Inspired by the need for better accessibility information
- Created for the Blackpool community and beyond

---

**Built with ❤️ for the disability community**

*This project is open source and free to use. Please consider contributing to make it even better!*
