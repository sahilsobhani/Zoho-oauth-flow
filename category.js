import axios from "axios";
import "dotenv/config";

const REGION = "in"; 
const ORG_ID = "60063336812";


async function getAccessToken() {
  const res = await axios.post(`https://accounts.zoho.${REGION}/oauth/v2/token`, null, {
    params: {
      grant_type: "refresh_token",
      refresh_token: process.env.ZOHO_REFRESH_TOKEN,
      client_id: process.env.ZOHO_CLIENT_ID,
      client_secret: process.env.ZOHO_CLIENT_SECRET,
    },
  });
  return res.data.access_token;
}

async function getZohoData() {
  try {
    const token = await getAccessToken();
    const headers = {
      'Authorization': `Zoho-oauthtoken ${token}`,
      'X-com-zoho-expense-organizationid': ORG_ID
    };

    const [currencyRes, categoryRes] = await Promise.all([
      axios.get(`https://www.zohoapis.${REGION}/expense/v1/settings/currencies`, { headers }),
      axios.get(`https://www.zohoapis.${REGION}/expense/v1/expensecategories`, { headers })
    ]);

    console.log("--- CURRENCY IDs ---");
    console.table(currencyRes.data.currencies.map(c => ({
      code: c.currency_code,
      id: c.currency_id
    })));

    console.log(categoryRes.data)

  } catch (error) {
    console.error("Error Detail:", error.response?.data || error.message);
  }
}

async function createExpense() {
  try {
    const token = await getAccessToken();
    const expensePayload = {
      currency_id: "3373863000000000064", // 
      date: new Date().toISOString().split('T')[0],
      is_reimbursable: true,
      payment_mode: "Cash",
      line_items: [
        {
          category_id: "3373863000000000558", 
          amount: 500.00,
          description: "Through node script"
        }
      ]
    };

    const response = await axios.post(
      `https://www.zohoapis.${REGION}/expense/v1/expenses`,
      expensePayload,
      {
        headers: {
          'Authorization': `Zoho-oauthtoken ${token}`,
          'X-com-zoho-expense-organizationid': ORG_ID,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log("Success!");
    console.log("Expense Recorded with ID:", response.data.expenses[0].expense_id);
    console.log("Total Amount:", response.data.expenses[0].total);

  } catch (error) {
    console.error("Failed to create expense:");
    if (error.response) {
      console.error(JSON.stringify(error.response.data, null, 2));
    } else {
      console.error(error.message);
    }
  }
}

createExpense();

// getZohoData();