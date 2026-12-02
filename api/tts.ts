import type { VercelRequest, VercelResponse } from '@vercel/node';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const ALLOWED_VOICES = new Set([
  'tr-TR-EmelNeural',
  'tr-TR-AhmetNeural',
  'en-US-AvaMultilingualNeural',
  'en-US-AndrewMultilingualNeural',
]);

function sanitizeForSsml(input: string): string {
  return input
    .replace(/&/g, ' ve ')
    .replace(/</g, ' ')
    .replace(/>/g, ' ')
    .replace(/"/g, ' ')
    .replace(/'/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, 900);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const rawText = typeof req.query.text === 'string' ? req.query.text : '';
  const requestedVoice =
    typeof req.query.voice === 'string' && ALLOWED_VOICES.has(req.query.voice)
      ? req.query.voice
      : 'tr-TR-EmelNeural';

  const cleanText = sanitizeForSsml(rawText);
  if (!cleanText) {
    res.status(400).json({ error: 'Missing text parameter' });
    return;
  }

  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 8000,
    synthesisTimeoutMs: 12000,
  });

  try {
    const isMultilingual = requestedVoice.includes('Multilingual');
    await tts.setMetadata(
      requestedVoice,
      OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3,
      isMultilingual ? { voiceLocale: 'tr-TR' } : undefined
    );

    const { audioStream } = tts.toStream(cleanText, {
      rate: '+4%',
    });

    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }

    const audioBuffer = Buffer.concat(chunks);
    if (audioBuffer.length === 0) {
      res.status(502).json({ error: 'Empty audio stream' });
      return;
    }

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', String(audioBuffer.length));
    res.setHeader(
      'Cache-Control',
      'public, max-age=31536000, s-maxage=31536000, immutable'
    );
    res.status(200).send(audioBuffer);
  } catch (err) {
    console.error('Neural TTS error:', err);
    res.status(500).json({ error: 'TTS synthesis failed' });
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close errors
    }
  }
}
