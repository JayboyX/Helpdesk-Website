# Helpdesk Trial Onboarding Flow

## Phase 1: Trial Signup Form

**Page:** `intermediateds.co.za/free-trial`

### Form Fields

```
First Name: [Justice]
Last Name: [Langene]
Business Email: [support@witaxipay.co.za]
Company Name: [Witaxipay]
Country: [South Africa]
Organization Size: [10-50 employees]
Phone: [+27 12 345 6789]

[ ] By supplying my contact information, I accept the Intermediate Data Systems Terms of Service and Privacy Notice.

[TRY HELP DESK FREE FOR 14 DAYS]
```

## Phase 2: Automatic Domain Provisioning

### System Actions

1. **Create Tenant Record**

   - Generate company slug: `Witaxipay`
   - Assign subdomain: `witaxipay.intermediateds.co.za`
   - Create tenant ID in `tenants` table
2. **Domain Configuration**

   - Add to `tenant_domains` table
   - Mark status as `active`
   - Auto-verify SSL via Vercel wildcard
3. **Create Admin Account**

   - Generate temporary admin credentials
   - Set up default branding and settings

## Phase 3: Welcome Email & Activation

### Email Content

**Subject:** Activate Your Helpdesk Trial - Witaxipay

**Body:**

```
Hello Justice,
support@witaxipay.co.za

Welcome to Intermediate Data Systems Helpdesk!

Your helpdesk is ready at: https://witaxipay.intermediateds.co.za

To activate your admin account, please complete your profile:

[ACTIVATE YOUR ACCOUNT] button

Best regards,
The IDS Team
```

## Phase 4: Account Activation Page

**URL:** `intermediateds.co.za/activate?token=xyz123`

### Page Layout

```
Hello Justice,
support@witaxipay.co.za

[Activate with Google] button

OR

First name: [Justice] (pre-filled)
Last name: [Langene] (pre-filled)
Enter password: [••••••••]
Confirm password: [••••••••]
Language: [English] dropdown
Time Zone: [(GMT+02:00) Harare, Pretoria] dropdown

[ ] By clicking 'Activate', I accept the Intermediate Data Systems Terms of Service and Privacy Notice

[ACTIVATE YOUR ACCOUNT] button
```

## Phase 5: Helpdesk Welcome Experience

### Post-Activation Flow

1. **Auto-login** to helpdesk dashboard
2. **Welcome Tour** - guided setup for:

   - Brand customization (logo, colors)
   - Agent invitation
   - Channel setup (WhatsApp, Email)
   - Support hour configuration
3. **Default Setup**

   - Pre-configured ticket categories
   - Basic automation rules
   - Sample response templates

## Phase 6: Trial Management

### Trial Period: 14 Days

- Countdown timer in admin dashboard
- Usage analytics visible
- Upgrade prompts starting day 10
- Automatic suspension after day 14 (configurable)

## System Integration Points

### Database Tables Used

- `tenants` - Company information and settings
- `tenant_domains` - Subdomain mapping
- `admins` - Admin user account
- `agents` - Future agent accounts

### Automated Processes

1. **Domain Routing** - Wildcard DNS to Vercel
2. **Tenant Isolation** - JWT with tenant_id claims
3. **Email Service** - Transactional emails via SMTP/Gmail
4. **SSL Management** - Automatic via Vercel

## Success Metrics

- **Signup to Activation**: < 5 minutes
- **Domain Provisioning**: Instant
- **Email Delivery**: < 30 seconds
- **Activation Rate**: > 70% of signups

## Error Handling

- **Duplicate Company**: Suggest alternative slug
- **Email Delivery Failure**: Retry mechanism
- **Activation Token Expiry**: Resend option
- **Domain Conflict**: Auto-increment slug

This flow ensures a seamless transition from trial signup to active helpdesk usage within minutes, with minimal manual intervention required.
