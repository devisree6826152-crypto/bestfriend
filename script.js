/* ==========================================================================
   Best Friend Day Surprise - Main JavaScript
   ========================================================================== */

// Default Album Items (Pre-populated for instant premium look)
const DEFAULT_ALBUM = [
  {
    id: "default-1",
    src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    caption: "The day we first met! Who knew we'd become this inseparable.",
    isFavorite: true,
    date: "2021-09-15"
  },
  {
    id: "default-2",
    src: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80",
    caption: "Singing out loud in the car during our first road trip together.",
    isFavorite: true,
    date: "2022-04-18"
  },
  {
    id: "default-3",
    src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    caption: "Eating way too much cake and acting silly on your birthday bash.",
    isFavorite: false,
    date: "2022-11-04"
  },
  {
    id: "default-4",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    caption: "Late night coffee cram sessions before our final college exams.",
    isFavorite: false,
    date: "2023-05-12"
  },
  {
    id: "default-5",
    src: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=800&q=80",
    caption: "Chasing sunsets and exploring hidden rooftops in the city.",
    isFavorite: true,
    date: "2024-07-22"
  },
  {
    id: "default-6",
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    caption: "Graduation Day! We finally did it, side by side.",
    isFavorite: true,
    date: "2025-06-18"
  }
];

// Friendship Quotes Data
const FRIENDSHIP_QUOTES = [
  { text: "A best friend is someone who makes your problems their problems, just so you don't have to go through them alone.", author: "Anonymous" },
  { text: "Friendship isn't about whom you've known the longest. It's about who walked into your life, said 'I'm here for you,' and proved it.", author: "Anonymous" },
  { text: "Life was meant for good friends and great adventures. Thank you for filling my life with both.", author: "Anonymous" },
  { text: "True friendship is when two people can walk in opposite directions, yet remain side by side.", author: "Josh Billings" }
];

// Global State
let album = [];
let uploadQueue = [];
let activeSlidesIndex = 0;
let slideshowIntervalId = null;
let currentFilter = "all";
let quoteIndex = 0;

/* ==========================================================================
   Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Load Theme
  initTheme();
  
  // Load Customize Names
  initNames();

  // Load Album from Local Storage or defaults
  loadAlbum();

  // Initialize Particles Background
  initParticles();

  // Initialize Interactive Effects (Cursor, Custom Audio, Typing etc)
  initCursorTrail();
  initTypingSubtitle();
  initQuotesRotator();
  initScrollAnimations();
  initBackgroundMusic();
  initSurpriseTriggers();
  setupEventListeners();
  updateFooterYear();
});

/* ==========================================================================
   Theme & Customize Settings Manager
   ========================================================================== */
function initTheme() {
  const savedTheme = localStorage.getItem("bestie_surprise_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;
  if (theme === "dark") {
    toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

function initNames() {
  const defaults = { friend: "Bestie", user: "Your Bestie" };
  const saved = JSON.parse(localStorage.getItem("bestie_custom_names")) || defaults;
  
  // Apply names to DOM
  document.getElementById("friend-name-display").textContent = saved.friend;
  document.getElementById("friend-name-input").value = saved.friend;
  document.getElementById("your-name-input").value = saved.user;
  document.getElementById("user-signature-display").textContent = saved.user;

  // Apply saved Music URL if exists
  const savedMusicUrl = localStorage.getItem("bestie_custom_music_url");
  const audio = document.getElementById("bg-audio");
  const musicTitleEl = document.querySelector(".music-title");
  const musicUrlInput = document.getElementById("music-url-input");

  if (savedMusicUrl && audio) {
    audio.src = savedMusicUrl;
    if (musicUrlInput) musicUrlInput.value = savedMusicUrl;
    if (musicTitleEl) musicTitleEl.textContent = "Custom Link";
  }
}

/* ==========================================================================
   Floating Particle Background (Canvas)
   ========================================================================== */
function initParticles() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener("resize", resize);
  resize();

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height;
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 20;
      this.size = Math.random() * 8 + 4;
      this.speedY = Math.random() * 0.8 + 0.3;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.opacity = Math.random() * 0.5 + 0.15;
      this.type = Math.random() > 0.5 ? "heart" : "star";
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 0.5 - 0.25;
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotationSpeed;
      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      
      const theme = document.documentElement.getAttribute("data-theme");
      // Color adjustments
      ctx.fillStyle = theme === "dark" ? "#fb7185" : "#f43f5e";
      
      if (this.type === "heart") {
        ctx.beginPath();
        const d = this.size;
        ctx.moveTo(0, -d / 2);
        ctx.bezierCurveTo(d / 2, -d, d, -d / 3, 0, d / 2);
        ctx.bezierCurveTo(-d, -d / 3, -d / 2, -d, 0, -d / 2);
        ctx.closePath();
        ctx.fill();
      } else {
        // Twinkling Star drawing
        ctx.beginPath();
        const spikes = 5;
        const outerRadius = this.size / 2;
        const innerRadius = this.size / 4;
        let rot = (Math.PI / 2) * 3;
        let cx = 0, cy = 0;
        let step = Math.PI / spikes;

        ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
          cx = Math.cos(rot) * outerRadius;
          cy = Math.sin(rot) * outerRadius;
          ctx.lineTo(cx, cy);
          rot += step;

          cx = Math.cos(rot) * innerRadius;
          cy = Math.sin(rot) * innerRadius;
          ctx.lineTo(cx, cy);
          rot += step;
        }
        ctx.lineTo(0, 0 - outerRadius);
        ctx.closePath();
        
        ctx.fillStyle = theme === "dark" ? "#fde047" : "#eab308";
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Create particles
  const particleCount = Math.min(50, Math.floor(window.innerWidth / 30));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* ==========================================================================
   Custom Cursor & Sparkle Trail
   ========================================================================== */
function initCursorTrail() {
  const dot = document.getElementById("custom-cursor-dot");
  const ring = document.getElementById("custom-cursor-ring");
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let dotX = 0, dotY = 0;
  let ringX = 0, ringY = 0;
  
  // Custom cursor movement smoothing
  document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Spawn custom trail sparkles occasionally
    if (Math.random() < 0.1) {
      spawnSparkle(mouseX, mouseY);
    }
  });

  function updatePositions() {
    // Dot lag
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;
    dot.style.left = `${dotX}px`;
    dot.style.top = `${dotY}px`;
    
    // Outer Ring lag
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    
    requestAnimationFrame(updatePositions);
  }
  
  updatePositions();

  // Spawns sparkle emoji following cursor
  function spawnSparkle(x, y) {
    const emojis = ["✨", "💖", "⭐️", "🌸", "❤️"];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const el = document.createElement("div");
    el.className = "custom-cursor-sparkle";
    el.textContent = emoji;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    
    setTimeout(() => {
      el.remove();
    }, 1000);
  }
}

/* ==========================================================================
   Text Typing Effects
   ========================================================================== */
function initTypingSubtitle() {
  const element = document.getElementById("typed-subtitle");
  if (!element) return;
  const text = "Thank you for being the most amazing friend in my life.";
  let index = 0;
  
  function type() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      index++;
      setTimeout(type, 65);
    }
  }
  
  setTimeout(type, 1000);
}

function initQuotesRotator() {
  const textEl = document.getElementById("quote-display-text");
  const authorEl = document.getElementById("quote-display-author");
  const dots = document.querySelectorAll(".quote-dot");
  if (!textEl || !authorEl) return;
  
  function setQuote(idx) {
    quoteIndex = idx;
    
    // Fade Out
    textEl.style.opacity = "0";
    authorEl.style.opacity = "0";
    
    setTimeout(() => {
      textEl.textContent = FRIENDSHIP_QUOTES[quoteIndex].text;
      authorEl.textContent = `— ${FRIENDSHIP_QUOTES[quoteIndex].author}`;
      
      // Fade In
      textEl.style.opacity = "1";
      authorEl.style.opacity = "1";
      
      // Update Dots
      dots.forEach((dot, dIdx) => {
        if (dIdx === quoteIndex) {
          dot.classList.add("active");
        } else {
          dot.classList.remove("active");
        }
      });
    }, 400);
  }

  // Dot clicks
  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-quote"));
      setQuote(idx);
    });
  });

  // Auto Rotation
  setInterval(() => {
    let next = (quoteIndex + 1) % FRIENDSHIP_QUOTES.length;
    setQuote(next);
  }, 6000);
}

/* ==========================================================================
   Scroll-Linked Reveal Animations
   ========================================================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".reveal, .timeline-item");
  const progressIndicator = document.getElementById("scroll-progress");
  
  // Intersection Observer for scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-active");
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach(el => observer.observe(el));

  // Dynamic Scroll progress bar handler
  window.addEventListener("scroll", () => {
    const windowScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    if (progressIndicator) {
      progressIndicator.style.width = `${scrolled}%`;
    }

    // Toggle Back-To-Top button
    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
      if (window.scrollY > 400) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }

    // Sticky Navbar shadow trigger
    const header = document.querySelector(".main-header");
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }
  });
}

/* ==========================================================================
   Background Music Controller
   ========================================================================== */
function initBackgroundMusic() {
  const audio = document.getElementById("bg-audio");
  const playBtn = document.getElementById("music-play-btn");
  const muteBtn = document.getElementById("music-mute-btn");
  const volumeSlider = document.getElementById("music-volume");
  const disc = document.getElementById("music-disc");
  const status = document.getElementById("music-status");
  
  if (!audio || !playBtn) return;
  
  // Configure initial volume
  audio.volume = volumeSlider ? volumeSlider.value : 0.5;

  function togglePlay() {
    if (audio.paused) {
      audio.play().then(() => {
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        disc.classList.add("playing");
        status.textContent = "Playing";
      }).catch(err => console.log("Audio play blocked by browser. Awaiting user interaction.", err));
    } else {
      audio.pause();
      playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      disc.classList.remove("playing");
      status.textContent = "Paused";
    }
  }

  playBtn.addEventListener("click", togglePlay);

  // Mute/Unmute
  if (muteBtn) {
    muteBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      if (audio.muted) {
        muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        if (volumeSlider) volumeSlider.value = 0;
      } else {
        muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        if (volumeSlider) volumeSlider.value = audio.volume;
      }
    });
  }

  // Volume slider integration
  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      audio.volume = e.target.value;
      audio.muted = (audio.volume === 0);
      if (audio.muted) {
        if (muteBtn) muteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
      } else {
        if (muteBtn) muteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
      }
    });
  }

  // Custom trigger: Start music when clicking "See Our Memories" CTA
  const ctaBtn = document.getElementById("cta-see-memories");
  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      if (audio.paused) {
        togglePlay();
      }
    });
  }
}

/* ==========================================================================
   Photo Upload & Client-Side Image Compression System
   ========================================================================== */
function setupUploadHandlers() {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const saveBtn = document.getElementById("save-queue-btn");
  const clearBtn = document.getElementById("clear-queue-btn");
  
  if (!dropZone || !fileInput) return;

  // Stop click bubbling on fileInput so browser's native click doesn't bubble back to dropZone
  fileInput.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Open file browser
  dropZone.addEventListener("click", () => fileInput.click());

  // Drag over states
  dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragover");
  });

  dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
    if (e.dataTransfer.files.length > 0) {
      handleFilesSelected(e.dataTransfer.files);
    }
  });

  fileInput.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      handleFilesSelected(fileInput.files);
      fileInput.value = ""; // Reset value so same photos can be selected again
    }
  });

  // Save items in upload queue to memory album
  saveBtn.addEventListener("click", () => {
    if (uploadQueue.length === 0) return;
    
    // Merge new compressed uploads with existing album array
    album = [...uploadQueue, ...album];
    localStorage.setItem("bestie_surprise_album", JSON.stringify(album));
    
    // Reset queue and refresh templates
    uploadQueue = [];
    renderUploadQueue();
    renderGallery();
    renderSlideshow();
    renderTimeline();
    
    // Toast notification or scroll
    document.getElementById("gallery-section").scrollIntoView({ behavior: "smooth" });
  });

  // Clear file buffer
  clearBtn.addEventListener("click", () => {
    uploadQueue = [];
    renderUploadQueue();
  });
}

// Client-Side Canvas Compression Logic
function handleFilesSelected(files) {
  const maxDimension = 900; // Limits dimension scale to save localstorage quota
  
  Array.from(files).forEach(file => {
    if (!file.type.match("image.*")) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      const img = new Image();
      img.onload = function() {
        // Compute resized sizes maintaining aspect ratio
        let width = img.width;
        let height = img.height;
        
        if (width > height) {
          if (width > maxDimension) {
            height *= maxDimension / width;
            width = maxDimension;
          }
        } else {
          if (height > maxDimension) {
            width *= maxDimension / height;
            height = maxDimension;
          }
        }

        // Draw image onto canvas to compress & export as small JPEG
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        // Compress image value down to 70% quality JPEG format
        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);

        // Queue item definition
        const queueItem = {
          id: "mem-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5),
          src: compressedBase64,
          caption: file.name.substring(0, file.name.lastIndexOf('.')) || "A lovely memory",
          isFavorite: false,
          date: new Date().toISOString().split('T')[0] // default to current date
        };

        uploadQueue.push(queueItem);
        renderUploadQueue(); // Update UI queue instantly on image load
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderUploadQueue() {
  const container = document.getElementById("editor-queue");
  const countEl = document.getElementById("queue-count");
  const saveBtn = document.getElementById("save-queue-btn");
  const clearBtn = document.getElementById("clear-queue-btn");
  
  if (!container) return;
  container.innerHTML = "";
  
  countEl.textContent = uploadQueue.length;

  if (uploadQueue.length === 0) {
    container.innerHTML = `
      <div class="empty-queue-msg">
        <i class="fa-solid fa-folder-open"></i>
        <p>No photos selected yet. Drag files or browse to begin editing captions.</p>
      </div>`;
    saveBtn.disabled = true;
    clearBtn.disabled = true;
    return;
  }

  saveBtn.disabled = false;
  clearBtn.disabled = false;

  uploadQueue.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "queue-card";
    card.innerHTML = `
      <img src="${item.src}" class="queue-thumb" alt="Thumbnail">
      <div class="queue-details">
        <input type="text" class="queue-caption-input" value="${item.caption}" placeholder="Write a short memory description..." data-index="${index}">
      </div>
      <button class="queue-delete-btn" data-index="${index}" title="Remove">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;
    
    // Listener for real-time input change
    const input = card.querySelector(".queue-caption-input");
    input.addEventListener("input", (e) => {
      uploadQueue[index].caption = e.target.value;
    });

    // Remove photo from queue trigger
    const delBtn = card.querySelector(".queue-delete-btn");
    delBtn.addEventListener("click", () => {
      uploadQueue.splice(index, 1);
      renderUploadQueue();
    });

    container.appendChild(card);
  });
}

/* ==========================================================================
   Memory Gallery Board
   ========================================================================== */
function loadAlbum() {
  const saved = localStorage.getItem("bestie_surprise_album");
  if (saved) {
    try {
      album = JSON.parse(saved);
    } catch (e) {
      album = [...DEFAULT_ALBUM];
    }
  } else {
    album = [...DEFAULT_ALBUM];
    localStorage.setItem("bestie_surprise_album", JSON.stringify(album));
  }
  
  renderGallery();
  renderSlideshow();
  renderTimeline();
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  const emptyState = document.getElementById("empty-gallery-state");
  if (!grid) return;
  grid.innerHTML = "";

  const items = currentFilter === "all" ? album : album.filter(item => item.isFavorite);

  if (items.length === 0) {
    grid.style.display = "none";
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }

  grid.style.display = "block";
  if (emptyState) emptyState.classList.add("hidden");

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "gallery-card glass-card reveal";
    card.setAttribute("data-id", item.id);
    
    card.innerHTML = `
      <div class="gallery-card-img-wrapper">
        <img src="${item.src}" alt="${item.caption}" loading="lazy">
        <div class="gallery-card-overlay">
          <div class="card-actions-wrapper">
            <button class="card-btn favorite-moment ${item.isFavorite ? 'favorited' : ''}" title="Favorite Moment">
              <i class="fa-${item.isFavorite ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <a href="${item.src}" download="Memory-${item.date}.jpg" class="card-btn download-moment" title="Download Image">
              <i class="fa-solid fa-arrow-down"></i>
            </a>
            <button class="card-btn delete-moment" title="Delete Memory">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      </div>
      <div class="gallery-card-info">
        <p class="gallery-card-caption">${item.caption}</p>
        <span class="gallery-card-date">${formatDate(item.date)}</span>
      </div>
    `;

    // Click photo to open fullscreen viewer
    const imgWrapper = card.querySelector(".gallery-card-img-wrapper");
    imgWrapper.addEventListener("click", (e) => {
      // Prevent trigger if they clicked action buttons
      if (e.target.closest(".card-btn") || e.target.closest("a")) return;
      openLightbox(item.id);
    });

    // Favorite click toggle
    const favBtn = card.querySelector(".favorite-moment");
    favBtn.addEventListener("click", () => {
      toggleFavorite(item.id);
    });

    // Delete image handler
    const delBtn = card.querySelector(".delete-moment");
    delBtn.addEventListener("click", () => {
      deleteMemory(item.id);
    });

    grid.appendChild(card);
  });
}

function toggleFavorite(id) {
  album = album.map(item => {
    if (item.id === id) {
      item.isFavorite = !item.isFavorite;
    }
    return item;
  });
  localStorage.setItem("bestie_surprise_album", JSON.stringify(album));
  renderGallery();
  renderSlideshow();
}

function deleteMemory(id) {
  if (confirm("Are you sure you want to delete this memory?")) {
    album = album.filter(item => item.id !== id);
    localStorage.setItem("bestie_surprise_album", JSON.stringify(album));
    renderGallery();
    renderSlideshow();
    renderTimeline();
  }
}

/* ==========================================================================
   Slideshow Carousel
   ========================================================================== */
function renderSlideshow() {
  const container = document.getElementById("carousel-container");
  const dotsContainer = document.getElementById("carousel-dots");
  const progressBar = document.getElementById("carousel-progress-bar");
  
  if (!container) return;
  container.innerHTML = "";
  if (dotsContainer) dotsContainer.innerHTML = "";
  
  clearInterval(slideshowIntervalId);
  
  // Slideshow source: favorites if available, else all images
  const slides = album.filter(item => item.isFavorite);
  const activeSlides = slides.length > 0 ? slides : album;

  if (activeSlides.length === 0) {
    container.innerHTML = `
      <div class="carousel-slide active">
        <div class="slideshow-placeholder">
          <i class="fa-solid fa-film"></i>
          <p>Add some photos to your memory board to launch the favorite reels carousel!</p>
        </div>
      </div>`;
    if (progressBar) progressBar.style.width = "0%";
    return;
  }

  activeSlidesIndex = 0;

  activeSlides.forEach((slide, idx) => {
    const slideDiv = document.createElement("div");
    slideDiv.className = `carousel-slide ${idx === 0 ? 'active' : ''}`;
    slideDiv.innerHTML = `
      <img src="${slide.src}" alt="${slide.caption}">
      <div class="carousel-caption">
        <h3>${slide.caption}</h3>
        <p>${formatDate(slide.date)}</p>
      </div>
    `;
    container.appendChild(slideDiv);

    // Create Dots indicators
    if (dotsContainer) {
      const dot = document.createElement("button");
      dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
      dot.addEventListener("click", () => showSlide(idx, activeSlides));
      dotsContainer.appendChild(dot);
    }
  });

  // Start Autoplay
  startSlideshowTimer(activeSlides);

  // Pause on hover
  const wrapper = document.querySelector(".carousel-wrapper");
  if (wrapper) {
    wrapper.addEventListener("mouseenter", () => clearInterval(slideshowIntervalId));
    wrapper.addEventListener("mouseleave", () => startSlideshowTimer(activeSlides));
  }
}

function startSlideshowTimer(slides) {
  const duration = 3000;
  const tickRate = 50;
  let elapsed = 0;
  const progressBar = document.getElementById("carousel-progress-bar");
  
  clearInterval(slideshowIntervalId);
  
  slideshowIntervalId = setInterval(() => {
    elapsed += tickRate;
    const percentage = (elapsed / duration) * 100;
    if (progressBar) progressBar.style.width = `${percentage}%`;

    if (elapsed >= duration) {
      elapsed = 0;
      let nextIndex = (activeSlidesIndex + 1) % slides.length;
      showSlide(nextIndex, slides);
    }
  }, tickRate);
}

function showSlide(idx, slides) {
  activeSlidesIndex = idx;
  const slidesDivs = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  
  slidesDivs.forEach((slide, sIdx) => {
    if (sIdx === idx) {
      slide.classList.add("active");
    } else {
      slide.classList.remove("active");
    }
  });

  dots.forEach((dot, dIdx) => {
    if (dIdx === idx) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
  
  // Reset progress bar on manual click
  const progressBar = document.getElementById("carousel-progress-bar");
  if (progressBar) progressBar.style.width = "0%";
}

/* ==========================================================================
   Timeline Section
   ========================================================================== */
function renderTimeline() {
  const container = document.getElementById("timeline-cards-container");
  if (!container) return;
  container.innerHTML = "";

  // Sort memories chronological
  const sortedAlbum = [...album].sort((a, b) => new Date(a.date) - new Date(b.date));

  if (sortedAlbum.length === 0) {
    container.innerHTML = `
      <div class="timeline-empty glass-card" style="padding: 30px; text-align: center; color: var(--text-muted);">
        <i class="fa-solid fa-clock-rotate-left" style="font-size: 2rem; color: var(--accent-pink); margin-bottom: 12px; display: block;"></i>
        No memories found. Upload photos to build your friendship journey timeline!
      </div>`;
    return;
  }

  const wrapperDiv = document.createElement("div");
  wrapperDiv.className = "timeline-container";

  sortedAlbum.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "timeline-item reveal";
    
    itemDiv.innerHTML = `
      <div class="timeline-badge"></div>
      <div class="timeline-card glass-card">
        <div class="timeline-card-header">
          <span class="timeline-date">${formatDate(item.date)}</span>
        </div>
        <div class="timeline-image-wrapper">
          <img src="${item.src}" alt="${item.caption}" loading="lazy">
        </div>
        <p class="timeline-desc">${item.caption}</p>
      </div>
    `;

    wrapperDiv.appendChild(itemDiv);
  });

  container.appendChild(wrapperDiv);
  
  // Re-observe newly created elements
  const newTimelineItems = container.querySelectorAll(".timeline-item");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-active");
      }
    });
  }, { threshold: 0.15 });

  newTimelineItems.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Full-Screen Lightbox Image Viewer
   ========================================================================== */
let activeLightboxId = null;

function openLightbox(id) {
  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  
  const currentItem = album.find(item => item.id === id);
  if (!currentItem || !lightbox) return;

  activeLightboxId = id;
  image.src = currentItem.src;
  caption.textContent = currentItem.caption;
  
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable page scrolling
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("active");
  document.body.style.overflow = ""; // Re-enable page scrolling
}

function navigateLightbox(dir) {
  if (!activeLightboxId) return;
  
  const idx = album.findIndex(item => item.id === activeLightboxId);
  if (idx === -1) return;
  
  let nextIdx = idx + dir;
  if (nextIdx < 0) nextIdx = album.length - 1;
  if (nextIdx >= album.length) nextIdx = 0;
  
  const nextItem = album[nextIdx];
  activeLightboxId = nextItem.id;
  
  const image = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  
  // Smooth transition swap
  image.style.opacity = "0.2";
  setTimeout(() => {
    image.src = nextItem.src;
    caption.textContent = nextItem.caption;
    image.style.opacity = "1";
  }, 150);
}

/* ==========================================================================
   Surprise letter & Web Audio API sound trigger
   ========================================================================== */
function initSurpriseTriggers() {
  const trigger = document.getElementById("surprise-trigger");
  const modal = document.getElementById("surprise-modal");
  const closeBtn = document.getElementById("surprise-modal-close");
  const replayBtn = document.getElementById("surprise-replay-btn");
  
  if (!trigger || !modal) return;

  function launchSurprise() {
    // Reveal Modal
    modal.classList.add("active");
    
    // Confetti effect from canvas-confetti CDN
    fireHeartsConfetti();
    
    // Play synthesis chime sound using Web Audio API
    playSurpriseChime();
    
    // Start continuous floating emoji emitter
    startEmojiWaterfall();
  }

  trigger.addEventListener("click", launchSurprise);
  
  if (closeBtn) {
    closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  }
  
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      fireHeartsConfetti();
      playSurpriseChime();
    });
  }
}

// Web Audio API Magical Chime synthesizer
function playSurpriseChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    // A clean major arpeggio sequence: C5 -> E5 -> G5 -> C6 -> E6
    const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.value = freq;
      
      // Delay onset slightly to sound like a harp sweep
      const startTime = now + idx * 0.12;
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + 1.5);
    });
  } catch (e) {
    console.warn("Web Audio API not supported or user interaction pending.", e);
  }
}

// Confetti burst configuring canvas-confetti library
function fireHeartsConfetti() {
  if (typeof confetti !== "function") return;
  
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  // Frame iteration
  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.8 },
      colors: ['#f43f5e', '#d946ef', '#0ea5e9']
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.8 },
      colors: ['#f43f5e', '#d946ef', '#0ea5e9']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}

// Raining floating emoji elements upwards
function startEmojiWaterfall() {
  const emojis = ["❤️", "💖", "✨", "🎁", "🎉", "⭐️", "🫂"];
  let count = 0;
  
  const interval = setInterval(() => {
    if (count > 25) {
      clearInterval(interval);
      return;
    }
    
    const el = document.createElement("div");
    el.className = "floating-particle-emoji";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    // Random side displacement
    const driftX = Math.random() * window.innerWidth;
    el.style.left = `${driftX}px`;
    el.style.bottom = `-20px`;
    
    document.body.appendChild(el);
    count++;
    
    setTimeout(() => {
      el.remove();
    }, 2500);
  }, 100);
}

/* ==========================================================================
   Name Customization Modals
   ========================================================================== */
function setupConfigModal() {
  const customizeBtn = document.getElementById("customize-btn");
  const modal = document.getElementById("customize-modal");
  const closeBtn = document.getElementById("customize-modal-close");
  const saveBtn = document.getElementById("save-config-btn");
  
  if (!customizeBtn || !modal) return;
  
  customizeBtn.addEventListener("click", () => modal.classList.add("active"));
  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("active"));
  
  saveBtn.addEventListener("click", () => {
    const friendInput = document.getElementById("friend-name-input").value.trim() || "Bestie";
    const yourInput = document.getElementById("your-name-input").value.trim() || "Your Bestie";
    const musicUrlInput = document.getElementById("music-url-input").value.trim();
    const musicFileInput = document.getElementById("music-file-input");
    
    const names = { friend: friendInput, user: yourInput };
    localStorage.setItem("bestie_custom_names", JSON.stringify(names));
    
    // Refresh names on screen
    document.getElementById("friend-name-display").textContent = friendInput;
    document.getElementById("user-signature-display").textContent = yourInput;
    
    const audio = document.getElementById("bg-audio");
    const musicTitleEl = document.querySelector(".music-title");
    
    // Process new audio uploads
    if (musicFileInput && musicFileInput.files.length > 0 && audio) {
      const file = musicFileInput.files[0];
      const objectUrl = URL.createObjectURL(file);
      audio.src = objectUrl;
      if (musicTitleEl) musicTitleEl.textContent = file.name;
      
      const wasPlaying = !audio.paused;
      audio.load();
      if (wasPlaying) {
        audio.play().catch(e => console.log("Audio play blocked", e));
      }
    } 
    // Process audio URLs
    else if (audio) {
      if (musicUrlInput) {
        localStorage.setItem("bestie_custom_music_url", musicUrlInput);
        audio.src = musicUrlInput;
        if (musicTitleEl) musicTitleEl.textContent = "Custom Link";
      } else {
        localStorage.removeItem("bestie_custom_music_url");
        audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
        if (musicTitleEl) musicTitleEl.textContent = "Warm Piano Theme";
      }
      
      const wasPlaying = !audio.paused;
      audio.load();
      if (wasPlaying) {
        audio.play().catch(e => console.log("Audio play blocked", e));
      }
    }
    
    modal.classList.remove("active");
    
    // Fire celebratory spark
    playSurpriseChime();
  });
}

/* ==========================================================================
   Events & Utilities
   ========================================================================== */
function setupEventListeners() {
  // Mobile Hamburger menu toggle
  const hamburger = document.getElementById("hamburger-menu");
  const navbar = document.getElementById("navbar");
  if (hamburger && navbar) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("open");
      navbar.classList.toggle("open");
    });
    
    // Close mobile nav when link is clicked
    const links = navbar.querySelectorAll(".nav-link");
    links.forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navbar.classList.remove("open");
      });
    });
  }

  // Theme Toggler Click
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("bestie_surprise_theme", next);
      updateThemeIcon(next);
    });
  }

  // Gallery Filters
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderGallery();
    });
  });

  // Carousel controls
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (prevBtn && nextBtn) {
    const getActiveSlides = () => {
      const favs = album.filter(item => item.isFavorite);
      return favs.length > 0 ? favs : album;
    };
    
    prevBtn.addEventListener("click", () => {
      const slides = getActiveSlides();
      if (slides.length === 0) return;
      let prevIdx = activeSlidesIndex - 1;
      if (prevIdx < 0) prevIdx = slides.length - 1;
      showSlide(prevIdx, slides);
      startSlideshowTimer(slides);
    });
    
    nextBtn.addEventListener("click", () => {
      const slides = getActiveSlides();
      if (slides.length === 0) return;
      let nextIdx = (activeSlidesIndex + 1) % slides.length;
      showSlide(nextIdx, slides);
      startSlideshowTimer(slides);
    });
  }

  // Lightbox navigation and closing
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const lbOverlay = document.getElementById("lightbox");

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => navigateLightbox(-1));
  if (lbNext) lbNext.addEventListener("click", () => navigateLightbox(1));
  
  if (lbOverlay) {
    lbOverlay.addEventListener("click", (e) => {
      if (e.target === lbOverlay) closeLightbox();
    });
  }

  // Keyboard navigation support in lightbox
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (lb && lb.classList.contains("active")) {
      if (e.key === "ArrowLeft") navigateLightbox(-1);
      if (e.key === "ArrowRight") navigateLightbox(1);
      if (e.key === "Escape") closeLightbox();
    }
  });

  // Back to top button logic
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Load defaults action buttons
  const defaultsBtn = document.getElementById("load-default-photos");
  const defaultsEmptyBtn = document.getElementById("empty-state-load-defaults");
  
  const handleDefaultsLoad = () => {
    if (confirm("Would you like to reset your memory board and load the beautiful sample album?")) {
      album = [...DEFAULT_ALBUM];
      localStorage.setItem("bestie_surprise_album", JSON.stringify(album));
      renderGallery();
      renderSlideshow();
      renderTimeline();
    }
  };

  if (defaultsBtn) defaultsBtn.addEventListener("click", handleDefaultsLoad);
  if (defaultsEmptyBtn) defaultsEmptyBtn.addEventListener("click", handleDefaultsLoad);

  // Clear all saved photos button
  const clearBtn = document.getElementById("clear-saved-photos");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to clear ALL saved memories? This cannot be undone.")) {
        album = [];
        localStorage.setItem("bestie_surprise_album", JSON.stringify(album));
        renderGallery();
        renderSlideshow();
        renderTimeline();
      }
    });
  }

  // Setup file picker and drag handlers
  setupUploadHandlers();

  // Setup config customization modal handlers
  setupConfigModal();

  // Close modals clicking background
  const modals = document.querySelectorAll(".modal-overlay");
  modals.forEach(m => {
    m.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("active");
    });
  });
}

// Utility: date formatter helper
function formatDate(dateString) {
  if (!dateString) return "";
  const options = { year: "numeric", month: "short", day: "numeric" };
  const d = new Date(dateString);
  // Fail safe validation
  if (isNaN(d.getTime())) return dateString;
  return d.toLocaleDateString("en-US", options);
}

// Utility: Dynamic copyright year
function updateFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
