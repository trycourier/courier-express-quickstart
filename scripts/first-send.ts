import Courier, { APIError } from "@trycourier/courier";

const email = process.env.DEMO_EMAIL?.trim();
if (!email || email === "YOUR_EMAIL") {
  console.error("Set DEMO_EMAIL in .env to your own email address, then run this again.");
  process.exit(1);
}
const client = new Courier(); // Reads COURIER_API_KEY from the environment.

try {
  const { requestId } = await client.send.message({
    message: {
      to: { email },
      routing: { method: "single", channels: ["email"] },
      content: { title: "Hello from Express", body: "Your Express app can send notifications." },
    },
  });
  // The SDK throws unless Courier accepted the request, so this line means it did.
  console.log(`Sent to ${email}. Request id: ${requestId}`);
} catch (error) {
  if (!(error instanceof APIError)) throw error;
  console.error(`Not sent. Courier didn't accept the request${error.status ? ` (${error.status})` : ""}: ${error.message}`);
  process.exit(1);
}
