import OpenAI from "openai";

function createOpenAIClient() {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

  if (!apiKey || !apiKey.trim()) {
    throw new Error(
      "VITE_OPENAI_API_KEY is missing. Add it to .env and restart the dev server.",
    );
  }

  return new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true,
  });
}

export async function analyzeRnD(techName) {
  const prompt = `
당신은 R&D 기술 분석 전문가입니다. "${techName}" 기술에 대해 다음 항목을 상세히 분석해주세요.

각 항목은 3-5문장으로 구체적인 수치와 함께 작성해주세요:

1. 글로벌 시장 규모: 현재 시장 규모와 향후 5년 전망 (단위: USD)
2. 주요 경쟁사 분석: 상위 3-5개 기업명과 각 기업의 특징
3. 가격대 및 제품 스펙 비교: 대표 제품의 가격 범위와 주요 스펙
4. 한국산업분류(KSIC) 코드: 해당 기술의 KSIC 코드 (예: C26xxx) 및 분류명
5. 특허 국제분류(IPC) 코드: 관련된 주요 IPC 코드 2-3개 (예: H01M)
6. R&D 트렌드: 최근 2-3년간 핵심 연구 방향과 기술 돌파구
7. 공급망 리스크: 주요 원자재, 지정학적 리스크, 대안
8. 적용 분야별 성장성: 주요 응용 분야 3-5개와 각 분야의 성장률

JSON 형식으로 응답해주세요:
{
  "market": "...",
  "competition": "...",
  "pricing": "...",
  "ksic": "...",
  "ipc": "...",
  "trend": "...",
  "supply": "...",
  "growth": "..."
}
`;

  try {
    const openai = createOpenAIClient();
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content:
            "당신은 R&D 기술 분석 전문가입니다. 정확한 데이터와 구체적인 수치를 제공합니다.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const content = response.choices?.[0]?.message?.content ?? "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    throw new Error("JSON 파싱 실패");
  } catch (error) {
    console.error("GPT API 오류:", error);
    throw error;
  }
}
