# CineVault 🎬

CineVault is a modern, responsive, and feature-rich movie recommendation web application. Discover new movies, view detailed ratings, watch trailers, and save your favorites to a personalized wishlist.

## ✨ Features

- **Movie Ratings**: Real-time IMDb ratings powered by the OMDb API.
- **Detailed Movie View**: Modal interface displaying full movie details (title, poster, plot, rating, genre, cast, and release year).
- **Personal Wishlist**: Save movies to your wishlist using LocalStorage—your favorites persist across sessions!
- **Live Search Suggestions**: Debounced, real-time search suggestions as you type to quickly find your favorite films.
- **Dark & Light Mode**: Seamless theme toggling with preferred modes saved in LocalStorage.
- **Trailer Integration**: Instantly search and watch official YouTube trailers directly from the movie card.
- **Fully Responsive**: A fluid design utilizing modern CSS Grid/Flexbox with a mobile-friendly hamburger navigation menu.
- **Performance Optimized**: Features image lazy loading and fast asset delivery.

## 🚀 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **APIs**: OMDb API (for real-time ratings)
- **Storage**: Browser LocalStorage (for theme preference and wishlist)

## 🛠️ Usage

### Running Locally

To run the project locally without running into CORS issues (needed for module scripts or certain API calls), you can use a simple local server:

1. Clone or download the repository.
2. Navigate to the project directory:
   ```bash
   cd movie-recommendations-project
   ```
3. Start a local server. If you have Python installed, you can run:
   ```bash
   python -m http.server 8000
   ```
4. Open your browser and navigate to `http://localhost:8000/`.

## 📁 Project Structure

```text
movie-recommendations-project/
├── index.html        # Main landing page
├── gallery.html      # Browse all movies
├── wishlist.html     # Your saved favorites
├── about.html        # About the project
├── features.html     # Application features
├── script.js         # Main application logic
├── style.css         # Styling and responsive design
└── README.md         # Project documentation (You are here!)
```

## 🤝 Contribution

Feel free to fork the repository, make changes, and open a Pull Request. Any improvements to the UI, additional API integrations, or performance enhancements are welcome!

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
