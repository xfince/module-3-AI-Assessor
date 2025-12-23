/**
 * tests/security/password-hashing.test.js
 * Tests for Password Security Implementation (criterion_6)
 */

const fs = require('fs');
const path = require('path');

describe('Password Hashing Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('bcrypt package is used for password hashing', () => {
    const packageJsonPath = path.join(backendPath, 'package.json');
    
    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      const dependencies = { 
        ...packageJson.dependencies, 
        ...packageJson.devDependencies 
      };
      
      const hasBcrypt = 'bcrypt' in dependencies || 
                        'bcryptjs' in dependencies ||
                        'bcrypt-nodejs' in dependencies;
      
      expect(hasBcrypt).toBe(true);
    } else {
      // Check if bcrypt is imported in files
      const authFiles = findAuthFiles();
      let usesBcrypt = false;

      for (const file of authFiles) {
        const content = fs.readFileSync(file, 'utf8');
        if (/bcrypt/i.test(content)) {
          usesBcrypt = true;
          break;
        }
      }

      expect(usesBcrypt).toBe(true);
    }
  });

  test('Passwords are hashed before saving', () => {
    const authFiles = findAuthFiles('controller', 'model', 'user');
    let hashesPassword = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const hashPatterns = [
        /bcrypt\.hash/i,
        /bcrypt\.genSalt/i,
        /hash.*password/i,
        /password.*hash/i,
        /hashPassword/i,
        /\.hash\(/,
        /await.*hash/i,
        /pre.*save/i  // Mongoose pre-save hook
      ];
      
      if (hashPatterns.some(pattern => pattern.test(content))) {
        hashesPassword = true;
        break;
      }
    }

    expect(hashesPassword).toBe(true);
  });

  test('Password comparison is implemented for login', () => {
    const authFiles = findAuthFiles('controller', 'model', 'user', 'login');
    let comparesPassword = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const comparePatterns = [
        /bcrypt\.compare/i,
        /compare.*password/i,
        /password.*compare/i,
        /comparePassword/i,
        /\.compare\(/,
        /matchPassword/i,
        /isValidPassword/i,
        /checkPassword/i
      ];
      
      if (comparePatterns.some(pattern => pattern.test(content))) {
        comparesPassword = true;
        break;
      }
    }

    expect(comparesPassword).toBe(true);
  });

  test('Salt rounds are configured (10+)', () => {
    const authFiles = findAuthFiles();
    let hasSaltRounds = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const saltPatterns = [
        /genSalt/i,
        /saltRounds/i,
        /salt\s*=\s*\d+/i,
        /rounds/i,
        /bcrypt\.hash.*\d+/,
        /10\s*\)/  // Common salt round value
      ];
      
      if (saltPatterns.some(pattern => pattern.test(content))) {
        hasSaltRounds = true;
        break;
      }
    }

    expect(hasSaltRounds).toBe(true);
  });

  test('Plain text passwords are not stored', () => {
    const authFiles = findAuthFiles('controller', 'model');
    let avoidsPlainText = true;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      
      // Check for suspicious patterns that might indicate plain text password storage
      const plainTextPatterns = [
        /password:\s*req\.body\.password/,
        /password:\s*password\s*[,}]/,
        /user\.password\s*=\s*req\.body\.password/,
        /\.create\(.*password:\s*[^h]/  // Creating without hashing
      ];
      
      // If we find hash/bcrypt near password, it's good
      const hasHashing = /hash|bcrypt/i.test(content);
      
      if (!hasHashing && plainTextPatterns.some(pattern => pattern.test(content))) {
        avoidsPlainText = false;
        break;
      }
    }

    expect(avoidsPlainText).toBe(true);
  });

  test('User model has password field', () => {
    const modelFiles = findAuthFiles('model', 'user', 'schema');
    let hasPasswordField = false;

    for (const file of modelFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      
      if (content.includes('password')) {
        hasPasswordField = true;
        break;
      }
    }

    expect(hasPasswordField).toBe(true);
  });

  test('Password validation is implemented', () => {
    const authFiles = findAuthFiles();
    let hasValidation = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const validationPatterns = [
        /password.*required/i,
        /minlength/i,
        /minLength/i,
        /password.*length/i,
        /validate.*password/i,
        /password.*\d+/  // Password with number requirement
      ];
      
      if (validationPatterns.some(pattern => pattern.test(content))) {
        hasValidation = true;
        break;
      }
    }

    expect(hasValidation).toBe(true);
  });
});

// Helper function to find authentication-related files
function findAuthFiles(...keywords) {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const authFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'controllers'),
    path.join(backendPath, 'routes'),
    path.join(backendPath, 'models'),
    path.join(backendPath, 'src', 'controllers'),
    path.join(backendPath, 'src', 'routes'),
    path.join(backendPath, 'src', 'models')
  ];

  const defaultKeywords = keywords.length > 0 ? keywords : ['auth', 'user', 'login', 'signup', 'password'];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            const fileName = file.toLowerCase();
            if (defaultKeywords.some(keyword => fileName.includes(keyword))) {
              authFiles.push(filePath);
            }
          }
        });
      } catch (err) {
        try {
          const files = fs.readdirSync(dir);
          files.forEach(file => {
            const filePath = path.join(dir, file);
            if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
              const fileName = file.toLowerCase();
              if (defaultKeywords.some(keyword => fileName.includes(keyword))) {
                authFiles.push(filePath);
              }
            }
          });
        } catch (e) {
          // Skip
        }
      }
    }
  }

  return authFiles;
}
