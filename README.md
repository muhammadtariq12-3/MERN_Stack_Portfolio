# MERN Portfolio

## Chalane ka tareeqa
1. MongoDB chalayein (local ya Atlas) aur `server/.env` mein `MONGO_URI` aur `ADMIN_KEY` set karein.
2. `npm run install:all`
3. `npm run dev`  ->  http://localhost:5173
4. Apni maloomat `client/src/data/content.js` mein badlein (naam, bio, skills, projects, links).
5. Photo, resume aur certificates: http://localhost:5173/admin par ADMIN_KEY se login karke upload karein.

## Email and SMS notifications
Client jab Contact form bhare to email aur SMS notification bheji jati hain (aur message MongoDB mein bhi save hota hai). Dono channels ka delivery status form par dikhaya jata hai.
1. Gmail mein 2-Step Verification on karein.
2. Google Account > Security > App passwords se 16-digit password banayein.
3. `server/.env` mein `SMTP_USER` (aap ka Gmail), `SMTP_PASS` (Gmail App Password), aur jis inbox mein notifications chahiye woh `MAIL_TO` set karein. `MAIL_TO` omit karne par email `SMTP_USER` par bheji jayegi.
4. Twilio account se Account SID, Auth Token aur SMS-enabled sender number lein. `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`, aur `TWILIO_TO_NUMBER` ko `server/.env` mein set karein. Phone numbers E.164 format mein hon, jaise `+15551234567`. Twilio trial account mein recipient number pehle verify karna hota hai.
5. `.env` badalne ke baad server restart karein. `/admin` par **Send test email** aur **Send test SMS** buttons se channels ko alag-alag test karein. Email mein "Reply" dabane se jawab seedha client ko jata hai.

## Production
`npm run build` phir `npm start` (Express hi React build serve karta hai, port 5000).

## Structure
```
mern-portfolio/
├── package.json            (dev/build/start scripts)
├── server/
│   ├── index.js            (Express + MongoDB + static serve)
│   ├── .env                (MONGO_URI, PORT, ADMIN_KEY)
│   ├── models/index.js     (Profile, Certificate, Message)
│   ├── utils/mail.js       (email notification)
│   ├── routes/api.js       (saari API routes + uploads)
│   └── uploads/            (photo, resume, certificates)
└── client/
    ├── index.html, vite.config.js
    └── src/
        ├── main.jsx, App.jsx, api.js, index.css
        ├── data/content.js (aap ki maloomat)
        ├── components/     (Navbar, Footer, DndToggle, Hero, Marquee, Cards, PageHead)
        └── pages/          (Home, About, Projects, Certificates, Resume, Contact, Admin)
```

## Email ya SMS kaam nahi kar raha? (checklist)
1. `server/.env` mein `SMTP_PASS` ki jagah Gmail ka **16-digit App Password** likhein (normal password nahi).
   Google Account > Security > 2-Step Verification on karein > App passwords.
2. `SMTP_USER` mein apna Gmail likhein. `MAIL_TO` optional hai; agar set karein to us par email jayegi, warna `SMTP_USER` par.
3. Server restart karein. Console mein "Email ready" likha aana chahiye; warna wahan wajah likhi hogi.
4. Twilio Account SID, Auth Token, SMS-enabled sender aur recipient phone number verify karein. Number E.164 format mein ho; trial account mein recipient verified hona chahiye.
5. `/admin` page par login karke **Send test email** aur **Send test SMS** alag-alag chalayein; startup log SMS configuration ki missing cheezein batata hai.
6. Agar email connect na ho to `.env` mein `SMTP_PORT=587` karke dekhein.
Message MongoDB mein save hota hai aur `/admin` par nazar aata hai, bhale hi kisi notification channel mein masla ho.

## Design & features
- Dark theme with glow and grain, light mode (menu > "Switch to light mode") and the moon button for black & white mode.
- Bento layout, services, timeline, tech marquee, scroll animations and animated counters.
- Projects and certificates sliders; each project has a case-study page with code tabs, a live demo
  (desktop / tablet / mobile preview) and a backup source-code download.
- Backup links: footer has email (with copy), WhatsApp, call and LinkedIn; the contact form shows email / WhatsApp
  fallbacks if the server is unreachable; CV is available as a direct PDF download.
- Loading circles on images and pages, back button, scroll restore, 404 page.
- Edit your details in `client/src/data/content.js`.


## Projects (how they are added)
Every project lives in `client/src/data/content.js` (first = Zarkhaiz Pakistan):
- `preview` picture, `desc`, `tags`, code files (`files.html / css / js`), live demo, `source` backup zip.
- Static projects: put the folder in `client/public/demos/<name>/`.
- **Zarkhaiz Pakistan (full MERN)**: the whole source is in `projects/zarkhaiz/`.
  - Code box: real files copied to `client/public/demos/zarkhaiz/code/`.
  - Live demo: run `npm run demo:zarkhaiz` once (needs internet). It builds the Zarkhaiz client into
    `client/public/demos/zarkhaiz/app/`. For real data, deploy the Zarkhaiz server and run
    `ZARKHAIZ_API_URL=https://your-api.example.com npm run demo:zarkhaiz`.
  - Or deploy it and paste the link in `liveUrl` (content.js). `liveUrl` always wins.
  - Replace `client/public/previews/zarkhaiz.jpg` with a real screenshot of the app any time.
  - Source backup zip: `client/public/downloads/zarkhaiz-source.zip` (no uploads, no secrets).

## Email
- Contact form saves the message in MongoDB, emails you the client's name, email and message (HTML + plain text,
  inbox shows "Client Name (via Portfolio)", Reply goes to the client) and sends the client a confirmation copy.
- Set `SMTP_USER`, `SMTP_PASS` (Gmail App Password) and optional `SITE_URL` in `server/.env`.
- Email icons open Gmail compose on a computer and the mail app on a phone.

## Zarkhaiz live demo (full MERN project)
The full source is in `projects/zarkhaiz/` and the code box on its project page shows the real files.
To run the real app inside the portfolio's Live demo section (needs internet once):
1. `npm run demo:zarkhaiz`  (installs, builds the client and copies it to `client/public/demos/zarkhaiz/app/`)
2. Optional backend for the demo: `ZARKHAIZ_API_URL=https://your-backend.example npm run demo:zarkhaiz`
3. Or deploy it (Vercel/Netlify + Render/Railway) and put the link in `liveUrl` in `client/src/data/content.js`.
Until then the page shows backup options (source zip, design picture, copy link).
The source zip never contains `.env` files or seller uploads.

## Email
Contact form: you get a designed email with the client's name, email and message (sender shows the client's name, Reply goes to the client); the client gets a confirmation with a copy. The email icon opens Gmail compose on a computer and your mail app on a phone.
