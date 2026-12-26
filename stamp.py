"""Give every file on the page a fresh version, so browsers never mix old files with new ones. Run before each push."""
import hashlib, pathlib, re
here = pathlib.Path(__file__).parent
v = hashlib.sha1(b''.join(p.read_bytes() for p in sorted([*here.glob('js/*.js'), here / 'style.css']))).hexdigest()[:8]
page = here / 'index.html'
page.write_text(re.sub(r'\?v=\w+', '?v=' + v, page.read_text()))
print('version', v)
