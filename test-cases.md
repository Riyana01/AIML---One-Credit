# Portfolio Test Cases

## Scope
This document defines manual test cases for the portfolio website:
- index.html
- style.css
- script.js

## Test Environment
- Browser: Chrome (latest), Edge (latest), Firefox (latest)
- OS: Windows 10/11
- Device sizes:
  - Desktop (1920x1080)
  - Tablet (768x1024)
  - Mobile (375x812)

## Preconditions
- Files are in same folder:
  - index.html
  - style.css
  - script.js
  - riyana.jpeg
  - riyana.pdf
- Open index.html in browser.

## Test Cases

### TC-001: Page Loads Successfully
- Objective: Verify the portfolio page opens without broken layout.
- Steps:
  1. Open index.html in browser.
- Expected Result:
  - Page renders with hero section, navbar, and all sections visible on scroll.

### TC-002: Profile Picture Loads
- Objective: Verify profile image is displayed.
- Steps:
  1. Go to hero section.
  2. Observe circular image area.
- Expected Result:
  - riyana.jpeg is visible inside circular frame.
  - No broken image icon appears.

### TC-003: Resume Download Button Works
- Objective: Verify resume downloads on click.
- Steps:
  1. In hero section, click Download Resume.
- Expected Result:
  - Browser downloads file from riyana.pdf.
  - Downloaded name should be Riyana_Resume.pdf (if browser supports download attribute).

### TC-004: Sticky Navbar Behavior
- Objective: Verify navbar remains visible while scrolling.
- Steps:
  1. Scroll down to bottom.
  2. Scroll back up.
- Expected Result:
  - Navbar stays at top throughout scrolling.

### TC-005: Navbar Links Scroll to Sections
- Objective: Verify each nav item scrolls to matching section.
- Steps:
  1. Click each navbar link: Home, About, Education, Skills, Projects, Certificates, Experience, Contact.
- Expected Result:
  - Smooth scroll to correct section.

### TC-006: Active Navbar Link Highlight
- Objective: Verify active section highlighting updates while scrolling.
- Steps:
  1. Scroll section by section.
  2. Observe active nav underline/highlight.
- Expected Result:
  - Correct link is highlighted for visible section.

### TC-007: Typewriter Animation
- Objective: Verify hero typewriter text animates.
- Steps:
  1. Stay on hero section for 15 to 20 seconds.
- Expected Result:
  - Text types and deletes cyclically without overlap.

### TC-008: Scroll Reveal Animation
- Objective: Verify reveal animation on sections.
- Steps:
  1. Refresh page.
  2. Scroll downward slowly.
- Expected Result:
  - Sections fade in and move up smoothly when entering viewport.

### TC-009: Skill Progress Bars Animate
- Objective: Verify bars animate in About section.
- Steps:
  1. Scroll to About section.
- Expected Result:
  - Progress bars animate from 0 to configured percentages.

### TC-010: Social Links Open Correctly
- Objective: Verify LinkedIn and GitHub links.
- Steps:
  1. Scroll to Contact section.
  2. Click LinkedIn.
  3. Click GitHub.
- Expected Result:
  - LinkedIn opens: https://www.linkedin.com/in/riyana-s-630226329/
  - GitHub opens: https://github.com/Riyana01

### TC-011: Hire Me Email Link
- Objective: Verify Hire Me opens mail client.
- Steps:
  1. Click Hire Me button in Contact section.
- Expected Result:
  - Default email client opens with recipient riyaazee018@gmail.com.

### TC-012: Mobile Navbar Toggle
- Objective: Verify mobile menu opens and closes.
- Steps:
  1. Set browser width below 760px.
  2. Click hamburger icon.
  3. Click a nav item.
- Expected Result:
  - Menu opens on toggle click.
  - Menu closes after selecting link.

### TC-013: Responsive Layout on Mobile
- Objective: Verify no overflow or overlap on small screens.
- Steps:
  1. Open device toolbar (375x812).
  2. Scroll through all sections.
- Expected Result:
  - Content remains readable.
  - Buttons and cards align properly.
  - No horizontal scrollbar.

### TC-014: Hover Effects on Desktop
- Objective: Verify hover interactions.
- Steps:
  1. Hover over skill cards and buttons.
- Expected Result:
  - Cards lift/glow.
  - Buttons show hover transitions.

### TC-015: Missing Asset Handling (Negative)
- Objective: Verify behavior when image or PDF is missing.
- Steps:
  1. Temporarily rename riyana.jpeg.
  2. Refresh page.
  3. Temporarily rename riyana.pdf.
  4. Click Download Resume.
- Expected Result:
  - Missing image shows broken image fallback only in hero image area.
  - Missing PDF returns file-not-found behavior in browser.

## Exit Criteria
- All critical tests pass:
  - TC-001
  - TC-002
  - TC-003
  - TC-005
  - TC-010
  - TC-011
  - TC-013
- No blocking visual or navigation issues remain.
