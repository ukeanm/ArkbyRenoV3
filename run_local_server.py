import http.server
import socketserver
import os
import urllib.parse

PORT = 3000

class CleanURLRequestHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Parse the URL path to unquote characters and remove query strings
        parsed_path = urllib.parse.urlparse(self.path).path
        
        # If the path doesn't have an extension and is not just the root
        if '.' not in parsed_path and parsed_path != '/':
            # Check if the .html version of the file exists
            html_file = parsed_path.lstrip('/') + '.html'
            if os.path.exists(html_file):
                # Rewrite the internal path to point to the .html file
                self.path = parsed_path + '.html'
                
        return super().do_GET()

# Set up and start the server
with socketserver.TCPServer(("", PORT), CleanURLRequestHandler) as httpd:
    print("=" * 60)
    print(f"🚀 Server started successfully!")
    print(f"🌍 Open your browser and go to: http://localhost:{PORT}")
    print(f"✨ Clean URLs are FULLY supported! (e.g. /collection instead of /collection.html)")
    print("=" * 60)
    print("Press Ctrl+C to stop the server.")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
