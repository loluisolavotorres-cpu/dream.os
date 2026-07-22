#!/usr/bin/env bash
set -e

rm -f dream-os.zip
zip -r dream-os.zip index.html styles.css script.js README.md

echo "Packaged dream-os.zip"
