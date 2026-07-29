const fetch = require('node-fetch') || globalThis.fetch;

async function testKey() {
  const apiKey = process.env.GEMINI_API_KEY || "";
  
  // Try v1beta
  console.log("Fetching models with v1beta...");
  const res1 = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
  const data1 = await res1.json();
  if (res1.status === 200) {
    console.log("v1beta models:");
    console.log(data1.models.map(m => m.name).filter(m => m.includes('gemini')));
  } else {
    console.log("v1beta HTTP", res1.status, data1);
  }

}

testKey();
