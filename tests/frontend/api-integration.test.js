/**
 * tests/frontend/api-integration.test.js
 * Tests for Frontend API Integration Quality (criterion_9)
 */

const fs = require('fs');
const path = require('path');

describe('Frontend API Integration Quality Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  
  test('Token storage mechanism exists', () => {
    const allFiles = findAllFrontendFiles();
    let hasTokenStorage = false;

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const storagePatterns = [
        /localStorage\.setItem.*token/i,
        /sessionStorage\.setItem.*token/i,
        /cookies.*token/i,
        /setCookie.*token/i,
        /token.*storage/i
      ];
      
      if (storagePatterns.some(pattern => pattern.test(content))) {
        hasTokenStorage = true;
        break;
      }
    }

    expect(hasTokenStorage).toBe(true);
  });

  test('Token is retrieved for authenticated requests', () => {
    const apiFiles = findApiFiles();
    let retrievesToken = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const retrievalPatterns = [
        /localStorage\.getItem.*token/i,
        /sessionStorage\.getItem.*token/i,
        /cookies\.get.*token/i,
        /getCookie.*token/i
      ];
      
      if (retrievalPatterns.some(pattern => pattern.test(content))) {
        retrievesToken = true;
        break;
      }
    }

    expect(retrievesToken).toBe(true);
  });

  test('Comments can be submitted to backend', () => {
    const componentFiles = findComponentFiles();
    let hasCommentSubmit = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const commentPatterns = [
        /comment.*post/i,
        /post.*comment/i,
        /submit.*comment/i,
        /api.*comment/i,
        /createComment/i,
        /addComment/i
      ];
      
      if (commentPatterns.some(pattern => pattern.test(content))) {
        hasCommentSubmit = true;
        break;
      }
    }

    expect(hasCommentSubmit).toBe(true);
  });

  test('Comments are displayed on blog detail pages', () => {
    const componentFiles = findComponentFiles();
    let displaysComments = false;

    for (const file of componentFiles) {
      const fileName = path.basename(file).toLowerCase();
      if (fileName.includes('detail') || fileName.includes('[id]') || fileName.includes('blog') || fileName.includes('post')) {
        const content = fs.readFileSync(file, 'utf8');
        if (/comment/i.test(content)) {
          displaysComments = true;
          break;
        }
      }
    }

    expect(displaysComments).toBe(true);
  });

  test('Create blog functionality exists', () => {
    const allFiles = findAllFrontendFiles();
    let hasCreateBlog = false;

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const createPatterns = [
        /create.*blog/i,
        /create.*post/i,
        /new.*blog/i,
        /new.*post/i,
        /add.*blog/i,
        /post.*api.*blogs?/i
      ];
      
      if (createPatterns.some(pattern => pattern.test(content))) {
        hasCreateBlog = true;
        break;
      }
    }

    expect(hasCreateBlog).toBe(true);
  });

  test('Edit blog functionality exists', () => {
    const allFiles = findAllFrontendFiles();
    let hasEditBlog = false;

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const editPatterns = [
        /edit.*blog/i,
        /edit.*post/i,
        /update.*blog/i,
        /update.*post/i,
        /put.*api.*blogs?/i,
        /patch.*api.*blogs?/i
      ];
      
      if (editPatterns.some(pattern => pattern.test(content))) {
        hasEditBlog = true;
        break;
      }
    }

    expect(hasEditBlog).toBe(true);
  });

  test('Delete blog functionality exists', () => {
    const allFiles = findAllFrontendFiles();
    let hasDeleteBlog = false;

    for (const file of allFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const deletePatterns = [
        /delete.*blog/i,
        /delete.*post/i,
        /remove.*blog/i,
        /remove.*post/i,
        /delete.*api.*blogs?/i,
        /handleDelete/i
      ];
      
      if (deletePatterns.some(pattern => pattern.test(content))) {
        hasDeleteBlog = true;
        break;
      }
    }

    expect(hasDeleteBlog).toBe(true);
  });

  test('API calls include proper HTTP methods', () => {
    const apiFiles = findApiFiles();
    let usesHttpMethods = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const methodPatterns = [
        /\.get\(/i,
        /\.post\(/i,
        /\.put\(/i,
        /\.patch\(/i,
        /\.delete\(/i,
        /method:\s*['"]GET/i,
        /method:\s*['"]POST/i,
        /method:\s*['"]DELETE/i
      ];
      
      if (methodPatterns.some(pattern => pattern.test(content))) {
        usesHttpMethods = true;
        break;
      }
    }

    expect(usesHttpMethods).toBe(true);
  });

  test('Response data is properly extracted', () => {
    const componentFiles = findComponentFiles();
    let extractsData = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const extractPatterns = [
        /response\.data/i,
        /res\.data/i,
        /\.then\(.*data/i,
        /\.json\(\)/i,
        /data\./i
      ];
      
      if (extractPatterns.some(pattern => pattern.test(content))) {
        extractsData = true;
        break;
      }
    }

    expect(extractsData).toBe(true);
  });

  test('User feedback is provided after operations', () => {
    const componentFiles = findComponentFiles();
    let providesFeedback = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const feedbackPatterns = [
        /toast/i,
        /alert/i,
        /notification/i,
        /snackbar/i,
        /message/i,
        /success.*message/i,
        /error.*message/i
      ];
      
      if (feedbackPatterns.some(pattern => pattern.test(content))) {
        providesFeedback = true;
        break;
      }
    }

    expect(providesFeedback).toBe(true);
  });
});

// Helper functions
function findApiFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const apiFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'services'),
    path.join(frontendPath, 'api'),
    path.join(frontendPath, 'lib'),
    path.join(frontendPath, 'utils'),
    path.join(frontendPath, 'src', 'services'),
    path.join(frontendPath, 'src', 'api'),
    path.join(frontendPath, 'src', 'lib')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts|jsx|tsx)$/)) {
            apiFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts|jsx|tsx)$/)) {
            apiFiles.push(filePath);
          }
        });
      }
    }
  }

  return apiFiles;
}

function findComponentFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const componentFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'pages'),
    path.join(frontendPath, 'app'),
    path.join(frontendPath, 'src', 'components'),
    path.join(frontendPath, 'src', 'pages')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(jsx|tsx)$/)) {
            componentFiles.push(filePath);
          }
        });
      } catch (err) {
        // Skip
      }
    }
  }

  return componentFiles.slice(0, 50);
}

function findAllFrontendFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const allFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'pages'),
    path.join(frontendPath, 'app'),
    path.join(frontendPath, 'services'),
    path.join(frontendPath, 'api'),
    path.join(frontendPath, 'lib'),
    path.join(frontendPath, 'src')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts|jsx|tsx)$/)) {
            allFiles.push(filePath);
          }
        });
      } catch (err) {
        // Skip
      }
    }
  }

  return allFiles.slice(0, 100);
}
