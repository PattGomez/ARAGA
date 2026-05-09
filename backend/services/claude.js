import Groq from 'groq-sdk';

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

const VALID_MOODS = ['epic', 'melancholic', 'mysterious', 'hopeful'];

export async function analyzeImage(base64Image) {
  let mimeType = 'image/jpeg';
  let imageData = base64Image;

  if (base64Image.startsWith('data:')) {
    const [header, data] = base64Image.split(',');
    imageData = data;
    const match = header.match(/data:([^;]+);/);
    if (match) mimeType = match[1];
  }

  const response = await client.chat.completions.create({
    model: 'meta-llama/llama-4-scout-17b-16e-instruct',
    max_tokens: 256,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: { url: `data:${mimeType};base64,${imageData}` }
          },
          {
            type: 'text',
            text: `You are writing a cinematic first-person voiceover for a short film. Look at this image and respond with ONLY valid JSON — no markdown, no explanation.

Return exactly:
{"script": "<30-50 word first-person narration from the perspective of the main subject in the photo, present tense, cinematic and evocative>", "mood": "<one of: epic, melancholic, mysterious, hopeful>"}

The mood should match the emotional tone of the scene. The script should feel like the opening of a film.`
          }
        ]
      }
    ]
  });

  const text = response.choices[0].message.content.trim();
  const parsed = JSON.parse(text);

  if (!parsed.script || !VALID_MOODS.includes(parsed.mood)) {
    throw new Error(`Invalid Groq response: ${text}`);
  }

  return { script: parsed.script, mood: parsed.mood };
}
