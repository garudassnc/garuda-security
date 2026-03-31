# EmailJS Setup Guide for Garuda Security Contact Form

This guide explains how to set up EmailJS to send contact form submissions to garudassnc@gmail.com.

## Overview
EmailJS allows you to send emails directly from your frontend (React app) without needing a backend server. It's perfect for contact forms, notifications, and more.

---

## Step 1: Create an EmailJS Account

1. Go to **https://www.emailjs.com/**
2. Click **Sign Up** (top right)
3. Create a free account (you can use Google, GitHub, or email)
4. Verify your email address
5. Log in to your EmailJS dashboard

---

## Step 2: Add and Verify Your Gmail Service

### 2a. Add Gmail Service
1. From the dashboard, go to **Email Services** (left sidebar)
2. Click **Add New Service**
3. Select **Gmail** from the list
4. Click **Connect Account**
5. Follow the Gmail authentication flow (EmailJS will ask permission to send emails)
6. Your Gmail service will be created and named something like `gmail_service` (note this down)

### 2b: Enable Less Secure App Access (if needed)
- If you have 2-factor authentication enabled, follow Gmail's app-specific password flow
- EmailJS will guide you through this

---

## Step 3: Create an Email Template

1. Go to **Email Templates** in the sidebar
2. Click **Create New Template**
3. Use the following template configuration:

### Template Settings:
- **Template Name:** `contact_form` (or any name - note this down)
- **Service:** Select your Gmail service created above

### Template Content:

In the **To Email** field:
```
garudassnc@gmail.com
```

In the **Subject** field:
```
New Consultation Request from {{from_name}}
```

In the **HTML Content** field, paste:
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
        .container { max-width: 600px; margin: 20px auto; background: white; padding: 30px; border-radius: 8px; }
        .header { color: #D4AF37; border-bottom: 2px solid #D4AF37; padding-bottom: 15px; margin-bottom: 20px; }
        .section { margin: 15px 0; }
        .label { font-weight: bold; color: #333; margin-bottom: 5px; }
        .value { color: #666; padding: 10px; background: #f9f9f9; border-left: 3px solid #D4AF37; }
        .message-box { background: #f0f0f0; padding: 15px; border-radius: 5px; margin-top: 20px; }
        .footer { margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; font-size: 12px; color: #999; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>New Consultation Request</h2>
            <p>Garuda Security Services and Consultancy</p>
        </div>
        
        <div class="section">
            <div class="label">Name:</div>
            <div class="value">{{from_name}}</div>
        </div>
        
        <div class="section">
            <div class="label">Email:</div>
            <div class="value"><a href="mailto:{{from_email}}">{{from_email}}</a></div>
        </div>
        
        <div class="section">
            <div class="label">Phone:</div>
            <div class="value"><a href="tel:{{phone}}">{{phone}}</a></div>
        </div>
        
        <div class="section">
            <div class="label">Organization:</div>
            <div class="value">{{organization}}</div>
        </div>
        
        <div class="section">
            <div class="label">Service Type:</div>
            <div class="value">{{service}}</div>
        </div>
        
        <div class="section">
            <div class="label">Message:</div>
            <div class="message-box">{{message}}</div>
        </div>
        
        <div class="footer">
            <p>Reply to: {{reply_to}}</p>
            <p>This email was sent from the Garuda Security website contact form.</p>
        </div>
    </div>
</body>
</html>
```

4. Click **Create Template**

---

## Step 4: Get Your Credentials

1. **Find your Public Key:**
   - Go to **Account** (top right menu)
   - Find your **Public Key** (it looks like `xxxxxxxxxxxxxxxxxxxx`)
   - Copy it

2. **Find your Service ID:**
   - Go to **Email Services**
   - Your Gmail service will be listed - note the Service ID (e.g., `service_xxxxxxx`)

3. **Find your Template ID:**
   - Go to **Email Templates**
   - Your contact_form template will be listed - note the Template ID (e.g., `template_xxxxxxx`)

---

## Step 5: Update Your React Code

In your `Contact.jsx` file, replace the placeholders with your actual credentials:

```javascript
// Line 7 - Replace YOUR_PUBLIC_KEY_HERE
emailjs.init("YOUR_PUBLIC_KEY_HERE");

// Lines 52-54 - Replace YOUR_SERVICE_ID_HERE and YOUR_TEMPLATE_ID_HERE
const response = await emailjs.send(
  "YOUR_SERVICE_ID_HERE",    // Your Gmail service ID
  "YOUR_TEMPLATE_ID_HERE",   // Your contact_form template ID
  emailParams
);
```

### Example:
```javascript
emailjs.init("k2j3h4k2j3h4l5m6n7o8p9q0r1s2t3u4");

// ... later in the code ...
const response = await emailjs.send(
  "service_a1b2c3d4e5f6g7h8",
  "template_x9y8z7w6v5u4t3s2",
  emailParams
);
```

---

## Step 6: Test Your Form

1. Save your changes
2. Run your development server: `npm run dev`
3. Fill out the contact form with test data
4. Click "SEND MESSAGE"
5. Check your Gmail inbox (garudassnc@gmail.com) for the email

---

## Important Security Notes

1. **Public Key Only:** The Public Key used in your React code is safe to expose. It only allows sending emails through your specific EmailJS service.

2. **Gmail Security:** 
   - Make sure to allow EmailJS permission to send from your Gmail account
   - You may need to approve it in your Gmail settings

3. **Rate Limiting:** EmailJS free plan allows 200 emails/month. Upgrade if needed.

4. **Keep Credentials Safe in Production:**
   - For production, consider storing credentials in environment variables
   - Add a `.env.local` file and reference it in your code:
   ```javascript
   emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
   ```

---

## Troubleshooting

**Issue: "Service ID not found"**
- Make sure your Gmail service is created and you've copied the correct Service ID

**Issue: "Template ID not found"**
- Make sure your email template exists and you've copied the correct Template ID

**Issue: Email not received**
- Check your spam/trash folder in Gmail
- Verify EmailJS has permission to send from your Gmail account
- Test sending from the EmailJS dashboard's test feature

**Issue: Form shows "Failed to send message"**
- Check browser console (F12) for error messages
- Verify all three IDs are correct (Public Key, Service ID, Template ID)
- Make sure your email template variables match (marked with `{{variable_name}}`)

---

## Summary of What You've Done

✅ Installed EmailJS npm package
✅ Created EmailJS account and Gmail service
✅ Created email template with proper formatting
✅ Obtained credentials (Public Key, Service ID, Template ID)
✅ Updated Contact.jsx with real email sending logic
✅ Added form validation and error handling
✅ Added loading and success states

Now when users submit the form, their message will be delivered directly to garudassnc@gmail.com!
