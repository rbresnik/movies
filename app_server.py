from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
import json

ROOT = Path(__file__).resolve().parent
STATE = ROOT / "hidden_titles.json"
LOCK = Lock()

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_json(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/hidden":
            with LOCK:
                try:
                    items = json.loads(STATE.read_text(encoding="utf-8"))
                except (FileNotFoundError, json.JSONDecodeError):
                    items = []
            return self.send_json(items)
        return super().do_GET()

    def do_POST(self):
        if self.path != "/api/hidden":
            return self.send_error(404)
        try:
            size = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(size))
            title = payload.get("title") if isinstance(payload, dict) else None
            if not isinstance(title, str) or not title or len(title) > 200:
                raise ValueError("Invalid title")
            with LOCK:
                try:
                    items = json.loads(STATE.read_text(encoding="utf-8"))
                except (FileNotFoundError, json.JSONDecodeError):
                    items = []
                if title not in items:
                    items.append(title)
                temporary = STATE.with_suffix(".tmp")
                temporary.write_text(json.dumps(items, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                temporary.replace(STATE)
        except (ValueError, json.JSONDecodeError):
            return self.send_json({"error": "Invalid request"}, 400)
        return self.send_json({"ok": True})

if __name__ == "__main__":
    print("Series Index running at http://127.0.0.1:8000")
    ThreadingHTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
