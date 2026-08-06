const movies = [
  {
    title: "The Last Horizon",
    year: 2026,
    genre: "scifi",
    genreName: "Viễn tưởng",
    rating: 8.8,
    color: "linear-gradient(145deg,#12335b,#10151d 55%,#54111a)"
  },
  {
    title: "Shadow Protocol",
    year: 2025,
    genre: "action",
    genreName: "Hành động",
    rating: 8.4,
    color: "linear-gradient(145deg,#301116,#111827 52%,#7a201b)"
  },
  {
    title: "Neon District",
    year: 2026,
    genre: "action",
    genreName: "Hành động",
    rating: 8.1,
    color: "linear-gradient(145deg,#151044,#0d1626 52%,#7c164e)"
  },
  {
    title: "Echoes of Tomorrow",
    year: 2024,
    genre: "drama",
    genreName: "Tâm lý",
    rating: 7.9,
    color: "linear-gradient(145deg,#183c46,#10131c 52%,#58411c)"
  },
  {
    title: "Orbit Nine",
    year: 2025,
    genre: "scifi",
    genreName: "Viễn tưởng",
    rating: 8.6,
    color: "linear-gradient(145deg,#172966,#0a0d13 48%,#142e52)"
  },
  {
    title: "Silent Harbor",
    year: 2023,
    genre: "drama",
    genreName: "Tâm lý",
    rating: 7.7,
    color: "linear-gradient(145deg,#203843,#0f1419 55%,#161b24)"
  },
  {
    title: "Wild Frontier",
    year: 2025,
    genre: "adventure",
    genreName: "Phiêu lưu",
    rating: 8.0,
    color: "linear-gradient(145deg,#354719,#11180f 52%,#5f4319)"
  },
  {
    title: "Redline",
    year: 2026,
    genre: "action",
    genreName: "Hành động",
    rating: 8.3,
    color: "linear-gradient(145deg,#521111,#12151d 55%,#121a37)"
  }
];

const movieGrid = document.getElementById("movieGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
let currentFilter = "all";

function renderMovies() {
  const keyword = searchInput.value.trim().toLowerCase();

  const filtered = movies.filter(movie => {
    const matchFilter = currentFilter === "all" || movie.genre === currentFilter;
    const matchSearch = movie.title.toLowerCase().includes(keyword);
    return matchFilter && matchSearch;
  });

  movieGrid.innerHTML = filtered.map((movie, index) => `
    <article class="movie-card">
      <div class="poster" style="background:${movie.color}">
        <div class="poster-number">${String(index + 1).padStart(2, "0")}</div>
        <button class="play-circle" onclick="openMovie('${movie.title.replaceAll("'", "\\'")}')" aria-label="Xem ${movie.title}">▶</button>
      </div>
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="movie-sub">
          <span>${movie.year} · ${movie.genreName}</span>
          <span class="rating">★ ${movie.rating}</span>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.style.display = filtered.length ? "none" : "block";
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderMovies();
  });
});

document.querySelectorAll(".genre-card").forEach(btn => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.genre;
    filterButtons.forEach(b => {
      b.classList.toggle("active", b.dataset.filter === currentFilter);
    });
    document.querySelector("#movies").scrollIntoView({ behavior: "smooth" });
    renderMovies();
  });
});

searchInput.addEventListener("input", renderMovies);

const searchPanel = document.getElementById("searchPanel");
document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.toggle("open");
  if (searchPanel.classList.contains("open")) searchInput.focus();
});
document.getElementById("closeSearch").addEventListener("click", () => searchPanel.classList.remove("open"));

const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const modal = document.getElementById("movieModal");
const modalTitle = document.getElementById("modalTitle");

function openMovie(title) {
  modalTitle.textContent = title;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMovie() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeMovie);
document.getElementById("modalBackdrop").addEventListener("click", closeMovie);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeMovie();
});

window.openMovie = openMovie;
renderMovies();
