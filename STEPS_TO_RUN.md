# ✅ How to Run This Project in VS Code

---

## REQUIREMENTS
- Node.js installed (check: `node --version` in terminal)
- VS Code open with this folder

---

## STEP 1 — Open Terminal in VS Code
Press `Ctrl + \`` (backtick key, left of number 1)

---

## STEP 2 — Go into backend folder and install
Type each line ONE AT A TIME, press Enter after each:

```
cd backend
```
```
npm install
```
```
node server.js
```

✅ You should see:
```
✅  Server is running!
🚀  API → http://localhost:5000/api/nutrition
```

---

## STEP 3 — Open a SECOND terminal
Click the **+** icon in the VS Code terminal panel (top right of terminal)

Type each line ONE AT A TIME:

```
cd frontend
```
```
npm install
```
```
npm run dev
```

✅ You should see:
```
VITE ready
Local: http://localhost:5173
```

---

## STEP 4 — Open in browser
Open Chrome and go to: **http://localhost:5173**

---

## PUSH TO GITHUB

```
git init
git add .
git commit -m "feat: complete calorie tracker - React + Express + in-memory storage"
git remote add origin https://github.com/YOUR_USERNAME/calorie-tracker.git
git push -u origin main
```

Make sure repo is set to **PUBLIC** on GitHub before submitting!
