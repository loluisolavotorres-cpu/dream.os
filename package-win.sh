#!/usr/bin/env bash
set -e

npm install
npm run package:win

echo "Windows executable package created in dist/."