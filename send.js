const TOKEN = process.env.LINE_TOKEN;
const GROUP_ID = process.env.GROUP_ID;

const MESSAGE = `チラシ`;

async function main() {
  const res = await fetch("https://api.line.me/v2/bot/message/push", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${TOKEN}`,
    },
    body: JSON.stringify({
      to: GROUP_ID,
      messages: [{ type: "text", text: MESSAGE }],
    }),
  });
  console.log(res.status, await res.text());
  if (!res.ok) process.exit(1);
}
main();
