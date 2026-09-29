const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static assets correctly
app.use(express.static(__dirname));

// Route dynamic clean URLs to their corresponding .html files
app.get('/:page', (req, res, next) => {
    const page = req.params.page;

    // Prevent returning API paths or other standard routes here if needed

    // Try to send the corresponding HTML file
    res.sendFile(path.join(__dirname, `${page}.html`), (err) => {
        if (err) {
            next(); // If the HTML file doesn't exist, pass to 404 handler
        }
    });
});

// 404 Fallback
app.use((req, res) => {
    res.status(404).send('<h1>404 - Page Not Found</h1><p>We could not find the page you were looking for.</p><a href="/">Go Home</a>');
});

app.listen(port, () => {
    console.log(`\n✅ Local server running at http://localhost:${port}`);
    console.log(`👉 This server supports clean URLs (e.g. /collection instead of /collection.html)\n`);
});
