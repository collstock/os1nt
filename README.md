# OS1NT R3P0

An Open-Source Intelligence (OSINT) link repository with an organized card-based interface, blog, and search functionality.

## Overview

**OS1NT R3P0** is a searchable collection of open-source intelligence tools and resources, organized by category and designed for investigators, analysts, and security researchers. Links are collected from open sources and tested for usability on a regular basis. 

The project includes:

- **Interactive card-based UI** for browsing OSINT tools and resources
- **Blog section** with field notes, tradecraft guides, and tool tutorials
- **Full-text search** across category titles and tool descriptions
- **Responsive design** with dark theme for extended analysis sessions
- **Sortable categories** in alphabetical order across three columns

## Files & Structure

```
├── index.html              # Main site
├── blog.html               # Blog post previews
├── blog/                   # Full blog posts
├── favicon.ico             # Website favicon
├── README.md               # This file
│
├── assets/                 # Organized asset folder
│   ├── css/
│   │   ├── styles.css      # Shared styling (dark theme, cards, responsive layout)
│   │   └── blog-styles.css # Blog-specific styles
│   ├── js/
│   │   ├── osint-cards.js  # Dynamic card rendering & search logic
│   │   ├── scripts.js      # General utility functions
│   │   ├── simplify.js     # Simplified view toggle
│   │   ├── contact.js      # Contact button handler
│   │   ├── blog-scripts.js # Blog-specific functionality
│   │   └── awesome-osint.js# OSINT loader (alternative loader)
│   ├── data/
│   │   ├── awesome-osint.json   # Tool database with categories and descriptions
│   │   ├── osint.json           # Simplified view data
│   │   ├── osint_le.json        # LEA-specific categories
│   │   └── arf.json             # Additional reference data
│   └── images/
│       └── logo.png             # Logo/brand icon
│
└── blogres/                # Blog resources folder

```

## Features

### Main Directory (index.html)

- **Alphabetically sorted categories** displayed in a 3-column grid (A, B, C / D, E, F order)
- **Nested/hierarchical categories** for better organization of sub-topics
- **Collapsible category cards** with expandable lists of tools
- **Search toolbar** with clear (✕) button
- **Item counter** showing visible results
- **Collapse/Expand All** button to manage card states
- **Favicon-based tool icons** via Google's favicon service

### Blog (blog.html)

- Post previews linking to full OSINT field notes and guides in `blog/`
- Post-specific search (title + body content)
- Clear button for search input
- Keyword filters generated from post tags; select multiple keywords to match all of them alongside text search
- Embedded figures with centered, italicized captions

### Search & Filtering

- **Real-time search** across:
  - Category titles
  - Tool names
  - Tool descriptions
  - Blog post titles and content
- **Case-insensitive matching**
- **Search persistence** via input field focus management
- **Clear button** that resets input and focus

## Usage

### Running Locally

1. Clone or download the repository:
   ```bash
   git clone https://github.com/collstock/os1nt.git
   cd os1nt
   ```

2. Open in a local web server (required for JSON loading):
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Or Node.js (http-server)
   npx http-server
   ```

3. Navigate to `http://localhost:8000` in your browser.

### Viewing Files

- **Main OSINT directory**: `http://localhost:8000/index.html`
- **Blog**: `http://localhost:8000/blog.html`

## Data Format

### awesome-osint.json

The primary data source is located at `assets/data/awesome-osint.json`, structured as:

```json
{
  "categories": [
    {
      "title": "[↑](#-table-of-contents) Category Name",
      "subtitle": "Optional description",
      "items": [
        {
          "name": "Tool Name",
          "url": "https://example.com/tool",
          "description": "Brief description of the tool"
        }
      ],
      "categories": [
        {
          "title": "Nested Category Name",
          "subtitle": "Optional description",
          "items": [
            {
              "name": "Nested Tool Name",
              "url": "https://example.com/nested-tool",
              "description": "Description of nested tool"
            }
          ]
        }
      ]
    }
  ]
}
```

### Nested Categories

Categories can optionally include a `categories` array for hierarchical organization:

- **Top-level items** appear first when the parent category is expanded
- **Nested categories** appear next (alphabetically sorted)
- **Nested categories** render with reduced opacity (45% for 1st level, 30% for 2nd level)
- **Search** works across nested items and displays matching nested categories

**Example: General Search with nested sub-categories**

```json
{
  "title": "[↑](#-table-of-contents) General Search",
  "subtitle": "",
  "items": [
    {
      "name": "Aol",
      "url": "https://search.aol.com/",
      "description": "The web for America."
    },
    {
      "name": "Google Search",
      "url": "https://www.google.com/",
      "description": "Most popular search engine."
    }
  ],
  "categories": [
    {
      "title": "Privacy Focused Search Engines",
      "subtitle": "",
      "items": [
        {
          "name": "DuckDuckGo",
          "url": "https://duckduckgo.com/",
          "description": "Internet search engine that emphasizes protecting searchers' privacy."
        },
        {
          "name": "Qwant",
          "url": "https://www.qwant.com/",
          "description": "The search engine that respects your privacy."
        }
      ]
    },
    {
      "title": "Google Dorks Tools",
      "subtitle": "",
      "items": [
        {
          "name": "Google Hacking Database",
          "url": "https://www.exploit-db.com/google-hacking-database",
          "description": "Index of search queries (dorks) for finding publicly available information."
        }
      ]
    }
  ]
}
```

**Notes:**
- Titles with `[↑](#-table-of-contents)` prefixes are automatically cleaned for display
- Items within each category are sorted alphabetically (Domain and IP Research section)
- Nested categories are sorted alphabetically and displayed before flat items
- All URLs are validated to ensure they are safe HTTP/HTTPS links

## Customization

### Modifying Categories

Edit `assets/data/awesome-osint.json` to add or update category entries. Categories will automatically:
- Sort alphabetically on page load
- Render as searchable cards
- Display with item counts

### Creating Nested Categories

Add a `categories` array to any category to create sub-categories:

```json
{
  "title": "Parent Category",
  "items": [...],
  "categories": [
    {
      "title": "Child Category 1",
      "items": [...]
    },
    {
      "title": "Child Category 2",
      "items": [...]
    }
  ]
}
```

Nested categories:
- Display alphabetically before flat items
- Support multiple nesting levels
- Are searchable like all other content
- Have opacity gradients (45% for level 1, 30% for level 2+) for visual hierarchy

### Styling

Modify `assets/css/styles.css` (and `assets/css/blog-styles.css` for blog) to adjust:
- Dark theme colors (CSS variables in `:root`)
- Card layout and spacing
- Search bar appearance
- Blog-specific styles

### Adding Blog Posts

Add the full post as an HTML page in `blog/`, using relative paths to shared assets and blog resources. Add an `<article class="card post-card">` preview to `blog.html` with:
- `<h2>` title (searchable)
- `.post-meta` (date, read time, author)
- `.card-body` (two or three introductory paragraphs)
- A `.preview-image` figure with a square thumbnail and any required visible attribution
- `.tag-list` (topic tags)
- A `.read-more` link to the full post; search loads the full page's `.post-card .card-body` over HTTP.

## Dependencies

- **No external libraries required** for core functionality
- Pure HTML5, CSS3, and JavaScript (ES6+)
- Local JSON loading and full-post blog search (requires HTTP server, not `file://`)
- Google Favicon API (for tool icons): `https://www.google.com/s2/favicons`

## Browser Support

- Modern browsers with ES6 support
- Tested on Chrome, Firefox, Safari, Edge
- Requires JavaScript enabled

## Features in Detail

### Search & Clear Button

- **Input field** with magnifying glass icon on the left
- **Clear button (✕)** appears when text is entered
- Click **✕** to clear input and refocus
- Press **Escape** to clear input (index.html)

### Responsive Grid

- **3-column layout** on desktop
- **2-column layout** on tablets (max-width: 1200px)
- **1-column layout** on mobile (max-width: 980px)
- **Full-width search** on mobile

### Card Navigation

- **Collapse/Expand All** button toggles all category cards (including nested)
- Individual cards expand/collapse via `<details>`
- First category opens by default
- **Item count** updates dynamically across nested levels
- **Nested categories** appear with reduced opacity for visual hierarchy

### Blog Features

- **Centered, italic figure captions** for embedded images
- **Inline links** to external tools (e.g., Favicon Hasher)
- **Code blocks** with dark background
- **Tag chips** for topic categorization

## Development

### Sorting Utilities

The "Domain and IP Research" section was sorted alphabetically by tool name using a custom Python script. To replicate this for other sections, refer to the sorting logic in the project history.

### Search Implementation

Both `osint-cards.js` (main directory) and `blog.html` (blog) implement real-time filtering:
- **osint-cards.js**: Filters items and shows/hides categories based on match
- **blog.html**: Filters posts by title or body content

## Contributing

To contribute tools or resources:

1. Edit `assets/data/awesome-osint.json` to add new entries
2. Follow the existing format (name, URL, description)
3. Ensure URLs are valid and point to legitimate resources
4. Test search functionality for new entries
5. Submit a pull request

## License

This project is open-source. Refer to the main repository for license details.

## Resources

- **AwesomeOSINT**: https://github.com/jivoi/awesome-osint
- **Shodan**: https://www.shodan.io/
- **Favicon Hasher**: https://faviconhasher.codejavu.tech/

## Support

For issues, suggestions, or contributions, please visit the project repository:
https://github.com/collstock/os1nt

---

**Last Updated**: February 8, 2026  
**Maintained by**: OS1NT R3P0 Community

