[10:30, 8/17/2026] MS chugga Jay: <!-- DEVELOPMENT -->
<section id="development" class="section">

    <h2>📊 Child Development</h2>

    <p>
        Track your child's learning, communication,
        social skills and daily activities.
    </p>

    <label>Activity:</label>
    <input
        type="text"
        id="developmentActivity"
        placeholder="e.g. Reading, Drawing, Walking"
    >

    <label>Category:</label>
    <select id="developmentCategory">
        <option value="">Select Category</option>
        <option>Learning</option>
        <option>Communication</option>
        <option>Social Skills</option>
        <option>Physical Activity</option>
        <option>Creativity</option>
        <option>Daily Activity</option>
    </select>

    <label>Date:</label>
    <input ty…
[10:51, 8/17/2026] MS chugga Jay: const CACHE_NAME = "child-care-app-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json"
];

self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                return cache.addAll(FILES_TO_CACHE);
            })
    );
});

self.addEventListener("fetch", function(event) {
    event.respondWith(
        caches.match(event.request)
            .then(function(response) {
                return response || fetch(event.request);
            })
    );
});