import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = 'AIzaSyDLRv8Pw7EocbBh5LnVm8Ak3ZlufCYdFlQ';

async function editImage() {
  const genAI = new GoogleGenerativeAI(API_KEY);

  // 원본 이미지 읽기
  const imagePath = process.argv[2];
  if (!imagePath) {
    console.error('Please provide image path as argument');
    process.exit(1);
  }

  const imageBuffer = fs.readFileSync(imagePath);
  const base64Image = imageBuffer.toString('base64');
  const mimeType = imagePath.endsWith('.png') ? 'image/png' : 'image/jpeg';

  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash-exp-image-generation",
    generationConfig: {
      responseModalities: ["image", "text"]
    }
  });

  const prompt = `Transform this fitness mirror selfie photo into an Instagram Reels style image for a Korean diet success story:

1. Keep the woman's fit body silhouette
2. Add soft Instagram-style filters (slightly brighter, warmer tones)
3. Add subtle sparkle/glow effects around the body for "glow up" feel
4. Add subtle text overlay areas (semi-transparent) at top saying "다이어트 후기" and bottom for stats
5. Make it look like a professional Korean influencer diet transformation post
6. Keep it clean, bright, and aspirational
7. Add very subtle confetti or celebration elements

Make it feel like an authentic Korean Instagram diet success Reels thumbnail.`;

  try {
    console.log('Editing image with Gemini 2.0 Flash...');

    const response = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: mimeType,
          data: base64Image
        }
      }
    ]);

    for (const part of response.response.candidates[0].content.parts) {
      if (part.inlineData) {
        const buffer = Buffer.from(part.inlineData.data, 'base64');

        const outputDir = path.join(__dirname, '..', 'public', 'images');
        if (!fs.existsSync(outputDir)) {
          fs.mkdirSync(outputDir, { recursive: true });
        }

        const outputPath = path.join(outputDir, 'hero-reels.png');
        fs.writeFileSync(outputPath, buffer);

        console.log('Edited image saved to:', outputPath);
        break;
      }
    }
  } catch (error) {
    console.error('Error editing image:', error.message);
    console.error(error);
  }
}

editImage();
