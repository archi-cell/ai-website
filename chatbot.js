/**
 * AI WORLD - Interactive Intelligent Chatbot Widget
 * Provides a floating chat bubble, rich conversational AI engine,
 * interactive quick prompts, speech synthesis, and site navigation.
 */

(function () {
  'use strict';

  // ==========================================
  // Knowledge Base: AI World & General AI
  // ==========================================
  const KNOWLEDGE_BASE = [
    {
      keywords: ['what is ai', 'artificial intelligence', 'define ai', 'meaning of ai', 'about ai', 'explain ai'],
      answer: `<strong>Artificial Intelligence (AI)</strong> is a branch of computer science dedicated to creating systems capable of performing tasks that typically require human intelligence.<br><br>These capabilities include:
<ul>
  <li>🧠 <strong>Learning & Adaptation:</strong> Improving performance through data and experience.</li>
  <li>👁️ <strong>Perception:</strong> Understanding speech, recognizing objects, and interpreting images.</li>
  <li>💡 <strong>Reasoning & Problem Solving:</strong> Making decisions and solving complex puzzles.</li>
  <li>🗣️ <strong>Language Understanding:</strong> Communicating naturally in human languages.</li>
</ul>
AI powers everything from virtual assistants like Siri to self-driving cars and medical diagnostics!`,
      suggestions: ['Types of AI', 'Difference between AI and ML', 'Applications of AI']
    },
    {
      keywords: ['types of ai', 'categories of ai', 'stages of ai', 'narrow ai', 'general ai', 'super ai', 'agi'],
      answer: `AI is primarily classified into three evolutionary stages:
<ol>
  <li><strong>1. Narrow AI (Weak AI):</strong> Designed for a specific task (e.g., facial recognition, Siri, chess engines, spam filters). <em>All current AI today is Narrow AI.</em></li>
  <li><strong>2. General AI (AGI or Strong AI):</strong> Theoretical systems that possess human-level intellect and can understand, learn, and apply knowledge across any domain.</li>
  <li><strong>3. Super AI (ASI):</strong> Future hypothetical AI that surpasses human intelligence in creativity, wisdom, and problem-solving across all fields.</li>
</ol>`,
      suggestions: ['What is Machine Learning?', 'History of AI', 'Benefits of AI']
    },
    {
      keywords: ['machine learning', 'what is ml', 'difference between ai and ml', 'ai vs ml', 'types of ml'],
      answer: `<strong>Machine Learning (ML)</strong> is a subset of AI that allows systems to learn from data without being explicitly programmed.<br><br>
<strong>Key ML paradigms:</strong>
<ul>
  <li>📊 <strong>Supervised Learning:</strong> Learning from labeled data (e.g., predicting house prices, email spam detection).</li>
  <li>🔍 <strong>Unsupervised Learning:</strong> Discovering hidden patterns in unlabeled data (e.g., customer segmentation).</li>
  <li>🎮 <strong>Reinforcement Learning:</strong> Learning through trial, error, rewards, and penalties (e.g., game-playing AI like AlphaGo).</li>
</ul>
<em>Summary:</em> AI is the broader vision of smart machines; ML is the method we use to train them!`,
      suggestions: ['What is Deep Learning?', 'Neural Networks', 'AI Applications']
    },
    {
      keywords: ['deep learning', 'neural networks', 'ann', 'what is deep learning', 'how do neural networks work'],
      answer: `<strong>Deep Learning</strong> is a specialized branch of Machine Learning inspired by the human brain.<br><br>
It utilizes multi-layered <strong>Artificial Neural Networks (ANNs)</strong> with input layers, multiple hidden layers, and output layers to process massive amounts of unstructured data such as photos, video, audio, and raw text.<br><br>
Deep Learning powers self-driving vision, voice recognition, ChatGPT, and automated translation!`,
      suggestions: ['What is Generative AI?', 'AI in Healthcare', 'History of AI']
    },
    {
      keywords: ['generative ai', 'gen ai', 'llm', 'chatgpt', 'gemini', 'large language model', 'gpt'],
      answer: `<strong>Generative AI</strong> is a cutting-edge branch of AI that creates new content—including text, images, music, code, and 3D models—based on patterns learned from training data.<br><br>
<strong>Notable examples:</strong>
<ul>
  <li>📝 <strong>LLMs (Large Language Models):</strong> Google Gemini, OpenAI ChatGPT, Anthropic Claude.</li>
  <li>🎨 <strong>Image Generators:</strong> Midjourney, DALL-E, Stable Diffusion.</li>
  <li>💻 <strong>Coding Assistants:</strong> GitHub Copilot.</li>
</ul>`,
      suggestions: ['What is AI?', 'AI in Education', 'AI Ethics']
    },
    {
      keywords: ['application', 'uses of ai', 'where is ai used', 'ai applications', 'real world ai'],
      answer: `AI is transforming virtually every modern industry:
<ul>
  <li>🏥 <strong>Healthcare:</strong> Early cancer detection, MRI analysis, drug discovery.</li>
  <li>🎓 <strong>Education:</strong> Personalized tutoring, automated grading, adaptive study plans.</li>
  <li>🚗 <strong>Transportation:</strong> Autonomous vehicles, GPS route optimization, traffic management.</li>
  <li>🌾 <strong>Agriculture:</strong> Crop health monitoring, weather prediction, precision irrigation.</li>
  <li>🏦 <strong>Banking & Finance:</strong> Fraud detection, algorithmic trading, credit assessment.</li>
  <li>🛒 <strong>E-Commerce:</strong> Smart product recommendations and 24/7 customer support.</li>
</ul>`,
      suggestions: ['AI in Healthcare', 'AI in Education', 'AI in Agriculture']
    },
    {
      keywords: ['healthcare', 'medicine', 'hospital', 'doctor', 'disease', 'medical'],
      answer: `🏥 <strong>AI in Healthcare:</strong>
<ul>
  <li>🔬 <strong>Medical Imaging:</strong> AI algorithms detect tumors, fractures, and eye diseases on X-rays and MRIs with superhuman speed.</li>
  <li>💊 <strong>Drug Discovery:</strong> Dramatically accelerates the discovery and synthesis of life-saving medicines (e.g., AlphaFold).</li>
  <li>🤖 <strong>Robotic Surgery:</strong> Helps surgeons perform minimally invasive procedures with millimeter precision.</li>
  <li>🩺 <strong>Personalized Medicine:</strong> Analyzes genetic profiles to tailor treatments for individual patients.</li>
</ul>`,
      suggestions: ['AI in Education', 'AI in Transportation', 'Benefits of AI']
    },
    {
      keywords: ['education', 'school', 'student', 'learning', 'teaching', 'study'],
      answer: `🎓 <strong>AI in Education:</strong>
<ul>
  <li>📚 <strong>Personalized Learning:</strong> Adjusts pace and difficulty to match each student's unique learning curve.</li>
  <li>🤖 <strong>24/7 Virtual Tutors:</strong> Explains tricky math, science, and coding concepts anytime.</li>
  <li>⚡ <strong>Automated Assessment:</strong> Helps teachers save hours by evaluating assignments and quizzes instantly.</li>
  <li>🌐 <strong>Accessibility:</strong> Provides real-time speech-to-text, translation, and text-to-speech for diverse learners.</li>
</ul>`,
      suggestions: ['What is AI?', 'Learning Page Details', 'Benefits of AI']
    },
    {
      keywords: ['agriculture', 'farming', 'crops', 'farmer', 'soil', 'irrigation'],
      answer: `🌾 <strong>AI in Agriculture:</strong>
<ul>
  <li>🛰️ <strong>Crop & Soil Monitoring:</strong> Drones and satellite computer vision detect nutrient deficiencies and weed infestations.</li>
  <li>🐛 <strong>Pest & Disease Detection:</strong> Farmers can snap a photo of an infected leaf to receive instant diagnosis and treatment tips.</li>
  <li>💧 <strong>Smart Irrigation:</strong> IoT sensors and AI predict weather patterns to conserve water while maximizing harvest yields.</li>
</ul>`,
      suggestions: ['AI in Banking', 'AI in Transportation', 'AI Applications']
    },
    {
      keywords: ['banking', 'finance', 'fraud', 'money', 'stock', 'trading'],
      answer: `🏦 <strong>AI in Banking & Finance:</strong>
<ul>
  <li>🛡️ <strong>Fraud Detection:</strong> Analyzes millions of credit card transactions in milliseconds to block suspicious behavior.</li>
  <li>📈 <strong>Algorithmic Trading:</strong> Executes market trades in microseconds using quantitative predictive models.</li>
  <li>📊 <strong>Credit Scoring:</strong> Evaluates loan applications faster and more accurately.</li>
  <li>💬 <strong>Conversational Banking:</strong> Smart automated bots handle account inquiries 24/7.</li>
</ul>`,
      suggestions: ['AI Applications', 'Benefits of AI', 'AI Ethics']
    },
    {
      keywords: ['transportation', 'car', 'self-driving', 'traffic', 'tesla', 'vehicle', 'autonomous'],
      answer: `🚗 <strong>AI in Transportation:</strong>
<ul>
  <li>🚘 <strong>Autonomous Vehicles:</strong> Systems by Waymo and Tesla use LiDAR, cameras, and neural networks to navigate city streets safely.</li>
  <li>🚦 <strong>Smart Traffic Lights:</strong> Dynamically adjust signal timings based on real-time traffic congestion.</li>
  <li>✈️ <strong>Aviation:</strong> Autopilot handles cruising flights and predictive maintenance forecasts engine wear.</li>
</ul>`,
      suggestions: ['AI Applications', 'Benefits of AI', 'History of AI']
    },
    {
      keywords: ['history', 'father of ai', 'alan turing', 'john mccarthy', 'dartmouth', 'timeline', 'turing test', 'past'],
      answer: `📜 <strong>Milestones in AI History:</strong>
<ul>
  <li><strong>1950:</strong> Alan Turing publishes <em>"Computing Machinery and Intelligence"</em> and introduces the famous <strong>Turing Test</strong>.</li>
  <li><strong>1956:</strong> John McCarthy coins the term <strong>"Artificial Intelligence"</strong> at the Dartmouth Conference.</li>
  <li><strong>1966:</strong> ELIZA, one of the earliest conversational chatbots, is created at MIT.</li>
  <li><strong>1997:</strong> IBM Deep Blue defeats world chess champion Garry Kasparov.</li>
  <li><strong>2016:</strong> DeepMind's AlphaGo defeats 18-time world champion Lee Sedol at Go.</li>
  <li><strong>2020s:</strong> The era of generative foundation models (GPT-4, Gemini, Claude).</li>
</ul>`,
      suggestions: ['Visit History Page', 'Who is Alan Turing?', 'What is AI?']
    },
    {
      keywords: ['alan turing', 'turing test', 'turing'],
      answer: `<strong>Alan Turing (1912–1954)</strong> was a brilliant British mathematician, logician, and pioneer widely recognized as the father of modern computer science and artificial intelligence.<br><br>
In 1950, he proposed the famous <strong>Turing Test</strong>: a test of a machine's ability to exhibit intelligent behavior indistinguishable from that of a human.`,
      suggestions: ['History of AI', 'What is AI?', 'Father of AI']
    },
    {
      keywords: ['benefits', 'advantages', 'pros', 'why use ai', 'benefit of ai'],
      answer: `⭐ <strong>Key Benefits of AI:</strong>
<ul>
  <li>⚡ <strong>24/7 Availability:</strong> Works tirelessly without fatigue, sleep, or distraction.</li>
  <li>🎯 <strong>High Precision & Accuracy:</strong> Minimizes human error in calculations and diagnostics.</li>
  <li>🚀 <strong>Automates Repetitive Work:</strong> Frees humans to focus on creative and strategic endeavors.</li>
  <li>📊 <strong>Handles Big Data:</strong> Uncovers critical insights from terabytes of complex information in seconds.</li>
  <li>🌟 <strong>Accelerates Innovation:</strong> Speeds up scientific discovery, space exploration, and green energy development.</li>
</ul>`,
      suggestions: ['Risks of AI', 'Applications of AI', 'What is AI?']
    },
    {
      keywords: ['risks', 'disadvantages', 'dangers', 'ethics', 'cons', 'bias', 'threat'],
      answer: `⚠️ <strong>AI Challenges & Ethical Considerations:</strong>
<ul>
  <li>⚖️ <strong>Algorithmic Bias:</strong> If training data contains human prejudices, the AI can perpetuate or amplify them.</li>
  <li>🔒 <strong>Data Privacy:</strong> Protecting personal information used to train large models is critical.</li>
  <li>💼 <strong>Workforce Displacement:</strong> Automation shifts job market demands, requiring workforce retraining.</li>
  <li>🛡️ <strong>Safety & Deepfakes:</strong> Guarding against synthetic misinformation and autonomous weapon risks.</li>
</ul>
Responsible AI research focuses on safety, transparency, and alignment with human values.`,
      suggestions: ['Benefits of AI', 'What is AI?', 'Types of AI']
    },
    {
      keywords: ['creator', 'who made', 'author', 'created by', 'vanshika', 'urbashi', 'varsha', 'sanskriti', 'ramita', 'school', 'gmsss'],
      answer: `🎓 <strong>About This Website Project:</strong><br><br>
This <strong>AI WORLD</strong> website project was created with passion and hard work by:
<ul>
  <li>👩‍💻 <strong>Vanshika</strong></li>
  <li>👩‍💻 <strong>Urbashi</strong></li>
  <li>👩‍💻 <strong>Varsha</strong></li>
  <li>👩‍💻 <strong>Sanskriti</strong></li>
</ul>
<strong>Submitted To:</strong> Ms. Ramita<br>
<strong>School:</strong> GMSSS-23A<br>
<strong>Theme:</strong> <em>"Learning Today, Creating Tomorrow!"</em>`,
      suggestions: ['About AI WORLD', 'Contact Us Page', 'Explore Learning']
    },
    {
      keywords: ['summarizer', 'summarize', 'eli5', 'explain like im 5', 'simplify', 'simplifier', 'summary', 'notes'],
      answer: `🧠 You can try our live <strong>"Explain Like I'm 5" (ELI5) AI Text Summarizer</strong> right now on this website!<br><br>It uses Natural Language Processing (NLP) to break down complex technological and scientific text into:
<ul>
  <li>👶 <strong>Level 1 (ELI5):</strong> Fun real-world analogies.</li>
  <li>🎓 <strong>Level 2 (Student):</strong> Clear revision notes and concept breakdowns.</li>
  <li>⚡ <strong>Level 3 (Bullets):</strong> Instant executive takeaways.</li>
</ul>
👉 <a href="summarizer.html" style="color:#087caa;font-weight:bold;text-decoration:underline;">Click here to open the AI Summarizer</a>`,
      suggestions: ['Play Minimax AI Game', 'What is AI?', 'Site Pages']
    },
    {
      keywords: ['game', 'play', 'tic tac toe', 'minimax', 'unbeatable', 'ai game', 'play against ai', 'decision tree'],
      answer: `🎮 You can challenge our <strong>Unbeatable Minimax AI</strong> right on this website!<br><br>It uses John von Neumann's mathematical Minimax algorithm with recursive game tree traversal. While you play, a live <strong>"AI Brain Feed"</strong> reveals its calculation time, utility scores, and nodes evaluated in real time.<br><br>👉 <a href="game.html" style="color:#087caa;font-weight:bold;text-decoration:underline;">Click here to play the Minimax AI Game</a>`,
      suggestions: ['Try AI Summarizer', 'How does Minimax work?', 'What is AI?']
    },
    {
      keywords: ['pages', 'navigation', 'links', 'where can i go', 'site map', 'website pages', 'menu'],
      answer: `🗺️ <strong>AI WORLD Site Navigation:</strong>
<ul>
  <li>🏠 <a href="index.html" style="color:#087caa;font-weight:bold;">Home</a> - Overview, applications, and core benefits of AI.</li>
  <li>📖 <a href="about.html" style="color:#087caa;font-weight:bold;">About AI</a> - Deep dive into artificial intelligence fundamentals.</li>
  <li>⏳ <a href="history.html" style="color:#087caa;font-weight:bold;">Through the Years</a> - Interactive historical timeline from 1950 to present.</li>
  <li>💡 <a href="learning.html" style="color:#087caa;font-weight:bold;">Learning</a> - Educational resources and concepts.</li>
  <li>🧠 <a href="summarizer.html" style="color:#087caa;font-weight:bold;">AI Summarizer</a> - Live "Explain Like I'm 5" text simplifier.</li>
  <li>🎮 <a href="game.html" style="color:#087caa;font-weight:bold;">Minimax AI Game</a> - Unbeatable game & live decision tree feed.</li>
  <li>✉️ <a href="contact.html" style="color:#087caa;font-weight:bold;">Contact Us</a> - Get in touch with our team.</li>
</ul>`,
      suggestions: ['Try AI Summarizer', 'Play Minimax AI Game', 'Contact Team']
    },
    {
      keywords: ['joke', 'funny', 'humor', 'tell me a joke', 'laugh'],
      answer: `😄 <strong>Here is an AI joke for you:</strong><br><br>
<em>Why did the neural network go to school?</em><br>
👉 <strong>Because it wanted to improve its weights and reduce its bias!</strong> 🤖🧠<br><br>
<em>Bonus:</em> There are 10 types of people in the world: those who understand binary, and those who don't!`,
      suggestions: ['Tell me another joke', 'AI Trivia', 'What is AI?']
    },
    {
      keywords: ['another joke', 'more jokes', 'second joke'],
      answer: `😂 <strong>Another one:</strong><br><br>
<em>Why was the computer cold?</em><br>
👉 <strong>Because it left its Windows open!</strong> 🪟❄️<br><br>
<em>And another:</em> Why did the programmer quit their job? Because they didn't get arrays! (a raise) 💻`,
      suggestions: ['AI Trivia', 'What is Machine Learning?', 'Who created this site?']
    },
    {
      keywords: ['trivia', 'fun fact', 'did you know', 'facts'],
      answer: `💡 <strong>AI Fun Fact:</strong><br><br>
Did you know that the term <strong>"Bug"</strong> in computer programming originated in 1947 when computer scientist Grace Hopper found an actual moth trapped inside the relays of the Harvard Mark II computer? She logged it as the <em>"first actual case of bug being found"</em>! 🦋💻`,
      suggestions: ['Tell me a joke', 'History of AI', 'What is AI?']
    },
    {
      keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'namaste'],
      answer: `Hello there! 👋 I am your <strong>AI World Virtual Assistant</strong>. How can I help you today? You can ask me anything about Artificial Intelligence, Machine Learning, its history, or this website!`,
      suggestions: ['What is AI?', 'Applications of AI', 'Who made this project?']
    },
    {
      keywords: ['how are you', 'how are you doing', 'how r u'],
      answer: `I am running at optimal speed, 100% charged and ready to assist you! ⚡ How can I help you explore the world of AI today?`,
      suggestions: ['What is AI?', 'Tell me an AI joke', 'Applications of AI']
    },
    {
      keywords: ['who are you', 'what are you', 'your name'],
      answer: `I am the <strong>AI World Virtual Assistant</strong> 🤖, built right into this website to answer your questions, explain complex AI concepts in simple words, and help you navigate the project!`,
      suggestions: ['What can you do?', 'What is AI?', 'Who created this site?']
    },
    {
      keywords: ['thank', 'thanks', 'thank you', 'appreciate', 'great job', 'helpful'],
      answer: `You're very welcome! 😊 It's my pleasure to help. Feel free to ask more questions anytime you're curious!`,
      suggestions: ['Explore site pages', 'Tell me a joke', 'What is Machine Learning?']
    },
    {
      keywords: ['bye', 'goodbye', 'see you', 'cya', 'exit'],
      answer: `Goodbye! Have a fantastic time exploring the future of intelligence! ✨ Click the chat bubble whenever you want to talk again.`,
      suggestions: ['What is AI?', 'Home Page']
    }
  ];

  // Stop words to filter out when tokenizing queries
  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'about', 'like',
    'through', 'over', 'before', 'between', 'after', 'since', 'without',
    'under', 'within', 'along', 'following', 'across', 'behind', 'beyond',
    'plus', 'except', 'but', 'up', 'out', 'around', 'down', 'off', 'above',
    'near', 'and', 'or', 'so', 'can', 'could', 'would', 'should', 'shall',
    'will', 'do', 'does', 'did', 'having', 'have', 'has', 'had', 'i',
    'you', 'he', 'she', 'it', 'we', 'they', 'them', 'their', 'me', 'my',
    'myself', 'tell', 'know', 'please', 'give', 'want'
  ]);

  // ==========================================
  // Chat State
  // ==========================================
  const STORAGE_KEY = 'ai_world_chat_v1';
  let isTTSActive = false;
  let recognitionInstance = null;
  let isListening = false;

  // Retrieve stored messages or initialize with default welcome
  function getStoredMessages() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('LocalStorage unavailable or corrupted:', e);
    }
    return [
      {
        sender: 'bot',
        text: `Hello! 👋 Welcome to <strong>AI WORLD</strong>.<br><br>I am your smart AI Assistant. Ask me anything about Artificial Intelligence, Machine Learning, real-world applications, or this website!`,
        time: getCurrentTime(),
        suggestions: ['What is AI?', 'Try AI Summarizer', 'Play Minimax AI Game', 'Who created this project?']
      }
    ];
  }

  function saveMessages(messages) {
    try {
      // Keep only last 25 messages to save storage
      const slice = messages.slice(-25);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slice));
    } catch (e) {
      console.warn('Unable to persist chat messages:', e);
    }
  }

  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  // ==========================================
  // AI Matching & Response Engine
  // ==========================================
  function generateAIResponse(userInput) {
    const clean = userInput.toLowerCase().trim();
    if (!clean) return { text: "I didn't quite catch that. Could you please type a question?", suggestions: [] };

    // 1. Direct phrase matching
    for (const item of KNOWLEDGE_BASE) {
      for (const kw of item.keywords) {
        if (clean === kw || clean.includes(kw)) {
          return {
            text: item.answer,
            suggestions: item.suggestions || ['What is AI?', 'Applications of AI']
          };
        }
      }
    }

    // 2. Tokenized & Weighted Keyword Match
    const tokens = clean
      .replace(/[^\w\s]/gi, ' ')
      .split(/\s+/)
      .filter(w => w.length > 1 && !STOP_WORDS.has(w));

    let bestScore = 0;
    let bestMatch = null;

    for (const item of KNOWLEDGE_BASE) {
      let score = 0;
      for (const kw of item.keywords) {
        const kwTokens = kw.split(/\s+/);
        for (const token of tokens) {
          if (kw.includes(token)) {
            score += 2;
          }
          if (kwTokens.includes(token)) {
            score += 3;
          }
        }
        // Exact substring bonus
        if (clean.includes(kw)) {
          score += 6;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && bestScore >= 4) {
      return {
        text: bestMatch.answer,
        suggestions: bestMatch.suggestions || ['What is AI?', 'Applications of AI']
      };
    }

    // 3. Fallback Synthesizer
    return {
      text: `That is an interesting question! While I am continuously learning more, in the field of <strong>Artificial Intelligence</strong>, systems use computer algorithms and data to understand queries, recognize patterns, and solve problems.<br><br>
Would you like to explore one of these core topics instead?`,
      suggestions: [
        'What is AI?',
        'What is Machine Learning?',
        'Applications of AI',
        'History of AI'
      ]
    };
  }

  // ==========================================
  // DOM Injection
  // ==========================================
  function injectChatbotDOM() {
    // Check if already injected
    if (document.getElementById('ai-chat-launcher')) return;

    // 1. Launcher button
    const launcher = document.createElement('button');
    launcher.id = 'ai-chat-launcher';
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Open AI Assistant Chatbot');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'ai-chat-window');
    launcher.innerHTML = `
      <div class="ai-launcher-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="28" height="28">
          <path d="M12 8V4H8"></path>
          <rect width="16" height="12" x="4" y="8" rx="2"></rect>
          <path d="M2 14h2"></path>
          <path d="M20 14h2"></path>
          <path d="M15 13v2"></path>
          <path d="M9 13v2"></path>
        </svg>
      </div>
      <div class="ai-launcher-close-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="24" height="24">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </div>
      <span id="ai-chat-badge" class="hidden">1</span>
    `;

    // 2. Teaser / Floating tooltip
    const teaser = document.createElement('div');
    teaser.id = 'ai-chat-teaser';
    teaser.setAttribute('role', 'status');
    teaser.innerHTML = `<span>🤖</span> Ask AI Assistant!`;

    // 3. Chat Window Dialog
    const chatWindow = document.createElement('section');
    chatWindow.id = 'ai-chat-window';
    chatWindow.setAttribute('role', 'region');
    chatWindow.setAttribute('aria-label', 'AI Assistant Chat Window');
    chatWindow.innerHTML = `
      <header class="ai-chat-header">
        <div class="ai-header-left">
          <div class="ai-avatar" aria-hidden="true">
            🤖
            <span class="ai-online-dot" title="Online"></span>
          </div>
          <div class="ai-header-info">
            <span class="ai-header-title">AI World Assistant</span>
            <span class="ai-header-subtitle">
              <span>●</span> Online & Ready to Help
            </span>
          </div>
        </div>
        <div class="ai-header-actions">
          <button type="button" class="ai-btn-icon" id="ai-btn-tts" title="Toggle Text-to-Speech" aria-label="Toggle voice output">
            <svg id="ai-tts-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          </button>
          <button type="button" class="ai-btn-icon" id="ai-btn-clear" title="Clear conversation history" aria-label="Clear chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          <button type="button" class="ai-btn-icon" id="ai-btn-close" title="Close chat window" aria-label="Close chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="16" height="16">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      <div class="ai-chat-body" id="ai-chat-body" role="log" aria-live="polite">
        <div class="ai-chat-date-pill">Today</div>
      </div>

      <footer class="ai-chat-footer">
        <form class="ai-chat-form" id="ai-chat-form" autocomplete="off">
          <input
            type="text"
            id="ai-chat-input"
            class="ai-chat-input"
            placeholder="Ask me anything about AI..."
            aria-label="Ask a question about AI"
            maxlength="250"
          />
          <button type="button" class="ai-input-action-btn" id="ai-btn-mic" title="Voice Input" aria-label="Voice input">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
              <line x1="12" y1="19" x2="12" y2="22"></line>
            </svg>
          </button>
          <button type="submit" class="ai-send-btn" id="ai-btn-send" aria-label="Send message">
            <svg viewBox="0 0 24 24">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"></path>
            </svg>
          </button>
        </form>
        <div class="ai-chat-footnote">
          <span class="ai-powered-by">AI World <span>Interactive Bot</span></span>
          <span>Press Enter ↵</span>
        </div>
      </footer>
    `;

    document.body.appendChild(teaser);
    document.body.appendChild(launcher);
    document.body.appendChild(chatWindow);
  }

  // ==========================================
  // Chat Controller
  // ==========================================
  function initChatbot() {
    injectChatbotDOM();

    const launcher = document.getElementById('ai-chat-launcher');
    const chatWindow = document.getElementById('ai-chat-window');
    const teaser = document.getElementById('ai-chat-teaser');
    const badge = document.getElementById('ai-chat-badge');
    const chatBody = document.getElementById('ai-chat-body');
    const chatForm = document.getElementById('ai-chat-form');
    const chatInput = document.getElementById('ai-chat-input');
    const btnClose = document.getElementById('ai-btn-close');
    const btnClear = document.getElementById('ai-btn-clear');
    const btnTTS = document.getElementById('ai-btn-tts');
    const btnMic = document.getElementById('ai-btn-mic');

    let messages = getStoredMessages();

    // Render stored messages on boot
    renderAllMessages();

    // Toggle Chat Window
    function toggleChat(forceOpen) {
      const willOpen = forceOpen !== undefined ? forceOpen : !chatWindow.classList.contains('is-open');

      if (willOpen) {
        chatWindow.classList.add('is-open');
        launcher.classList.add('is-active');
        launcher.setAttribute('aria-expanded', 'true');
        teaser.classList.add('hidden');
        badge.classList.add('hidden');
        setTimeout(() => chatInput.focus(), 250);
        scrollToBottom();
      } else {
        chatWindow.classList.remove('is-open');
        launcher.classList.remove('is-active');
        launcher.setAttribute('aria-expanded', 'false');
      }
    }

    launcher.addEventListener('click', () => toggleChat());
    teaser.addEventListener('click', () => toggleChat(true));
    btnClose.addEventListener('click', () => toggleChat(false));

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && chatWindow.classList.contains('is-open')) {
        toggleChat(false);
      }
    });

    // Clear Chat
    btnClear.addEventListener('click', () => {
      if (confirm('Do you want to reset the conversation?')) {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (e) {}
        messages = [
          {
            sender: 'bot',
            text: `Conversation reset! 🤖 How can I help you explore AI today?`,
            time: getCurrentTime(),
            suggestions: ['What is AI?', 'Try AI Summarizer', 'Play Minimax AI Game', 'Who created this project?']
          }
        ];
        saveMessages(messages);
        renderAllMessages();
      }
    });

    // Text to Speech Toggle
    btnTTS.addEventListener('click', () => {
      isTTSActive = !isTTSActive;
      const ttsIcon = document.getElementById('ai-tts-icon');
      if (isTTSActive) {
        btnTTS.style.background = 'rgba(54, 214, 240, 0.35)';
        btnTTS.title = 'Text-to-Speech is ON';
        ttsIcon.innerHTML = `
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
        `;
        speakText('Voice output enabled.');
      } else {
        btnTTS.style.background = '';
        btnTTS.title = 'Text-to-Speech is OFF';
        ttsIcon.innerHTML = `
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        `;
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      }
    });

    // Speech to Text (Voice recognition)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onstart = function () {
        isListening = true;
        btnMic.classList.add('is-listening');
        chatInput.placeholder = 'Listening... Speak now';
      };

      recognitionInstance.onresult = function (event) {
        const transcript = event.results[0][0].transcript;
        chatInput.value = transcript;
        chatForm.dispatchEvent(new Event('submit', { cancelable: true }));
      };

      recognitionInstance.onerror = function () {
        isListening = false;
        btnMic.classList.remove('is-listening');
        chatInput.placeholder = 'Ask me anything about AI...';
      };

      recognitionInstance.onend = function () {
        isListening = false;
        btnMic.classList.remove('is-listening');
        chatInput.placeholder = 'Ask me anything about AI...';
      };

      btnMic.addEventListener('click', () => {
        if (!isListening) {
          try {
            recognitionInstance.start();
          } catch (e) {
            console.warn(e);
          }
        } else {
          recognitionInstance.stop();
        }
      });
    } else {
      btnMic.style.display = 'none'; // Hide if not supported
    }

    // Submit handler
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      chatInput.value = '';

      // Append user message
      const userMsg = {
        sender: 'user',
        text: escapeHTML(text),
        time: getCurrentTime()
      };
      messages.push(userMsg);
      appendMessageElement(userMsg);
      saveMessages(messages);
      scrollToBottom();

      // Show typing indicator
      showTypingIndicator();

      // Simulate natural AI thinking delay
      const thinkTime = Math.min(900, Math.max(450, text.length * 15));
      setTimeout(() => {
        removeTypingIndicator();
        const responseData = generateAIResponse(text);
        const botMsg = {
          sender: 'bot',
          text: responseData.text,
          time: getCurrentTime(),
          suggestions: responseData.suggestions
        };
        messages.push(botMsg);
        appendMessageElement(botMsg);
        saveMessages(messages);
        scrollToBottom();

        if (isTTSActive) {
          // Clean text for speech
          const cleanText = responseData.text.replace(/<[^>]*>/g, ' ');
          speakText(cleanText);
        }
      }, thinkTime);
    });

    // Helper: Render all messages
    function renderAllMessages() {
      // Clear all message nodes except date pill
      const datePill = chatBody.querySelector('.ai-chat-date-pill');
      chatBody.innerHTML = '';
      if (datePill) chatBody.appendChild(datePill);

      messages.forEach((msg) => {
        appendMessageElement(msg);
      });
      scrollToBottom();
    }

    // Helper: Append single message
    function appendMessageElement(msg) {
      const isBot = msg.sender === 'bot';
      const row = document.createElement('div');
      row.className = `ai-message ${isBot ? 'ai-msg-bot' : 'ai-msg-user'}`;

      row.innerHTML = `
        <div class="ai-msg-avatar" aria-hidden="true">${isBot ? '🤖' : '👤'}</div>
        <div class="ai-msg-content">
          <div class="ai-bubble">${msg.text}</div>
          <span class="ai-msg-time">${msg.time}</span>
        </div>
      `;

      // If bot has quick suggestions, render them under the message
      if (isBot && Array.isArray(msg.suggestions) && msg.suggestions.length > 0) {
        const suggestionsBox = document.createElement('div');
        suggestionsBox.className = 'ai-suggestions-container';
        msg.suggestions.forEach((item) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'ai-suggestion-chip';
          chip.textContent = item;
          chip.addEventListener('click', () => {
            chatInput.value = item;
            chatForm.dispatchEvent(new Event('submit', { cancelable: true }));
          });
          suggestionsBox.appendChild(chip);
        });
        row.querySelector('.ai-msg-content').appendChild(suggestionsBox);
      }

      chatBody.appendChild(row);
    }

    // Helper: Typing indicator
    function showTypingIndicator() {
      removeTypingIndicator();
      const indicator = document.createElement('div');
      indicator.id = 'ai-typing-indicator';
      indicator.className = 'ai-message ai-msg-bot';
      indicator.innerHTML = `
        <div class="ai-msg-avatar" aria-hidden="true">🤖</div>
        <div class="ai-msg-content">
          <div class="ai-typing-indicator">
            <span class="ai-typing-dot"></span>
            <span class="ai-typing-dot"></span>
            <span class="ai-typing-dot"></span>
          </div>
        </div>
      `;
      chatBody.appendChild(indicator);
      scrollToBottom();
    }

    function removeTypingIndicator() {
      const el = document.getElementById('ai-typing-indicator');
      if (el) el.remove();
    }

    function scrollToBottom() {
      requestAnimationFrame(() => {
        chatBody.scrollTop = chatBody.scrollHeight;
      });
    }

    function escapeHTML(str) {
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    function speakText(text) {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }

    // Subtle reminder teaser after 4 seconds if not opened
    setTimeout(() => {
      if (!chatWindow.classList.contains('is-open')) {
        badge.classList.remove('hidden');
      }
    }, 4000);
  }

  // Self-initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }
})();
