#!/bin/sh
# Xcode Cloud runs this right after cloning, before it resolves Swift packages.
# node_modules/ and the bundled web assets are not in git, so rebuild them here:
# the Capacitor SPM packages point into node_modules/.
set -e

# Xcode Cloud images ship Homebrew but not Node.
export HOMEBREW_NO_INSTALL_CLEANUP=1
export HOMEBREW_NO_AUTO_UPDATE=1
brew install node

cd "$CI_PRIMARY_REPOSITORY_PATH"
npm ci
npm run sync
