/**
 * tests/frontend/input-validation.test.js
 * Tests for Input Validation in Forms (criterion_3)
 */

const fs = require('fs');
const path = require('path');

describe('Input Validation Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  
  test('Forms implement client-side validation', () => {
    const formFiles = findFormFiles();
    let hasValidation = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const validationPatterns = [
        /required/i,
        /validate/i,
        /validation/i,
        /validator/i,
        /schema/i,
        /yup/i,
        /zod/i,
        /formik/i,
        /react-hook-form/
      ];
      
      if (validationPatterns.some(pattern => pattern.test(content))) {
        hasValidation = true;
        break;
      }
    }

    expect(hasValidation).toBe(true);
  });

  test('Email validation is implemented', () => {
    const formFiles = findFormFiles();
    let hasEmailValidation = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const emailPatterns = [
        /email.*validation/i,
        /validate.*email/i,
        /type.*=.*"email"/,
        /@.*\./,  // Simple email regex pattern
        /email.*required/i,
        /\.email\(\)/,
        /email\(\)\.required/
      ];
      
      if (emailPatterns.some(pattern => pattern.test(content))) {
        hasEmailValidation = true;
        break;
      }
    }

    expect(hasEmailValidation).toBe(true);
  });

  test('Password validation is implemented', () => {
    const formFiles = findFormFiles();
    let hasPasswordValidation = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const passwordPatterns = [
        /password.*validation/i,
        /validate.*password/i,
        /password.*required/i,
        /minLength/i,
        /min\(.*password/i,
        /password.*length/i,
        /\.min\(\d+\)/,
        /password.*\d+.*character/i
      ];
      
      if (passwordPatterns.some(pattern => pattern.test(content))) {
        hasPasswordValidation = true;
        break;
      }
    }

    expect(hasPasswordValidation).toBe(true);
  });

  test('Error messages are displayed to users', () => {
    const formFiles = findFormFiles();
    let hasErrorDisplay = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const errorDisplayPatterns = [
        /error.*message/i,
        /\{.*error.*\}/,
        /error\s*&&/,
        /errors\./,
        /\.errors/,
        /errorMessage/,
        /setError/,
        /toast.*error/i,
        /alert.*error/i
      ];
      
      if (errorDisplayPatterns.some(pattern => pattern.test(content))) {
        hasErrorDisplay = true;
        break;
      }
    }

    expect(hasErrorDisplay).toBe(true);
  });

  test('Success feedback is implemented', () => {
    const formFiles = findFormFiles();
    let hasSuccessFeedback = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const successPatterns = [
        /success/i,
        /toast.*success/i,
        /alert.*success/i,
        /notification/i,
        /message.*success/i,
        /navigate\(/,
        /router\.push/,
        /redirect/i
      ];
      
      if (successPatterns.some(pattern => pattern.test(content))) {
        hasSuccessFeedback = true;
        break;
      }
    }

    expect(hasSuccessFeedback).toBe(true);
  });

  test('Form fields have proper labels or placeholders', () => {
    const formFiles = findFormFiles();
    let hasProperLabels = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const labelPatterns = [
        /<label/i,
        /htmlFor/,
        /placeholder/i,
        /aria-label/i
      ];
      
      if (labelPatterns.some(pattern => pattern.test(content))) {
        hasProperLabels = true;
        break;
      }
    }

    expect(hasProperLabels).toBe(true);
  });

  test('Disabled button state during submission', () => {
    const formFiles = findFormFiles();
    let hasDisabledState = false;

    for (const file of formFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const disabledPatterns = [
        /disabled.*isLoading/i,
        /disabled.*loading/i,
        /disabled.*isPending/i,
        /disabled=\{/,
        /button.*disabled/i
      ];
      
      if (disabledPatterns.some(pattern => pattern.test(content))) {
        hasDisabledState = true;
        break;
      }
    }

    expect(hasDisabledState).toBe(true);
  });
});

// Helper function to find form files
function findFormFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const formFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'pages'),
    path.join(frontendPath, 'app')
  ];

  const keywords = ['form', 'login', 'signup', 'register', 'auth'];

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
