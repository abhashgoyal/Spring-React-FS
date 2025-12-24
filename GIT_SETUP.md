# Git Setup and Push Instructions

## Step 1: Initialize Git Repository (if not already done)
```bash
cd "/Users/abhashgoyal/Capstone Project"
git init
```

## Step 2: Add All Files
```bash
git add .
```

## Step 3: Make Initial Commit
```bash
git commit -m "Initial commit: LinkedIn microservices application with React frontend"
```

## Step 4: Set Branch to Main
```bash
git branch -M main
```

## Step 5: Add Remote Repository
```bash
git remote add origin https://github.com/abhashgoyal/Spring-React-FS.git
```

## Step 6: Push to GitHub
```bash
git push -u origin main
```

## Complete One-Liner (if starting fresh)
```bash
cd "/Users/abhashgoyal/Capstone Project" && \
git init && \
git add . && \
git commit -m "Initial commit: LinkedIn microservices application with React frontend" && \
git branch -M main && \
git remote add origin https://github.com/abhashgoyal/Spring-React-FS.git && \
git push -u origin main
```

## If Remote Already Exists
If you get an error that the remote already exists, use:
```bash
git remote set-url origin https://github.com/abhashgoyal/Spring-React-FS.git
```

## If You Need to Force Push (use with caution)
```bash
git push -u origin main --force
```

## Verify Remote
```bash
git remote -v
```

