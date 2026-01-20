import axios from "axios";
import "dotenv/config";

const params = new URLSearchParams({
  scope: "ZohoExpense.fullaccess.ALL",
  client_id: process.env.ZOHO_CLIENT_ID,
  response_type: "code",
  redirect_uri: process.env.ZOHO_REDIRECT_URI,
  access_type: "offline",
  state: "hello"
});

const url = `https://accounts.zoho.in/oauth/v2/auth?${params.toString()}`;

console.log(url);

async function getTokens() {
  const code='PASTE_THE_CODE_HERE'
  const res = await axios.post(
    "https://accounts.zoho.in/oauth/v2/token",
    null,
    {
      params: {
        grant_type: "authorization_code",
        client_id: process.env.ZOHO_CLIENT_ID,
        client_secret: process.env.ZOHO_CLIENT_SECRET,
        redirect_uri: process.env.ZOHO_REDIRECT_URI,
        code
      }
    }
  );

  console.log(res.data);
}

// getTokens();
