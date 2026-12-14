"""Verify encoded streams and produce a sheet directly from decoded frames."""
from pathlib import Path
import json
import subprocess as sp
import sys

video = sys.argv[1] if len(sys.argv) > 1 else 'one-view-print.mp4'
streams = json.loads(sp.check_output([
    'ffprobe', '-v', 'error', '-show_streams', '-of', 'json', video
]))['streams']
v, a = streams
if (v['width'], v['height'], v['codec_name'], v['pix_fmt'], v['avg_frame_rate'],
    int(v['nb_frames']), float(v['duration'])) != (1080,1920,'h264','yuv420p','30/1',900,30):
    raise ValueError('Picture format or length')
if (a['codec_name'], a['channels'], a['sample_rate']) != ('aac',2,'48000') or abs(float(a['duration'])-30)>.025:
    raise ValueError('Sound format or length')
sp.run(['ffmpeg','-v','error','-xerror','-i',video,'-map','0','-f','null','-'], check=True)
indices = [0,48,99,141,199,277,322,395,487,549,603,641,701,739,798,838,873,899]
selection = '+'.join(f'eq(n\\,{n})' for n in indices)
Path('images').mkdir(exist_ok=True)
sp.run(['ffmpeg','-v','error','-y','-i',video,'-vf',
        f'select={selection},scale=216:384:flags=lanczos,tile=6x3:padding=3',
        '-frames:v','1','-q:v','2','images/contact.jpg'], check=True)
print('Full decode passed. H.264, 900 frames, 30 fps, 30 s, stereo AAC. Review frames:',indices)
