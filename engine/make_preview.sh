#!/bin/bash
# usage: make_preview.sh <full.mp4> <out.mp4> <video_kbps> [vertical|horizontal]
# small shareable preview: 720x1280 (vertical) or 1280x720 (horizontal), 2-pass x264
cd "$(dirname "$1")"
if [ "${4:-vertical}" = horizontal ]; then SZ=1280:720; else SZ=720:1280; fi
ffmpeg -y -loglevel error -i "$1" -vf "hqdn3d=3:3:6:6,scale=$SZ:flags=lanczos" -c:v libx264 -preset slow -b:v ${3}k -pass 1 -passlogfile /tmp/pv$$ -an -f null /dev/null && \
ffmpeg -y -loglevel error -i "$1" -vf "hqdn3d=3:3:6:6,scale=$SZ:flags=lanczos" -c:v libx264 -preset slow -b:v ${3}k -maxrate $((${3}*2))k -bufsize $((${3}*4))k -pass 2 -passlogfile /tmp/pv$$ -pix_fmt yuv420p -c:a aac -b:a 64k -ac 1 -movflags +faststart "$2.tmp.mp4" && mv "$2.tmp.mp4" "$2" && echo PREVIEW_DONE && ls -la "$2"
