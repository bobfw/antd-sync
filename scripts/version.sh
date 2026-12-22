#!/bin/sh
# usage: pnpm version:patch | sh scripts/version.sh prerelease --preid beta
# commit message must keep "chore(release)": release.yml triggers on it and creates the tag
set -e
pnpm preversion
v=$(cd packages/components && npm version "$@" --no-git-tag-version)
git commit -am "chore(release): publish $v"
