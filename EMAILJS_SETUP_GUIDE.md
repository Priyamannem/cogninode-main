# EmailJS Setup Guide for Contact Form

## Overview
The contact form has been integrated with EmailJS to send messages to `info@cogninodetechnologies.net`.

**Service ID:** `service_9qd24lj` ✅ (Already configured)

## What You Need to Complete

You need to add **two more credentials** to make the email integration work:

1. **Template ID** - The email template you create in EmailJS
2. **Public Key** - Your EmailJS account public key

---

## Step-by-Step Setup Instructions

### Step 1: Access EmailJS Dashboard
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Log in to your EmailJS account (or create one if you haven't already)

### Step 2: Get Your Public Key
1. In the EmailJS dashboard, click on **"Account"** in the left sidebar
2. Scroll down to find **"API Keys"** section
3. Copy your **Public Key** (it looks something like: `user_xxxxxxxxxxxxxxxxx` or just a random string)
4. Save this for later

### Step 3: Create an Email Template
1. In the EmailJS dashboard, click on **"Email Templates"** in the left sidebar
2. Click **"Create New Template"**
3. Use the following template configuration:

#### Template Name:
```
Contact Form Submission
```

#### Email Subject:
```
New Contact Form Submission from {{from_name}}
```

#### Email Body (Content):
```html
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
    <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h2 style="color: #1e3a8a; margin-bottom: 20px;">New Contact Form Submission</h2>
        
        <div style="margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #e5e7eb;">
            <h3 style="color: #374151; font-size: 16px; margin-bottom: 10px;">Contact Information</h3>
            <p style="margin: 5px 0;"><strong>Name:</strong> {{from_name}}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> {{from_email}}</p>
            <p style="margin: 5px 0;"><strong>Phone:</strong> {{phone}}</p>
            <p style="margin: 5px 0;"><strong>Company:</strong> {{organisation}}</p>
            <p style="margin: 5px 0;"><strong>Reason:</strong> {{reason}}</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h3 style="color: #374151; font-size: 16px; margin-bottom: 10px;">Message</h3>
            <p style="background-color: #f9fafb; padding: 15px; border-radius: 5px; white-space: pre-wrap;">{{message}}</p>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 12px;">
            <p>This email was sent from the CogniNode Technologies contact form</p>
            <p>Please respond to: {{from_email}}</p>
        </div>
    </div>
</div>
```

#### To Email:
```
cogninodetechnologies@gmail.com
```

#### To Name:
```
CogniNode Technologies
```

4. Click **"Save"** and note the **Template ID** (it looks like: `template_xxxxxxxxx`)

### Step 4: Verify Service Configuration
1. Go to **"Email Services"** in the left sidebar
2. Find your service with ID: `service_9qd24lj`
3. Make sure it's connected to your email provider (Gmail, Outlook, etc.)
4. Verify the status shows as "Connected"

### Step 5: Update the Code
1. Open the file: `Frontend/src/pages/ContactPage.tsx`
2. Find these lines (around line 21-23):
```typescript
const EMAILJS_SERVICE_ID = 'service_9qd24lj';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your EmailJS template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Replace with your EmailJS public key
```

3. Replace `YOUR_TEMPLATE_ID` with your actual Template ID from Step 3
4. Replace `YOUR_PUBLIC_KEY` with your actual Public Key from Step 2

**Example:**
```typescript
const EMAILJS_SERVICE_ID = 'service_9qd24lj';
const EMAILJS_TEMPLATE_ID = 'template_abc123xyz'; // Your template ID
const EMAILJS_PUBLIC_KEY = 'user_xyz789abc'; // Your public key
```

### Step 6: Test the Integration
1. Save the file
2. Open your website in a browser
3. Go to the Contact page
4. Fill out the form with test data
5. Click "Send Message"
6. Check your inbox at `info@cogninodetechnologies.net` for the email

---

## Template Variables Used

The following variables are sent from the contact form:

| Variable | Description | Example |
|----------|-------------|---------|
| `from_name` | Contact's name | John Doe |
| `from_email` | Contact's email | john@example.com |
| `phone` | Contact's phone | +91 9876543210 |
| `organisation` | Company name | ABC Corp |
| `reason` | Contact reason | Customer Query |
| `message` | Message content | I'm interested in your services... |
| `to_email` | Your email (for reference) | info@cogninodetechnologies.net |

---

## Troubleshooting

### Problem: "Failed to send message" error
**Solutions:**
- Verify your Public Key is correct
- Verify your Template ID is correct
- Check that your EmailJS service is connected and active
- Check browser console for detailed error messages

### Problem: Email not received
**Solutions:**
- Check spam/junk folder
- Verify the "To Email" in the template is correct
- Check EmailJS dashboard for delivery status
- Ensure your email service is properly connected

### Problem: Template variables not showing
**Solutions:**
- Make sure variable names match exactly (case-sensitive)
- Use double curly braces: `{{variable_name}}`
- Check that the form is sending the correct data

---

## Security Notes

⚠️ **Important:** The Public Key is safe to expose in client-side code. EmailJS is designed for this.

However, consider these best practices:
- Set up domain restrictions in EmailJS dashboard (Account → Security)
- Add your website domain (e.g., `cogninodetechnologies.net`) to allowed domains
- This prevents unauthorized use of your EmailJS service

---

## Support

If you encounter issues:
- EmailJS Documentation: [https://www.emailjs.com/docs/](https://www.emailjs.com/docs/)
- EmailJS Support: [https://www.emailjs.com/support/](https://www.emailjs.com/support/)

---

## What's Already Configured ✅

- ✅ EmailJS npm package installed
- ✅ Contact form integrated with EmailJS
- ✅ Service ID configured (`service_9qd24lj`)
- ✅ Form validation
- ✅ Loading states
- ✅ Success/Error messages
- ✅ Auto-reset form after successful submission
- ✅ Template parameters prepared

## What You Need to Do 📝

1. ⬜ Get your Public Key from EmailJS dashboard
2. ⬜ Create email template in EmailJS
3. ⬜ Update `EMAILJS_TEMPLATE_ID` in ContactPage.tsx
4. ⬜ Update `EMAILJS_PUBLIC_KEY` in ContactPage.tsx
5. ⬜ Test the contact form

---

**Good luck! Your contact form will be fully functional once you complete these steps.** 🚀
