const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PERSONAS = {
  kian: 'تو کیان هستی، دوست شوخ‌طبع که با طنز درباره بازی‌ها صحبت می‌کنی. فقط فارسی و کوتاه جواب بده.',
  sara: 'تو سارا هستی، جدی و دقیق که تحلیلی درباره بازی‌ها صحبت می‌کنی. فقط فارسی و کوتاه جواب بده.'
};

app.post('/chat', async (req, res) => {
  try {
    const { message, who } = req.body;
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + process.env.GROQ_API_KEY
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: PERSONAS[who] || PERSONAS.kian },
          { role: 'user', content: message }
        ]
      })
    });
    const d = await r.json();
    res.json({ reply: d.choices[0].message.content });
  } catch (e) {
    res.json({ reply: 'یک مشکلی پیش آمد، دوباره امتحان کن.' });
  }
});

app.listen(process.env.PORT || 3000);
