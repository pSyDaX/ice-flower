# ice-flower

A crystal hits a frozen lake, opens into a flower, and its heartbeat wakes the lake around it.
A seamless loop in Python, numpy and GLSL (moderngl), no 3D engine and no image files.

<img src="cover.jpg" width="320" alt="ice-flower">

The first heartbeat grows a field of flowers out to the shore, the second brings the northern
lights, and the third turns on the light in a cabin. Then every flower falls apart into grains
of light. The grains of the first one fly back up and become the crystal again.

## Run

```
pip install -r requirements.txt
python ice_flower.py                          # live preview, space restarts, esc quits
python ice_flower.py --snap 0,2.3,9.3         # save frames as PNG to ./snaps
python ice_flower.py --video ice_flower.mp4   # render the full 16.4 s loop (needs ffmpeg)
```

Needs a GPU with OpenGL 4.3, so it won't run on macOS. Only tested on Windows with an NVIDIA
card. The music and the scrolling code in the Instagram version aren't part of this, and the
picture is framed a bit closer because of that.

## Landing page

The full-screen, mobile-first page plays `ice_flower_web.mp4` edge-to-edge and uses
`Sia - Snowman.mp3` as its soundtrack. Browsers may block music autoplay; if they do, the first
tap anywhere on the page starts it. The small sound button can pause or resume the music. Only
publish the soundtrack if you have the rights to use it.

The first time, open the repository's **Settings > Pages** and select **GitHub Actions** under
**Build and deployment**. The GitHub Actions workflow then publishes the page whenever changes
are pushed to `main`. The public URL is `https://psydax.github.io/ice-flower/`.

To preview it locally, run:

```
python -m http.server 8000
```

Then open `http://localhost:8000`. The original `ice_flower.mp4` remains unchanged.

## How it works

The flower is a mesh of 17 petals and 11 needles. The petals are drawn as see-through ice with
frost on the tips and veins, sorted back to front. The same petals also carry about 900,000
grains. Each grain has one place on the flower and another on the crystal, so the flower can
dissolve and the crystal can be built from the same points.

The crystal is ray traced as a set of planes. Rays bend when they enter, bounce up to six times
inside, and red, green and blue bend a little differently, which gives the colored edges.

The mountains are a ray-marched height map. The 336 flowers of the field are copies of the main
one, and each starts to grow when the ring on the ice reaches it.

Events are timed in beats, 18 of them at 66 BPM. The snow and everything else are back
where they started after those 18 beats, so the loop has no visible seam.

## License

MIT
