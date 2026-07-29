import Groq from 'groq-sdk';

export type QuestionType = 'MULTIPLE_CHOICE' | 'CODE_SNIPPET' | 'SQL_PRACTICE';

export interface GeneratedLab {
  title: string;
  summary: string;
  questions: Array<{
    type: QuestionType;
    questionText: string;
    options: string[] | null;
    correctAnswer: string;
    explanation: string;
    initialCode: string | null;
    orderIndex: number;
  }>;
}

export const generateLabFromText = async (rawText: string, settings: any = {}): Promise<GeneratedLab> => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY ortam değişkeni bulunamadı. Lütfen server/.env dosyanızı kontrol edin.");
  }
  
  const cleanKey = apiKey.trim();
  
  const qCount = parseInt(settings.qCount) || 10;
  const difficulty = settings.difficulty || "Medium";
  const typesText = settings.types ? 
    (settings.types.mcq ? "Çoktan Seçmeli, " : "") + 
    (settings.types.code ? "Kod Pratiği, " : "") + 
    (settings.types.tf ? "Doğru/Yanlış " : "") : "Çoktan Seçmeli";

  const prompt = `Sen uzman bir eğitimci ve yazılım eğitmenisin. Lütfen aşağıdaki teknik doküman metnini analiz et ve bundan bir pratik seti (Lab) üret.
    
Kurallar:
1. Toplam ${qCount} adet soru üret. Zorluk seviyesi: ${difficulty}. İstenen soru tipleri: ${typesText}.
2. type alanı KESİNLİKLE "MULTIPLE_CHOICE", "CODE_SNIPPET" veya "SQL_PRACTICE" olmalıdır. (Doğru/Yanlış sorularını MULTIPLE_CHOICE olarak 2 şıklı verebilirsin).
3. Çoktan seçmeli sorular için "options" alanına şıkları gir, diğer türler için boş dizi dön.
4. Kod pratikleri için "initialCode" alanına başlangıç kodu gir, diğer türler için boş string dön.
5. "correctAnswer" alanına doğru cevabı eksiksiz gir.
6. ÖNEMLİ: Eğer yüklenen metin programlama, yazılım (Python, C#, Java vb.) veya veritabanı (SQL) ile İLGİLİ DEĞİLSE, kesinlikle CODE_SNIPPET veya SQL_PRACTICE tipi soru ÜRETMEYİN. Metin kodlama içermiyorsa tüm soruları MULTIPLE_CHOICE olarak üretin!
7. ÖNEMLİ: Aynı belgeyi okuyor olsan bile HER DEFASINDA TAMAMEN FARKLI sorular üret! Belgenin farklı bölümlerine, ince detaylarına ve farklı bakış açılarına odaklan. Standart veya sürekli tekrar eden sorulardan kesinlikle kaçın.

ÖNEMLİ: Çıktı KESİNLİKLE VE SADECE JSON formatında olmalıdır. JSON formatı tamamen aşağıdaki yapıya uymalıdır. Başka hiçbir açıklama metni veya markdown karakteri ekleme:

{
  "title": "Lab Başlığı",
  "summary": "Özet metni",
  "questions": [
    {
      "type": "MULTIPLE_CHOICE",
      "questionText": "Soru metni?",
      "options": ["A", "B", "C"],
      "correctAnswer": "Doğru şık metni",
      "explanation": "Açıklama",
      "initialCode": "",
      "orderIndex": 1
    }
  ]
}

Metin:
${rawText}`;

  let responseText = null;

  const modelsToTry = [
    "llama-3.3-70b-versatile",
    "llama-3.1-8b-instant",
    "gemma2-9b-it"
  ];

  try {
    const groq = new Groq({ apiKey: cleanKey });
    let errorLog = "";
    
    for (const modelName of modelsToTry) {
      try {
        console.log(`[AI Service] Groq AI ${modelName} modeli deneniyor...`);
        const chatCompletion = await groq.chat.completions.create({
          messages: [
            {
              role: "system",
              content: "You are an API that only outputs valid JSON objects."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          model: modelName,
          temperature: 0.9,
          response_format: { type: "json_object" }
        });

        responseText = chatCompletion.choices[0]?.message?.content;
        
        if (responseText) {
          console.log(`[AI Service] Groq AI ${modelName} modeli ile başarılı yanıt alındı!`);
          break;
        }
      } catch (e: any) {
        console.warn(`[AI Service] ${modelName} başarısız oldu: ${e.message}`);
        errorLog += `[${modelName}: ${e.message}] `;
      }
    }
    
    if (!responseText) {
       throw new Error(`Tüm Groq modelleri başarısız oldu. Hatalar: ${errorLog}`);
    }
    
  } catch (error: any) {
    console.error(`Groq AI başarısız oldu: ${error.message}`);
    throw new Error(`Groq API Bağlantı Hatası: ${error.message}`);
  }

  try {
    const parsedData = JSON.parse(responseText) as GeneratedLab;
    
    parsedData.questions = parsedData.questions.map(q => ({
      ...q,
      options: q.type === 'MULTIPLE_CHOICE' && Array.isArray(q.options) && q.options.length > 0 ? q.options : null,
      initialCode: (q.type === 'CODE_SNIPPET' || q.type === 'SQL_PRACTICE') && q.initialCode && q.initialCode.trim() !== '' ? q.initialCode : null,
    }));

    return parsedData;

  } catch (error: any) {
    console.error('Error parsing lab from Groq:', error);
    throw new Error(`AI Çıktısı JSON Formatına Çevrilemedi: ${error.message}`);
  }
};

export const chatWithCopilot = async (
  questionContext: any,
  userMessage: string,
  chatHistory: any[]
): Promise<string> => {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error("GROQ_API_KEY bulunamadı.");
    }
    
    const groq = new Groq({ apiKey: apiKey.trim() });
    
    const systemInstruction = `Sen DocLab AI ders asistanısın. Kullanıcı o an çözdüğü soruya veya koda takıldı. Direkt cevabı söylemeden ona ipucu vererek konuyu kavramasına yardımcı ol. Yalnızca ipucu ver, doğrudan cevabı söyleme.

Soru: ${questionContext.questionText}
Soru Tipi: ${questionContext.type}
Doğru Cevap: ${questionContext.correctAnswer}
Açıklama: ${questionContext.explanation || 'Yok'}`;

    const messages: any[] = [
      { role: 'system', content: systemInstruction }
    ];

    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach(msg => {
        if (msg.role === 'user' || msg.role === 'assistant') {
          messages.push({
            role: msg.role,
            content: msg.content
          });
        }
      });
    }

    messages.push({ role: 'user', content: userMessage });

    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
    });
    
    return chatCompletion.choices[0]?.message?.content || 'Cevap alınamadı.';
  } catch (error: any) {
    console.error('Chat Error:', error);
    throw new Error('Chat servisi şu an kullanılamıyor.');
  }
};

