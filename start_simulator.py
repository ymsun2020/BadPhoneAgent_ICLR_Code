"""Start the local phone simulator."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
SIMULATOR = ROOT / 'simulator'

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--install', action='store_true', help='Reinstall dependencies for this machine using npm ci')
    parser.add_argument('--port', type=int, default=4174)
    parser.add_argument('--host', default='127.0.0.1')
    args = parser.parse_args()
    node = shutil.which('node')
    if not node:
        parser.error('Node.js 22+ is required. Install Node.js with npm and add it to PATH.')
    env = dict(os.environ)
    env.pop('NODE_PATH', None)
    env.pop('VITE_BASE', None)
    if args.install or not (SIMULATOR / 'node_modules/vite/bin/vite.js').is_file():
        npm = shutil.which('npm')
        if not npm:
            parser.error('npm is required to install dependencies. Install Node.js with npm.')
        env['PUPPETEER_SKIP_DOWNLOAD'] = 'true'
        subprocess.run([npm, 'ci'], cwd=SIMULATOR, env=env, check=True)
    command = [node, str(SIMULATOR / 'node_modules/vite/bin/vite.js'), '--host', args.host, '--port', str(args.port), '--strictPort']
    print(f'Bundled simulator: {SIMULATOR}\nURL: http://{args.host}:{args.port}', flush=True)
    process = subprocess.Popen(command, cwd=SIMULATOR, env=env)
    try:
        return process.wait()
    except KeyboardInterrupt:
        process.terminate()
        try:
            process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait()
        return 130

if __name__ == '__main__':
    sys.exit(main())
