import json, subprocess, sys
exec(open('src.py').read())
json.dump(P, open('pics.json', 'w'))
print(len(P), 'pictures')
def hexrgb(h): return tuple(int(h[i:i+2], 16) for i in (1, 3, 5))
def sheet(items, name, cols=6, cell=14, box=13):
    tw = box * cell + 20; rows = (len(items) + cols - 1) // cols
    W, H = cols * tw, rows * tw
    img = [[(30, 30, 40)] * W for _ in range(H)]
    for n, p in enumerate(items):
        ox = (n % cols) * tw + 10; oy = (n // cols) * tw + 10
        w = len(p['rows'][0]); h = len(p['rows'])
        ox += (box - w) * cell // 2; oy += (box - h) * cell // 2
        for y, r in enumerate(p['rows']):
            for x, ch in enumerate(r):
                c = hexrgb(p['palette'][p['key'].index(ch)])
                for yy in range(cell - 1):
                    for xx in range(cell - 1):
                        img[oy + y * cell + yy][ox + x * cell + xx] = c
    with open(name + '.ppm', 'wb') as f:
        f.write(b'P6 %d %d 255\n' % (W, H))
        f.write(bytes(v for row in img for px in row for v in px))
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', name + '.ppm', name + '.png'])
n = 24
for k in range(0, len(P), n): sheet(P[k:k + n], f'sheet{k // n}')
