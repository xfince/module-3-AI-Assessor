/**
 * tests/backend/validation.test.js
 * Tests for Data Validation Implementation (criterion_8)
 */

const fs = require('fs');
const path = require('path');

describe('Data Validation Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('Mongoose models have schema validation', () => {
    const modelFiles = findModelFiles();
    let hasSchemaValidation = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const validationPatterns = [
        /required:\s*true/i,
        /required:\s*\[true/i,
        /minlength:/i,
        /maxlength:/i,
        /min:/i,
        /max:/i,
        /enum:/i,
        /validate:/i,
        /match:/i,
        /type:\s*String.*required/i
      ];
      
      if (validationPatterns.some(pattern => pattern.test(content))) {
        hasSchemaValidation = true;
        break;
      }
    }

    expect(hasSchemaValidation).toBe(true);
  });

  test('Required fields are validated in models', () => {
    const modelFiles = findModelFiles();
    let hasRequiredFields = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8');
      
      if (/required:\s*true/i.test(content) || /required:\s*\[true/i.test(content)) {
        hasRequiredFields = true;
        break;
      }
    }

    expect(hasRequiredFields).toBe(true);
  });

  test('Email validation is implemented', () => {
    const modelFiles = findModelFiles();
    let hasEmailValidation = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const emailPatterns = [
        /type:\s*String.*match:/i,
        /validate.*email/i,
        /email.*validator/i,
        /match:.*@/,
        /lowercase:\s*true/i,
        /unique:\s*true.*email/i
      ];
      
      if (emailPatterns.some(pattern => pattern.test(content))) {
        hasEmailValidation = true;
        break;
      }
    }

    expect(hasEmailValidation).toBe(true);
  });

  test('Controllers validate input data', () => {
    const controllerFiles = findControllerFiles();
    let validatesInput = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const validationPatterns = [
        /if\s*\(\s*!.*\)/,
        /\.isEmpty\(\)/i,
        /validationResult/i,
        /express-validator/i,
        /check\(/i,
        /body\(/i,
        /validate/i,
        /joi/i,
        /yup/i
      ];
      
      if (validationPatterns.some(pattern => pattern.test(content))) {
        validatesInput = true;
        break;
      }
    }

    expect(validatesInput).toBe(true);
  });

  test('Validation library is used (express-validator, Joi, etc.)', () => {
    const packageJsonPath = path.join(backendPath, 'package.json');
    
    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      const dependencies = { 
        ...packageJson.dependencies, 
        ...packageJson.devDependencies 
      };
      
      const hasValidator = 'express-validator' in dependencies || 
                          'joi' in dependencies ||
                          'yup' in dependencies ||
                          'validator' in dependencies;
      
      expect(hasValidator).toBe(true);
    } else {
      // Check if validation library is imported in files
      const allFiles = [...findControllerFiles(), ...findMiddlewareFiles()];
      let usesValidator = false;

      for (const file of allFiles) {
        const content = fs.readFileSync(file, 'utf8');
        if (/express-validator|joi|yup|validator/i.test(content)) {
          usesValidator = true;
          break;
        }
      }

      expect(usesValidator).toBe(true);
    }
  });

  test('String length validation is implemented', () => {
    const modelFiles = findModelFiles();
    let hasLengthValidation = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const lengthPatterns = [
        /minlength:/i,
        /maxlength:/i,
        /minLength:/i,
        /maxLength:/i,
        /min:\s*\d+/,
        /max:\s*\d+/
      ];
      
      if (lengthPatterns.some(pattern => pattern.test(content))) {
        hasLengthValidation = true;
        break;
      }
    }

    expect(hasLengthValidation).toBe(true);
  });

  test('Data type validation is enforced', () => {
    const modelFiles = findModelFiles();
    let hasTypeValidation = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const typePatterns = [
        /type:\s*String/i,
        /type:\s*Number/i,
        /type:\s*Date/i,
        /type:\s*Boolean/i,
        /type:\s*Array/i,
        /type:\s*ObjectId/i
      ];
      
      if (typePatterns.some(pattern => pattern.test(content))) {
        hasTypeValidation = true;
        break;
      }
    }

    expect(hasTypeValidation).toBe(true);
  });

  test('Validation middleware exists', () => {
    const middlewareFiles = findMiddlewareFiles();
    let hasValidationMiddleware = false;

    for (const file of middlewareFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const validationPatterns = [
        /validate/i,
        /validation/i,
        /check/i,
        /body\(/i,
        /validationResult/i
      ];
      
      if (validationPatterns.some(pattern => pattern.test(content))) {
        hasValidationMiddleware = true;
        break;
      }
    }

    expect(hasValidationMiddleware).toBe(true);
  });

  test('Enum validation is used where appropriate', () => {
    const modelFiles = findModelFiles();
    let hasEnumValidation = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8');
      
      if (/enum:/i.test(content)) {
        hasEnumValidation = true;
        break;
      }
    }

    expect(hasEnumValidation).toBe(true);
  });

  test('Custom validation functions are implemented', () => {
    const modelFiles = findModelFiles();
    let hasCustomValidation = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const customValidationPatterns = [
        /validate:\s*{/i,
        /validator:\s*function/i,
        /validator:\s*\(/i,
        /custom\s*:/i
      ];
      
      if (customValidationPatterns.some(pattern => pattern.test(content))) {
        hasCustomValidation = true;
        break;
      }
    }

    expect(hasCustomValidation).toBe(true);
  });
});

// Helper functions
function findModelFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const modelFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'models'),
    path.join(backendPath, 'src', 'models')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            modelFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            modelFiles.push(filePath);
          }
        });
      }
    }
  }

  return modelFiles;
}

function findControllerFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const controllerFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'controllers'),
    path.join(backendPath, 'src', 'controllers')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            controllerFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            controllerFiles.push(filePath);
          }
        });
      }
    }
  }

  return controllerFiles;
}

function findMiddlewareFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const middlewareFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'middleware'),
    path.join(backendPath, 'middlewares'),
    path.join(backendPath, 'src', 'middleware')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            middlewareFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            middlewareFiles.push(filePath);
          }
        });
      }
    }
  }

  return middlewareFiles;
}
