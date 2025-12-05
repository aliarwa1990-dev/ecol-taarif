Ecol-Taarif Static Site (Glass Modern) - Deploy on GitHub Pages or Vercel
------------------------------------------------------------------------

What's included:
- index.html
- registration.html   (sends via EmailJS + saves locally)
- appointment.html    (sends via EmailJS + saves locally)
- admin.html          (simple dashboard reading localStorage)
- styles.css (modern glass style)
- i18n.js (FR/AR toggle + auto-detect)

Email setup (EmailJS):
1. Create an account at https://www.emailjs.com/
2. Create a service (e.g., gmail) and note SERVICE_ID.
3. Create an email template and note TEMPLATE_ID.
4. In registration.html and appointment.html replace:
   - YOUR_EMAILJS_USER_ID
   - YOUR_SERVICE_ID
   - YOUR_TEMPLATE_ID
5. Test the form and you'll receive emails when users submit.

Deploy (GitHub Pages):
1. Create a new GitHub repository (name: ecol-taarif).
2. Upload all files (Add file -> Upload files) and commit.
3. Go to Settings -> Pages -> Build and deployment -> Deploy from a branch.
   Choose branch 'main' and folder '/ (root)' then Save.
4. The site will be published at https://<your-username>.github.io/ecol-taarif/

Deploy (Vercel):
1. Create a GitHub repo and push files.
2. In Vercel, Import Project -> Select GitHub repo -> Deploy.
3. Vercel will detect static site and publish.

Notes:
- Admin dashboard uses localStorage. For production, consider a real backend (Firebase, Supabase).
- Replace Google Maps iframe with your embed link.
