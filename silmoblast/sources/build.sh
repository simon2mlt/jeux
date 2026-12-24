#!/bin/sh
npx esbuild src/main.ts --bundle --minify --target=safari15 --loader:.woff2=dataurl --outfile=site/jeu.js --log-level=warning && ls -la site
