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

// 이미지 프롬프트 정의 - 다이어트 클리닉 랜딩페이지용
const imagePrompts = [
  {
    name: "hero-woman",
    prompt: `A confident Korean woman in her 30s, slim and healthy body, wearing casual comfortable clothes,
    bright natural lighting, warm smile, soft pastel background with subtle gradient,
    professional photography style, high-end beauty advertisement aesthetic,
    clean minimalist composition, warm and inviting atmosphere,
    soft bokeh effect in background, studio lighting setup`,
  },
  {
    name: "before-after",
    prompt: `Split image showing transformation journey concept, left side showing tired woman,
    right side showing energetic happy woman with healthy glow,
    Korean woman in her 30s, professional studio photography,
    soft warm lighting, clean white/cream background,
    medical advertisement style but warm and approachable,
    high quality commercial photography`,
  },
  {
    name: "doctor-consultation",
    prompt: `Friendly Korean female doctor in white coat having warm consultation with patient,
    modern clean medical office interior, soft natural lighting through windows,
    professional yet approachable atmosphere, premium medical clinic aesthetic,
    warm color tones, subtle medical equipment in background,
    trust and care conveyed through body language, high-end healthcare advertisement style`,
  },
  {
    name: "healthy-lifestyle",
    prompt: `Korean woman enjoying healthy meal, fresh salad and nutritious food on elegant table,
    bright airy cafe or home kitchen setting, natural daylight,
    lifestyle photography style, warm and inviting colors,
    clean composition with soft focus background,
    wellness and self-care aesthetic, premium lifestyle magazine quality`,
  },
  {
    name: "wellness-journey",
    prompt: `Korean woman doing light exercise or yoga in bright modern space,
    comfortable athletic wear, peaceful expression,
    large windows with natural light, minimalist interior,
    wellness and health focused imagery, soft warm tones,
    aspirational lifestyle photography, clean and calming aesthetic`,
  },
  {
    name: "clinic-interior",
    prompt: `Modern premium medical clinic interior, warm and welcoming reception area,
    soft lighting with natural elements, plants and comfortable seating,
    clean minimalist Korean design aesthetic, cream and soft pink accents,
    high-end spa meets medical clinic atmosphere,
    professional yet calming environment, architectural photography style`,
  },
  {
    name: "success-celebration",
    prompt: `Happy Korean woman celebrating success, arms raised in joy,
    bright sunny outdoor setting or modern interior,
    natural genuine smile, confident body language,
    soft pastel clothing, warm golden hour lighting,
    lifestyle advertisement photography, aspirational and motivating mood`,
  },
  {
    name: "trust-badge",
    prompt: `Abstract premium badge or seal design, elegant gold and white color scheme,
    trust and quality certification concept, clean modern minimal design,
    subtle gradient and shine effects, professional medical certification aesthetic,
    isolated on soft gradient background, high resolution graphic design style`,
  },
];

async function generateImage(prompt, filename) {
  console.log(`\n🎨 Generating: ${filename}`);
  console.log(`   Prompt: ${prompt.substring(0, 80)}...`);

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
          const outputPath = path.join(OUTPUT_DIR, `${filename}.png`);
          fs.writeFileSync(outputPath, buffer);
          console.log(`   ✅ Saved: ${outputPath}`);
          return true;
        }
      }
    }

    console.log(`   ⚠️ No image in response`);
    return false;
  } catch (error) {
    console.error(`   ❌ Error: ${error.message}`);
    return false;
  }
}

async function main() {
  console.log("🚀 Starting image generation for Diet Clinic Landing Page");
  console.log(`📁 Output directory: ${OUTPUT_DIR}`);

  // 출력 디렉토리 확인
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  let successCount = 0;
  let failCount = 0;

  for (const { name, prompt } of imagePrompts) {
    const success = await generateImage(prompt, name);
    if (success) {
      successCount++;
    } else {
      failCount++;
    }
    // API 요청 간 딜레이
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  console.log("\n" + "=".repeat(50));
  console.log(`📊 Generation Complete!`);
  console.log(`   ✅ Success: ${successCount}`);
  console.log(`   ❌ Failed: ${failCount}`);
  console.log("=".repeat(50));
}

main().catch(console.error);
