#!/usr/bin/env python3
"""Minimal static server for local QA of the built dist."""
import http.server
import socketserver
import os

PORT = 4173
DIR = os.path.join(os.path.dirname(__file__), "..", "dist")

os.chdir(DIR)
Handler = http.server.SimpleHTTPRequestHandler
with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving dist at http://localhost:{PORT}")
    httpd.serve_forever()
