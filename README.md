[README.md](https://github.com/user-attachments/files/29100714/README.md)

About the Project

SOS Children's Villages is an international non-governmental social development organisation that supports children who have lost parental care or who are at risk of losing it. This website was designed to represent the organisation online, providing visitors with information about the cause, ways to get involved, and how to make contact.

The website uses a consistent colour palette, typography, and layout across all pages via a shared external stylesheet (`style.css`), and all interactive behaviour is handled through a single external JavaScript file (`main.js`).

Changelog

All notable changes to this project are recorded here. Entries are listed in reverse chronological order (most recent first).


Part 3 – JavaScript, SEO & Interactivity



New Files Added:
Created `main.js`
Created `main.css` 
Created `Enquiry.html`
Created `robots.txt` 
Created `sitemap.xml`  

JavaScript Features Implemented:
Lightbox gallery — Added `gallery-img` class to all Gallery page images. Clicking any image opens a full-screen lightbox overlay with previous/next navigation buttons and keyboard arrow key support (left/right to navigate, Escape to close).
Live search/filter — Added a search input and `service-section` wrapper divs to the Products & Services page. JavaScript filters visible sections in real time as the user types, and displays a "no results" message if nothing matches.
Animated stats counter — Added a stats bar with `data-target` attributes to the Home page. JavaScript uses the Intersection Observer API to trigger a counting animation when the stats bar scrolls into view.
Scroll reveal animations — JavaScript adds a `.reveal` class to key page elements and uses Intersection Observer to add `.visible` when they enter the viewport, triggering a CSS fade-in and slide-up transition.
Interactive accordion — Added a FAQ section with four questions to the About Us page. JavaScript toggles the `.open` class on click to expand/collapse answers with a smooth CSS max-height transition.
Active nav highlighting — JavaScript compares the current page URL to each nav link's `href` and adds the `.active` class to the matching link on every page load.
Contact form JS validation — JavaScript intercepts the contact form's submit event, validates name length, email format (regex), and message length, and displays inline error messages under invalid fields. The form only proceeds if all fields are valid.
Contact email compiler — On valid submission, JavaScript compiles the form fields (name, email, message type, subject, message) into a formatted email body and opens the user's default mail client via a `mailto:` link.
Enquiry form dynamic response — JavaScript listens for the enquiry form submission, validates inputs, and injects an HTML response table into the page showing service-specific cost, availability, and contact information without any page reload.

SEO Improvements:
Added meta tags to all pages — Each page now includes a unique `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<meta name="author">`, and Open Graph tags (`og:title`, `og:description`, `og:type`).
Added alt text to all images — Every `<img>` tag across all pages now includes a descriptive `alt` attribute for accessibility and search engine image indexing.

Page Speed Optimisations:
  Added `loading="lazy"` to all gallery and content images so they only load when scrolled into view, reducing initial page load time.
  Added `defer` to all script tags — The `<script src="main.js" defer>` attribute ensures JavaScript loads after the HTML is parsed, preventing render-blocking.
 

 Part 2 – Styling & Layout
 Changes Made:
 Created and linked `style.css` — A single external stylesheet was created and linked to all HTML pages to ensure consistent styling.
 Designed hero section — Implemented a gradient hero banner with headline, subheading, and call-to-action buttons.
 Added sticky navigation header — The `<header>` was given `position: sticky` so it remains visible on scroll.
 Implemented responsive design — Added CSS media queries for screen widths below 768px and 480px to support mobile and tablet layouts.
 Styled data table — Applied alternating row colours, hover effects, and a blue header row to improve readability.
  Styled contact form — Applied rounded inputs, focus states, and custom submit/reset button styles.
  Added stats bar — Implemented a blue statistics bar with yellow highlighted figures to showcase impact numbers.
 Styled gallery images — Added `border-radius`, `box-shadow`, and hover zoom transitions to all gallery images.

References

The following sources were consulted and used during the development of this project:

- SOS Children's Villages International. (2024). *About us*. Retrieved from https://www.sos-childrensvillages.org/about-us

- SOS Children's Villages South Africa. (2024). *Our work in Ennerdale*. Retrieved from https://www.sossouthafrica.org.za/our-work/where-we-work/ennerdale

- Mozilla Developer Network (MDN). (2024). *HTML elements reference*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/HTML/Element

- Mozilla Developer Network (MDN). (2024). *CSS reference*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/CSS/Reference

- Mozilla Developer Network (MDN). (2024). *JavaScript reference*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference

- Mozilla Developer Network (MDN). (2024). *Intersection Observer API*. Retrieved from https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API

- Google Fonts. (2024). *Montserrat*. Retrieved from https://fonts.google.com/specimen/Montserrat

- Google Fonts. (2024). *Nunito*. Retrieved from https://fonts.google.com/specimen/Nunito

