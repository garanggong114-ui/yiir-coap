# YIIR COAP — Your Idea In Reality

College of Applied Philosophy. Business web first: we turn young people's ideas into real businesses.
Three arms: Research Centre (central), Assurance Bank, College training arm.

## Run on Windows (copy one step at a time)
1. Unzip, open the `yiir-coap` folder in VS Code.
2. Terminal inside that folder:
```
npm.cmd install
npm.cmd run dev
```
3. Open http://localhost:3000  (admin: http://localhost:3000/admin — hidden, no public link)
4. Production test:
```
npm.cmd run build
npm.cmd run start
```

## Data
This version stores ideas, discussion and bank accounts in the browser (localStorage) on the device used.
Next stage: connect Supabase using `supabase-schema.sql` for shared live records and a real admin login.

## Money safety
No real money moves on the website. Assurance money is received/returned through the office with a receipt.
Interest rate and term are agreed at the office and typed in — the site promises no rate.

## Deploy later (when Garang approves)
1. Create empty GitHub repo `yiir-coap`, push this folder (never commit node_modules/.next/.env).
2. Netlify: Add new site → Import from GitHub → build `npm run build`, publish `.next`.
3. Verify live pages before sharing the link. (Netlify deploys were paused Dec 2026 — check credits first.)
