for x in *.mp4; do
  file=$(basename -- "$x")
  fn="${file%.*}"
  ffmpeg -ss 60 -i "$fn.mp4" -qscale:v 4 -frames:v 1 "$fn.png"
done
