# ⚡ FASTEST PATH: 15 Minutes to Working Email Form

## 3 Simple Actions

### ✅ ACTION 1: Get Your Credentials (5 min)

Go to **https://www.emailjs.com/**

1. Click **Sign Up** → Create account → Verify email
2. Go to **Email Services** → Add Service → Gmail → Connect your Gmail (garudassnc@gmail.com)
3. Go to **Email Templates** → Create Template:
   - **Subject:** New Consultation Request from {{from_name}}
   - **HTML:** Use template from EMAILJS_SETUP_GUIDE.md
   - Variables: from_name, from_email, phone, organization, service, message, reply_to
4. Go to **Account** → Copy your **Public Key**
5. Go to **Email Services** → Copy the **Service ID** (service_xxxxx)
6. Go to **Email Templates** → Copy the **Template ID** (template_xxxxx)

You now have 3 codes. ✅

---

### ✅ ACTION 2: Update Contact.jsx (2 min)

Open: `/src/components/Contact.jsx`

**Line 8:** Replace this
```javascript
emailjs.init("YOUR_PUBLIC_KEY_HERE");
```
With your Public Key from step 1

**Line 52:** Replace this
```javascript
const response = await emailjs.send(
  "YOUR_SERVICE_ID_HERE",
```
With your Service ID

**Line 53:** Replace this
```javascript
  "YOUR_TEMPLATE_ID_HERE",
```
With your Template ID

Save file. ✅

---

### ✅ ACTION 3: Test (2 min)

```bash
npm run dev
```

1. Open http://localhost:5173
2. Scroll to Contact section
3. Fill form: Name, Email, Phone, Message
4. Click "SEND MESSAGE"
5. Should see "SENDING..." then green "✓ MESSAGE SENT!"
6. Check garudassnc@gmail.com inbox
7. Email should be there! ✅

---

## If Something Goes Wrong

| Error | Fix |
|-------|-----|
| "Service not found" | Copy Service ID again - no spaces or quotes |
| "Template not found" | Copy Template ID again - exactly as shown |
| Email not in inbox | Check spam, verify template has {{variables}} |
| Form won't send | F12 → Console → Look for error message |

---

## That's It! 🎉

Your contact form now sends emails to garudassnc@gmail.com automatically.

For more details: Read [QUICK_START.md](./QUICK_START.md) or [EMAILJS_SETUP_GUIDE.md](./EMAILJS_SETUP_GUIDE.md)

Questions? Check [DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)
