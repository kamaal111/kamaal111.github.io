#!/bin/sh
set -eu

yarn build
yarn gh-pages -b gh-pages -d out --dotfiles
