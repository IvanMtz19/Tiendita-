import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const NPC_VOICES = {
  chismosa: { voice: 'es-MX-DaliaNeural', pitch: '+10Hz', rate: '1.08' },
  enfermera: { voice: 'es-MX-DaliaNeural', pitch: '+0Hz', rate: '1.0' },
  estudiante: { voice: 'es-MX-DaliaNeural', pitch: '+16Hz', rate: '1.12' },
  fiador: { voice: 'es-MX-JorgeNeural', pitch: '-12Hz', rate: '0.94' },
  godin: { voice: 'es-MX-JorgeNeural', pitch: '+4Hz', rate: '1.16' },
  mecanico: { voice: 'es-MX-JorgeNeural', pitch: '-8Hz', rate: '0.98' },
  nini: { voice: 'es-MX-JorgeNeural', pitch: '+12Hz', rate: '1.12' },
  taxista: { voice: 'es-MX-JorgeNeural', pitch: '-4Hz', rate: '1.02' },
  panadero: { voice: 'es-MX-JorgeNeural', pitch: '-16Hz', rate: '0.9' },
  bryan: { voice: 'es-MX-JorgeNeural', pitch: '+14Hz', rate: '1.14' },
  meche: { voice: 'es-MX-DaliaNeural', pitch: '-6Hz', rate: '0.9' },
  albanil: { voice: 'es-MX-JorgeNeural', pitch: '-10Hz', rate: '1.02' },
  yessy: { voice: 'es-MX-DaliaNeural', pitch: '+14Hz', rate: '1.1' },
  taquero: { voice: 'es-MX-JorgeNeural', pitch: '+2Hz', rate: '1.06' },
  tamalera: { voice: 'es-MX-DaliaNeural', pitch: '-4Hz', rate: '0.94' },
  repartidor: { voice: 'es-MX-JorgeNeural', pitch: '+8Hz', rate: '1.18' },
  maestra: { voice: 'es-MX-DaliaNeural', pitch: '+4Hz', rate: '1.0' },
  jubilado: { voice: 'es-MX-JorgeNeural', pitch: '-16Hz', rate: '0.88' },
  barrendero: { voice: 'es-MX-JorgeNeural', pitch: '-6Hz', rate: '1.0' },
  jugos: { voice: 'es-MX-DaliaNeural', pitch: '+10Hz', rate: '1.06' },
  prepa: { voice: 'es-MX-JorgeNeural', pitch: '+14Hz', rate: '1.15' },
  zapatero: { voice: 'es-MX-JorgeNeural', pitch: '-15Hz', rate: '0.9' },
  mama: { voice: 'es-MX-DaliaNeural', pitch: '+6Hz', rate: '1.12' },
  musico: { voice: 'es-MX-JorgeNeural', pitch: '-2Hz', rate: '0.96' },
  estetica: { voice: 'es-MX-DaliaNeural', pitch: '+2Hz', rate: '1.04' },
  ciber: { voice: 'es-MX-JorgeNeural', pitch: '+8Hz', rate: '1.14' },
};

export default async function handler(req, res) {
  const rawText = typeof req.query?.text === 'string' ? req.query.text : '';
  const npc = typeof req.query?.npc === 'string' ? req.query.npc : 'fiador';
  const text = rawText.replace(/[*<>]/g, '').trim().slice(0, 260);

  if (!text) {
    res.status(400).json({ error: 'Missing text' });
    return;
  }

  const profile = NPC_VOICES[npc] || NPC_VOICES.fiador;
  const tts = new MsEdgeTTS();

  try {
    await tts.setMetadata(profile.voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, {
      pitch: profile.pitch,
      rate: profile.rate,
    });

    const chunks = [];
    for await (const chunk of audioStream) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
    res.status(200).send(buffer);
  } catch (err) {
    res.status(502).json({ error: 'TTS failed', detail: err?.message || 'unknown' });
  } finally {
    try {
      tts.close();
    } catch {
      // Ignore close error
    }
  }
}
