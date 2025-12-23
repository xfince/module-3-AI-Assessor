/**
 * tests/backend/auth.test.js
 * Tests for Backend Authentication Implementation (criterion_6)
 */

const fs = require('fs');
const path = require('path');

describe('Backend Authentication Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('Authentication controller exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'controllers', 'authController.js'),
      path.join(backendPath, 'controllers', 'authController.ts'),
      path.join(backendPath, 'controllers', 'auth.js'),
      path.join(backendPath, 'controllers', 'userController.js'),
      path.join(backendPath, 'src', 'controllers', 'authController.js'),
      path.join(backendPath, 'src', 'controllers', 'auth.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Authentication routes exist', () => {
    const possiblePaths = [
      path.join(backendPath, 'routes', 'auth.js'),
      path.join(backendPath, 'routes', 'auth.ts'),
      path.join(backendPath, 'routes', 'authRoutes.js'),
      path.join(backendPath, 'routes', 'userRoutes.js'),
      path.join(backendPath, 'src', 'routes', 'auth.js'),
      path.join(backendPath, 'src', 'routes', 'authRoutes.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Signup endpoint is implemented', () => {
    const authFiles = findAuthFiles('controller', 'route');
    let hasSignup = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const signupPatterns = [
        /signup/i,
        /register/i,
        /\/signup/,
        /\/register/,
        /post.*signup/i,
        /post.*register/i
      ];
      
      if (signupPatterns.some(pattern => pattern.test(content))) {
        hasSignup = true;
        break;
      }
    }

    expect(hasSignup).toBe(true);
  });

  test('Login endpoint is implemented', () => {
    const authFiles = findAuthFiles('controller', 'route');
    let hasLogin = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const loginPatterns = [
        /login/i,
        /signin/i,
        /\/login/,
        /\/signin/,
        /post.*login/i,
        /post.*signin/i
      ];
      
      if (loginPatterns.some(pattern => pattern.test(content))) {
        hasLogin = true;
        break;
      }
    }

    expect(hasLogin).toBe(true);
  });

  test('JWT is used for authentication', () => {
    const authFiles = findAuthFiles();
    let usesJWT = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const jwtPatterns = [
        /jsonwebtoken/i,
        /jwt\./i,
        /jwt\.sign/i,
        /jwt\.verify/i,
        /import.*jwt/i,
        /require.*jsonwebtoken/i,
        /token/i
      ];
      
      if (jwtPatterns.some(pattern => pattern.test(content))) {
        usesJWT = true;
        break;
      }
    }

    expect(usesJWT).toBe(true);
  });

  test('Authentication middleware exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'middleware', 'auth.js'),
      path.join(backendPath, 'middleware', 'auth.ts'),
      path.join(backendPath, 'middleware', 'authenticate.js'),
      path.join(backendPath, 'middleware', 'authMiddleware.js'),
      path.join(backendPath, 'src', 'middleware', 'auth.js'),
      path.join(backendPath, 'middlewares', 'auth.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Authentication middleware verifies tokens', () => {
    const middlewareFiles = findAuthFiles('middleware');
    let verifiesToken = false;

    for (const file of middlewareFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const verifyPatterns = [
        /jwt\.verify/i,
        /verify.*token/i,
        /authorization/i,
        /bearer/i,
        /req\.headers/i,
        /authenticate/i
      ];
      
      if (verifyPatterns.some(pattern => pattern.test(content))) {
        verifiesToken = true;
        break;
      }
    }

    expect(verifiesToken).toBe(true);
  });

  test('Protected routes use authentication middleware', () => {
    const routeFiles = findAuthFiles('route');
    let usesAuthMiddleware = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const middlewarePatterns = [
        /auth/i,
        /authenticate/i,
        /protect/i,
        /middleware/i,
        /verifyToken/i,
        /isAuth/i
      ];
      
      if (middlewarePatterns.some(pattern => pattern.test(content))) {
        usesAuthMiddleware = true;
        break;
      }
    }

    expect(usesAuthMiddleware).toBe(true);
  });

  test('User model exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'models', 'User.js'),
      path.join(backendPath, 'models', 'User.ts'),
      path.join(backendPath, 'models', 'user.js'),
      path.join(backendPath, 'models', 'userModel.js'),
      path.join(backendPath, 'src', 'models', 'User.js'),
      path.join(backendPath, 'src', 'models', 'user.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Token expiration is configured', () => {
    const authFiles = findAuthFiles();
    let hasExpiration = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const expirationPatterns = [
        /expiresIn/i,
        /expires/i,
        /expiry/i,
        /maxAge/i,
        /exp:/,
        /['"]1[dh]/,  // Common token expiration formats like '1d', '1h'
        /['"]24h/,
        /['"]7d/
      ];
      
      if (expirationPatterns.some(pattern => pattern.test(content))) {
        hasExpiration = true;
        break;
      }
    }

    expect(hasExpiration).toBe(true);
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
    path.join(backendPath, 'models'),
    path.join(backendPath, 'src', 'controllers'),
    path.join(backendPath, 'src', 'routes'),
    path.join(backendPath, 'src', 'middleware'),
    path.join(backendPath, 'src', 'models')
  ];

  const defaultKeywords = keywords.length > 0 ? keywords : ['auth', 'user', 'login', 'signup'];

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
        // Skip if recursive option not supported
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
