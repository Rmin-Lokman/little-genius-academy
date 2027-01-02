import http.server,sys
class H(http.server.SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path.split('?')[0].split('/')[-1] in ('kitchen122-cue.webp','kitchen122-right.webp','kitchen122-wrong.webp','kitchen122-extra.webp','kitchen122-plate.webp'):
   self.send_error(503,'Test blocked artwork delivery')
  else: super().do_GET()
http.server.ThreadingHTTPServer(('127.0.0.1',8123),H).serve_forever()
