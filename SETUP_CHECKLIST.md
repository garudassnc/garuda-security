# SETUP CHECKLIST - Print This Page

Keep this handy while setting up EmailJS!

---

## PHASE 1: EmailJS Account Setup

### EmailJS Website (https://www.emailjs.com/)

- [ ] Click "Sign Up"
- [ ] Create account (use email or Google)
- [ ] Verify your email address
- [ ] Log in to dashboard

**Duration: 2 minutes**

---

## PHASE 2: Connect Gmail Service

### Email Services Section

- [ ] Click "Email Services" (left sidebar)
- [ ] Click "Add New Service"
- [ ] Select "Gmail"
- [ ] Click "Connect Account"
- [ ] Sign into garudassnc@gmail.com (might request permissions)
- [ ] Approve EmailJS access to send emails
- [ ] Service added successfully ✓

**Duration: 2 minutes**
**Note your Service ID:** ________________________

---

## PHASE 3: Create Email Template

### Email Templates Section

#### Template Setup
- [ ] Click "Email Templates"
- [ ] Click "Create New Template"
- [ ] Name it "contact_form"
- [ ] Select your Gmail service
- [ ] Click "Create"

#### Email Settings
- [ ] **To Email:** garudassnc@gmail.com
- [ ] **Subject:** New Consultation Request from {{from_name}}
- [ ] **Content:** Paste from EMAILJS_SETUP_GUIDE.md

#### Required Variables in Template
These MUST be in your template (wrap in {{}}):
- [ ] {{from_name}}
- [ ] {{from_email}}
- [ ] {{phone}}
- [ ] {{organization}}
- [ ] {{service}}
- [ ] {{message}}
- [ ] {{reply_to}}

#### Save Template
- [ ] Click "Save"
- [ ] Template created ✓

**Duration: 3 minutes**
**Note your Template ID:** ________________________

---

## PHASE 4: Get Your Credentials

### Public Key

- [ ] Click "Account" (top right)
- [ ] Find "Public Key" section
- [ ] Copy your Public Key

**Your Public Key:**
```
________________________________
```

### Service ID

- [ ] Click "Email Services"
- [ ] Find your Gmail service
- [ ] Copy the Service ID (looks like service_xxxxx)

**Your Service ID:**
```
________________________________
```

### Template ID

- [ ] Click "Email Templates"
- [ ] Find your contact_form template
- [ ] Copy the Template ID (looks like template_xxxxx)

**Your Template ID:**
```
________________________________
```

**Duration: 2 minutes**

---

## PHASE 5: Update Code

### Open Contact.jsx File

File location: `src/components/Contact.jsx`

#### Line 8: Add Public Key
Change this:
```javascript
emailjs.init("YOUR_PUBLIC_KEY_HERE");
```
To this:
```javascript
emailjs.init("________________");
```
Paste your Public Key where indicated
- [ ] Public Key pasted
- [ ] File saved

#### Line 52: Add Service ID
Change this:
```javascript
  "YOUR_SERVICE_ID_HERE",
```
To this:
```javascript
  "________________",
```
Paste your Service ID where indicated
- [ ] Service ID pasted

#### Line 54: Add Template ID
Change this:
```javascript
  "YOUR_TEMPLATE_ID_HERE",
```
To this:
```javascript
  "________________",
```
Paste your Template ID where indicated
- [ ] Template ID pasted
- [ ] File saved

**Duration: 2 minutes**

---

## PHASE 6: Test Your Setup

### Start Development Server
```bash
cd c:\Users\91991\OneDrive\Desktop\garuda
npm run dev
```

### Test Form
- [ ] Open browser at http://localhost:5173
- [ ] Scroll to "Contact" section
- [ ] Fill form with test data:
  - Name: John Test
  - Email: test@example.com
  - Phone: +91 9876543210
  - Message: This is a test
- [ ] Click "SEND MESSAGE"
- [ ] Button shows "SENDING..." ✓
- [ ] Green success message appears ✓
- [ ] Form clears automatically ✓

### Check Email
- [ ] Open garudassnc@gmail.com
- [ ] Check inbox for the email
- [ ] Email is formatted nicely ✓
- [ ] All fields are present ✓
- [ ] You can click "Reply" to contact sender ✓

**Duration: 2 minutes**

---

## TROUBLESHOOTING QUICK FIX

### "Service not found" or "Template not found"

1. **Check spelling:** Copy IDs exactly (including "service_" or "template_" prefix)
2. **No spaces:** Make sure there are no leading/trailing spaces
3. **Quotes:** Make sure ID is inside quotes like "service_xxxxx"
4. **Restart dev server:** Stop with Ctrl+C, run `npm run dev` again

### Email not received

1. **Check spam folder** in garudassnc@gmail.com
2. **Verify EmailJS permissions:** Gmail allow EmailJS in settings
3. **Check template variables:** All {{variables}} must be spelled exactly
4. **Look at console:** F12 → Console tab → any error messages?

### Form won't send

1. **Check all 3 IDs** are in Contact.jsx correctly
2. **Check browser console:** F12 → Console tab → red error?
3. **Restart dev server:** Ctrl+C, then `npm run dev`
4. **Clear browser cache:** Ctrl+Shift+Del

---

## COMPLETION CHECKLIST

All steps to send first email:

### Setup (One-time)
- [ ] EmailJS account created
- [ ] Gmail service connected
- [ ] Email template created
- [ ] Public Key copied to Contact.jsx
- [ ] Service ID copied to Contact.jsx
- [ ] Template ID copied to Contact.jsx

### Testing (Verify working)
- [ ] Dev server running (`npm run dev`)
- [ ] Form loads without errors
- [ ] Form validation works (try empty)
- [ ] Form submits successfully
- [ ] Email received at garudassnc@gmail.com
- [ ] Email is properly formatted

### Final Status
- [ ] **ALL DONE!** Contact form is sending emails! 🎉

---

## IMPORTANT NOTES

⚠️ **KEEP CREDENTIALS SAFE**
- Never share your Public Key
- Never commit to GitHub
- Use .env.local for projects with git

📧 **EMAIL LIMITS (Free Plan)**
- 200 emails per month
- Resets every month
- Upgrade available if needed

⏱️ **TIMING**
- Total setup: ~15 minutes
- No coding involved (copy/paste only)
- No backend needed
- Instant testing

---

## REFERENCE DOCUMENTS

If you need more help:

| Document | When to Read |
|----------|-------------|
| START_HERE.md | Quick overview |
| QUICK_START.md | Key reference |
| EMAILJS_SETUP_GUIDE.md | Detailed steps |
| IMPLEMENTATION_DETAILS.md | Code changes |
| ARCHITECTURE.md | How it works |
| DOCUMENTATION_INDEX.md | Full navigation |

---

## DONE! ✅

When you complete all checkboxes above, your contact form will send emails to garudassnc@gmail.com automatically!

**Questions?** Check the documentation files in your project root.

**Ready?** Start with START_HERE.md or QUICK_START.md
