# Shafi Homes Arcade — Netlify Full Setup

Fully integrated site + backend (Netlify + GitHub Pages).

## 🚀 Deploy Frontend (GitHub Pages)
1. Upload all files **except the `netlify` folder** to your GitHub repo.
2. Enable GitHub Pages in Settings → Pages → Source: main branch /root.

## ⚙️ Deploy Backend (Netlify)
1. Create a Netlify account → connect your GitHub repo.
2. Ensure your repo includes `netlify.toml` and `netlify/functions/contact.js`.
3. Deploy site → Netlify automatically creates your serverless contact API.

## 🧩 API Endpoint
Your contact form sends data to:
```
https://<your-netlify-site>.netlify.app/.netlify/functions/contact
```
Update this URL in `assets/script.js`.

---
📞 **Phone:** +91 92471 38786  
✉️ **Email:** asifalikhan@lawyer.com  
🏠 **Address:** 12-2-822/7/6, Penthouse, Shafi Homes Arcade, Ayodhya Nagar Colony, Mehdipatnam, Hyderabad 500028
