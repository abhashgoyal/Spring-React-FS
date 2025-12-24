#!/bin/bash

# Git Setup and Push Script for LinkedIn Microservices Project
# Repository: https://github.com/abhashgoyal/Spring-React-FS.git

echo "🚀 Starting Git setup and push process..."

# Navigate to project directory
cd "/Users/abhashgoyal/Capstone Project"

# Initialize git repository (if not already initialized)
if [ ! -d .git ]; then
    echo "📦 Initializing git repository..."
    git init
else
    echo "✅ Git repository already initialized"
fi

# Add all files
echo "📝 Adding all files to staging..."
git add .

# Check if there are changes to commit
if git diff --staged --quiet; then
    echo "⚠️  No changes to commit"
else
    # Make initial commit
    echo "💾 Committing changes..."
    git commit -m "Initial commit: LinkedIn microservices application with React frontend

- Spring Boot microservices (User, Content, Network, Recruitment)
- Spring Cloud Gateway with Consul service discovery
- React 18 frontend with React Router
- MySQL database with DDL scripts
- Circuit Breaker pattern implementation
- Complete user stories implementation
- Docker Compose setup
- Comprehensive documentation"
fi

# Set branch to main
echo "🌿 Setting branch to main..."
git branch -M main

# Add remote repository
echo "🔗 Adding remote repository..."
if git remote get-url origin &> /dev/null; then
    echo "⚠️  Remote 'origin' already exists. Updating URL..."
    git remote set-url origin https://github.com/abhashgoyal/Spring-React-FS.git
else
    git remote add origin https://github.com/abhashgoyal/Spring-React-FS.git
fi

# Verify remote
echo "🔍 Verifying remote configuration..."
git remote -v

# Push to GitHub
echo "⬆️  Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo "✅ Successfully pushed to GitHub!"
    echo "🌐 Repository: https://github.com/abhashgoyal/Spring-React-FS"
else
    echo "❌ Push failed. You may need to:"
    echo "   1. Check your GitHub credentials"
    echo "   2. Ensure the repository exists on GitHub"
    echo "   3. Try: git push -u origin main --force (use with caution)"
fi

