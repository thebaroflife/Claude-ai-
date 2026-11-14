# @thegrownupcart story cards ($0)

Branded 1080x1920 TikTok story cards made from the week's top 5 lists in the
"@thegrownupcart Product List" Sheet. Pure design, no AI image/video generation, so they cost nothing.

    node render.js stories.json out

Each story: `{"cat":"need|want|hack","rank":"#2 THIS WEEK · LIFE HACKS","hook":"…","emoji":"🧽","photo":"https://…/main-image.jpg","name":"…","why":"…","price":"$12.99","poll":"Would you get this? 👇 YES / NO"}`

`photo` (Jeremy, Nov 14: "yes use real product photos") is the product's own main listing photo (an https URL or a
local file). It is downloaded and embedded; if it can't be loaded, the card shows the emoji instead.

Rules: no product links or "link below" (until TikTok Shop affiliate access), only true facts from the Sheet,
the photo must be the exact product (its own listing photo), never a different product or an AI picture.
The Friday task "Grown Up Cart weekly story cards" renders the week's set and puts it in Google Drive.
