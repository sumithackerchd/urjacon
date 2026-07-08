import nodemailer from 'nodemailer';

// WhatsApp notification helper
export interface WhatsAppPayload {
  to: string;
  customerName: string;
  messageType: 'new_lead' | 'status_change';
  leadId?: string;
  newStatus?: string;
}

export async function sendWhatsAppNotification(payload: WhatsAppPayload): Promise<boolean> {
  const { to, customerName, messageType, leadId, newStatus } = payload;
  
  // Format Indian phone number for WhatsApp API (usually requires country code)
  const cleanTo = to.trim().replace(/\s+/g, '').replace(/^\+/, '');
  const formattedTo = cleanTo.startsWith('91') ? `whatsapp:+${cleanTo}` : `whatsapp:+91${cleanTo}`;

  // Build the message copy as requested
  let messageBody = '';
  if (messageType === 'new_lead') {
    messageBody = `Thank you ${customerName} ji. Your Solar Request ID ${leadId || 'UPSOLAR001'} received.`;
  } else if (messageType === 'status_change') {
    messageBody = `Dear ${customerName} ji, your Solar Installation status changed to ${newStatus || 'Survey Completed'}.`;
  }

  console.log('\n================================================================');
  console.log('📱 [WHATSAPP OUTBOX] Simulating Outbound Mobile Notification');
  console.log(`To: ${to}`);
  console.log(`Message: "${messageBody}"`);
  console.log('================================================================\n');

  // Real Twilio / WhatsApp Cloud API Integrations (Configurable via Environment)
  const provider = process.env.WHATSAPP_PROVIDER || 'log_only';
  
  if (provider === 'twilio') {
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886'; // default Twilio sandbox

    if (accountSid && authToken) {
      try {
        // Dynamically import twilio to avoid crash if SDK not present
        const twilio = (await import('twilio' as any)).default;
        const client = twilio(accountSid, authToken);
        await client.messages.create({
          from: fromNumber,
          to: formattedTo,
          body: messageBody
        });
        console.log(`✅ [WHATSAPP SUCCESS] Twilio delivered message to ${to}`);
        return true;
      } catch (err) {
        console.error('❌ [WHATSAPP ERROR] Twilio send failed:', err);
      }
    } else {
      console.warn('⚠️ [WHATSAPP WARNING] Twilio enabled but TWILIO_ACCOUNT_SID or TWILIO_AUTH_TOKEN missing.');
    }
  } else if (provider === 'cloud_api') {
    const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const apiToken = process.env.WHATSAPP_API_TOKEN;

    if (phoneId && apiToken) {
      try {
        const url = `https://graph.facebook.com/v18.0/${phoneId}/messages`;
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: cleanTo.startsWith('91') ? cleanTo : `91${cleanTo}`,
            type: 'text',
            text: { body: messageBody }
          })
        });
        if (res.ok) {
          console.log(`✅ [WHATSAPP SUCCESS] Meta Cloud API delivered message to ${to}`);
          return true;
        } else {
          const errData = await res.json();
          console.error('❌ [WHATSAPP ERROR] Meta API failed:', errData);
        }
      } catch (err) {
        console.error('❌ [WHATSAPP ERROR] Meta API error:', err);
      }
    } else {
      console.warn('⚠️ [WHATSAPP WARNING] Cloud API enabled but credentials missing.');
    }
  }

  return true; // Return true as simulation logged successfully
}

// Email Notifications
export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export async function sendEmailNotification(payload: EmailPayload): Promise<boolean> {
  const { to, subject, html, text } = payload;
  
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromEmail = process.env.SMTP_FROM_EMAIL || 'notifications@urjacon-solar.com';

  console.log('\n================================================================');
  console.log('📧 [EMAIL OUTBOX] Simulating Outbound CRM Email Notification');
  console.log(`To: ${to}`);
  console.log(`Subject: "${subject}"`);
  console.log('--- Email Text Content ---');
  console.log(text);
  console.log('================================================================\n');

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });

      await transporter.sendMail({
        from: `"Urjacon Solar ERP" <${fromEmail}>`,
        to,
        subject,
        text,
        html
      });

      console.log(`✅ [EMAIL SUCCESS] SMTP message delivered successfully to ${to}`);
      return true;
    } catch (err) {
      console.error('❌ [EMAIL ERROR] SMTP relay failed:', err);
    }
  } else {
    console.log('ℹ️ [EMAIL INFO] SMTP credentials not set in .env.example. Email was logged in sandbox mode.');
  }

  return true;
}

// High-level wrapper: Customer application confirmation
export async function sendCustomerConfirmationEmail(lead: any): Promise<boolean> {
  const email = lead.email || 'no-email@urjacon-solar.com';
  if (email === 'no-email@urjacon-solar.com') return false;

  const subject = `Solar Application Registered: ${lead.applicationId} - Urjacon Solar`;
  
  const text = `Dear ${lead.name},\n\n` +
    `Congratulations! Your solar plant installation application has been registered successfully with Urjacon Solar.\n\n` +
    `Solar Request ID: ${lead.applicationId}\n` +
    `System Capacity: ${lead.plantCapacityKw} kW\n` +
    `Assigned District Division: ${lead.district}\n` +
    `Estimated Total Project Cost: ₹${lead.paymentTotalCost || (lead.plantCapacityKw * 55000)}\n\n` +
    `Next Steps:\n` +
    `1. Log in to your Customer Portal at ${process.env.APP_URL || 'https://urjacon-solar.com'}/customer using your mobile number + OTP.\n` +
    `2. Upload your Aadhaar Card and Electric Bill under the "Document Upload" tab so our verification desk can approve your application.\n` +
    `3. A certified solar surveyor will visit your premises shortly.\n\n` +
    `Thank you for taking a step towards clean, sustainable energy!\n\n` +
    `Best Regards,\n` +
    `Urjacon Solar Team`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; color: #1e293b;">
      <h2 style="color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 8px;">Urjacon Solar CRM</h2>
      <p>Dear <strong>${lead.name}</strong>,</p>
      <p>Congratulations! Your solar plant application has been successfully received and logged into our ERP system.</p>
      
      <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 18px 0;">
        <table style="width: 100%; font-size: 14px;">
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">Solar Application ID:</td>
            <td style="color: #ea580c; font-weight: bold;">${lead.applicationId}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">System Size:</td>
            <td>${lead.plantCapacityKw} kW</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">District Division:</td>
            <td>${lead.district}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">Estimated Cost:</td>
            <td>₹${lead.paymentTotalCost || (lead.plantCapacityKw * 55000)}</td>
          </tr>
        </table>
      </div>

      <h3 style="color: #475569;">Next Steps for Verification</h3>
      <ol style="line-height: 1.6; font-size: 14px;">
        <li>Log in to your <strong>Customer Portal</strong> using your registered phone number (<strong>+91 ${lead.phone}</strong>) and simulated OTP.</li>
        <li>Upload your <strong>Aadhaar Card</strong> and <strong>Electricity Bill</strong>.</li>
        <li>Our field surveyors will coordinate a technical site feasibility study.</li>
      </ol>

      <p style="font-size: 14.5px; margin-top: 24px;">Thank you for partnering with Urjacon Solar for a greener tomorrow!</p>
      <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
      <p style="font-size: 12px; color: #64748b; text-align: center;">This is an automated system notification from Urjacon Solar ERP. Please do not reply directly to this email.</p>
    </div>
  `;

  return sendEmailNotification({ to: email, subject, text, html });
}

// High-level wrapper: Admin Alert for new lead submission
export async function sendAdminNewLeadEmail(lead: any, adminEmails: string[]): Promise<boolean> {
  if (adminEmails.length === 0) return false;

  const subject = `🚨 NEW SOLAR LEAD: ${lead.name} (${lead.district} - ${lead.plantCapacityKw} kW)`;
  
  const text = `Solar ERP Alert: A new solar installation request has been received!\n\n` +
    `Lead ID: ${lead.applicationId}\n` +
    `Customer Name: ${lead.name}\n` +
    `Phone: ${lead.phone}\n` +
    `District: ${lead.district}\n` +
    `Requested Plant Capacity: ${lead.plantCapacityKw} kW\n` +
    `Monthly Power Bill: ₹${lead.monthlyBill}\n` +
    `Address: ${lead.address || 'Not Provided'}\n\n` +
    `Please log in to the Urjacon Staff Console to assign an authorized Vendor and Installer for this project file.\n\n` +
    `Urjacon ERP Backend Alert.`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #cbd5e1; border-radius: 12px; color: #0f172a;">
      <h2 style="color: #dc2626; border-bottom: 2px solid #dc2626; padding-bottom: 8px; margin-top: 0;">🚨 New Lead Notification Alert</h2>
      <p>An online solar prospect lead has just been recorded in MongoDB:</p>
      
      <table style="width: 100%; border-collapse: collapse; margin: 15px 0; font-size: 14px;">
        <tr style="background-color: #f1f5f9;">
          <th style="text-align: left; padding: 8px; border: 1px solid #e2e8f0;">Field</th>
          <th style="text-align: left; padding: 8px; border: 1px solid #e2e8f0;">Detail</th>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Application ID</td>
          <td style="padding: 8px; border: 1px solid #e2e8f0; color: #ea580c; font-weight: bold;">${lead.applicationId}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Customer Name</td>
          <td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.name}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Mobile Phone</td>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-family: monospace;">+91 ${lead.phone}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">District / Region</td>
          <td style="padding: 8px; border: 1px solid #e2e8f0;">${lead.district}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Capacity Requested</td>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">${lead.plantCapacityKw} kW</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #e2e8f0; font-weight: bold;">Monthly Bill</td>
          <td style="padding: 8px; border: 1px solid #e2e8f0;">₹${lead.monthlyBill}</td>
        </tr>
      </table>

      <p style="font-size: 14px;">Kindly access your Admin Panel dashboard to perform document validation and installer dispatch routing.</p>
      <a href="${process.env.APP_URL || 'https://urjacon-solar.com'}/admin" style="display: inline-block; background-color: #0284c7; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 13px; margin-top: 10px;">Open Staff CRM</a>
    </div>
  `;

  // Send to all administrators
  for (const email of adminEmails) {
    await sendEmailNotification({ to: email, subject, text, html });
  }
  return true;
}

// High-level wrapper: Installer Job assigned
export async function sendInstallerJobAssignedEmail(lead: any, installerEmail: string): Promise<boolean> {
  const subject = `🛠️ NEW INSTALLATION ASSIGNED: ${lead.applicationId}`;
  
  const text = `Hello Installer,\n\n` +
    `A new solar panel site survey & installation work has been assigned to your division.\n\n` +
    `Customer Name: ${lead.name}\n` +
    `Phone: ${lead.phone}\n` +
    `Installation/Survey Site: ${lead.address}, ${lead.district}\n` +
    `Capacity: ${lead.plantCapacityKw} kW\n` +
    `Target Installation Date: ${lead.installationDate || 'Please Schedule'}\n\n` +
    `Please coordinate a technical survey visit, verify rooftop feasibility, and upload Before/After project proofs in your Installer panel.\n\n` +
    `Urjacon Solar Team`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #cbd5e1; border-radius: 12px; color: #0f172a;">
      <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 8px; margin-top: 0;">🛠️ Installer Dispatch Assignment</h2>
      <p>Hello Installer,</p>
      <p>The following technical solar installation work file has been assigned to your profile:</p>
      
      <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; border: 1px solid #bbf7d0; margin: 18px 0;">
        <table style="width: 100%; font-size: 14px;">
          <tr>
            <td style="font-weight: bold; width: 40%; padding: 4px 0;">Application ID:</td>
            <td style="color: #2563eb; font-weight: bold;">${lead.applicationId}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">Customer Name:</td>
            <td>${lead.name}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">Contact Phone:</td>
            <td style="font-family: monospace;">+91 ${lead.phone}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">Site Address:</td>
            <td>${lead.address || 'UP Site'}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">Plant Size:</td>
            <td style="font-weight: bold;">${lead.plantCapacityKw} kW</td>
          </tr>
          <tr>
            <td style="font-weight: bold; padding: 4px 0;">Target Install Date:</td>
            <td style="color: #ea580c; font-weight: bold;">${lead.installationDate || 'To Be Scheduled'}</td>
          </tr>
        </table>
      </div>

      <p style="font-size: 14px;">Kindly review the rooftop area, document the feasibility checklist, and upload the Before Installation and Meter proof photos via the Urjacon Field App.</p>
      <a href="${process.env.APP_URL || 'https://urjacon-solar.com'}/installer" style="display: inline-block; background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 13px; margin-top: 10px;">Open Installer Console</a>
    </div>
  `;

  return sendEmailNotification({ to: installerEmail, subject, text, html });
}
