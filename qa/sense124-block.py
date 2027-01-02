import http.server,sys
class H(http.server.SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path.split('?')[0].split('/')[-1] in ('sense124-cue.webp','sense124-right.webp','sense124-wrong.webp','sense124-correction.webp'):
   self.send_error(503,'Test blocked artwork delivery')
  else: super().do_GET()
http.server.ThreadingHTTPServer(('127.0.0.1',8123),H).serve_forever()
