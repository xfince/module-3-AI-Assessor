/**
 * tests/backend/jwt.test.js
 * Tests for JWT Implementation (criterion_6)
 */

const fs = require('fs');
const path = require('path');

describe('JWT Implementation Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('JWT package is installed', () => {
    const packageJsonPath = path.join(backendPath, 'package.json');
    
    if (fs.existsSync(packageJsonPath)) {
      const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
      const dependencies = { 
        ...packageJson.dependencies, 
        ...packageJson.devDependencies 
      };
      
      const hasJWT = 'jsonwebtoken' in dependencies || 'jwt' in dependencies;
      
      expect(hasJWT).toBe(true);
    } else {
      // Check if JWT is imported in files
      const authFiles = findAuthFiles();
      let usesJWT = false;

      for (const file of authFiles) {
        const content = fs.readFileSync(file, 'utf8');
        if (/jsonwebtoken|jwt/i.test(content)) {
          usesJWT = true;
          break;
        }
      }

      expect(usesJWT).toBe(true);
    }
  });

  test('JWT tokens are generated on login/signup', () => {
    const authFiles = findAuthFiles('controller', 'auth', 'login', 'signup');
    let generatesToken = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const tokenGenPatterns = [
        /jwt\.sign/i,
        /sign\(/,
        /generateToken/i,
        /createToken/i,
        /token\s*=\s*jwt/i,
        /signToken/i
      ];
      
      if (tokenGenPatterns.some(pattern => pattern.test(content))) {
        generatesToken = true;
        break;
      }
    }

    expect(generatesToken).toBe(true);
  });

  test('JWT tokens are verified in middleware', () => {
    const middlewareFiles = findAuthFiles('middleware', 'auth');
    let verifiesToken = false;

    for (const file of middlewareFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const verifyPatterns = [
        /jwt\.verify/i,
        /verify\(/,
        /verifyToken/i,
        /decode/i,
        /\.verify\(/
      ];
      
      if (verifyPatterns.some(pattern => pattern.test(content))) {
        verifiesToken = true;
        break;
      }
    }

    expect(verifiesToken).toBe(true);
  });

  test('JWT secret is used from environment variables', () => {
    const authFiles = findAuthFiles();
    let usesEnvSecret = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const envSecretPatterns = [
        /process\.env\.JWT_SECRET/i,
        /process\.env\.SECRET/i,
        /process\.env\.TOKEN_SECRET/i,
        /JWT_SECRET/i,
        /TOKEN_SECRET/i,
        /env\.JWT/i
      ];
      
      if (envSecretPatterns.some(pattern => pattern.test(content))) {
        usesEnvSecret = true;
        break;
      }
    }

    expect(usesEnvSecret).toBe(true);
  });

  test('Authorization header is checked', () => {
    const middlewareFiles = findAuthFiles('middleware', 'auth');
    let checksAuthHeader = false;

    for (const file of middlewareFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const headerPatterns = [
        /authorization/i,
        /req\.headers\.authorization/i,
        /req\.headers\['authorization'\]/i,
        /getHeader.*authorization/i,
        /bearer/i,
        /Authorization/
      ];
      
      if (headerPatterns.some(pattern => pattern.test(content))) {
        checksAuthHeader = true;
        break;
      }
    }

    expect(checksAuthHeader).toBe(true);
  });

  test('Bearer token format is used', () => {
    const authFiles = findAuthFiles();
    let usesBearerFormat = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const bearerPatterns = [
        /bearer/i,
        /Bearer/,
        /split\(['"]bearer\s+['"\)]/i,
        /startsWith\(['"]Bearer/i,
        /\.replace\(['"]Bearer\s*/i
      ];
      
      if (bearerPatterns.some(pattern => pattern.test(content))) {
        usesBearerFormat = true;
        break;
      }
    }

    expect(usesBearerFormat).toBe(true);
  });

  test('User info is attached to request after verification', () => {
    const middlewareFiles = findAuthFiles('middleware', 'auth');
    let attachesUser = false;

    for (const file of middlewareFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const attachPatterns = [
        /req\.user/i,
        /req\.userId/i,
        /request\.user/i,
        /req\.currentUser/i,
        /req\.decoded/i,
        /req\['user'\]/
      ];
      
      if (attachPatterns.some(pattern => pattern.test(content))) {
        attachesUser = true;
        break;
      }
    }

    expect(attachesUser).toBe(true);
  });

  test('Token errors are handled', () => {
    const middlewareFiles = findAuthFiles('middleware', 'auth');
    let handlesErrors = false;

    for (const file of middlewareFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const errorPatterns = [
        /catch/,
        /try\s*{/,
        /\.catch\(/,
        /error/i,
        /invalid.*token/i,
        /expired/i,
        /unauthorized/i,
        /401/
      ];
      
      if (errorPatterns.some(pattern => pattern.test(content))) {
        handlesErrors = true;
        break;
      }
    }

    expect(handlesErrors).toBe(true);
  });

  test('Token contains user identification payload', () => {
    const authFiles = findAuthFiles('controller', 'auth');
    let hasUserPayload = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const payloadPatterns = [
        /sign\(\s*\{.*id/i,
        /sign\(\s*\{.*userId/i,
        /sign\(\s*\{.*_id/i,
        /sign\(\s*\{.*email/i,
        /payload.*user/i,
        /\{.*id:.*user/i
      ];
      
      if (payloadPatterns.some(pattern => pattern.test(content))) {
        hasUserPayload = true;
        break;
      }
    }

    expect(hasUserPayload).toBe(true);
  });

  test('Tokens are sent in response', () => {
    const authFiles = findAuthFiles('controller', 'auth', 'login', 'signup');
    let sendsToken = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const responsePatterns = [
        /res\.json\(.*token/i,
        /response.*token/i,
        /return.*token/i,
        /send.*token/i,
        /\.token/,
        /token:/
      ];
      
      if (responsePatterns.some(pattern => pattern.test(content))) {
        sendsToken = true;
        break;
      }
    }

    expect(sendsToken).toBe(true);
  });
});

// Helper function to find authentication-related files
function findAuthFiles(...keywords) {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const authFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'controllers'),
    path.join(backendPath, 'routes'),
    path.join(backendPath, 'middleware'),
    path.join(backendPath, 'middlewares'),
    path.join(backendPath, 'src', 'controllers'),
    path.join(backendPath, 'src', 'routes'),
    path.join(backendPath, 'src', 'middleware')
  ];

  const defaultKeywords = keywords.length > 0 ? keywords : ['auth', 'jwt', 'token', 'login', 'signup'];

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
