/**
 * tests/frontend/chatbot-ui.test.js
 * Tests for Chatbot UI Implementation (criterion_5)
 */

const fs = require('fs');
const path = require('path');

describe('Chatbot UI Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  
  test('Chatbot component exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'components', 'Chatbot.jsx'),
      path.join(frontendPath, 'components', 'Chatbot.tsx'),
      path.join(frontendPath, 'components', 'ChatBot.jsx'),
      path.join(frontendPath, 'components', 'Chat.jsx'),
      path.join(frontendPath, 'components', 'chat', 'Chatbot.jsx'),
      path.join(frontendPath, 'components', 'chat', 'ChatWidget.jsx'),
      path.join(frontendPath, 'components', 'ChatWidget.jsx'),
      path.join(frontendPath, 'components', 'AIChatbot.jsx'),
      path.join(frontendPath, 'components', 'AIChat.jsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Chatbot has widget/panel styling', () => {
    const chatFiles = findChatbotFiles();
    let hasWidgetStyling = false;

    for (const file of chatFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const widgetPatterns = [
        /widget/,
        /panel/,
        /modal/,
        /dialog/,
        /popup/,
        /floating/,
        /fixed/,
        /position.*fixed/,
        /z-index/
      ];
      
      if (widgetPatterns.some(pattern => pattern.test(content))) {
        hasWidgetStyling = true;
        break;
      }
    }

    expect(hasWidgetStyling).toBe(true);
  });

  test('Chatbot has toggle functionality', () => {
    const chatFiles = findChatbotFiles();
    let hasToggle = false;

    for (const file of chatFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const togglePatterns = [
        /toggle/,
        /isopen/,
        /open/,
        /show/,
        /visible/,
        /setopen/,
        /setshow/,
        /onclick/,
        /handleopen/,
        /handleclose/
      ];
      
      if (togglePatterns.some(pattern => pattern.test(content))) {
        hasToggle = true;
        break;
      }
    }

    expect(hasToggle).toBe(true);
  });

  test('Chatbot has message input field', () => {
    const chatFiles = findChatbotFiles();
    let hasInput = false;

    for (const file of chatFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const inputPatterns = [
        /input/,
        /textarea/,
        /message/,
        /type.*text/,
        /placeholder/,
        /value.*message/,
        /setmessage/
      ];
      
      if (inputPatterns.some(pattern => pattern.test(content))) {
        hasInput = true;
        break;
      }
    }

    expect(hasInput).toBe(true);
  });

  test('Chatbot has send/submit button', () => {
    const chatFiles = findChatbotFiles();
    let hasSendButton = false;

    for (const file of chatFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const sendPatterns = [
        /send/,
        /submit/,
        /handlesubmit/,
        /handlesend/,
        /onsubmit/,
        /button.*send/,
        /button.*submit/
      ];
      
      if (sendPatterns.some(pattern => pattern.test(content))) {
        hasSendButton = true;
        break;
      }
    }

    expect(hasSendButton).toBe(true);
  });

  test('Chatbot displays message history', () => {
    const chatFiles = findChatbotFiles();
    let hasMessageHistory = false;

    for (const file of chatFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const historyPatterns = [
        /messages/i,
        /\.map\(/,
        /history/i,
        /conversation/i,
        /chat.*history/i,
        /message.*list/i,
        /messages\./
      ];
      
      if (historyPatterns.some(pattern => pattern.test(content))) {
        hasMessageHistory = true;
        break;
      }
    }

    expect(hasMessageHistory).toBe(true);
  });

  test('Chatbot has scrollable chat area', () => {
    const chatFiles = findChatbotFiles();
    let hasScrollableArea = false;

    for (const file of chatFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const scrollPatterns = [
        /overflow/,
        /scroll/,
        /overflow-y/,
        /overflow-auto/,
        /overflow-scroll/,
        /max-height/,
        /height.*overflow/
      ];
      
      if (scrollPatterns.some(pattern => pattern.test(content))) {
        hasScrollableArea = true;
        break;
      }
    }

    expect(hasScrollableArea).toBe(true);
  });

  test('Chatbot integrates with blog pages', () => {
    const allFiles = [];
    const searchDirs = [
      path.join(frontendPath, 'components'),
      path.join(frontendPath, 'pages'),
      path.join(frontendPath, 'app')
    ];

    for (const dir of searchDirs) {
      if (fs.existsSync(dir)) {
        try {
          const files = fs.readdirSync(dir, { recursive: true });
          files.forEach(file => {
            const filePath = path.join(dir, file);
            if (fs.statSync(filePath).isFile() && file.match(/\.(jsx|tsx|js|ts)$/)) {
              allFiles.push(filePath);
            }
          });
        } catch (err) {
          // Skip
        }
      }
    }

    let hasChatbotIntegration = false;

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const integrationPatterns = [
        /import.*chat/i,
        /import.*bot/i,
        /<chatbot/i,
        /<chat/i,
        /<aiChat/i
      ];
      
      if (integrationPatterns.some(pattern => pattern.test(content))) {
        hasChatbotIntegration = true;
        break;
      }
    }

    expect(hasChatbotIntegration).toBe(true);
  });
});

// Helper function to find chatbot files
function findChatbotFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const chatFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'pages'),
    path.join(frontendPath, 'app')
  ];

  const keywords = ['chat', 'bot', 'ai'];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(jsx|tsx|js|ts)$/)) {
            const fileName = file.toLowerCase();
            if (keywords.some(keyword => fileName.includes(keyword))) {
              chatFiles.push(filePath);
            }
          }
        });
      } catch (err) {
        // Skip if recursive option not supported
      }
    }
  }

  return chatFiles;
}
