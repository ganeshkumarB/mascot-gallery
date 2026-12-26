#!/bin/zsh
# zsh tools/release.sh <folder>  ->  only what the page needs, for the live site
set -e; cd ${0:a:h}/..; O=$1; mkdir -p $O/models
cp *.html *.css *.js favicon.png $O/; cp -R lib fonts img $O/
cp -R models/song models/t models/s models/m $O/models/
