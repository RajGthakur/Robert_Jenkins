from http.server import BaseHTTPRequestHandler, HTTPServer
import json,re
class Handler(BaseHTTPRequestHandler):
    def send_json(self, code, body):
        data=json.dumps(body).encode(); self.send_response(code); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(data))); self.end_headers(); self.wfile.write(data)
    def do_GET(self):
        self.send_json(405 if self.path=='/api/register' else 404, {'ok':False,'message':'Method not allowed or unknown path.'})
    def do_POST(self):
        if self.path!='/api/register': return self.send_json(404,{'ok':False,'message':'Unknown path.'})
        try:
            n=int(self.headers.get('Content-Length','0'))
            if not 0<n<=8192: raise ValueError()
            b=json.loads(self.rfile.read(n)); assert isinstance(b,dict)
            valid=isinstance(b.get('name'),str) and 2<=len(b['name'].strip())<=100 and isinstance(b.get('email'),str) and len(b['email'])<=254 and re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+',b['email']) and b.get('focus') in ['Strategy','Customer acquisition','Operations'] and b.get('consent') is True
        except (ValueError,TypeError,AssertionError): valid=False
        self.send_json(200 if valid else 400,{'ok':bool(valid),'message':'Sample registration received.' if valid else 'Check registration fields.'})
if __name__=='__main__': HTTPServer(('127.0.0.1',8765),Handler).serve_forever()
