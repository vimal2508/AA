# AA Auth Demo

Simple demo that collects login and signup form data from static HTML pages and stores users in MongoDB.

Setup

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `SESSION_SECRET`.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

Open http://localhost:3000/signup.html to try the signup form.

Security note: This demo stores passwords hashed with bcrypt. For production use, enable HTTPS, set a strong `SESSION_SECRET`, and add CSRF protection.

View files with line numbers

You can print any project file with line numbers using the included Node CLI. Examples:

```bash
# show a single file
npm run show -- signup.html

# show multiple files
npm run show -- signup.html login.html server.js

Create numbered copies of files

To write numbered copies of files into `tools/numbered/`, run:

```bash
npm run number -- signup.html server.js
```

This creates files like `tools/numbered/signup.html.numbered.txt` with line numbers prefixed.
```

On Windows PowerShell you can also use:

```powershell
Get-Content .\signup.html | Select-Object -Index 0..999
```
