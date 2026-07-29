require('dotenv').config();

async function testKey() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.log("HATA: .env dosyasında GEMINI_API_KEY bulunamadı!");
    return;
  }
  
  console.log("Kullanılan API Anahtarı: " + apiKey.substring(0, 15) + "...");
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  
  try {
    console.log("Google API'den erişilebilir modeller sorgulanıyor...");
    const res = await fetch(url);
    const data = await res.json();
    
    if (res.status !== 200) {
      console.log("GOOGLE API HATASI (HTTP " + res.status + "):");
      console.log(JSON.stringify(data, null, 2));
      return;
    }
    
    const models = data.models.map(m => m.name);
    console.log("\nBAŞARILI! Bu API Anahtarının erişebildiği modeller şunlar:");
    console.log(models.filter(m => m.includes('gemini')));
    
  } catch (err) {
    console.error("İstek başarısız oldu:", err.message);
  }
}

testKey();
