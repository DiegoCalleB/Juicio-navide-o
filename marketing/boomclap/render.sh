set -e
rm -f seg*.mp4
export OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
for r in "0 105" "105 200" "200 295" "295 390";do python3 anim5.py $r & done; wait
printf "file seg%s.mp4\n" 000 105 200 295 > segs.txt
ffmpeg -v error -y -f concat -i segs.txt -i foley.wav -c:v copy -c:a aac -b:a 192k -ac 2 -shortest -movflags +faststart boomclap_v5.mp4
