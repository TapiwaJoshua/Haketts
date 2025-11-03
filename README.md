# Haketts Investments Limited - Website

Company website for Haketts Investments Limited, featuring services, projects, and contact forms.

## Features

- Responsive design
- Contact form with email notifications
- Quote request form
- Project portfolio
- Company profile download
- Serverless API endpoints for form handling

## Tech Stack

- HTML5, CSS3, JavaScript
- Bootstrap 5
- AOS (Animate On Scroll)
- Node.js serverless functions (Vercel)
- Nodemailer for email sending

## Deployment to Vercel

### Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Gmail App Password**: Required for sending emails

### Step 1: Create Gmail App Password

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification** if not already enabled
3. Go to [App Passwords](https://myaccount.google.com/apppasswords)
4. Create a new app password:
   - App name: "Haketts Website"
   - Click "Create"
5. Copy the 16-character password (you'll need this for Vercel)

### Step 2: Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### Step 3: Deploy to Vercel

#### Option A: Deploy via Vercel CLI

1. Open terminal in the project directory:
```bash
cd "c:\Users\Tapiwa\Personal Stuff\Haketts Investments Limited\Website"
```

2. Install dependencies:
```bash
npm install
```

3. Login to Vercel:
```bash
vercel login
```

4. Deploy:
```bash
vercel
```

5. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name? **haketts-website**
   - In which directory is your code located? **.**
   - Want to override settings? **N**

#### Option B: Deploy via Vercel Dashboard (Easier)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository" or "Import Project"
3. Connect your GitHub/GitLab/Bitbucket account
4. Push your code to a Git repository first:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```
5. Select the repository in Vercel
6. Click "Deploy"

### Step 4: Add Environment Variables

After deployment, add these environment variables in Vercel:

1. Go to your project in Vercel Dashboard
2. Click **Settings** → **Environment Variables**
3. Add the following:

| Name | Value |
|------|-------|
| `EMAIL_USER` | `info.haketts@gmail.com` |
| `EMAIL_PASSWORD` | Your 16-character Gmail App Password |

4. Click **Save**
5. **Redeploy** the project for changes to take effect

### Step 5: Test the Forms

1. Visit your deployed site: `https://your-project.vercel.app`
2. Test the contact form: `/contact.html`
3. Test the quote form: `/quote.html`
4. Check `info.haketts@gmail.com` for test emails

### Step 6: Custom Domain (Optional)

1. Go to **Settings** → **Domains**
2. Add your custom domain (e.g., `haketts.com`)
3. Follow DNS configuration instructions
4. Wait for DNS propagation (can take up to 48 hours)

## Local Development

### Install Dependencies

```bash
npm install
```

### Create .env File

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and add your Gmail credentials:
```
EMAIL_USER=info.haketts@gmail.com
EMAIL_PASSWORD=your_gmail_app_password_here
```

### Run Local Development Server

Using Vercel CLI:
```bash
vercel dev
```

Or using a simple HTTP server:
```bash
# Python 3
python -m http.server 8000

# PHP
php -S localhost:8000
```

Then visit: `http://localhost:3000` (Vercel) or `http://localhost:8000`

## Project Structure

```
├── api/
│   ├── contact.js         # Contact form serverless function
│   └── quote.js           # Quote form serverless function
├── assets/
│   ├── css/
│   ├── img/
│   ├── js/
│   ├── vendor/
│   └── documents/         # Company profile PDF
├── forms/
│   ├── contact.php        # Legacy PHP (not used in Vercel)
│   └── quote.php          # Legacy PHP (not used in Vercel)
├── index.html
├── about.html
├── services.html
├── projects.html
├── team.html
├── contact.html
├── quote.html
├── package.json
├── vercel.json            # Vercel configuration
└── .env.example
```

## Troubleshooting

### Forms not sending emails

1. **Check environment variables** in Vercel Dashboard
2. **Verify Gmail App Password** is correct (not your regular password)
3. **Check Vercel function logs** in Dashboard → Deployments → View Function Logs
4. **Test Gmail SMTP** credentials separately

### "Method not allowed" error

- Forms must use POST method (already configured)
- Check that form action points to `/api/contact` or `/api/quote`

### Deployment fails

- Run `npm install` locally to verify dependencies
- Check `vercel.json` configuration
- Review deployment logs in Vercel Dashboard

## Support

For issues or questions:
- Email: info.haketts@gmail.com
- Phone: +260 967 778 441

## License

© 2025 Haketts Investments Limited. All rights reserved.
