#!/bin/zsh
# zsh tools/release.sh <folder>  ->  only what the page needs, for the live site
set -e; cd ${0:a:h}/..; O=$1; mkdir -p $O/models
cp *.html *.css *.js favicon.png $O/; cp -R lib fonts img $O/
cp -R models/song models/t models/s models/places.json models/*.webp $O/models/
for p in shell attic bedroom bathroom study kitchen living garden; do cp models/$p.glb $O/models/; done
