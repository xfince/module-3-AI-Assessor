/**
 * tests/frontend/forms.test.js
 * Tests for Forms & Inputs (criterion_3)
 */

const fs = require('fs');
const path = require('path');

describe('Forms & Inputs Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  
  test('Login form component exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'components', 'LoginForm.jsx'),
      path.join(frontendPath, 'components', 'LoginForm.tsx'),
      path.join(frontendPath, 'components', 'login', 'LoginForm.jsx'),
      path.join(frontendPath, 'pages', 'login.jsx'),
      path.join(frontendPath, 'pages', 'login.tsx'),
      path.join(frontendPath, 'app', 'login', 'page.jsx'),
      path.join(frontendPath, 'app', 'login', 'page.tsx'),
      path.join(frontendPath, 'app', '(auth)', 'login', 'page.jsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Signup form component exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'components', 'SignupForm.jsx'),
      path.join(frontendPath, 'components', 'SignupForm.tsx'),
      path.join(frontendPath, 'components', 'signup', 'SignupForm.jsx'),
      path.join(frontendPath, 'pages', 'signup.jsx'),
      path.join(frontendPath, 'pages', 'signup.tsx'),
      path.join(frontendPath, 'pages', 'register.jsx'),
      path.join(frontendPath, 'app', 'signup', 'page.jsx'),
      path.join(frontendPath, 'app', 'signup', 'page.tsx'),
      path.join(frontendPath, 'app', 'register', 'page.jsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Login form has email and password fields', () => {
    const formFiles = findFormFiles('login');
    let hasRequiredFields = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const hasEmail = content.includes('email') || content.includes('username');
      const hasPassword = content.includes('password');
      
      if (hasEmail && hasPassword) {
        hasRequiredFields = true;
        break;
      }
    }

    expect(hasRequiredFields).toBe(true);
  });

  test('Signup form has required fields', () => {
    const formFiles = findFormFiles('signup', 'register');
    let hasRequiredFields = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const hasEmail = content.includes('email');
      const hasPassword = content.includes('password');
      const hasName = content.includes('name') || content.includes('username');
      
      if (hasEmail && hasPassword && hasName) {
        hasRequiredFields = true;
        break;
      }
    }

    expect(hasRequiredFields).toBe(true);
  });

  test('Forms include form submission handling', () => {
    const formFiles = findFormFiles('login', 'signup', 'register', 'form');
    let hasSubmitHandler = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const submitPatterns = [
        /onSubmit/,
        /handleSubmit/,
        /submitForm/,
        /preventDefault\(\)/,
        /<form/i
      ];
      
      if (submitPatterns.some(pattern => pattern.test(content))) {
        hasSubmitHandler = true;
        break;
      }
    }

    expect(hasSubmitHandler).toBe(true);
  });

  test('Forms have loading state handling', () => {
    const formFiles = findFormFiles('login', 'signup', 'register', 'form');
    let hasLoadingState = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const loadingPatterns = [
        /isLoading/,
        /loading/,
        /isPending/,
        /disabled.*loading/i,
        /spinner/i,
        /Loading\.\.\./
      ];
      
      if (loadingPatterns.some(pattern => pattern.test(content))) {
        hasLoadingState = true;
        break;
      }
    }

    expect(hasLoadingState).toBe(true);
  });

  test('Forms include error handling', () => {
    const formFiles = findFormFiles('login', 'signup', 'register', 'form');
    let hasErrorHandling = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const errorPatterns = [
        /error/i,
        /catch/,
        /\.catch\(/,
        /try\s*{/,
        /setError/,
        /errorMessage/
      ];
      
      if (errorPatterns.some(pattern => pattern.test(content))) {
        hasErrorHandling = true;
        break;
      }
    }

    expect(hasErrorHandling).toBe(true);
  });
});

// Helper function to find form files
function findFormFiles(...keywords) {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const formFiles = [];
  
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
            const fileName = file.toLowerCase();
            if (keywords.some(keyword => fileName.includes(keyword))) {
              formFiles.push(filePath);
            }
          }
        });
      } catch (err) {
        // Skip if recursive option not supported
      }
    }
  }

  return formFiles;
}
