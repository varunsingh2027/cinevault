// Polyfill/Fix for Microsoft Edge/Graph Toolkit console errors
if (!window.mgt) {
    window.mgt = {};
}
if (!window.mgt.clearMarks) {
    window.mgt.clearMarks = () => {};
}

// --- NAVBAR SCROLL EFFECT ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// --- IMAGE SKELETON LOADER REMOVAL ---
window.removeSkeleton = function(imgElement) {
    if(imgElement && imgElement.parentElement){
        imgElement.parentElement.classList.remove('skeleton');
    }
};

// --- FAVORITES TOGGLE (Heart Icon) ---
window.toggleFav = function(event, element) {
    event.stopPropagation();
    element.classList.toggle('active');
    
    const card = element.closest('.movie-card') || element.closest('.modal-content');
    if (card) {
        const titleElement = card.querySelector('.movie-title') || document.getElementById('modalTitle');
        const title = titleElement ? titleElement.innerText : 'Unknown Title';
        
        let img = '';
        const imgElement = card.querySelector('img');
        if (imgElement && !imgElement.id.includes('modalImg')) {
            img = imgElement.src;
        } else {
            const modalImg = document.getElementById('modalImg');
            img = modalImg ? modalImg.src : '';
        }
        
        addToWishlist({ title, img });
    }
};

// --- WISHLIST MANAGEMENT ---
function addToWishlist(movie) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    const exists = wishlist.some(m => m.title === movie.title);
    if (!exists) {
        wishlist.push(movie);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert(movie.title + ' added to wishlist!');
    } else {
        wishlist = wishlist.filter(m => m.title !== movie.title);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert(movie.title + ' removed from wishlist!');
    }
}

// --- MODAL LOGIC ---
async function fetchRating(title) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=9f8c6b7r`);
        const data = await response.json();
        if (data.imdbRating && data.imdbRating !== 'N/A') {
            return data.imdbRating;
        }
    } catch(e) {
        console.error('Failed to fetch rating', e);
    }
    return null;
}

window.openModal = function(title, writer, rating, summary, imgSrc) {
    const modal = document.getElementById('movieModal');
    const modalImg = document.getElementById('modalImg');

    const titleEl = document.getElementById('modalTitle');
    if (titleEl) titleEl.textContent = title;
    
    const writerEl = document.getElementById('modalWriter');
    if (writerEl) writerEl.textContent = writer;
    
    const ratingEl = document.getElementById('modalRating');
    if (ratingEl) ratingEl.textContent = '★ ' + rating;
    
    const summaryEl = document.getElementById('modalSummary');
    if (summaryEl) summaryEl.textContent = summary;

    const trailerBtn = document.getElementById('modalTrailerBtn');
    if (trailerBtn) {
        trailerBtn.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(title + " official trailer")}`;
    }

    if (modalImg) {
        modalImg.style.opacity = '0';
        modalImg.style.display = 'block';

        const tempImage = new Image();
        tempImage.onload = function() {
            modalImg.src = imgSrc;
            modalImg.style.opacity = '1';
        };
        tempImage.onerror = function() {
            modalImg.style.display = 'none';
        };
        tempImage.src = imgSrc;
    }

    if (modal) {
        modal.classList.add('active');
    }

    // Dynamic Rating
    fetchRating(title).then(dynamicRating => {
        if(dynamicRating && ratingEl) {
            ratingEl.textContent = 'IMDb: ⭐ ' + dynamicRating;
        }
    });
};

window.closeModal = function() {
    const modal = document.getElementById('movieModal');
    const modalImg = document.getElementById('modalImg');

    if (modal) modal.classList.remove('active');

    setTimeout(() => {
        if (modalImg) {
            modalImg.style.opacity = '0';
            modalImg.src = '';
        }
    }, 300);
};

document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") window.closeModal();
});

// --- INIT APP LOGIC ---
document.addEventListener('DOMContentLoaded', () => {

    // CATEGORY TAB FILTERING
    const tabs = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.movie-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');
            cards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-genre') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            });
        });
    });

    // LIVE SEARCH FILTERING & SUGGESTIONS
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');

    if (searchInput) {
        let timeoutId;
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            // Gallery live filter
            if (document.querySelector('.movie-grid')) {
                cards.forEach(card => {
                    const titleEl = card.querySelector('.movie-title');
                    if (titleEl) {
                        const title = titleEl.innerText.toLowerCase();
                        card.style.display = title.includes(searchTerm) ? 'block' : 'none';
                    }
                });
            }

            // Suggestions Dropdown
            if (searchSuggestions && document.querySelector('.movie-grid')) {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    searchSuggestions.innerHTML = '';

                    if (searchTerm.length === 0) {
                        searchSuggestions.classList.remove('active');
                        return;
                    }

                    let matches = 0;
                    document.querySelectorAll('.movie-card').forEach(card => {
                        const titleEl = card.querySelector('.movie-title');
                        if (!titleEl) return;
                        const title = titleEl.innerText;
                        const imgNode = card.querySelector('img');
                        const imgSrc = imgNode ? imgNode.src : '';

                        if (title.toLowerCase().includes(searchTerm) && matches < 5) {       
                            matches++;
                            const item = document.createElement('div');
                            item.className = 'suggestion-item';
                            item.innerHTML = `<img src="${imgSrc}" alt="${title}" style="width: 40px; height: auto; margin-right: 10px; border-radius: 4px;"> <span>${title}</span>`;
                            item.style.display = 'flex';
                            item.style.alignItems = 'center';
                            item.style.padding = '8px';
                            item.style.cursor = 'pointer';
                            item.onclick = () => {
                                searchInput.value = title;
                                searchSuggestions.classList.remove('active');
                                card.click();
                            };
                            searchSuggestions.appendChild(item);
                        }
                    });

                    if (matches > 0) {
                        searchSuggestions.classList.add('active');
                    } else {
                        searchSuggestions.classList.remove('active');
                    }
                }, 300);
            }
        });

        if (searchSuggestions) {
            document.addEventListener('click', (e) => {
                if (!searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
                    searchSuggestions.classList.remove('active');
                }
            });
        }
    }

    // SCROLL ANIMATIONS
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section, .fade-in-up').forEach((section) => {
        observer.observe(section);
    });

    // TRENDING SCROLL FOCUS ANIMATION
    const trendingSection = document.getElementById('trending');
    const trendingRow = document.querySelector('.trending-row');

    if (trendingSection && trendingRow) {
        const trendingObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    trendingRow.classList.add('focused-scale');
                    setTimeout(() => {
                        const centerScrollPosition = (trendingRow.scrollWidth - trendingRow.clientWidth) / 2;
                        trendingRow.scrollTo({ left: centerScrollPosition, behavior: 'smooth' });
                    }, 100);
                } else {
                    trendingRow.classList.remove('focused-scale');
                }
            });
        }, { threshold: 0.4 });

        trendingObserver.observe(trendingSection);
    }

    // THEME MANAGEMENT
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'dark';
    root.setAttribute('data-theme', savedTheme);

    if(themeToggle) {
        themeToggle.textContent = savedTheme === 'dark' ? '🌓' : '☀️';       
        themeToggle.addEventListener('click', () => {
            const currentTheme = root.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggle.textContent = newTheme === 'dark' ? '🌓' : '☀️';     
        });
    }

    // RENDER WISHLIST
    const grid = document.getElementById('wishlistGrid');
    if (grid) {
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');      
        grid.innerHTML = '';
        
        if (wishlist.length === 0) {
            grid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1 / -1; text-align: center;">Your wishlist is empty. Add movies to see them here.</p>';
        } else {
            wishlist.forEach(m => {
                const div = document.createElement('div');
                div.className = 'movie-card fade-in-up';
                // Remove the extra escaped characters that previously crashed JS
                div.innerHTML = `
                    <div class="card-overlay" onclick="openModal('${m.title}', 'Unknown', 'N/A', 'Added from wishlist', '${m.img}')">
                        <h3 class="movie-title">${m.title}</h3>
                    </div>
                    <img src="${m.img}" alt="${m.title}" loading="lazy">
                    <button class="heart-btn active" onclick="toggleFav(event, this); setTimeout(() => window.location.reload(), 100)">❤️</button>
                `;
                grid.appendChild(div);
                setTimeout(() => div.classList.add('is-visible'), 50);
            });
        }
    }

    // EXPLORE btn
    const exploreBtn = document.getElementById('exploreArchiveBtn');
    const targetSection = document.getElementById('archive') || document.getElementById('gallery');
    if (exploreBtn && targetSection) {
        exploreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    // MOBILE MENU TOGGLE
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            // Close menu if click outside menu OR click on a link
            if (navLinks.classList.contains('active')) {
                if (e.target.tagName === 'A' || (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target))) {
                    navLinks.classList.remove('active');
                }
            }
        });
    }
});
