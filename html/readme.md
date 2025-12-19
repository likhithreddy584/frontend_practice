# HTML Web Development Notes

## What is HTML?

**HTML** stands for **Hypertext Markup Language**
- It's a **markup language**, NOT a programming language
- Used for creating web pages and documents
- Purely presentational, no logic or conditionals
- Building block of the web, every website outputs HTML

**Key Difference from Programming Languages:**
- Programming languages (JavaScript, PHP, C++) have logic, conditionals, database connections
- HTML only displays and formats content
- However, HTML is MORE important for web development because it's the foundation

## Getting Started

### Creating Your First HTML File:

- Files must have `.html` extension
- Homepage should always be named `index.html`
- Can be created and tested locally (no server needed initially)

**Example file structure:**
```
HTML-cheat-sheet/
  └── index.html
```

## HTML Document Structure

### DOCTYPE Declaration

Always the first line tells browser which HTML version:

```html
<!DOCTYPE html>
```

### Basic HTML Structure:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Page Title Here</title>
  </head>
  <body>
    <!-- Your content goes here -->
  </body>
</html>
```

**Context:**
- `<head>` - Contains metadata, title, CSS/JavaScript links (not displayed in browser)
- `<body>` - Contains actual content displayed in browser
- Tags come in pairs: opening `<tag>` and closing `</tag>`

## HTML Comments

Comments are not displayed in the browser:
```html
<!-- This is a comment -->
<!-- This is where our headings will go -->
```

## Text Elements

### Headings (H1 - H6)

Six levels of headings, H1 being largest:

```html
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>
```

**Context:** Each heading has default browser styling (different sizes, padding). H1 is typically used for main page title.

### Paragraphs

```html
<p>This is a paragraph with some text content.</p>
```

**Key Points:**
- Block-level element (starts new line)
- Has default margin (1em top/bottom)

### Text Formatting (Inline Elements)

**Strong (Bold by default):**
```html
<p>This is <strong>important text</strong> in a paragraph.</p>
```

**Emphasis (Italic by default):**
```html
<p>This is <em>emphasized text</em> in a paragraph.</p>
```

**Context:** `<strong>` and `<em>` are semantic tags - they indicate importance/emphasis, not just styling. Style can be changed with CSS.

## Links

### Basic Link:
```html
<a href="https://google.com">Visit Google</a>
```

### Link Opening in New Tab:
```html
<a href="https://google.com" target="_blank">Visit Google</a>
```

### Internal Link:
```html
<a href="about.html">About Page</a>
```

**Context:**
- `href` attribute specifies destination
- `target="_blank"` opens in new tab (use for external sites)
- Don't use `target="_blank"` for internal navigation

## Lists

### Unordered List (Bullets):
```html
<ul>
  <li>List item 1</li>
  <li>List item 2</li>
  <li>List item 3</li>
  <li>List item 4</li>
</ul>
```

### Ordered List (Numbers):
```html
<ol>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ol>
```

**Context:** Unordered lists are commonly used for website navigation menus.

## Tables

**Important:** Only use tables for tabular data, NOT for page layout!

```html
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Age</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Brad Traversy</td>
      <td>brad@something.com</td>
      <td>35</td>
    </tr>
    <tr>
      <td>John Doe</td>
      <td>john@something.com</td>
      <td>45</td>
    </tr>
  </tbody>
</table>
```

**Tags Explained:**
- `<table>` - Wrapper for entire table
- `<thead>` - Table header section
- `<tbody>` - Table body section
- `<tr>` - Table row
- `<th>` - Table heading cell
- `<td>` - Table data cell

## Forms

**Note:** HTML creates the form appearance, but JavaScript/PHP needed for functionality.

```html
<form action="process.php" method="POST">
  <div>
    <label>First Name</label>
    <input type="text" name="firstName" placeholder="Enter first name">
  </div>
  
  <div>
    <label>Last Name</label>
    <input type="text" name="lastName">
  </div>
  
  <div>
    <label>Email</label>
    <input type="email" name="email">
  </div>
  
  <div>
    <label>Message</label>
    <textarea name="message"></textarea>
  </div>
  
  <div>
    <label>Gender</label>
    <select name="gender">
      <option value="male">Male</option>
      <option value="female">Female</option>
      <option value="other">Other</option>
    </select>
  </div>
  
  <div>
    <label>Age</label>
    <input type="number" name="age" value="30">
  </div>
  
  <div>
    <label>Birthday</label>
    <input type="date" name="birthday">
  </div>
  
  <input type="submit" name="submit" value="Submit">
</form>
```

**Form Attributes:**
- `action` - Where form data is sent (PHP file, etc.)
- `method` - How data is sent (POST for secure data, GET for searches)
- `name` - Used to retrieve data server-side
- `placeholder` - Grayed-out hint text (HTML5)
- `value` - Pre-filled value

**Input Types (HTML5):**
- `text` - Regular text input
- `email` - Email with validation
- `number` - Numeric input with arrows
- `date` - Date picker
- `submit` - Submit button

## Images

### Basic Image:
```html
<img src="sample.jpeg" alt="My sample image">
```

### Image in Subfolder:
```html
<img src="images/sample.jpeg" alt="My sample image" width="200">
```

### Clickable Image:
```html
<a href="images/sample.jpeg">
  <img src="images/sample.jpeg" alt="My sample image" width="200">
</a>
```

**Attributes:**
- `src` - Image location (required)
- `alt` - Alternative text if image doesn't load (required)
- `width` - Width in pixels (optional, height auto-adjusts)
- `height` - Height in pixels (optional)

**Context:** Images are inline elements. Always use `alt` attribute for accessibility.

## Other Useful Tags

### Line Break:
```html
<br>
```
Self-closing tag that pushes content to next line.

### Horizontal Rule:
```html
<hr>
```
Creates horizontal line across page.

## Quotations

### Block Quote:
```html
<blockquote cite="traversymedia.com">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
</blockquote>
```

### Abbreviation:
```html
<p>The <abbr title="World Wide Web">WWW</abbr> is awesome.</p>
```
Hover over underlined text to see full title.

### Citation:
```html
<p><cite>HTML Crash Course</cite> by Brad Traversy</p>
```
Displays in italic by default.

## HTML5 Semantic Tags

Clearly describe their purpose to browser and developers:

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Blog</title>
  <meta name="description" content="Awesome blog by Traversy Media">
  <meta name="keywords" content="web design, web dev blog">
</head>
<body>

  <header id="main-header">
    <h1>My Website</h1>
  </header>
  
  <a href="blog.html">Go to Blog</a>
  
  <section>
    <article class="post">
      <h3>Blog Post One</h3>
      <small>Posted by Brad on July 17</small>
      <p>Lorem ipsum dolor sit amet...</p>
      <a href="post.html">Read More</a>
    </article>
    
    <article class="post">
      <h3>Blog Post Two</h3>
      <small>Posted by Brad on July 17</small>
      <p>Lorem ipsum dolor sit amet...</p>
      <a href="post.html">Read More</a>
    </article>
  </section>
  
  <aside>
    <h3>Categories</h3>
    <nav>
      <ul>
        <li><a href="#">Category 1</a></li>
        <li><a href="#">Category 2</a></li>
        <li><a href="#">Category 3</a></li>
      </ul>
    </nav>
  </aside>
  
  <footer id="main-footer">
    <p>Copyright &copy; 2017 My Website</p>
  </footer>

</body>
</html>
```

**Semantic Tags Explained:**
- `<header>` - Page/section header (logo, site title)
- `<nav>` - Navigation links
- `<section>` - Thematic grouping of content
- `<article>` - Self-contained content (blog posts)
- `<aside>` - Sidebar content
- `<footer>` - Page/section footer

**Context:** Use these instead of generic `<div>` tags for better structure and SEO.


## Meta Tags (in `<head>`)

```html
<meta name="description" content="Awesome blog by Traversy Media">
<meta name="keywords" content="web design, web dev blog, traversy media">
```

**Purpose:** Google and search engines read these for SEO (Search Engine Optimization).

## HTML Entities

Special symbols using character codes:

```html
&copy;   <!-- Copyright symbol © -->
```

Format: `&code;`

## Block vs Inline Elements

### Block-Level Elements:
- Start on new line
- Take full width available
- Examples: `<div>`, `<p>`, `<h1>`-`<h6>`, `<ul>`, `<ol>`, `<li>`, `<table>`, `<form>`

### Inline Elements:
- Don't start new line
- Only take necessary width
- Examples: `<span>`, `<a>`, `<img>`, `<strong>`, `<em>`, `<label>`, `<input>`

## Attributes

Key-value pairs providing extra information:

```html
<a href="https://google.com" target="_blank">Link</a>
<img src="image.jpg" alt="Description" width="200">
<input type="text" name="firstName" placeholder="Enter name">
```

**Format:** `attribute="value"`
- Always in start tag
- Use double quotes (preferred) or single quotes
- Multiple attributes separated by spaces


## Chrome Developer Tools

**View Page Source:** `Ctrl + U`
**Open DevTools:** `F12`

**Useful for:**
- Viewing exact HTML rendered
- Inspecting elements and their styling
- Debugging CSS (margin, padding, dimensions)

## Key Takeaways

1. HTML is markup, not programming
2. Always start with `<!DOCTYPE html>`
3. Use semantic HTML5 tags for better structure
4. Images need `src` and `alt` attributes
5. Forms need server-side code (PHP, etc.) to function
6. Use tables only for data, not layout
7. Homepage is always `index.html`
8. Comments help organize code
9. Attributes add functionality to tags
10. HTML without CSS looks very plain - styling comes next!