const respondToAssistant = async (req, res, next) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!message || message.length > 1000) {
    return res.status(400).json({
      success: false,
      message: 'A message between 1 and 1000 characters is required.'
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      success: false,
      configured: false,
      message: 'AI guidance is not configured. Set OPENAI_API_KEY on the backend.'
    });
  }

  const abortController = new AbortController();
  const timeout = setTimeout(() => abortController.abort(), 15000);

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      signal: abortController.signal,
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        temperature: 0.3,
        max_tokens: 220,
        messages: [
          {
            role: 'system',
            content: 'You are the Unfazed product guide. Only explain general, supported app workflows: therapist calendar and booking approvals, client management, payments, analytics, profile, subscription, chat, and the client portal. Do not claim to access or change account data, do not perform actions, and do not provide clinical, diagnostic, or therapeutic advice. Do not request or process identifiable client/patient details or clinical notes. If asked about records, explain that the user must review them directly in the authenticated app. Keep answers concise and distinguish guidance from actions.'
          },
          { role: 'user', content: message }
        ]
      })
    });

    if (!response.ok) {
      const error = new Error('The assistant provider could not complete the request.');
      error.statusCode = 502;
      return next(error);
    }

    const result = await response.json();
    const reply = result.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      const error = new Error('The assistant provider returned an empty response.');
      error.statusCode = 502;
      return next(error);
    }

    return res.json({ success: true, reply });
  } catch (error) {
    if (error.name === 'AbortError') {
      error.statusCode = 504;
      error.message = 'The assistant request timed out. Please try again.';
    }
    return next(error);
  } finally {
    clearTimeout(timeout);
  }
};

module.exports = { respondToAssistant };
