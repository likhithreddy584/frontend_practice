# CSS Crash Course - Complete Notes

## Introduction to CSS

**What is CSS?**
- Stands for **Cascading Style Sheets**
- Not a programming language - it's a styling language
- Used for website layout and design alongside HTML
- No built-in logic (unlike programming languages)
- More artistic/creative than HTML

**Prerequisites:**
- HTML knowledge required
- Text editor (Sublime Text, Atom, VS Code)
- Browser (Google Chrome recommended)



## Three Methods of Adding CSS

### 1. Inline CSS (❌ NOT RECOMMENDED)
```html
<h1 style="color: red;">Hello World</h1>
```
**Why avoid:** Mixes presentation with styling, not efficient or scalable

### 2. Internal CSS (⚠️ ACCEPTABLE)
```html
<head>
  <style>
    h1 {
      color: blue;
    }
  </style>
</head>
```
**Why limited:** Only works in that specific HTML file, makes file larger

### 3. External CSS (✅ RECOMMENDED)
```html
<head>
  <link rel="stylesheet" type="text/css" href="css/style.css">
</head>
```
**Why best:** Separates styling from presentation, reusable across multiple pages



## CSS Syntax Structure

```css
selector {
  property: value;
}
```

**Example:**
```css
a {
  background-color: yellow;
}
```

**Components:**
- **Selector:** `a` (targets links)
- **Property:** `background-color`
- **Value:** `yellow`
- **Curly braces:** `{ }` wrap the declaration
- **Colon:** `:` separates property from value
- **Semicolon:** `;` ends each declaration



## CSS Colors

### 1. Color Names
```css
color: red;
color: blue;
color: yellow;
```

### 2. HTML5 Color Names
```css
color: coral;
color: mistyrose;
```

### 3. Hexadecimal Values
```css
color: #000000; /* Black */
color: #FFFFFF; /* White */
color: #333333; /* Dark gray */
color: #333;    /* Shorthand - same as #333333 */
```

### 4. RGB Values
```css
color: rgb(0, 0, 255); /* Blue */
```

---

## Body Styling Basics

```css
body {
  background-color: #f4f4f4;
  color: #555555;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  line-height: 1.6em;
  margin: 0;
}
```

**Explanation:**
- `background-color`: Sets page background
- `color`: Sets default text color
- `font-family`: Font stack (fallbacks if first font unavailable)
- `font-size`: Base text size
- `line-height`: Spacing between lines (1.6em = 1.6x font size)
- `margin: 0`: Removes default browser margins



## Web Safe Fonts

Fonts that work without importing special files:

```css
font-family: Arial, Helvetica, sans-serif;
font-family: 'Arial Black', Gadget, sans-serif;
font-family: 'Comic Sans MS', cursive;
font-family: Courier, monospace;
font-family: Georgia, serif;
font-family: Tahoma, Geneva, sans-serif;
font-family: 'Times New Roman', Times, serif;
font-family: Verdana, Geneva, sans-serif;
```

**Context:** Serif fonts have decorative hooks, sans-serif are flat and modern


## Font Properties

### Individual Properties
```css
h1 {
  font-family: Tahoma;
  font-weight: 800;
  font-style: italic;
  font-size: 16px;
}
```

### Shorthand (Combined)
```css
h1 {
  font: normal 16px Arial, Helvetica, sans-serif;
  /* format: weight size family */
}
```

**Font Weight Values:**
- `normal`, `bold`
- Numeric: `400` (normal), `800` (very bold)



## Text Formatting Properties

```css
h1 {
  text-decoration: underline;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  word-spacing: 1em;
  text-align: center;
}
```

**Property Explanations:**
- `text-decoration`: underline, overline, line-through, none
- `text-transform`: uppercase, lowercase, capitalize
- `letter-spacing`: Space between letters
- `word-spacing`: Space between words
- `text-align`: left, center, right, justify



## Classes vs IDs

### Classes (Reusable)
```html
<div class="box-1">Content</div>
<div class="box-1">More content</div>
```

```css
.box-1 {
  background-color: #333;
  color: #fff;
}
```

**When to use:** Styles you'll apply to multiple elements

### IDs (Unique)
```html
<div id="main-header">Header</div>
```

```css
#main-header {
  background-color: coral;
}
```

**When to use:** Unique elements (main nav, header, footer)

**Best Practice:** Use classes by default, IDs for truly unique elements



## The Box Model

Every element has:
1. **Content** - The actual content
2. **Padding** - Space between content and border
3. **Border** - Edge around the element
4. **Margin** - Space outside the border

```
┌─────────────────────────────┐
│        MARGIN               │
│  ┌──────────────────────┐   │
│  │      BORDER          │   │
│  │  ┌───────────────┐   │   │
│  │  │   PADDING     │   │   │
│  │  │  ┌────────┐   │   │   │
│  │  │  │CONTENT │   │   │   │
│  │  │  └────────┘   │   │   │
│  │  └───────────────┘   │   │
│  └──────────────────────┘   │
└─────────────────────────────┘
```



## Margin & Padding

### Long Form
```css
.box {
  margin-top: 5px;
  margin-right: 10px;
  margin-bottom: 5px;
  margin-left: 10px;
}
```

### Shorthand (4 values)
```css
.box {
  margin: 5px 10px 5px 10px;
  /* Order: top right bottom left (clockwise) */
}
```

### Shorthand (2 values)
```css
.box {
  margin: 5px 10px;
  /* First: top/bottom, Second: left/right */
}
```

### All Sides Equal
```css
.box {
  margin: 5px;
  padding: 20px;
}
```

### Centering with Auto
```css
.container {
  width: 80%;
  margin: auto; /* Centers horizontally */
}
```



## Borders

### Individual Borders
```css
.box {
  border-top: 5px red solid;
  border-right: 5px red solid;
  border-bottom: 5px red solid;
  border-left: 5px red solid;
}
```

### Shorthand
```css
.box {
  border: 5px red solid;
  /* format: width color style */
}
```

### Border Styles
- `solid` - Solid line
- `dotted` - Dotted line
- `dashed` - Dashed line
- `double` - Double line
- `none` - No border

### Targeting Specific Properties
```css
.box {
  border-width: 3px;
  border-bottom-width: 10px;
  border-top-style: dotted;
  border-color: red;
}
```

### Rounded Corners
```css
.box {
  border-radius: 15px;
}
```



## Container Pattern

```css
.container {
  width: 80%;
  margin: auto;
  overflow: hidden; /* Prevents scrollbars */
}
```

```html
<div class="container">
  <!-- All content here will be centered and 80% width -->
</div>
```

**Context:** Common pattern to center content and create responsive layouts



## Box Sizing

**Problem:** Padding and borders add to element width, breaking layouts

```css
/* Without box-sizing */
.block {
  width: 33.3%;
  padding: 10px;
  border: 1px solid #ccc;
  /* Actual width = 33.3% + 20px padding + 2px border */
}
```

**Solution:**
```css
.block {
  width: 33.3%;
  padding: 10px;
  border: 1px solid #ccc;
  box-sizing: border-box; /* Includes padding/border in width */
}
```



## Links and States

### Basic Link Styling
```css
a {
  text-decoration: none; /* Remove underline */
  color: black;
}
```

### Link States
```css
a:hover {
  color: red;
}

a:active {
  color: green; /* When clicked */
}

a:visited {
  color: yellow; /* After visited */
}
```



## Lists

### Remove Default Styling
```css
ul {
  padding: 0;
  list-style: none; /* Remove bullets */
}
```

### List Style Types
```css
ul {
  list-style: square;
  list-style: circle;
  list-style: none;
}
```

### Custom Image Bullets
```css
ul {
  list-style-image: url('/images/check.png');
  padding-left: 20px;
}
```



## Forms Styling

```html
<form class="my-form">
  <div class="form-group">
    <label>Name:</label>
    <input type="text" name="name">
  </div>
  <div class="form-group">
    <label>Email:</label>
    <input type="text" name="email">
  </div>
  <div class="form-group">
    <label>Message:</label>
    <textarea name="message"></textarea>
  </div>
  <input class="button" type="submit" value="Submit">
</form>
```

```css
.my-form {
  padding: 20px;
}

.form-group {
  padding-bottom: 15px;
}

.my-form label {
  display: block; /* Labels on separate line */
}

.my-form input[type="text"],
.my-form textarea {
  padding: 8px;
  width: 100%;
}

.button {
  background-color: #333;
  color: #fff;
  padding: 10px 15px;
  border: none;
}

.button:hover {
  background-color: red;
  color: #fff;
}
```

**Context:** Form styling makes forms more user-friendly and visually consistent

---

## Floating Elements

### Basic Float
```css
.block {
  float: left;
  width: 33.3%;
}
```

### Clearing Floats
```html
<div class="block">Block 1</div>
<div class="block">Block 2</div>
<div class="block">Block 3</div>
<div class="clr"></div> <!-- Clears float -->
```

```css
.clr {
  clear: both;
}
```

**Why clear:** Prevents next content from wrapping around floated elements

### Sidebar Layout
```css
#main-block {
  float: left;
  width: 70%;
  padding: 15px;
  box-sizing: border-box;
}

#sidebar {
  float: right;
  width: 30%;
  background-color: #333;
  color: #fff;
  padding: 15px;
  box-sizing: border-box;
}
```

---

## CSS Reset

```css
* {
  margin: 0;
  padding: 0;
}
```

**Purpose:** Removes all default browser margins/paddings for consistency

**Context:** Optional but helps create predictable layouts

---

## Positioning

### Static (Default)
```css
.element {
  position: static;
}
```
Elements render in normal document flow

### Relative
```css
.element {
  position: relative;
  top: 40px;
  left: 200px;
}
```
Positioned relative to its normal position

### Absolute
```css
.parent {
  position: relative; /* Must set parent to relative */
}

.child {
  position: absolute;
  top: 100px;
  left: 200px;
  /* Positioned relative to parent */
}
```

**Key Rule:** Absolute elements need a relative parent, otherwise they use the entire document

### Fixed
```css
.fixed-me {
  position: fixed;
  top: 400px;
}
```
Stays in same position even when scrolling

**Use cases:** Sticky navbars, social media buttons, back-to-top buttons

---

## Background Images

### Basic Background
```css
.p-box {
  background-image: url('../images/bg-image.jpg');
  background-repeat: no-repeat;
  background-position: center center;
  min-height: 300px;
}
```

### Background Position Values
```css
background-position: center center;
background-position: center top;
background-position: 100px 200px;
background-position: 50% 50%;
```

### Min-Height for Responsiveness
```css
.showcase {
  min-height: 300px; /* Grows if content increases */
}
```

**Why not `height`:** Fixed height can cut off content on smaller screens

---

## Pseudo Classes

### First & Last Child
```css
.my-list li:first-child {
  background: red;
}

.my-list li:last-child {
  background: blue;
}
```

### Nth Child (Specific)
```css
.my-list li:nth-child(5) {
  background: yellow;
}
```

### Even & Odd
```css
.my-list li:nth-child(even) {
  background: gray;
}

.my-list li:nth-child(odd) {
  background: white;
}
```

**Use case:** Alternating row colors in tables/lists

---

## Responsive Design

### Media Query
```css
/* Normal styles */
#main {
  float: left;
  width: 70%;
}

#sidebar {
  float: right;
  width: 30%;
}

/* Mobile styles (under 600px) */
@media(max-width: 600px) {
  #main, #sidebar {
    width: 100%;
    float: none;
  }
}
```

**How it works:** Styles inside `@media` only apply when screen is under 600px

---

## Complete Website Example

### HTML Structure
```html
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header id="main-header">
    <div class="container">
      <h1>My Website</h1>
    </div>
  </header>
  
  <nav id="navbar">
    <div class="container">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>
  </nav>
  
  <section id="showcase">
    <div class="container">
      <h1>Welcome to my website</h1>
    </div>
  </section>
  
  <div class="container">
    <section id="main">
      <h1>Welcome</h1>
      <p>Lorem ipsum...</p>
    </section>
    
    <aside id="sidebar">
      <p>Lorem ipsum...</p>
    </aside>
  </div>
  
  <footer id="main-footer">
    <p>Copyright &copy; 2017 My Website</p>
  </footer>
</body>
</html>
```

### CSS Styling
```css
/* Global */
body {
  background-color: #f4f4f4;
  color: #555;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  line-height: 1.6em;
  margin: 0;
}

.container {
  width: 80%;
  margin: auto;
  overflow: hidden;
}

/* Header */
#main-header {
  background-color: coral;
  color: #fff;
}

/* Navbar */
#navbar {
  background-color: #333;
  color: #fff;
}

#navbar ul {
  padding: 0;
  list-style: none;
}

#navbar li {
  display: inline;
}

#navbar a {
  color: #fff;
  text-decoration: none;
  font-size: 18px;
  padding-right: 15px;
}

/* Showcase */
#showcase {
  background-image: url('../images/showcase.jpg');
  background-position: center right;
  min-height: 300px;
  margin-bottom: 30px;
  text-align: center;
}

#showcase h1 {
  color: #fff;
  font-size: 50px;
  line-height: 1.6em;
  padding-top: 30px;
}

/* Main Content */
#main {
  float: left;
  width: 70%;
  padding: 0 30px;
  box-sizing: border-box;
}

/* Sidebar */
#sidebar {
  float: right;
  width: 30%;
  background: #333;
  color: #fff;
  padding: 10px;
  box-sizing: border-box;
}

/* Footer */
#main-footer {
  background: #333;
  color: #fff;
  text-align: center;
  padding: 20px;
  margin-top: 40px;
}

/* Media Query */
@media(max-width: 600px) {
  #main {
    width: 100%;
    float: none;
  }
  
  #sidebar {
    width: 100%;
    float: none;
  }
}
```

---

## Key Takeaways

1. **Always use external CSS** for production websites
2. **Classes for reusable styles**, IDs for unique elements
3. **Box-sizing: border-box** prevents layout issues
4. **Use percentages** for responsive widths
5. **Min-height** instead of height for responsive content
6. **Clear floats** to prevent layout breaks
7. **Media queries** make sites mobile-friendly
8. **Semantic HTML5 elements** (header, nav, section, aside, footer)

---

## Common Patterns

### Button Component
```css
.button {
  background-color: #333;
  color: #fff;
  padding: 10px 15px;
  border: none;
  text-decoration: none;
  display: inline-block;
}

.button:hover {
  background-color: red;
}
```

### Three Column Layout
```css
.block {
  float: left;
  width: 33.3%;
  padding: 10px;
  border: 1px solid #ccc;
  box-sizing: border-box;
}
```

### Centered Container
```css
.container {
  width: 80%;
  margin: auto;
}
```



## Advanced Topics (Not Covered)

These topics are mentioned but beyond this crash course:
- **Flexbox** - Modern layout system
- **CSS Grid** - Two-dimensional layouts
- **Animations & Transitions**
- **Pseudo-elements** (::before, ::after)
- **SASS/LESS** - CSS preprocessors with variables and logic

**Recommendation:** Learn these after mastering the fundamentals

