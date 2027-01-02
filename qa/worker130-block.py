import http.server,json
from pathlib import Path
m=json.loads(Path('qa/worker130-moved.json').read_text())
blocked={k for s in m['shards'] for k in s['keys']}
class Block(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        clean=self.path.split('?')[0].lstrip('/')
        if clean in blocked:
            self.send_error(503,'Simulated exact moved asset delivery failure')
            return
        super().do_GET()
http.server.ThreadingHTTPServer(('127.0.0.1',8123),Block).serve_forever()
