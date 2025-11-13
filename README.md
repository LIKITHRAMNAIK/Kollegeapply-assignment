# KolegeApply - University Landing Pages

A complete solution for university landing pages with lead form integration and Pipedream API workflow.

## Features

- ✅ Two responsive landing pages for private universities
- ✅ Lead form with validation (Name, Email, Phone, State, Course, Intake Year, Consent)
- ✅ Pipedream webhook integration for form submissions
- ✅ Course-wise fees modal with dynamic API data
- ✅ RESTful APIs returning simple and nested JSON responses
- ✅ Fully responsive design (mobile & desktop)
- ✅ Modern, clean UI with smooth animations

## Project Structure

```
kollegeapply/
├── lp-amity/                # Landing Page 1 (Amity University)
│   ├── index.html
│   ├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── script.js
├── lp-lpu/                  # Landing Page 2 (Lovely Professional University)
│   ├── index.html
│   ├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── script.js
├── api/                     # API endpoints and JSON data
│   ├── fees-amity.json
│   ├── fees-lpu.json
│   └── programs.json
├── server.js                # Express server with APIs
├── package.json             # Dependencies
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Pipedream Webhook

1. Go to [Pipedream](https://pipedream.com) and create a new workflow
2. Add an HTTP trigger
3. Copy the webhook URL
4. Update `PIPEDREAM_WEBHOOK_URL` in `public/script.js` (for both LP1 and LP2)

### 3. Run Locally

```bash
npm start
```

The server will run on `http://localhost:3000`

- Landing Page 1 (Amity): `http://localhost:3000/lp-amity`
- Landing Page 2 (LPU): `http://localhost:3000/lp-lpu`
- API Endpoints: 
  - `/api/amity/fees` - Course fees for Amity University
  - `/api/lpu/fees` - Course fees for Lovely Professional University
  - `/api/fees-amity.json` - Static JSON for Amity fees
  - `/api/fees-lpu.json` - Static JSON for LPU fees
  - `/api/programs.json` - Programs data (nested JSON)
  - `/api/simple` - Simple JSON response
  - `/api/nested` - Nested JSON response

## API Endpoints

### Course Fees APIs
- `GET /api/amity/fees` - Returns course-wise fees for Amity University
- `GET /api/lpu/fees` - Returns course-wise fees for Lovely Professional University
- `GET /api/fees-amity.json` - Static JSON file for Amity fees
- `GET /api/fees-lpu.json` - Static JSON file for LPU fees

### Sample APIs
- `GET /api/simple` - Returns simple JSON object
- `GET /api/nested` - Returns nested JSON with university data (from programs.json)
- `GET /api/programs.json` - Static JSON file with all programs data

## Deployment

### Option 1: Vercel (Recommended - Free SSL)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Option 2: Netlify (Free SSL)

1. Install Netlify CLI: `npm i -g netlify-cli`
2. Create `netlify.toml`:
```toml
[build]
  command = "npm install && npm start"
  publish = "public"
```

3. Run: `netlify deploy --prod`

### Option 3: Railway (Free SSL)

1. Connect your GitHub repo to Railway
2. Railway will auto-detect Node.js and deploy

### Option 4: Render (Free SSL)

1. Create a new Web Service on Render
2. Connect your repository
3. Set build command: `npm install`
4. Set start command: `node server.js`

## Form Fields

The lead form includes:
- Full Name (required)
- Email (required, validated)
- Phone Number (required, 10-digit India format)
- State (required, dropdown)
- Course Interested (required, dropdown)
- Intake Year (required, dropdown)
- Consent Checkbox (required)

## Notes

- Replace `YOUR_PIPEDREAM_WEBHOOK_URL_HERE` in `script.js` with your actual Pipedream webhook URL
- All pages are fully responsive and work on mobile and desktop
- Form submissions are sent to Pipedream without page refresh
- Success/error messages are displayed after submission

## License

ISC

