# Zoho Expense OAuth – Access & Refresh Token Setup

## Step 1: Create Zoho OAuth App

1. Go to **Zoho API Console**
2. Create a **Server-based Application**
3. Copy:
   - Client ID
   - Client Secret
4. Set **Authorized Redirect URI**

   Example:
        http://localhost:3000/callback

## Step 2: Environment Variables

Create a `.env` file in the project root:

```env
ZOHO_CLIENT_ID=your_client_id_here
ZOHO_CLIENT_SECRET=your_client_secret_here
ZOHO_REDIRECT_URI=http://localhost:3000/callback
```

## Step 3: install axios dotenv

```
npm install axios dotenv
```

## Step 4: Generate Authorization URL

Run the script:

node index.js


You will see a URL printed in the console, for example:

https://accounts.zoho.in/oauth/v2/auth?scope=ZohoExpense.fullaccess.ALL&client_id=...&response_type=code&redirect_uri=...&access_type=offline&state=hello

What to do

Open the URL in your browser

Log in to Zoho

Approve access

You will be redirected to:

http://localhost:3000/callback?code=1000.xxxxxxxx&state=hello

## Step 5: Copy Authorization Code

Copy the value of code from the redirect URL.

Example:

code=1000.a98f9ea09c7b02fff5f1b10375da9f69...

## Step 6: Exchange Code for Tokens

Paste the code inside the script:

```const code = "PASTE_CODE_HERE";```


Uncomment the function call:

getTokens();

Run the script again:

node index.js

## Step 7: Save Token

The response will look like:

{
  "access_token": "1000.xxxxxx",
  "refresh_token": "1000.yyyyyy",
  "expires_in": 3600,
  "token_type": "Bearer"
}
