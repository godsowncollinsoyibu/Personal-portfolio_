# Personal Portfolio Website

A fully responsive personal portfolio website built from scratch using HTML5, CSS3, and JavaScript — no frameworks, no libraries, no dependencies.

---

## Live Preview

> Download the repository, open `index.html` in any web browser and the portfolio runs instantly. No setup or installation required.

---

## Features

### Animations & Interactivity
- **Floating particle background** — animated connected dots rendered on an HTML Canvas element in the hero section
- **Entrance animations** — the name and navigation fade and slide in on page load using CSS keyframe animations
- **Typewriter effect** — the subtitle types itself out letter by letter using a JavaScript setTimeout loop
- **Scroll-reveal** — every section fades smoothly into view as the user scrolls down, using the Intersection Observer API
- **Hover effects** — skill cards and project cards lift with a shadow on hover; navigation links reveal an animated underline

### Layout & Design
- Sticky navigation bar with smooth scroll to each section
- Hero section with name, animated subtitle, and call-to-action button
- About section with a two-column detail grid
- Skills section with categorised cards
- Projects section with description, technology tags, and GitHub links
- Contact section with all contact details
- Footer with copyright information
- Fully responsive — adapts cleanly to mobile screens using CSS media queries

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and semantic markup |
| CSS3 | Styling, layout (Grid & Flexbox), animations, and responsive design |
| JavaScript (Vanilla) | Particle canvas, typewriter effect, scroll-reveal (Intersection Observer API) |

No external libraries, frameworks, or build tools were used.

---

## Project Structure

```
personal-portfolio/
├── index.html       # Page structure and semantic markup
├── style.css        # All styling, animations, and responsive design
├── script.js        # Particle background, typewriter effect, scroll-reveal
└── README.md        # Project documentation
```

---

## Setup and Usage

No installation or build process required.

1. Clone or download this repository
2. Make sure all files are in the same folder
3. Open `index.html` in any modern web browser
4. The portfolio loads and runs immediately

```bash
# Clone the repository
git clone https://github.com/godsowncollinsoyibu/personal-portfolio.git

# Open in browser
open index.html
```

---

## JavaScript Features Explained

### Particle Background
Uses the HTML Canvas element and the Canvas 2D API to draw and animate floating dots. Each particle moves independently and draws a faint connecting line to nearby particles within a set distance. The canvas resizes dynamically with the browser window.

### Typewriter Effect
A recursive setTimeout loop appends one character at a time to the subtitle element, with a blinking CSS cursor. Once the full text is written, the cursor fades out after a short delay.

### Scroll Reveal
Uses the browser's built-in IntersectionObserver API to watch every element with the .reveal class. When an element enters the viewport, a .visible class is added which triggers a CSS transition — moving the element from opacity 0 to fully visible.

---

## Design Decisions

- **Separated files** — HTML, CSS, and JavaScript are kept in separate files following standard web development practice, making the code easier to read, maintain, and build on.
- **No frameworks** — built entirely in vanilla HTML, CSS, and JavaScript to demonstrate a clear understanding of core web fundamentals.
- **Monochrome colour scheme** — black, white, and grey keeps the design professional and lets the content take focus.
- **CSS Grid and Flexbox** — used for all layout work, ensuring clean alignment across screen sizes.

---

## Author

**God'sown M. Collins-Oyibu**  
Computer Science Undergraduate, Lagos State University (LASU)  
[LinkedIn](https://www.linkedin.com/in/godsowncollinsoyibu) · [GitHub](https://github.com/godsowncollinsoyibu)  
godsowncollinsoyibu@gmail.com
