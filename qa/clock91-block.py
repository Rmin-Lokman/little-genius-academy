import http.server
class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split('?')[0].endswith(('clock91-scenes-a.webp','clock91-scenes-b.webp')):
            self.send_error(503,"Deliberate offline artwork test")
            return
        super().do_GET()
http.server.ThreadingHTTPServer(('127.0.0.1',8123),Handler).serve_forever()
