const crypto = require("crypto");

exports.handler = async (event) => {
  const VERIFICATION_TOKEN = process.env.EBAY_VERIFICATION_TOKEN;
  const ENDPOINT_URL = process.env.EBAY_ENDPOINT_URL;

  // eBay sends a GET with ?challenge_code=xxx to verify we own the endpoint
  if (event.httpMethod === "GET") {
    const challengeCode = (event.queryStringParameters || {}).challenge_code;
    if (!challengeCode) {
      return { statusCode: 400, body: "Missing challenge_code" };
    }
    const hash = crypto
      .createHash("sha256")
      .update(challengeCode + VERIFICATION_TOKEN + ENDPOINT_URL)
      .digest("hex");
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ challengeResponse: hash }),
    };
  }

  // eBay sends POST notifications when a marketplace account is deleted
  if (event.httpMethod === "POST") {
    // Nothing to delete — we only store sales data, not user accounts.
    // Acknowledge receipt so eBay stops retrying.
    return { statusCode: 200, body: JSON.stringify({ received: true }) };
  }

  return { statusCode: 405, body: "Method Not Allowed" };
};
