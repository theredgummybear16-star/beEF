FROM beef/beef:latest

# Set up the landing page
# BeEF serves files from /home/beef/beef/extensions/demos/html/
# We'll replace the default index with our Flappy Bird game.
COPY index.html /home/beef/beef/extensions/demos/html/index.html
COPY style.css /home/beef/beef/extensions/demos/html/style.css
COPY game.js /home/beef/beef/extensions/demos/html/game.js

# Expose ports for BeEF (3000 by default)
EXPOSE 3000
