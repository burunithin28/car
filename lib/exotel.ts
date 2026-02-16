export async function makeExotelCall(from: string, to: string) {
  const apiKey = process.env.EXOTEL_API_KEY!;
  const apiToken = process.env.EXOTEL_API_TOKEN!;
  const sid = process.env.EXOTEL_ACCOUNT_SID!;
  const baseUrl = process.env.EXOTEL_BASE_URL!;
  const callerId = process.env.EXOTEL_CALLER_ID!;

  const url = `${baseUrl}/v1/Accounts/${sid}/Calls/connect`;

  const body = new URLSearchParams({
    From: from,
    To: to,
    CallerId: callerId,
  });

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(`${apiKey}:${apiToken}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  const text = await response.text();

  if (!response.ok) {
    throw new Error(text);
  }

  return text;
}
