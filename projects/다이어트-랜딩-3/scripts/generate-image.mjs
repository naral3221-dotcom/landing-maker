import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = 'AIzaSyDLRv8Pw7EocbBh5LnVm8Ak3ZlufCYdFlQ';

async function generateImage() {
  const genAI = new GoogleGenerativeAI(API_KEY);

  // Imagen 3 모델 사용
  const model = genAI.getGenerativeModel({
    model: "imagen-3.0-generate-002"
  });

  const prompt = `Create an Instagram Reels style vertical image (9:16 aspect ratio) for a diet success story.

  Style requirements:
  - Bright, clean, fresh aesthetic like Korean Instagram influencer content
  - Soft pastel or white background with natural lighting
  - Modern minimalist fitness/wellness vibe
  - Include subtle text overlay space at top and bottom
  - Professional but approachable feel
  - Show a fit woman's silhouette or body transformation concept
  - Add subtle sparkle or glow effects for that "glow up" feel
  - Korean aesthetic, clean and aspirational

  This is for a diet clinic landing page targeting young Korean women.`;

  try {
    console.log('Generating image with Imagen 3...');

    const result = await model.generateImages({
      prompt: prompt,
      config: {
        numberOfImages: 1,
        aspectRatio: "9:16",
      }
    });

    if (result.images && result.images.length > 0) {
      const imageData = result.images[0];
      const buffer = Buffer.from(imageData.imageBytes, 'base64');

      // public 폴더에 저장
      const outputDir = path.join(__dirname, '..', 'public', 'images');
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const outputPath = path.join(outputDir, 'hero-bg.png');
      fs.writeFileSync(outputPath, buffer);

      console.log('Image saved to:', outputPath);
    } else {
      console.log('No image generated');
    }
  } catch (error) {
    console.error('Error generating image:', error.message);

    // Gemini 2.0 Flash로 폴백 시도
    console.log('\nTrying with Gemini 2.0 Flash experimental...');

    const flashModel = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-exp-image-generation",
      generationConfig: {
        responseModalities: ["image", "text"]
      }
    });

    try {
      const response = await flashModel.generateContent(prompt);

      for (const part of response.response.candidates[0].content.parts) {
        if (part.inlineData) {
          const buffer = Buffer.from(part.inlineData.data, 'base64');

          const outputDir = path.join(__dirname, '..', 'public', 'images');
          if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
          }

          const outputPath = path.join(outputDir, 'hero-bg.png');
          fs.writeFileSync(outputPath, buffer);

          console.log('Image saved to:', outputPath);
          break;
        }
      }
    } catch (flashError) {
      console.error('Flash model error:', flashError.message);
    }
  }
}

generateImage();
