"""Launch the desktop host for the React Native reader."""
from pathlib import Path
import subprocess
import sys
ROOT = Path(__file__).resolve().parent
if sys.platform == 'darwin':
    executable = ROOT / 'dist' / 'mac-arm64' / 'Komorebi.app' / 'Contents' / 'MacOS' / 'Komorebi'
    if not executable.is_file():
        executable = ROOT / 'Komorebi'
    args = [str(executable), *sys.argv[1:]]
else:
    electron = ROOT / 'node_modules' / 'electron' / 'dist'
    executable = electron / ('electron.exe' if sys.platform == 'win32' else 'electron')
    args = [str(executable), str(ROOT), *sys.argv[1:]]
if not executable.is_file():
    print('Desktop host is missing. Build the reader before opening it.', file=sys.stderr)
    sys.exit(1)
sys.exit(subprocess.call(args, cwd=ROOT))
