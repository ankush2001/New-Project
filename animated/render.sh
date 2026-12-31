#!/bin/bash
cd ~/fs/$1; export CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome SOFTWARE_GL=1 FPS=24 QS='&res=0.85&aa=4&shadow=2048'
node tools/capture.mjs cues && ~/.faceless-shorts/venv/bin/python tools/mix.py . && node tools/capture.mjs video renders/tmp.mp4 && ffmpeg -v error -y -i renders/tmp.mp4 -c copy -movflags +faststart renders/$1.mp4 && echo RENDER_DONE
