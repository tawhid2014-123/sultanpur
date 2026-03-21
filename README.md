# 🏫 Sultanpur High School — ERP System

**Lead Developer & Architect:** Tawhid Islam Tasin  
**Stack:** Next.js 14 · Django REST Framework · PostgreSQL · Tailwind CSS

---

## 📁 Project Structure

```
sultanpur-school/
├── frontend/          ← Next.js 14 (Tailwind, React Query)
│   └── src/app/
│       ├── components/
│       │   ├── layout/     (Navbar, Footer, Providers)
│       │   └── modules/    (HeroSection, NoticeBoard)
│       ├── page.tsx         (Home page)
│       ├── layout.tsx       (Root layout)
│       └── globals.css      (Glassmorphism styles)
│
└── backend/           ← Django REST Framework
    ├── school/
    │   ├── models.py        (Student, Teacher, Notice, Result, Attendance)
    │   ├── views.py         (API ViewSets with search & filtering)
    │   └── serializers.py   (DRF serializers)
    └── sultanpur_api/
        ├── settings.py      (Production-ready settings)
        └── urls.py          (Dynamic slug routing)
```

---

## 🆓 FREE HOSTING GUIDE (Step-by-Step)

### STACK SUMMARY
| Service       | Free Platform     | Purpose              |
|---------------|-------------------|----------------------|
| Frontend      | **Vercel**        | Next.js hosting      |
| Backend API   | **Render.com**    | Django + Gunicorn    |
| Database      | **Neon.tech**     | PostgreSQL (free)    |
| File Storage  | **Cloudinary**    | PDFs & Images        |
| Domain        | **Freenom / js.cool** | Free custom domain |

---

## STEP 1: Database — Neon.tech (Free PostgreSQL)

1. Go to → https://neon.tech and sign up (free, no card)
2. Click **"Create Project"** → Name it `sultanpur-school`
3. Choose region: **Singapore (ap-southeast-1)** — closest to Bangladesh
4. Copy the connection string. It looks like:
   ```
   postgresql://user:password@ep-xxx.ap-southeast-1.aws.neon.tech/sultanpur-school
   ```
5. Save this — you'll use it as `DATABASE_URL`

---

## STEP 2: Backend — Render.com (Free Django Hosting)

1. Go to → https://render.com and sign up with GitHub

2. Push your backend to GitHub:
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial Django ERP setup"
   git remote add origin https://github.com/YOUR_USERNAME/sultanpur-backend.git
   git push -u origin main
   ```

3. In Render dashboard → **"New Web Service"** → Connect your GitHub repo

4. Configure:
   - **Name:** `sultanpur-api`
   - **Runtime:** Python 3
   - **Build Command:**
     ```bash
     pip install -r requirements.txt && python manage.py collectstatic --no-input && python manage.py migrate
     ```
   - **Start Command:**
     ```bash
     gunicorn sultanpur_api.wsgi:application --bind 0.0.0.0:$PORT
     ```

5. **Environment Variables** (click "Add Environment Variable"):
   ```
   SECRET_KEY          = your-super-secret-key-here-change-this
   DEBUG               = False
   DATABASE_URL        = postgresql://... (from Neon.tech)
   ALLOWED_HOSTS       = sultanpur-api.onrender.com
   CORS_ALLOWED_ORIGINS= https://sultanpur-school.vercel.app
   ```

6. Click **Deploy** — your API will be live at:
   `https://sultanpur-api.onrender.com/api/v1/`

7. Create admin user:
   - In Render → **Shell** tab → run:
   ```bash
   python manage.py createsuperuser
   ```

> ⚠️ **Note:** Free Render services sleep after 15 min of inactivity.  
> Use UptimeRobot (free) to ping it every 10 min: https://uptimerobot.com

---

## STEP 3: Frontend — Vercel (Free Next.js Hosting)

1. Go to → https://vercel.com and sign up with GitHub

2. Push your frontend:
   ```bash
   cd frontend
   git init
   git add .
   git commit -m "Initial Next.js ERP frontend"
   git remote add origin https://github.com/YOUR_USERNAME/sultanpur-frontend.git
   git push -u origin main
   ```

3. In Vercel → **"New Project"** → Import your frontend repo

4. Configure:
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (or `frontend/` if monorepo)

5. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL = https://sultanpur-api.onrender.com/api/v1
   ```

6. Click **Deploy** → Your site is live at:
   `https://sultanpur-school.vercel.app`

---

## STEP 4: File Storage — Cloudinary (Free PDFs & Images)

1. Go to → https://cloudinary.com and sign up (25GB free)

2. Get your credentials from the Dashboard:
   ```
   CLOUDINARY_CLOUD_NAME = your-cloud-name
   CLOUDINARY_API_KEY    = your-api-key
   CLOUDINARY_API_SECRET = your-api-secret
   ```

3. Install in backend:
   ```bash
   pip install cloudinary django-cloudinary-storage
   ```

4. Add to settings.py:
   ```python
   INSTALLED_APPS += ["cloudinary", "cloudinary_storage"]
   
   CLOUDINARY_STORAGE = {
       "CLOUD_NAME": os.environ.get("CLOUDINARY_CLOUD_NAME"),
       "API_KEY":    os.environ.get("CLOUDINARY_API_KEY"),
       "API_SECRET": os.environ.get("CLOUDINARY_API_SECRET"),
   }
   DEFAULT_FILE_STORAGE = "cloudinary_storage.storage.MediaCloudinaryStorage"
   ```

---

## STEP 5: Free Custom Domain (Optional)

### Option A: Freenom (.tk, .ml domains — FREE)
1. Go to → https://www.freenom.com
2. Search for `sultanpurhs.tk` or similar
3. Register for free (1 year)
4. Point DNS to Vercel:
   - Add CNAME record: `@ → cname.vercel-dns.com`

### Option B: js.cool (for developers — FREE subdomain)
- Get: `sultanpur.js.cool`
- Apply at → https://js.cool

---

## LOCAL DEVELOPMENT SETUP

### Backend (Django)
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate    # Linux/Mac
venv\Scripts\activate       # Windows

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo "SECRET_KEY=dev-secret-key" > .env
echo "DEBUG=True" >> .env

# Run migrations
python manage.py migrate

# Create superuser (for admin panel)
python manage.py createsuperuser

# Start server
python manage.py runserver
# API available at: http://localhost:8000/api/v1/
# Admin panel at:   http://localhost:8000/admin/
```

### Frontend (Next.js)
```bash
cd frontend

# Install dependencies
npm install

# Create .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1" > .env.local

# Start development server
npm run dev
# Open: http://localhost:3000
```

---

## 🔗 API Endpoints Reference

```
GET  /api/v1/notices/                    → All notices (paginated)
GET  /api/v1/notices/{slug}/             → Notice detail + PDF link
GET  /api/v1/notices/?category=academic  → Filter by category
GET  /api/v1/notices/?search=পরীক্ষা    → Bengali search
GET  /api/v1/notices/?important=true     → Important notices only

GET  /api/v1/teachers/                   → All teachers
GET  /api/v1/students/                   → All students (auth required)
GET  /api/v1/students/{id}/results/      → Student's results
GET  /api/v1/students/{id}/attendance/   → Attendance history

POST /api/v1/attendance/bulk/            → Bulk mark attendance

GET  /api/v1/gallery/                    → All gallery events
GET  /api/v1/gallery/{slug}/             → Event with photos

GET  /api/v1/search/?q=keyword           → Global search
```

---

## 📱 HOSTING COST SUMMARY

| Service        | Free Tier Limits              |
|----------------|-------------------------------|
| Vercel         | Unlimited deploys, 100GB bandwidth/mo |
| Render.com     | 512MB RAM, sleeps after 15min |
| Neon.tech      | 0.5GB storage, 1 project      |
| Cloudinary     | 25GB storage, 25GB bandwidth  |
| **Total Cost** | **৳০ / $0 per month** 🎉     |

---

## 🚀 Next Steps to Add

- [ ] Connect frontend API calls to live backend (replace mock data)
- [ ] Add Teacher results analytics with Chart.js
- [ ] Build masonry photo gallery with lightbox
- [ ] Add Student Night Mode (dark/light toggle)
- [ ] Add Bengali PDF generation for admit cards
- [ ] Set up UptimeRobot to keep Render awake

---

*Built with ❤️ by **Tawhid Islam Tasin** — Lead Architect & Class 10 Student*  
*Sultanpur High School · Khalilpur Bazar, Rajbari, Bangladesh · Est. 1970*
