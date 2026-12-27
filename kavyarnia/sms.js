// Відправка SMS через TurboSMS (https://turbosms.ua). Щоб змінити оператора, замініть лише цю функцію.
const ok = c => c === 0 || c === 1 || (c >= 800 && c <= 803);

export function turboSms({ token, sender }) {
  return async (phone, text) => {
    const r = await fetch('https://api.turbosms.ua/message/send.json', {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ recipients: [phone.slice(1)], sms: { sender, text } }),
      signal: AbortSignal.timeout(10_000),
    });
    const j = await r.json();
    const row = j.response_result?.[0];
    if (!r.ok || !ok(j.response_code) || (row && !ok(row.response_code)))
      throw new Error(`TurboSMS: ${j.response_status} ${row?.response_status ?? ''}`);
  };
}
