import http.server
import socketserver
import webbrowser

PORT = 8000
URL = f"http://localhost:{PORT}"

# Open browser automatically
webbrowser.open(URL)

# Start server
Handler = http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving at {URL}")
    httpd.serve_forever()