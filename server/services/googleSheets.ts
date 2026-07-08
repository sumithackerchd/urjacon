import { google } from 'googleapis';

export interface SheetRow {
  date: string;
  name: string;
  phone: string;
  district: string;
  bill: string;
  kw: string;
  status: string;
}

export async function appendLeadToSheet(row: SheetRow) {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!spreadsheetId || !clientEmail || !privateKey) {
    console.log('\n📝 Google Sheets Integration is currently pending configuration.');
    console.log('To synchronize leads live with Excel sheets on your Google Drive, define these inside the Settings secrets panel:');
    console.log('  1. GOOGLE_SHEET_ID (The unique ID of your Google Sheet from its URL)');
    console.log('  2. GOOGLE_CLIENT_EMAIL (Your Google Cloud Service Account client email)');
    console.log('  3. GOOGLE_PRIVATE_KEY (The private key from your Service Account JSON file)');
    console.log('  Note: Remember to share edit access of the Google Sheet with the Service Account email address!\n');
    return false;
  }

  try {
    const formattedPrivateKey = privateKey.replace(/\\n/g, '\n');

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: formattedPrivateKey,
      scopes: ['https://www.googleapis.com/auth/spreadsheets']
    });

    const sheets = google.sheets({ version: 'v4', auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'Sheet1!A:G',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[
          row.date,
          row.name,
          row.phone,
          row.district,
          row.bill,
          row.kw,
          row.status
        ]]
      }
    });

    console.log(`✅ Live Google Sheet Sync: Appended lead "${row.name}" successfully to Sheet ID ${spreadsheetId}.`);
    return true;
  } catch (error: any) {
    console.error('❌ Google Sheets Append Error:', error.message || error);
    return false;
  }
}
