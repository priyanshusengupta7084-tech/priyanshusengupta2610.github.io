/* ============================================================
   ARTWORK DATA — edit this file to add or remove pieces.
   No coding knowledge needed — just copy, paste, and edit text.

   HOW TO ADD A NEW ARTWORK
   -------------------------
   1. Upload your image (or video) file into the "assets" folder
      in this GitHub repo (Add file -> Upload files).
   2. Copy one of the blocks below (from "{" to "},"), paste it
      at the end of the list (just before the closing "];"),
      and edit the text fields to match your new piece.
   3. Commit the changes. Your site updates automatically.

   HOW TO REMOVE AN ARTWORK
   -------------------------
   1. Find the block for that artwork below.
   2. Delete the whole block, from its opening "{" to its
      closing "},".
   3. Commit the changes.
      (Optional: also delete the image file from the assets
      folder if you don't need it anymore.)

   FIELD GUIDE
   -------------------------
   idx      -> label shown on the card, e.g. "ASSET_01" (just keep
              these numbered in order, doesn't need to be perfect)
   title    -> the artwork's name
   cat      -> category / short description shown under the title
   thumb    -> path to the image used on the gallery card
   render   -> path to the "normal" image shown in the viewer
   wire     -> path to a second image shown on hover (use the same
              path as "render" if you don't have a wireframe shot)
   pseudoWire -> set to true if "wire" is just a normal image (not
                 an actual wireframe) — this adds a blueprint-style
                 color effect on hover instead
   images   -> the list of pictures/videos shown when someone
              clicks the card. Each one needs:
                type  -> "image" or "video"
                src   -> path to the file
                label -> short caption shown under it
              For videos, also add: poster -> path to a preview image
   previewVideo -> ONLY for video-only cards (like a turntable or
                    flyover) — path to the video that autoplays when
                    you hover the card. Leave this out entirely for
                    image-based artworks.
   ============================================================ */

const assets = [
  {
    idx: "ASSET_01",
    title: "Ancient Watchtower",
    cat: "Environment Art",
    thumb: "assets/thumb_environment.jpg",
    render: "assets/environment.jpg",
    wire: "assets/environment.jpg",
    pseudoWire: true,
    images: [
      {type:"image", src:"assets/environment.jpg", label:"Watchtower — Full Scene"}
    ]
  },
  {
    idx: "ASSET_02",
    title: "Stanley Hammer",
    cat: "Hard Surface Prop",
    thumb: "assets/thumb_hammer_full.jpg",
    render: "assets/hammer_full.jpg",
    wire: "assets/hammer_wireframe.jpg",
    images: [
      {type:"image", src:"assets/hammer_full.jpg", label:"Beauty Render — 3/4 View"},
      {type:"image", src:"assets/hammer_head1.jpg", label:"Head Detail — Front"},
      {type:"image", src:"assets/hammer_head2.jpg", label:"Head Detail — Stamp"},
      {type:"image", src:"assets/hammer_sticker.jpg", label:"Handle Decal Detail"},
      {type:"image", src:"assets/hammer_wireframe.jpg", label:"Wireframe / Topology"}
    ]
  },
  {
    idx: "ASSET_03",
    title: "BMW i8",
    cat: "Vehicle Render",
    thumb: "assets/thumb_bmw_hero.jpg",
    render: "assets/bmw_hero.jpg",
    wire: "assets/bmw_headlight.jpg",
    images: [
      {type:"image", src:"assets/bmw_hero.jpg", label:"Studio Render — Front 3/4"},
      {type:"image", src:"assets/bmw_headlight.jpg", label:"Headlight Detail"},
      {type:"image", src:"assets/car_detail.jpg", label:"Rear Lighting Detail"}
    ]
  },
  {
    idx: "ASSET_04",
    title: "Millennium Falcon",
    cat: "Sci-Fi Vehicle Study",
    thumb: "assets/thumb_falcon.jpg",
    previewVideo: "assets/millennium_falcon.mp4",
    images: [
      {type:"video", src:"assets/millennium_falcon.mp4", poster:"assets/thumb_falcon.jpg", label:"Flyover — Ultra HD Render"}
    ]
  }
];
