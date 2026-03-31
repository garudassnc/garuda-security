# Solution Architecture

## How EmailJS Works

```
┌─────────────────────────────────────────────────────────────────┐
│                        Your Website (React)                      │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │           Contact Form Component                         │  │
│  │  ┌────────────────────────────────────────────────────┐ │  │
│  │  │ Input: Name, Email, Phone, Message                 │ │  │
│  │  │ Validation: Check required fields                  │ │  │
│  │  │ Send Button: Submits via EmailJS                  │ │  │
│  │  └────────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ (Form Data)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EmailJS Service (Cloud)                       │
│                                                                   │
│  EmailJS processes the form data and:                          │
│  • Validates email structure                                    │
│  • Uses your email template                                     │
│  • Merges template variables with form data                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ (Sends via Gmail)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Gmail (garudassnc@gmail.com)                  │
│                                                                   │
│  ✓ Email received in inbox  │  ✓ Formatted HTML                 │
│  ✓ From: user email         │  ✓ All details included           │
│  ✓ Reply-To: user email     │  ✓ Professional layout            │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

### User Interaction
```
1. User fills form
   ├─ Name
   ├─ Email
   ├─ Phone
   ├─ Organization
   ├─ Service Type
   └─ Message

2. Clicks "SEND MESSAGE"

3. Frontend Validation
   ├─ Check: Name not empty?
   ├─ Check: Email format valid?
   ├─ Check: Phone not empty?
   └─ Check: Message not empty?

4. If validation passes:
   └─ Send to EmailJS with credentials
      ├─ Public Key
      ├─ Service ID
      ├─ Template ID
      └─ Form data

5. EmailJS Response
   ├─ Success → Show green message, reset form
   └─ Error   → Show red error message

6. Email Arrives
   └─ garudassnc@gmail.com receives formatted email
```

---

## Component Integration

```
Contact.jsx
│
├─ State Management
│  ├─ formData (name, email, phone, org, service, message)
│  ├─ sent (success indicator)
│  ├─ loading (while sending)
│  └─ error (validation/submission errors)
│
├─ Validation
│  └─ validateForm() checks required fields
│
├─ Email Sending
│  ├─ Prepares emailParams object
│  ├─ Calls emailjs.send()
│  └─ Handles success/error responses
│
└─ UI Feedback
   ├─ Error message (red box)
   ├─ Success message (green box)
   ├─ Loading state (disabled inputs, "SENDING...")
   └─ Form reset on success
```

---

## Configuration Points

```
Three pieces of configuration needed:

1. PUBLIC KEY (from EmailJS Account page)
   └─ In Contact.jsx Line 8
      emailjs.init("PUBLIC_KEY")

2. SERVICE ID (from EmailJS Email Services page)
   └─ In Contact.jsx Line 52
      emailjs.send("SERVICE_ID", ...)

3. TEMPLATE ID (from EmailJS Email Templates page)
   └─ In Contact.jsx Line 53
      emailjs.send(..., "TEMPLATE_ID", ...)

Template must have variables:
  {{from_name}}
  {{from_email}}
  {{phone}}
  {{organization}}
  {{service}}
  {{message}}
  {{reply_to}}
```

---

## Email Delivery Guarantee

EmailJS provides:
- ✓ Email sent to correct recipient (garudassnc@gmail.com)
- ✓ Professional HTML formatting
- ✓ All form fields included
- ✓ Reply-To set to user's email
- ✓ Error handling if email fails
- ✓ No backend server required
- ✓ GDPR compliant
- ✓ Free tier: 200 emails/month

---

## Security Model

```
Public Frontend (NO RISK)
│
├─ Public Key stored in code (safe - only allows sending)
│
└─ User credentials never exposed
   ├─ Private key never sent to frontend
   └─ EmailJS handles Gmail authentication

Backend Not Required
│
├─ No custom server needed
│
└─ EmailJS is responsible for:
   ├─ User authentication
   ├─ Email delivery
   └─ Rate limiting
```

---

## Success Criteria

After setup, you'll know it's working when:

1. ✓ Form submits without errors
2. ✓ Button shows "SENDING..." state
3. ✓ Green success message appears
4. ✓ Form fields clear
5. ✓ Email appears in garudassnc@gmail.com inbox
6. ✓ Email is formatted nicely with all fields
7. ✓ Reply-To is set to user's email
