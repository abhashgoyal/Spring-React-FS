#!/bin/bash

# Quick Git Push Script
cd "/Users/abhashgoyal/Capstone Project"

# Initialize if needed
[ ! -d .git ] && git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: LinkedIn microservices with React frontend" 2>/dev/null || git commit -m "Update: LinkedIn microservices with React frontend"

# Set branch
git branch -M main

# Add/update remote
git remote remove origin 2>/dev/null
git remote add origin https://github.com/abhashgoyal/Spring-React-FS.git

# Push
git push -u origin main

echo "✅ Done! Check: https://github.com/abhashgoyal/Spring-React-FS"

