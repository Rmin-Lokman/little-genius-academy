import http.server
class Block(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        clean=self.path.split('?')[0]
        if clean.rsplit('/',1)[-1] in ['ride114-vehicles.webp','ride114-destinations.webp','ride114-rail.webp']:
            self.send_error(503,'Simulated image delivery failure')
            print('Blocked simulated image',clean,flush=True)
            return
        super().do_GET()
http.server.ThreadingHTTPServer(('127.0.0.1',8123),Block).serve_forever()
