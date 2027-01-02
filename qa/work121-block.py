import http.server,sys
class H(http.server.SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path.split('?')[0].split('/')[-1] in ('work121-cue.webp','work121-right.webp','work121-wrong.webp'):
   self.send_error(503,'Test blocked artwork delivery')
  else: super().do_GET()
http.server.ThreadingHTTPServer(('127.0.0.1',8123),H).serve_forever()
