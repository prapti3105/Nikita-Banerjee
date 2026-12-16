// ==========================================
// 1. DATA ARRAYS
// ==========================================

const adsData = [
  { id: "3xG57VQAb78", mainTitle: "KITSHY CAT", subTitle: "", isShort: false },
  { id: "gNxDAoxy860", mainTitle: "HONG’S KITCHEN", subTitle: "", isShort: false },
  { id: "ee_hFQrhxQc", mainTitle: "BGMI Teaser", subTitle: "", isShort: false },
  { id: "feU7TbBdvko", mainTitle: "McCAIN V CRISPERS DIGITAL", subTitle: "", isShort: false },
  { id: "olFBDauwdis", mainTitle: "Glow with Priya", subTitle: "Face Yoga Tutorials", isShort: false, forceHq: true },
  
  // Shorts
  { id: "iknWp0bVlXQ", mainTitle: "Detective Dhananjay", subTitle: "for Zee 5 Marathi", isShort: true },
  { id: "Ul8dL-Q04kg", mainTitle: "Detective Dhananjay", subTitle: "for Zee 5 Marathi", isShort: true }
];

// NARRATIVE - SLIDESHOW DATA
const narrativeDopData = [
  {
    title: "OUT OF PLACE - Hamara Movies",
    ytLink: null,
    images: ["dop1.jpeg", "dop2.jpeg", "dop3.jpeg", "dop4.jpeg", "dop5.jpeg"]
  },
  {
    title: "Goldmedal School Documentary",
    ytLink: "https://www.youtube.com/watch?v=wyQv-eccuAw",
    linkText: "Watch Documentary on YouTube",
    images: Array.from({ length: 3 }, (_, i) => `goldmedal${i + 1}.jpeg`)
  }
];

const narrativeSecondUnitData = [
  {
    title: "Mitti Ek Nayi Pehchaan",
    ytLink: "https://www.youtube.com/watch?v=9eVnW29V6v0",
    images: Array.from({ length: 11 }, (_, i) => `MITTI${i + 1}.jpeg`)
  },
  {
    title: "Karate Girls",
    ytLink: "https://www.youtube.com/watch?v=uOtj-pOAdCU",
    images: Array.from({ length: 15 }, (_, i) => `kg${i + 1}.jpeg`)
  }
];

// ==========================================
// 2. RENDERING LOGIC (ADS)
// ==========================================

function renderVideos(containerId, dataArray) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  dataArray.forEach(video => {
    const card = document.createElement("div");
    card.className = "video-card";
    
    const wrapperClass = video.isShort ? "video-wrapper short-format" : "video-wrapper";
    const thumbQuality = video.forceHq ? "hqdefault.jpg" : "maxresdefault.jpg";

    card.innerHTML = `
      <div class="${wrapperClass}" data-id="${video.id}">
        <img src="https://img.youtube.com/vi/${video.id}/${thumbQuality}" alt="${video.mainTitle}">
        <button class="play-btn">▶</button>
      </div>
      <div class="video-info">
        <p class="video-brand">${video.mainTitle}</p>
        <p class="video-campaign">${video.subTitle}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// 3. RENDERING LOGIC (SLIDESHOWS)
// ==========================================

function renderSlideshows(containerId, dataArray) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  dataArray.forEach((item) => {
    const wrapper = document.createElement('div');
    wrapper.className = "slideshow-wrapper";

    // Main Image Layout
    const mainContainer = document.createElement('div');
    mainContainer.className = "slideshow-main";

    const mainImg = document.createElement('img');
    mainImg.src = `image/${item.images[0]}`;
    mainImg.className = "main-slide-img";

    // Arrows
    const prevBtn = document.createElement('div');
    prevBtn.className = "slide-btn prev";
    prevBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>`;

    const nextBtn = document.createElement('div');
    nextBtn.className = "slide-btn next";
    nextBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>`;

    mainContainer.appendChild(mainImg);
    mainContainer.appendChild(prevBtn);
    mainContainer.appendChild(nextBtn);

    // Thumbnails Layout
    const thumbContainer = document.createElement('div');
    thumbContainer.className = "slideshow-thumbnails";
    
    const thumbElements = [];
    item.images.forEach((imgSrc, i) => {
      const thumb = document.createElement('img');
      thumb.src = `image/${imgSrc}`;
      thumb.className = `thumb-img ${i === 0 ? 'active' : ''}`;
      
      thumb.addEventListener('click', () => goToSlide(i));
      thumbElements.push(thumb);
      thumbContainer.appendChild(thumb);
    });

    // Title and YT Link
    const infoContainer = document.createElement('div');
    infoContainer.className = "slideshow-info";
    
    const titleEl = document.createElement('p');
    titleEl.className = "slideshow-title";
    titleEl.textContent = item.title;
    infoContainer.appendChild(titleEl);

    if (item.ytLink) {
      const linkEl = document.createElement('a');
      linkEl.className = "slideshow-link";
      linkEl.href = item.ytLink;
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer"; 
      linkEl.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
        </svg>
        ${item.linkText || "Watch Trailer on YouTube"}
      `;
      infoContainer.appendChild(linkEl);
    }

    // =====================================
    // Slideshow Interactive Logic (Manual Only)
    // =====================================
    let currentIndex = 0;

    function goToSlide(i) {
      currentIndex = i;
      mainImg.src = `image/${item.images[currentIndex]}`;
      
      thumbElements.forEach(t => t.classList.remove('active'));
      thumbElements[currentIndex].classList.add('active');
      
      // Auto-scroll the thumbnail bar so the active thumbnail stays in view
      thumbElements[currentIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }

    function nextSlide() {
      let newIndex = currentIndex + 1;
      if (newIndex >= item.images.length) newIndex = 0;
      goToSlide(newIndex);
    }

    function prevSlide() {
      let newIndex = currentIndex - 1;
      if (newIndex < 0) newIndex = item.images.length - 1;
      goToSlide(newIndex);
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    wrapper.appendChild(mainContainer);
    wrapper.appendChild(thumbContainer);
    wrapper.appendChild(infoContainer);
    container.appendChild(wrapper);
  });
}

// ==========================================
// 4. LAZY LOADING (For Ads Tab)
// ==========================================
function initLazyLoading() {
  const wrappers = document.querySelectorAll('.video-wrapper[data-id]');
  
  wrappers.forEach(wrapper => {
    wrapper.addEventListener('click', function() {
      if (this.dataset.loaded === "true") return; 
      
      const id = this.dataset.id;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allowfullscreen', 'true');
      iframe.setAttribute('allow', 'autoplay; encrypted-media');

      this.innerHTML = ""; 
      this.appendChild(iframe);
      this.dataset.loaded = "true";
    });
  });
}

// ==========================================
// 5. HOMEPAGE SHOWREEL CYCLER
// ==========================================
function initShowreel() {
  const container = document.getElementById('showreel-container');
  const images = ["homepage2.jpeg"];
  
  images.forEach((imgName, index) => {
    const imgElement = document.createElement('img');
    imgElement.src = `image/${imgName}`;
    imgElement.className = index === 0 ? "showreel-img active" : "showreel-img";
    container.appendChild(imgElement);
  });

  const allImages = document.querySelectorAll('.showreel-img');
  let currentIndex = 0;
  
  if (allImages.length > 1) {
    setInterval(() => {
      allImages[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % allImages.length;
      allImages[currentIndex].classList.add('active');
    }, 3500);
  }
}

// ==========================================
// 6. THEME, MENU & TAB LOGIC
// ==========================================

function toggleTheme() {
  document.body.classList.toggle('light-theme');
}

function toggleMenu() {
  const navLinks = document.getElementById('nav-links');
  const hamburger = document.getElementById('hamburger');
  
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('open');
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  document.getElementById(tabId).classList.add('active');

  const navLinks = document.getElementById('nav-links');
  const hamburger = document.getElementById('hamburger');
  if (navLinks && navLinks.classList.contains('active')) {
    navLinks.classList.remove('active');
    hamburger.classList.remove('open');
  }

  window.scrollTo(0, 0);
}

function switchNarrative(section) {
  const dopGrid = document.getElementById('dop-grid');
  const suGrid = document.getElementById('second-unit-grid');
  const btnDop = document.getElementById('btn-dop');
  const btn2nd = document.getElementById('btn-2nd');

  if (section === 'dop') {
    dopGrid.classList.remove('hidden');
    suGrid.classList.add('hidden');
    btnDop.classList.add('active');
    btn2nd.classList.remove('active');
  } else {
    dopGrid.classList.add('hidden');
    suGrid.classList.remove('hidden');
    btn2nd.classList.add('active');
    btnDop.classList.remove('active');
  }
}

// ==========================================
// 7. START THE APP ON LOAD
// ==========================================
const standardAds = adsData.filter(ad => !ad.isShort);
const shortsAds = adsData.filter(ad => ad.isShort);

renderVideos('shorts-grid', shortsAds);        
renderVideos('ads-grid', standardAds);         

// Render Interactive Slideshows
renderSlideshows('dop-grid', narrativeDopData);
renderSlideshows('second-unit-grid', narrativeSecondUnitData); 

initLazyLoading();
initShowreel();