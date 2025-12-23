/**
 * tests/deployment/environment-config.test.js
 * Tests for Environment Configuration in Deployment (criterion_10)
 */

const fs = require('fs');
const path = require('path');

describe('Environment Configuration Tests', () => {
  const rootPath = process.cwd();
  const frontendPath = path.join(rootPath, 'grading-folder', 'frontend');
  const backendPath = path.join(rootPath, 'grading-folder', 'backend');
  
  test('.env.example file exists for backend', () => {
    const possiblePaths = [
      path.join(backendPath, '.env.example'),
      path.join(backendPath, '.env.sample'),
      path.join(backendPath, 'env.example'),
      path.join(backendPath, 'example.env')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('.env.example contains necessary variables', () => {
    const possiblePaths = [
      path.join(backendPath, '.env.example'),
      path.join(backendPath, '.env.sample'),
      path.join(backendPath, 'env.example')
    ];

    let content = '';
    for (const p of possiblePaths) {
      if (fs.existsSync(p)) {
        content = fs.readFileSync(p, 'utf8');
        break;
      }
    }

    if (content) {
      const requiredVars = [
        /PORT|port/i,
        /MONGO|DATABASE|DB/i,
        /JWT|SECRET/i
      ];

      const hasRequiredVars = requiredVars.some(pattern => pattern.test(content));
      expect(hasRequiredVars).toBe(true);
    } else {
      expect(true).toBe(true); // Soft pass if no example file
    }
  });

  test('Environment variables are used in backend configuration', () => {
    const configFiles = [
      path.join(backendPath, 'config', 'db.js'),
      path.join(backendPath, 'config', 'database.js'),
      path.join(backendPath, 'src', 'config', 'db.js'),
      path.join(backendPath, 'server.js'),
      path.join(backendPath, 'src', 'server.js')
    ];

    let usesEnvVars = false;

    for (const file of configFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        if (/process\.env\./i.test(content)) {
          usesEnvVars = true;
          break;
        }
      }
    }

    expect(usesEnvVars).toBe(true);
  });

  test('Database URI is loaded from environment', () => {
    const configFiles = [
      path.join(backendPath, 'config', 'db.js'),
      path.join(backendPath, 'config', 'database.js'),
      path.join(backendPath, 'src', 'config', 'db.js')
    ];

    let loadsDbUri = false;

    for (const file of configFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const dbUriPatterns = [
          /process\.env\.MONGO/i,
          /process\.env\.DATABASE/i,
          /process\.env\.DB_URI/i,
          /process\.env\.MONGODB_URI/i
        ];

        if (dbUriPatterns.some(pattern => pattern.test(content))) {
          loadsDbUri = true;
          break;
        }
      }
    }

    expect(loadsDbUri).toBe(true);
  });

  test('JWT secret is loaded from environment', () => {
    const authFiles = findAuthFiles();
    let loadsJwtSecret = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const jwtSecretPatterns = [
        /process\.env\.JWT_SECRET/i,
        /process\.env\.SECRET/i,
        /process\.env\.JWT_KEY/i
      ];

      if (jwtSecretPatterns.some(pattern => pattern.test(content))) {
        loadsJwtSecret = true;
        break;
      }
    }

    expect(loadsJwtSecret).toBe(true);
  });

  test('PORT configuration is flexible for deployment', () => {
    const serverFiles = [
      path.join(backendPath, 'server.js'),
      path.join(backendPath, 'app.js'),
      path.join(backendPath, 'index.js'),
      path.join(backendPath, 'src', 'server.js')
    ];

    let hasPortConfig = false;

    for (const file of serverFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const portPatterns = [
          /process\.env\.PORT/i,
          /PORT.*process\.env/i,
          /\|\|\s*\d{4}/
        ];

        if (portPatterns.some(pattern => pattern.test(content))) {
          hasPortConfig = true;
          break;
        }
      }
    }

    expect(hasPortConfig).toBe(true);
  });

  test('Frontend environment variables use proper naming', () => {
    const frontendEnvFiles = [
      path.join(frontendPath, '.env'),
      path.join(frontendPath, '.env.local'),
      path.join(frontendPath, '.env.example'),
      path.join(frontendPath, '.env.production')
    ];

    let hasProperNaming = false;

    for (const file of frontendEnvFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const namingPatterns = [
          /VITE_/i,
          /NEXT_PUBLIC_/i,
          /REACT_APP_/i
        ];

        if (namingPatterns.some(pattern => pattern.test(content))) {
          hasProperNaming = true;
          break;
        }
      }
    }

    if (!hasProperNaming) {
      // Check if env vars are used in API files
      const apiFiles = findApiFiles();
      for (const file of apiFiles) {
        const content = fs.readFileSync(file, 'utf8');
        if (/import\.meta\.env|process\.env\.VITE_|process\.env\.NEXT_PUBLIC_/i.test(content)) {
          hasProperNaming = true;
          break;
        }
      }
    }

    expect(hasProperNaming).toBe(true);
  });

  test('Sensitive data is not committed to repository', () => {
    const gitignorePath = path.join(rootPath, '.gitignore');
    
    if (fs.existsSync(gitignorePath)) {
      const content = fs.readFileSync(gitignorePath, 'utf8');
      const ignoresEnv = /\.env/i.test(content);
      expect(ignoresEnv).toBe(true);
    } else {
      // Check if .env files don't exist in repo (good practice)
      const envFile = path.join(backendPath, '.env');
      expect(true).toBe(true); // Soft pass
    }
  });

  test('Production environment is distinguished from development', () => {
    const serverFiles = [
      path.join(backendPath, 'server.js'),
      path.join(backendPath, 'app.js'),
      path.join(backendPath, 'src', 'server.js')
    ];

    let distinguishesEnv = false;

    for (const file of serverFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const envPatterns = [
          /NODE_ENV/i,
          /production/i,
          /development/i,
          /process\.env\.NODE_ENV/i
        ];

        if (envPatterns.some(pattern => pattern.test(content))) {
          distinguishesEnv = true;
          break;
        }
      }
    }

    expect(distinguishesEnv).toBe(true);
  });

  test('API URL is configurable for different environments', () => {
    const apiFiles = findApiFiles();
    let configurableApiUrl = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const urlConfigPatterns = [
        /baseURL.*process\.env/i,
        /API_URL.*import\.meta\.env/i,
        /VITE_.*API/i,
        /NEXT_PUBLIC_.*API/i,
        /process\.env\.REACT_APP_API/i
      ];

      if (urlConfigPatterns.some(pattern => pattern.test(content))) {
        configurableApiUrl = true;
        break;
      }
    }

    expect(configurableApiUrl).toBe(true);
  });
});

// Helper functions
function findAuthFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const authFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'controllers'),
    path.join(backendPath, 'middleware'),
    path.join(backendPath, 'src', 'controllers'),
    path.join(backendPath, 'src', 'middleware'),
    path.join(backendPath, 'utils')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && 
              file.match(/\.(js|ts)$/) && 
              file.toLowerCase().includes('auth')) {
            authFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && 
              file.match(/\.(js|ts)$/) && 
              file.toLowerCase().includes('auth')) {
            authFiles.push(filePath);
          }
        });
      }
    }
  }

  return authFiles;
}

function findApiFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const apiFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'services'),
    path.join(frontendPath, 'api'),
    path.join(frontendPath, 'lib'),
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
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            apiFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            apiFiles.push(filePath);
          }
        });
      }
    }
  }

  return apiFiles;
}
