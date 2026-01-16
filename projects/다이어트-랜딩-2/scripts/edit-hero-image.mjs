import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// API 키 설정
const API_KEY = process.env.GEMINI_API_KEY || "AIzaSyDLRv8Pw7EocbBh5LnVm8Ak3ZlufCYdFlQ";
const ai = new GoogleGenAI({ apiKey: API_KEY });

// 경로 설정
const INPUT_IMAGE = path.join(__dirname, "../public/images/source/model-original.png");
const OUTPUT_DIR = path.join(__dirname, "../public/images/generated");

async function editImageForInstagramStory() {
  console.log("🎨 인스타그램 스토리 스타일 히어로 이미지 생성 중...");

  // 원본 이미지 읽기
  if (!fs.existsSync(INPUT_IMAGE)) {
    console.error("❌ 원본 이미지를 찾을 수 없습니다:", INPUT_IMAGE);
    console.log("📁 public/images/source/ 폴더에 model-original.png 파일을 넣어주세요.");
    return;
  }

  const imageData = fs.readFileSync(INPUT_IMAGE);
  const base64Image = imageData.toString("base64");

  // 인스타 스토리 스타일 프롬프트
  const editPrompts = [
    {
      name: "hero-insta-story-1",
      prompt: `Edit this photo to create an Instagram story style image for a diet clinic advertisement.

      Style requirements:
      - Keep the model and her pose exactly as is
      - Add soft warm gradient background (cream to soft peach)
      - Add subtle glow effect around the model
      - Make the image feel premium and aspirational
      - Add very subtle sparkle or light leak effects
      - The overall mood should be warm, confident, and healthy
      - Keep the professional fashion photography quality
      - 9:16 vertical aspect ratio optimized for mobile stories

      DO NOT change the model's face, body, or clothing. Only enhance the background and add subtle effects.`
    },
    {
      name: "hero-insta-story-2",
      prompt: `Transform this photo into a premium Instagram story advertisement for a diet clinic.

      Edit requirements:
      - Preserve the model exactly as she appears
      - Replace background with soft gradient (light coral to cream white)
      - Add subtle lens flare or bokeh light effects
      - Create a dreamy, aspirational atmosphere
      - Add very subtle warm color grading
      - Make it look like a high-end beauty/wellness brand ad
      - Mobile-first vertical composition

      Important: Keep the model unchanged, only modify background and lighting effects.`
    },
    {
      name: "hero-insta-clean",
      prompt: `Enhance this fashion photo for a wellness brand Instagram story.

      Modifications:
      - Keep model exactly the same
      - Clean white/cream minimalist background
      - Soft natural lighting enhancement
      - Subtle warm tone color grading
      - Professional beauty advertisement quality
      - Add gentle shadow for depth
      - 9:16 mobile story format

      Do not alter the model's appearance, pose, or outfit.`
    }
  ];

  // 출력 디렉토리 확인
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  for (const { name, prompt } of editPrompts) {
    console.log(`\n🖼️ 생성 중: ${name}`);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-exp-image-generation",
        contents: [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: "image/png",
                  data: base64Image
                }
              },
              {
                text: prompt
              }
            ]
          }
        ],
        config: {
          responseModalities: ["Text", "Image"],
        },
      });

      // 응답에서 이미지 추출
      if (response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const buffer = Buffer.from(part.inlineData.data, "base64");
            const outputPath = path.join(OUTPUT_DIR, `${name}.png`);
            fs.writeFileSync(outputPath, buffer);
            console.log(`   ✅ 저장됨: ${outputPath}`);
            break;
          }
        }
      } else {
        console.log(`   ⚠️ 이미지가 응답에 없습니다`);
        if (response.candidates?.[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.text) {
              console.log(`   📝 응답: ${part.text.substring(0, 200)}`);
            }
          }
        }
      }
    } catch (error) {
      console.error(`   ❌ 에러: ${error.message}`);
    }

    // API 요청 간 딜레이
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }

  console.log("\n" + "=".repeat(50));
  console.log("✨ 인스타 스토리 스타일 이미지 생성 완료!");
  console.log("=".repeat(50));
}

editImageForInstagramStory().catch(console.error);
