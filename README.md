🌐 URL Shortener – Next.js + Prisma + SQLite

A simple and fast URL Shortener built using Next.js App Router, Prisma ORM, and SQLite.
It supports generating short URLs, redirecting users, and tracking the number of clicks.

🚀 Features

🔗 Shorten any long URL

🚥 Automatic redirection using dynamic routes

📊 Track number of clicks per link

🗄️ SQLite database via Prisma

⚙️ API route for generating short URLs

⚛️ Built with Next.js App Router (src/app)

📦 Tech Stack

Next.js 14+

Prisma ORM

SQLite Database

nanoid for generating short slugs

Tailwind (optional)

📁 Project Structure
src/
 ├── app/
 │   ├── api/
 │   │   └── shorten/
 │   │       └── route.js
 │   ├── [slug]/
 │   │   └── page.js
 │   ├── layout.js
 │   └── page.js
 ├── lib/
 │   └── prisma.js
prisma/
 ├── schema.prisma
 └── dev.db

⚙️ Setup Instructions
1️⃣ Install Dependencies
npm install

2️⃣ Create a .env File
DATABASE_URL="file:./dev.db"

3️⃣ Generate Prisma Client
npx prisma generate

4️⃣ Run Prisma Migrations
npx prisma migrate dev --name init

5️⃣ Start the Development Server
npm run dev


App runs at:

http://localhost:3000

🔗 API Usage
Create Short URL (POST)
POST /api/shorten


Body:

{
  "url": "https://example.com"
}


Response:

{
  "slug": "abc123",
  "shortUrl": "http://localhost:3000/abc123"
}

🛠️ Deploy Instructions (Vercel)

Push code to GitHub

Go to vercel.com

Click New Project

Import GitHub repo

Add Environment Variable:

DATABASE_URL="file:./dev.db"


Go to Project Settings → Build & Development → Install Prisma
Add to vercel.json:

{
  "buildCommand": "npx prisma generate && next build"
}


Deploy 🎉

🗂️ Prisma Studio (DB Viewer)
npx prisma studio

🧩 Troubleshooting
❗ Module not found: "@/lib/prisma"

Fix your alias in jsconfig.json:

{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}

❗ Slug coming as undefined

Ensure your route folder name is:

src/app/[slug]/page.js
