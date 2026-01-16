import { GoogleGenAI } from "@google/genai";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// API 키 설정
const API_KEY = process.env.GEMINI_API_KEY || "AIzaSyDLRv8Pw7EocbBh5LnVm8Ak3ZlufCYdFlQ";
const ai = new GoogleGenAI({ apiKey: API_KEY });

// 출력 디렉토리
const OUTPUT_DIR = path.join(__dirname, "../public/images/generated");

// 인스타 스토리 스타일 히어로 이미지 프롬프트
const instaHeroPrompts = [
  {
    name: "hero-insta-main",
    prompt: `Create a premium Instagram story style advertisement image for a diet clinic.

    Subject: Young Korean woman in her 20s, slim fit body, confident pose
    - Standing full body shot, legs slightly apart, relaxed confident stance
    - Wearing: black crop top, oversized light blue denim jacket draped on shoulders, light wash high-waisted jeans, white sneakers
    - Long dark wavy hair with bangs
    - Natural makeup, soft confident expression
    - Looking at camera

    Background & Style:
    - Clean white/cream studio background
    - Soft diffused lighting from above
    - Very subtle warm glow effect
    - Minimal shadows for clean look
    - 9:16 vertical mobile format
    - High-end fashion photography quality
    - Aspirational wellness brand aesthetic

    Mood: Confident, healthy, stylish, premium, achievable transformation`
  },
  {
    name: "hero-insta-gradient",
    prompt: `Premium diet clinic Instagram story advertisement.

    Model: Stylish young Korean woman, 20s, fit slim body
    - Full body standing pose, confident relaxed stance
    - Outfit: black sports bra/crop top, oversized light denim jacket off shoulders, light blue high waist jeans, white sneakers
    - Long black wavy hair with bangs
    - Natural glowing skin, subtle smile

    Style:
    - Soft gradient background: cream white to light peach/coral
    - Dreamy warm lighting with subtle lens flare
    - Fashion editorial quality
    - Instagram story 9:16 vertical format
    - Subtle sparkle/light leak effects
    - Premium wellness brand aesthetic
    - Clean minimalist composition

    This should look like a high-end beauty/wellness brand's Instagram story ad.`
  },
  {
    name: "hero-insta-lifestyle",
    prompt: `Create Instagram story hero image for premium Korean diet clinic.

    Subject: Attractive fit Korean woman in her mid-20s
    - Full body portrait, standing pose, natural confident posture
    - Style: black cropped top, light wash oversized denim jacket loosely worn, light blue straight jeans, white trainers
    - Long flowing dark hair with soft bangs
    - Healthy glowing appearance, serene confident expression

    Visual Style:
    - Soft warm toned background (ivory to soft pink gradient)
    - Professional studio lighting, soft and flattering
    - Subtle bokeh light effects in corners
    - Mobile-first 9:16 aspect ratio
    - High fashion photography quality
    - Wellness/beauty advertisement aesthetic
    - Clean, aspirational, premium feel

    The image should inspire confidence and represent achievable healthy lifestyle goals.`
  }
];

async function generateInstaHeroImages() {
  console.log("🎨 인스타그램 스토리 스타일 히어로 이미지 생성 시작");
  console.log(`📁 출력 경로: ${OUTPUT_DIR}`);

  // 출력 디렉토리 확인
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  let successCount = 0;

  for (const { name, prompt } of instaHeroPrompts) {
    console.log(`\n🖼️ 생성 중: ${name}`);
    console.log(`   프롬프트: ${prompt.substring(0, 80)}...`);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-exp-image-generation",
        contents: prompt,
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
            successCount++;
            break;
          }
        }
      } else {
        console.log(`   ⚠️ 이미지가 응답에 없습니다`);
      }
    } catch (error) {
      console.error(`   ❌ 에러: ${error.message}`);
    }

    // API 요청 간 딜레이
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }

  console.log("\n" + "=".repeat(50));
  console.log(`✨ 완료! 생성된 이미지: ${successCount}개`);
  console.log("=".repeat(50));
}

generateInstaHeroImages().catch(console.error);
