import http.server
http.server.ThreadingHTTPServer(('127.0.0.1',8123),http.server.SimpleHTTPRequestHandler).serve_forever()
