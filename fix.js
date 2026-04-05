const fs = require('fs');
const files = ['index.html', 'about.html', 'features.html', 'gallery.html', 'wishlist.html', 'script.js'];
files.forEach(f => {
  const p = 'c:/Users/varun/OneDrive/Desktop/cinevault/movie-recommendations-project/' + f;
  let t = fs.readFileSync(p, 'utf8');
  t = t.replace(/id=\"themeToggle\"/g, 'id="themeToggle"');
  t = t.replace(/class=\"theme-btn\"/g, 'class="theme-btn"');
  t = t.replace(/aria-label=\"Toggle Dark\/Light Mode\"/g, 'aria-label="Toggle Dark/Light Mode"');
  t = t.replace(/🌓|🌜/g, '??');
  t = t.replace(/☀�/g, '??');
  fs.writeFileSync(p, t, 'utf8');
});
