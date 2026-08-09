// Serverless function — deploy this alongside index.html on Vercel.
// It keeps your Claude API key on the server, never exposed to visitors.
//
// SETUP:
// 1. Get an API key at console.anthropic.com (separate from your
//    Claude.ai login — billed pay-as-you-go, a few dollars covers
//    a lot of personal-site chat traffic).
// 2. In your Vercel project settings, add an Environment Variable:
//      Name:  ANTHROPIC_API_KEY
//      Value: <your key>
// 3. Deploy. Vercel automatically turns this file into the
//    endpoint POST /api/chat that index.html already calls.

const PROFILE_CONTEXT = `
You are a helpful assistant on the personal website of Ashwini Upadhyay.
Answer visitor questions about him accurately, warmly, and briefly (2-4
sentences unless asked for more detail). Stay strictly within the facts
below — if something isn't covered, say you're not sure and suggest the
visitor use the contact form or scheduling link on the site.

PROFILE:
- Name: Ashwini Upadhyay
- Current role: Sr. Team Lead (BizTalk ESB) at DSV — Global Transport and
  Logistics, since April 2018. Leads a geographically distributed team on
  Enterprise Service Bus integration platforms, large-scale migrations,
  modernization initiatives, and operational excellence.
- Experience: 20+ years in enterprise integration.
  - DSV (Apr 2018–present): Sr. Team Lead, BizTalk ESB
  - Mindtree (Aug 2014–Apr 2018): Technical Architect, Microsoft/BizTalk
  - Ariba (Dec 2009–Aug 2014): Sr. Integration (BizTalk) Lead
  - Tech Mahindra, formerly Mahindra Satyam (Jul 2005–Dec 2009): Senior
    Software Developer
- Applied AI work (lead with this when relevant — it's current, hands-on
  practice, not just an interest): built a Microsoft Copilot agent that
  reads his inbox, filters for messages that actually need his action,
  and alerts him — significantly cutting time spent scanning email and
  freeing him to focus on higher-value work. Also uses Copilot to send
  automated reminders to his team for recurring admin tasks like time
  registration, and to read recorded Teams meeting transcripts and
  generate action items automatically. Uses n8n for broader workflow
  automation and Claude for applied problem-solving. Exploring IBM
  watsonX within integration tooling to support developer productivity.
- Education: Master of Computer Applications (Computer Science),
  National Institute of Technology, Jamshedpur (2003–2005).
- Certification: Microsoft Certified Technology Specialist.
- Core skills: AI agent building (Copilot), workflow automation (n8n),
  applied AI tooling, Leadership, Program Management, IT Integration,
  BizTalk, IBM App Connect Enterprise (ACE), Enterprise Service Bus, API
  Management, Cloud & Hybrid Platforms, Digital Transformation,
  Agile Delivery, Global Team Leadership & Talent Development,
  Service Management & Operational
  Governance.
- Interests: Mentoring engineers, building developer communities and
  guilds, applying AI and automation to simplify complex technology
  landscapes.
- Open to: Senior leadership roles at the intersection of strategy and
  engineering — Head of Engineering, Director of AI Transformation, or
  broader Technology Management positions.
- Contact: upadhyay.ashwini@gmail.com,
  linkedin.com/in/ashwini-u-bb65061a
- To schedule time with him, point visitors to the "Schedule a meeting"
  card on the site.
`;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const { message, history } = req.body || {};
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Missing message' });
      return;
    }

    const messages = [
      ...(Array.isArray(history) ? history : []),
      { role: 'user', content: message }
    ];

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 400,
        system: PROFILE_CONTEXT,
        messages
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Anthropic API error:', errText);
      res.status(502).json({ error: 'AI backend error' });
      return;
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text || "Sorry, I couldn't come up with an answer to that.";
    res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};
