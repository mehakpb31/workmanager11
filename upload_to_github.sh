#!/bin/bash

# Check if a commit message was provided
if [ -z "$1" ]; then
  echo "Error: Please provide a commit message."
  echo "Usage: ./upload_to_github.sh \"Your commit message\""
  exit 1
fi

echo "Adding files..."
git add .

echo "Committing changes..."
git commit -m "$1"

echo "Pushing to GitHub..."
git push

echo "Done! Your changes are on GitHub."
