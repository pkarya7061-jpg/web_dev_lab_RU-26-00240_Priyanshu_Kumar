# Web Development Laboratory (RU-26-00240) Priyanshu Kumar 

**Rungta International Skills University, Bhilai**  
School of Computer Science and Engineering  
Course: **Web Development: HTML, CSS, and JavaScript**

Each practical is organized inside its own separate folder. Wherever CSS or JavaScript is used alongside HTML, each language is kept in its own separate file (`index.html`, `style.css`, `script.js`). Output screenshots are included inside every practical folder.

---

## Repository Structure

```text
.
├── index.html                  # Landing page linking to all 5 practicals
├── style.css                   # Stylesheet for the landing page
├── Practical-1/
│   ├── index.html              # Travel Information Webpage (Pure HTML5)
│   └── screenshot.png
├── Practical-2/
│   ├── index.html              # Online Event Registration Page (HTML5 Form)
│   ├── style.css               # Separate CSS file for form styling
│   └── screenshot.png
├── Practical-3/
│   ├── index.html              # Responsive College Course Page
│   ├── style.css               # External CSS (Grid, hover, media queries)
│   ├── screenshot.png          # Desktop view
│   └── screenshot-mobile.png   # Mobile responsive view
├── Practical-4/
│   ├── index.html              # Interactive Simple Calculator
│   ├── style.css               # Calculator UI stylesheet
│   ├── script.js               # Calculator logic (DOM, addEventListener)
│   └── screenshot.png
└── Practical-5/
    ├── index.html              # Rungta Utsav 2027 – Small College Event Website
    ├── css/
    │   └── style.css           # Organized CSS folder
    ├── images/
    │   ├── college-fest-banner.png
    │   ├── coding-contest.png
    │   └── cultural-night.png
    ├── screenshot.png
    └── README.md               # GitHub Pages deployment guide
```

---

## Practicals Overview

### Practical 1 – Unit 1: HTML Fundamentals
**Create a Simple Travel Information Webpage** (`Practical-1/index.html`)
- Complete HTML5 document structure (`<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>`)
- Tourist place heading & title (**Jaipur – The Pink City of India**)
- Two descriptive paragraphs
- Unordered list (`<ul>`) of three places to visit (Amber Fort, Hawa Mahal, City Palace)
- Uses headings (`<h1>`–`<h3>`), `<br>`, `<hr>`, and text formatting tags (`<strong>`, `<b>`, `<em>`, `<i>`, `<u>`, `<mark>`, `<small>`)
- Includes an HTML comment describing the purpose of the page

![Practical 1 Screenshot](Practical-1/screenshot.png)

---

### Practical 2 – Unit 2: HTML5 Web Page Development
**Create an Online Event Registration Page** (`Practical-2/index.html`, `Practical-2/style.css`)
- College event heading and description (**TechVista 2026**)
- Form fields for Participant Name, Email, Phone Number, and Date of Birth
- Event-category selection using radio buttons
- Terms and Conditions checkbox
- Submit and Reset buttons
- Proper input types, `<label>` tags, `pattern`, and `required` validation

![Practical 2 Screenshot](Practical-2/screenshot.png)

---

### Practical 3 – Unit 3: CSS
**Design a Responsive College Course Page** (`Practical-3/index.html`, `Practical-3/style.css`)
- Three course information sections (B.Tech CSE, B.Tech AI & Data Science, BCA)
- External CSS for colors, typography, and backgrounds
- Borders, margins, padding, and responsive widths
- CSS Grid layout arranging course cards
- `:hover` pseudo-classes on both course sections and links
- Media queries adapting layout cleanly for tablet and mobile screens

| Desktop View | Mobile View |
| :---: | :---: |
| ![Practical 3 Desktop](Practical-3/screenshot.png) | ![Practical 3 Mobile](Practical-3/screenshot-mobile.png) |

---

### Practical 4 – Unit 4: JavaScript Fundamentals
**Create an Interactive Simple Calculator** (`Practical-4/index.html`, `Practical-4/style.css`, `Practical-4/script.js`)
- Two numeric input fields
- Buttons for Addition, Subtraction, Multiplication, and Division (plus Clear)
- Separate JavaScript functions: `add()`, `subtract()`, `multiply()`, `divide()`
- Conditional check preventing division by zero
- Button clicks handled via `addEventListener()`
- Dynamic result and error display updated via DOM methods

![Practical 4 Screenshot](Practical-4/screenshot.png)

---

### Practical 5 – Unit 5: Web Hosting and Deployment
**Create a Small College Event Website Using HTML and CSS & Publish on GitHub Pages** (`Practical-5/index.html`, `Practical-5/css/style.css`, `Practical-5/images/`)
- Event name (**Rungta Utsav 2027**), date (**15–16 January 2027**), venue, schedule table, and contact details
- Organized folder structure separating HTML, CSS (`css/`), and images (`images/`)
- Published live with **GitHub Pages**: `https://pkarya7061-jpg.github.io/web-dev-lab-RU-26-00240/Practical-5/`

![Practical 5 Screenshot](Practical-5/screenshot.png)
