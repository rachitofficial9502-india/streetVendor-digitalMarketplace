// main.js
import { vendors } from "./vendors.js";

const gridEl = document.getElementById("vendor-grid");

const profileNameEl = document.getElementById("profile-name");
const profileTaglineEl = document.getElementById("profile-tagline");
const profilePhotoEl = document.getElementById("profile-photo");
const profileIntroEl = document.getElementById("profile-intro");
const profileMenuEl = document.getElementById("profile-menu");
const profileGalleryEl = document.getElementById("profile-gallery");
const profileOrderTextEl = document.getElementById("profile-order-text");
const profileOrderLinkEl = document.getElementById("profile-order-link");

const profileEmptyEl = document.getElementById("profile-empty");
const profileContentEl = document.getElementById("profile-content");
const profileSectionEl = document.getElementById("vendor-profile");

// Helper: create vendor card DOM
function createVendorCard(vendor) {
  const article = document.createElement("article");
  article.className = "vendor-card";
  article.dataset.vendorId = vendor.id;

  const imageWrapper = document.createElement("div");
  imageWrapper.className = "vendor-image";

  const imageInner = document.createElement("div");
  imageInner.className = "vendor-image-inner";

  if (vendor.cardImage) {
    const img = document.createElement("img");
    img.src = vendor.cardImage;
    img.alt = vendor.name;
    imageInner.appendChild(img);
  } else {
    imageInner.textContent = "Vendor preview";
  }

  imageWrapper.appendChild(imageInner);

  const body = document.createElement("div");
  body.className = "vendor-body";

  const nameEl = document.createElement("h3");
  nameEl.className = "vendor-name";
  nameEl.textContent = vendor.name;

  const lineEl = document.createElement("p");
  lineEl.className = "vendor-line";
  lineEl.textContent = vendor.shortDescription || vendor.tagline;

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn";
  btn.textContent = "View Profile";

  btnRow.appendChild(btn);

  body.appendChild(nameEl);
  body.appendChild(lineEl);
  body.appendChild(btnRow);

  article.appendChild(imageWrapper);
  article.appendChild(body);

  // Click handling
  const openProfile = () => renderVendorProfile(vendor.id);
  article.addEventListener("click", openProfile);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openProfile();
  });

  return article;
}

// Render all vendor cards
function renderVendorCards() {
  gridEl.innerHTML = "";
  vendors.forEach((vendor) => {
    const card = createVendorCard(vendor);
    gridEl.appendChild(card);
  });
}

// Render profile by id
function renderVendorProfile(id) {
  const vendor = vendors.find((v) => v.id === id);
  if (!vendor) return;

  // Header
  profileNameEl.textContent = vendor.name;
  profileTaglineEl.textContent = vendor.tagline;

  // Photo
  profilePhotoEl.innerHTML = "";
  if (vendor.heroImage) {
    const img = document.createElement("img");
    img.src = vendor.heroImage;
    img.alt = `${vendor.name} photo`;
    profilePhotoEl.appendChild(img);
  } else {
    const span = document.createElement("span");
    span.textContent = "Vendor photo";
    profilePhotoEl.appendChild(span);
  }

  // Intro text
  profileIntroEl.innerHTML = "";
  if (Array.isArray(vendor.intro)) {
    vendor.intro.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      profileIntroEl.appendChild(p);
    });
  }

  // Menu
  profileMenuEl.innerHTML = "";
  if (Array.isArray(vendor.menu)) {
    vendor.menu.forEach((item) => {
      const card = document.createElement("article");
      card.className = "menu-item";

      const imgWrap = document.createElement("div");
      imgWrap.className = "menu-image";

      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        imgWrap.appendChild(img);
      } else {
        imgWrap.textContent = "Item image";
      }

      const nameEl = document.createElement("div");
      nameEl.className = "menu-name";
      nameEl.textContent = item.name;

      const descEl = document.createElement("div");
      descEl.className = "menu-desc";
      descEl.textContent = item.description;

      card.appendChild(imgWrap);
      card.appendChild(nameEl);
      card.appendChild(descEl);

      profileMenuEl.appendChild(card);
    });
  }

  // Gallery
  profileGalleryEl.innerHTML = "";
  if (Array.isArray(vendor.gallery)) {
    vendor.gallery.forEach((galleryItem) => {
      const box = document.createElement("div");
      box.className = "gallery-item";

      if (galleryItem.image) {
        const img = document.createElement("img");
        img.src = galleryItem.image;
        img.alt = galleryItem.label;
        box.appendChild(img);
      } else {
        const span = document.createElement("span");
        span.textContent = galleryItem.label;
        box.appendChild(span);
      }

      profileGalleryEl.appendChild(box);
    });
  }

  // Order section
  profileOrderTextEl.textContent =
    vendor.orderText ||
    "Use this button to place an order or contact the vendor via a simple form.";
  profileOrderLinkEl.href = vendor.orderFormLink || "#";

  // Show profile
  profileEmptyEl.style.display = "none";
  profileContentEl.style.display = "block";

  // Scroll into view
  profileSectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Init
renderVendorCards();

// Optional: auto-select first vendor on load
if (vendors.length > 0) {
  renderVendorProfile(vendors[0].id);
}
