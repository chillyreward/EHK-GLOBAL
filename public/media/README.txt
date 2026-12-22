HERO VIDEO
==========

The home page plays a silent, looping video behind the headline when a file
exists here. With no file it shows the Nairobi aerial photograph instead.

To add it:
  1. Save the clip in this folder as   hero.mp4
     (optional smaller version:         hero.webm)
  2. Rebuild the site (npm run build) and upload the "out" folder.

The page handles the rest: it adds a visible "Pause video" button, stays
still for visitors who have reduced motion turned on, and does not load the
video when a visitor has data saver on.

Specs for the clip
  Length      8 to 12 seconds, made to loop cleanly
  Size        1920 x 1080, landscape
  Codec       H.264 (mp4), no audio track needed
  Weight      under 6 MB; compress with HandBrake or ffmpeg:
              ffmpeg -i source.mov -an -vf scale=1920:-2 -c:v libx264 -crf 26 -preset slow -movflags +faststart hero.mp4
  Look        Slow aerial or drone footage of Nairobi works best. The words sit
              on the left, so keep the busy part of the shot on the right.
  Colour      The page lays a deep green wash over the footage, so any colour
              grade works. Avoid footage with readable brand names or faces.

Licence: use footage you own or have bought a licence for. Keep the licence
receipt with docs/ASSETS.md.
