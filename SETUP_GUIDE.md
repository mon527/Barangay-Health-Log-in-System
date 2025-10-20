# Healthtrack - File Structure Guide

## 📁 Files Overview

Your Healthtrack application now has proper separation of concerns:

### 1. **healthtrack.css** - The Stylesheet
- Complete custom CSS with no external dependencies
- Includes all styles for the application
- Features: responsive design, animations, print styles
- Uses CSS variables for easy theming

### 2. **index.html** - The HTML Structure
- Clean HTML file linking to external CSS
- Includes React libraries and XLSX for exports
- References external JavaScript file

### 3. **healthtrack_original.html** - Original File
- Your original working file with everything embedded
- Can be used as a single-file solution
- Uses Tailwind CSS via CDN

## 🎨 CSS Classes Reference

### Layout Classes
- `.app-container` - Main application wrapper
- `.header` - Header section with gradient
- `.main-content` - Main content area with max-width
- `.card` - White card with shadow
- `.card-header` - Card header with bottom border

### Button Classes
- `.btn` - Base button style
- `.btn-primary` - Blue primary button
- `.btn-secondary` - Gray secondary button  
- `.btn-success` - Green success button
- `.btn-danger` - Red danger button

### Priority Badge Classes
- `.priority-badge` - Base badge style
- `.priority-emergency` - Red emergency badge
- `.priority-urgent` - Orange urgent badge
- `.priority-regular` - Green regular badge

### Navigation Classes
- `.nav-tabs` - Navigation tabs container
- `.nav-tab` - Individual tab button
- `.nav-tab.active` - Active tab state

### Stats & Dashboard
- `.stats-grid` - Grid for statistics cards
- `.stat-card` - Individual stat card
- `.stat-card-icon` - Icon container
- `.stat-card-value` - Large number display

### Queue Management
- `.queue-list` - Queue items container
- `.queue-item` - Individual queue item card
- `.queue-number` - Large queue number display
- `.queue-item-info` - Patient information section

### Forms
- `.form-group` - Form field wrapper
- `.form-label` - Form field label
- `.form-input` - Text input field
- `.form-select` - Select dropdown
- `.form-textarea` - Textarea field

### Modal
- `.modal-overlay` - Dark overlay background
- `.modal` - Modal container
- `.modal-header` - Modal header section
- `.modal-body` - Modal content area
- `.modal-footer` - Modal footer with buttons

### Tables
- `.table-container` - Scrollable table wrapper
- `.table` - Base table styling
- `.table thead` - Table header
- `.table tbody` - Table body

### Utilities
- `.grid-2` - 2-column grid
- `.grid-4` - 4-column grid
- `.flex` - Flexbox container
- `.flex-between` - Flex with space-between
- `.text-center` - Centered text
- `.mb-lg` - Large margin bottom
- `.empty-state` - Empty state message

## 🚀 How to Use

### Option 1: Using Separated Files

1. Place all three files in the same directory:
   ```
   project/
   ├── index.html
   ├── healthtrack.css
   └── healthtrack.js (you'll need to create this)
   ```

2. Open `index.html` in your browser

### Option 2: Using the Original Single File

1. Just open `healthtrack_original.html` in your browser
2. Everything works out of the box with Tailwind CSS

## 🔧 Creating the Separated JavaScript File

To complete the separation, you need to extract the JavaScript from the original HTML file:

1. Open `healthtrack_original.html`
2. Copy everything between `<script type="text/babel">` and `</script>`
3. Save it as `healthtrack.js`
4. Make sure the file path matches in `index.html`

## 📝 Converting Tailwind Classes to Custom CSS

If you want to use the custom CSS instead of Tailwind, here's a mapping guide:

### Tailwind → Custom CSS Mapping

| Tailwind Class | Custom CSS Class |
|----------------|------------------|
| `bg-blue-600` | Use `background-color: var(--color-primary)` or add `.bg-primary` class |
| `text-white` | Use `.text-white` or inline style |
| `rounded-lg` | Already styled in `.card`, `.btn`, etc. |
| `shadow-md` | Already included in card/button styles |
| `px-4 py-2` | Already included in `.btn` |
| `flex items-center` | Use `.flex` class |
| `space-x-2` | Use `.gap-sm` or `.gap-md` |
| `hover:bg-blue-700` | Hover states built into button classes |

## 🎨 Customizing Colors

All colors are defined as CSS variables in `:root`:

```css
:root {
  --color-primary: #2563eb;        /* Main blue */
  --color-primary-dark: #1d4ed8;   /* Darker blue */
  --color-success: #10b981;        /* Green */
  --color-warning: #f59e0b;        /* Orange */
  --color-danger: #ef4444;         /* Red */
}
```

Simply change these values to theme your application!

## 📱 Responsive Design

The CSS includes responsive breakpoints:
- Mobile: `max-width: 480px`
- Tablet: `max-width: 768px`
- Desktop: Default

## 🖨️ Print Styles

Print-friendly styles are included:
- Hides navigation and buttons
- Removes shadows
- Optimizes for paper

## 🌈 Features of Custom CSS

✅ No external dependencies (except React libs)
✅ Fully responsive design
✅ Smooth animations and transitions
✅ Print-friendly styles
✅ Custom scrollbar styling
✅ Accessible color contrasts
✅ Easy theming with CSS variables
✅ Mobile-first approach

## 💡 Tips

1. **For quick edits**: Use `healthtrack_original.html` (single file)
2. **For production**: Use separated files for better caching
3. **For theming**: Modify CSS variables in `healthtrack.css`
4. **For adding features**: Edit the JavaScript section

## 🆘 Troubleshooting

**Styles not loading?**
- Check that `healthtrack.css` is in the same directory as `index.html`
- Check the browser console for 404 errors

**JavaScript not working?**
- Make sure you've created `healthtrack.js` from the original file
- Check that the script path in `index.html` matches your file name

**Want to use Tailwind instead?**
- Use `healthtrack_original.html` which has Tailwind CDN included
- Or add Tailwind CDN to `index.html` and use Tailwind classes

## 📦 File Sizes

- `healthtrack.css`: ~20KB
- `index.html`: ~1KB
- `healthtrack.js`: ~40KB (when created)
- Total: ~61KB (excluding external libraries)

## 🔄 Next Steps

1. Test the original file to ensure everything works
2. If needed, create the separated JavaScript file
3. Customize colors and styles in the CSS file
4. Add your own features and modifications

Enjoy your clean, separated Healthtrack application! 🎉
