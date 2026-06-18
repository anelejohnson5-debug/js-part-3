/* ============================================================
   main.js — SOS Children's Village
   External JavaScript for all pages
   ============================================================ */

/* ============================================================
   1. UTILITY — run code after DOM is ready
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {

  highlightActiveNav();
  initAnimations();

  // Page-specific initialisation
  const page = document.body.dataset.page;
  if (page === "gallery")   initLightbox();
  if (page === "products")  initSearch();
  if (page === "contact")   initContactForm();
  if (page === "enquiry")   initEnquiryForm();
  if (page === "home")      initDynamicStats();
});


/* ============================================================
   2. NAVIGATION — highlight the current page link
   ============================================================ */
function highlightActiveNav() {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    const href = link.getAttribute("href");
    if (href && window.location.href.includes(href.replace(/\s/g, "%20"))) {
      link.classList.add("active");
    }
  });
}


/* ============================================================
   3. SCROLL ANIMATIONS — fade-in elements as they enter viewport
   ============================================================ */
function initAnimations() {
  // Add the .reveal class to key elements so they animate in
  const targets = document.querySelectorAll(
    "main h1, main h2, main p, main table, main ol, main form, .stat-item, .cta-btn"
  );
  targets.forEach(el => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}


/* ============================================================
   4. LIGHTBOX GALLERY — click image to enlarge
   ============================================================ */
function initLightbox() {
  // Build the lightbox overlay in the DOM
  const overlay = document.createElement("div");
  overlay.id = "lightbox-overlay";
  overlay.innerHTML = `
    <div id="lightbox-box">
      <button id="lightbox-close" aria-label="Close">&times;</button>
      <button id="lightbox-prev" aria-label="Previous">&#10094;</button>
      <img id="lightbox-img" src="" alt="Gallery image enlarged">
      <p id="lightbox-caption"></p>
      <button id="lightbox-next" aria-label="Next">&#10095;</button>
    </div>
  `;
  document.body.appendChild(overlay);

  // Collect all gallery images
  const galleryImgs = Array.from(document.querySelectorAll(".gallery-img"));
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const img = galleryImgs[index];
    document.getElementById("lightbox-img").src = img.src;
    document.getElementById("lightbox-caption").textContent =
      img.alt || "SOS Children's Village";
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % galleryImgs.length;
    openLightbox(currentIndex);
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
    openLightbox(currentIndex);
  }

  // Attach click to each gallery image
  galleryImgs.forEach((img, i) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => openLightbox(i));
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-next").addEventListener("click", showNext);
  document.getElementById("lightbox-prev").addEventListener("click", showPrev);

  // Close on overlay background click
  overlay.addEventListener("click", e => {
    if (e.target === overlay) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener("keydown", e => {
    if (!overlay.classList.contains("active")) return;
    if (e.key === "Escape")      closeLightbox();
    if (e.key === "ArrowRight")  showNext();
    if (e.key === "ArrowLeft")   showPrev();
  });
}


/* ============================================================
   5. SEARCH & FILTER — Products & Services page
   ============================================================ */
function initSearch() {
  const searchInput = document.getElementById("service-search");
  if (!searchInput) return;

  const sections = document.querySelectorAll(".service-section");

  searchInput.addEventListener("input", function () {
    const query = this.value.trim().toLowerCase();

    sections.forEach(section => {
      const text = section.textContent.toLowerCase();
      if (query === "" || text.includes(query)) {
        section.style.display = "";
        section.classList.add("visible");
      } else {
        section.style.display = "none";
      }
    });

    // Show no-results message if all hidden
    let noResults = document.getElementById("no-results-msg");
    const allHidden = Array.from(sections).every(s => s.style.display === "none");
    if (allHidden && query !== "") {
      if (!noResults) {
        noResults = document.createElement("p");
        noResults.id = "no-results-msg";
        noResults.textContent = "No services found matching your search.";
        noResults.style.cssText = "text-align:center;color:#e8630a;font-weight:700;margin:2rem;";
        searchInput.parentNode.insertAdjacentElement("afterend", noResults);
      }
    } else if (noResults) {
      noResults.remove();
    }
  });
}


/* ============================================================
   6. DYNAMIC STATS COUNTER — Home page animated numbers
   ============================================================ */
function initDynamicStats() {
  const statNums = document.querySelectorAll(".stat-num");
  if (!statNums.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
}

function animateCount(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = Math.ceil(target / (duration / 16));
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString() + (el.dataset.suffix || "");
      clearInterval(timer);
    } else {
      el.textContent = current.toLocaleString() + (el.dataset.suffix || "");
    }
  }, 16);
}


/* ============================================================
   7. CONTACT FORM — validation + AJAX-style email submission
   ============================================================ */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validateContactForm()) return;

    // Compile the email body from form inputs
    const name    = document.getElementById("name").value.trim();
    const email   = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const msgType = document.getElementById("msg-type") ? document.getElementById("msg-type").value : "General";
    const message = document.getElementById("message").value.trim();

    const emailBody = `Name: ${name}\nEmail: ${email}\nMessage Type: ${msgType}\n\n${message}`;
    const mailtoLink = `mailto:soschildrensvillage@mail.com`
      + `?subject=${encodeURIComponent(subject || "Website Contact: " + msgType)}`
      + `&body=${encodeURIComponent(emailBody)}`;

    // Simulate AJAX submission delay, then open mail client
    showFormStatus("contact-status", "Sending...", "info");
    setTimeout(() => {
      window.location.href = mailtoLink;
      showFormStatus("contact-status", "✔ Your email client has been opened. Please send the message to complete your enquiry.", "success");
      form.reset();
    }, 800);
  });
}

function validateContactForm() {
  clearErrors();
  let valid = true;

  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || name.length < 2) {
    showError("name", "Please enter your full name (at least 2 characters).");
    valid = false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("email", "Please enter a valid email address.");
    valid = false;
  }
  if (!message || message.length < 10) {
    showError("message", "Your message must be at least 10 characters.");
    valid = false;
  }

  return valid;
}


/* ============================================================
   8. ENQUIRY FORM — validation + dynamic cost/availability response
   ============================================================ */
function initEnquiryForm() {
  const form = document.getElementById("enquiry-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateEnquiryForm()) return;

    const service  = document.getElementById("enq-service").value;
    const name     = document.getElementById("enq-name").value.trim();
    const phone    = document.getElementById("enq-phone").value.trim();

    // Dynamically generate a relevant response based on selected service
    const responses = {
      "Family Strengthening": {
        cost: "Free of charge — funded through donations and government partnerships.",
        availability: "Available year-round. New intake assessments every Monday.",
        contact: "Social Worker intake office: 011 855 1000"
      },
      "Alternative Care": {
        cost: "No cost to the child or guardian. All care is donor-funded.",
        availability: "Placement subject to assessment. Contact us for current capacity.",
        contact: "Admissions team: 011 855 1000"
      },
      "Youth Development": {
        cost: "Fully subsidised for qualifying youth (ages 15–24).",
        availability: "Rolling enrolment. Next intake: July 2026.",
        contact: "Youth coordinator: 011 855 1000"
      },
      "Volunteer": {
        cost: "No cost — volunteers are welcome.",
        availability: "Volunteer orientations held every second Saturday.",
        contact: "Volunteer coordinator: 011 855 1000"
      },
      "Sponsorship": {
        cost: "Monthly sponsorship from R250/month. Once-off donations accepted.",
        availability: "Always open.",
        contact: "Fundraising team: 011 855 1000"
      }
    };

    const info = responses[service] || {
      cost: "Please contact us for pricing details.",
      availability: "Please call us to confirm availability.",
      contact: "011 855 1000"
    };

    // Display the dynamic response
    const responseBox = document.getElementById("enquiry-response");
    responseBox.innerHTML = `
      <h3>Thank you, ${name}!</h3>
      <p>Here is the information you requested about <strong>${service}</strong>:</p>
      <table>
        <tr><th>Cost</th><td>${info.cost}</td></tr>
        <tr><th>Availability</th><td>${info.availability}</td></tr>
        <tr><th>Contact</th><td>${info.contact}</td></tr>
      </table>
      <p>We will also follow up with you${phone ? " on <strong>" + phone + "</strong>" : ""} shortly. If you have urgent queries, please call us directly.</p>
    `;
    responseBox.style.display = "block";
    responseBox.scrollIntoView({ behavior: "smooth", block: "start" });
    form.reset();
  });
}

function validateEnquiryForm() {
  clearErrors();
  let valid = true;

  const name  = document.getElementById("enq-name").value.trim();
  const email = document.getElementById("enq-email").value.trim();
  const phone = document.getElementById("enq-phone").value.trim();
  const service = document.getElementById("enq-service").value;

  if (!name || name.length < 2) {
    showError("enq-name", "Please enter your full name.");
    valid = false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("enq-email", "Please enter a valid email address.");
    valid = false;
  }
  if (phone && !/^[\d\s\+\-\(\)]{7,15}$/.test(phone)) {
    showError("enq-phone", "Please enter a valid phone number.");
    valid = false;
  }
  if (!service) {
    showError("enq-service", "Please select a service you are enquiring about.");
    valid = false;
  }

  return valid;
}


/* ============================================================
   9. FORM HELPER FUNCTIONS
   ============================================================ */
function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.add("input-error");

  const err = document.createElement("span");
  err.className = "error-msg";
  err.textContent = message;
  field.insertAdjacentElement("afterend", err);
}

function clearErrors() {
  document.querySelectorAll(".error-msg").forEach(el => el.remove());
  document.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));
}

function showFormStatus(containerId, message, type) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.textContent = message;
  el.className = "form-status " + type;
  el.style.display = "block";
}


/* ============================================================
   10. ACCORDION — for any page using .accordion-item
   ============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  accordionHeaders.forEach(header => {
    header.addEventListener("click", function () {
      const item = this.parentElement;
      const isOpen = item.classList.contains("open");

      // Close all
      document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("open"));

      // Toggle current
      if (!isOpen) item.classList.add("open");
    });
  });
});
