import 'dotenv/config';
import express from 'express';
import Anthropic from '@anthropic-ai/sdk';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json({ limit: '15mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const anthropic = new Anthropic();

const ALLOWED_MEDIA_TYPES = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp']);

app.post('/api/analyze', async (req, res) => {
  const { image, mediaType } = req.body ?? {};

  if (typeof image !== 'string' || !image) {
    return res.status(400).json({ error: '이미지 데이터가 없습니다.' });
  }
  if (!ALLOWED_MEDIA_TYPES.has(mediaType)) {
    return res.status(400).json({ error: '지원하지 않는 이미지 형식입니다. (JPEG, PNG, GIF, WEBP만 가능)' });
  }

  try {
    const response = await anthropic.messages.create({
      model: 'claude-opus-5',
      max_tokens: 1500,
      output_config: { effort: 'low' },
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: mediaType, data: image },
            },
            {
              type: 'text',
              text: [
                '이 사진을 자세히 분석해줘. 아래 항목을 한국어로, 마크다운 소제목(##) 없이 자연스러운 문단과 목록으로 정리해줘:',
                '- 사진에 무엇이 보이는지 (주요 사물, 인물, 장면)',
                '- 분위기/톤, 조명, 색감',
                '- 눈에 띄는 세부 사항이나 흥미로운 점',
                '- 추정되는 촬영 장소나 상황 (확실하지 않으면 추측이라고 밝혀줘)',
              ].join('\n'),
            },
          ],
        },
      ],
    });

    if (response.stop_reason === 'refusal') {
      return res.status(422).json({ error: '안전 정책에 따라 이 이미지는 분석할 수 없습니다.' });
    }

    const text = response.content.find((block) => block.type === 'text')?.text ?? '';
    res.json({ analysis: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '분석 중 오류가 발생했습니다. 서버 로그를 확인해주세요.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Photo analyzer running at http://localhost:${PORT}`);
});
