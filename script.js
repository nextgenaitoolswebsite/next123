// -----------------------------
// 🔹 API KEYS PLACEHOLDER 🔹
// -----------------------------
const OPENAI_TEXT_API_KEY = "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       ";       // AI Text Generator
const OPENAI_IMAGE_API_KEY = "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       ";     // AI Image Generator
const OPENAI_TTS_API_KEY = "sk_5e24d684b6fcd82cacd2893ed438f1bcaf454f6256af5afd ";         // Text-to-Speech
const REMOVE_BG_API_KEY = "nZnAF2JaLtfEmidsYUhFv3DY  ";           // Background Remover
const SEO_TOOL_API_KEY = "c0482bb7d6cc1463ccbcf6b61b8825f92465ca1b103f40544f59f0cc3cb72aa  ";             // SEO Tools
const AI_BLOG_API_KEY = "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       ";               // AI Blog Content

// -----------------------------
// 🔹 TEXT GENERATION 🔹
async function generateText(){
    const prompt = document.getElementById('prompt-text').value;
    const resultBox = document.getElementById('text-result');
    resultBox.innerText = "Generating...";
    try{
        const res = await fetch("https://api.openai.com/v1/chat/completions",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${OPENAI_TEXT_API_KEY}`
            },
            body:JSON.stringify({
                model:"gpt-3.5-turbo",
                messages:[{role:"user", content:prompt}],
                max_tokens:300
            })
        });
        const data = await res.json();
        resultBox.innerText = data.choices[0].message.content;
    }catch(err){
        resultBox.innerText = "Error: "+err.message;
    }
}

// -----------------------------
// 🔹 IMAGE GENERATION 🔹
async function generateImage(){
    const prompt = document.getElementById('image-prompt').value;
    const resultBox = document.getElementById('image-result');
    resultBox.innerText = "Generating image...";
    try{
        const res = await fetch("https://api.openai.com/v1/images/generations",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${OPENAI_IMAGE_API_KEY}`
            },
            body:JSON.stringify({prompt:prompt,n:1,size:"512x512"})
        });
        const data = await res.json();
        const imgUrl = data.data[0].url;
        resultBox.innerHTML = `<img src="${imgUrl}" alt="AI Image" style="width:100%;border-radius:10px;">`;
    }catch(err){
        resultBox.innerText = "Error: "+err.message;
    }
}

// -----------------------------
// 🔹 TEXT-TO-SPEECH 🔹
async function textToSpeech(){
    const text = document.getElementById('tts-text').value;
    const resultBox = document.getElementById('tts-result');
    resultBox.innerText = "Processing...";
    try{
        const res = await fetch("https://api.openai.com/v1/audio/speech",{
            method:"POST",
            headers:{
                "Authorization":`Bearer ${OPENAI_TTS_API_KEY}`,
                "Content-Type":"application/json"
            },
            body:JSON.stringify({model:"gpt-4o-mini-tts",voice:"alloy",input:text})
        });
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        resultBox.innerHTML = `<audio controls src="${url}"></audio>`;
    }catch(err){
        resultBox.innerText = "Error: "+err.message;
    }
}

// -----------------------------
// 🔹 BACKGROUND REMOVER 🔹
async function removeBackground(){
    const file = document.getElementById('bg-image').files[0];
    const resultBox = document.getElementById('bg-result');
    if(!file){ resultBox.innerText="Please select an image."; return; }
    resultBox.innerText="Processing...";
    try{
        const formData = new FormData();
        formData.append("image_file", file);
        formData.append("size","auto");

        const res = await fetch("https://api.remove.bg/v1.0/removebg",{
            method:"POST",
            headers:{ "X-Api-Key": REMOVE_BG_API_KEY },
            body: formData
        });
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        resultBox.innerHTML = `<img src="${url}" alt="Background Removed" style="width:100%;border-radius:10px;">`;
    }catch(err){
        resultBox.innerText="Error: "+err.message;
    }
}

// -----------------------------
// 🔹 SEO TOOL EXAMPLE FUNCTION 🔹
async function seoToolExample(query){
    const resultBox = document.getElementById('seo-result');
    resultBox.innerText = "Analyzing SEO...";
    try{
        const res = await fetch("https://api.example-seo.com/analyze",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${SEO_TOOL_API_KEY}`
            },
            body:JSON.stringify({text: query})
        });
        const data = await res.json();
        resultBox.innerText = JSON.stringify(data,null,2);
    }catch(err){
        resultBox.innerText = "Error: "+err.message;
    }
}

// -----------------------------
// 🔹 AI BLOG GENERATION 🔹
async function fetchAIBlog(topic){
    const blogSection = document.getElementById('blog');
    blogSection.innerHTML = "Loading latest AI blog posts...";
    try{
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${AI_BLOG_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{role:"user", content:`Write 3 short AI blog posts about: ${topic}`}],
                max_tokens: 500
            })
        });
        const data = await res.json();
        const blogs = data.choices[0].message.content.split("\n\n").filter(b=>b.trim()!=="");
        blogSection.innerHTML = blogs.map(b=>`<div class="card glass"><p>${b}</p></div>`).join("");
    }catch(err){
        blogSection.innerHTML = "Error fetching AI blog: "+err.message;
    }
}
