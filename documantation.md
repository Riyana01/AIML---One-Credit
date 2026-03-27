# Riyana Portfolio - Documentation

## Overview
This is a single-page personal portfolio website for Riyana S.

Tech stack:
- HTML
- CSS
- JavaScript

Project files:
- index.html
- style.css
- script.js
- riyana.jpeg (profile image)
- riyana.pdf (resume)

## Features
- Elegant hero section with animated typewriter text
- Sticky navigation with active section highlighting
- Smooth scroll section reveals
- Animated skill progress bars
- Education timeline, skills, projects, certificates, experience, and contact sections
- Resume download button
- Responsive layout for desktop and mobile

## Folder Setup
Keep all files in the same folder:
- index.html
- style.css
- script.js
- riyana.jpeg
- riyana.pdf

## How To Run
Option 1 (quick):
- Open index.html in your browser.

Option 2 (recommended local server):
- Use VS Code Live Server extension, or
- Use Python server if installed:
  - py -m http.server 5500
  - Open http://localhost:5500

## Important Links Used
- LinkedIn: https://www.linkedin.com/in/riyana-s-630226329/
- GitHub: https://github.com/Riyana01
- Resume file: riyana.pdf
- Profile image file: riyana.jpeg

## Customization Guide
### 1. Update Profile Image
- Replace riyana.jpeg with your new image file.
- If filename changes, update image source in index.html:
  - <img src="your-image-name.ext" ...>

### 2. Update Resume Download
- Replace riyana.pdf with your new resume file.
- If filename changes, update in index.html:
  - <a href="your-resume.pdf" download="Riyana_Resume.pdf">Download Resume</a>

### 3. Edit Contact Details
In index.html, update these values in Contact section:
- Email
- Phone
- Location
- LinkedIn URL
- GitHub URL

### 4. Change Text Content
In index.html, edit:
- Hero title and subtitle
- About text
- Education entries
- Skills cards
- Project cards
- Certificates and experience blocks

### 5. Change Colors
In style.css, edit the color variables under :root:
- --bg-primary
- --gold
- --text-main
- --teal

## Troubleshooting
### Profile image not showing
- Check filename and extension exactly match (case-sensitive in many hosts).
- Ensure image is in the same folder as index.html.

### Resume does not download
- Confirm file exists as riyana.pdf in same folder.
- Keep the download attribute in the anchor tag.

### Styles not loading
- Confirm <link rel="stylesheet" href="style.css"> is present in index.html.

### JavaScript not working
- Confirm <script src="script.js"></script> is present before </body>.

## Deployment
You can deploy this portfolio to:
- GitHub Pages
- Netlify
- Vercel (static site)

For GitHub Pages:
1. Push all files to a GitHub repository.
2. In repository settings, enable Pages from main branch root.
3. Wait for the site URL to be generated.

## License
Personal portfolio use.
