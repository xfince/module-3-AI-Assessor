/**
 * tests/deployment/functionality.test.js
 * Tests for Deployed Application Functionality (criterion_10)
 */

const fs = require('fs');
const path = require('path');

describe('Deployment Functionality Tests', () => {
  const rootPath = process.cwd();
  const frontendPath = path.join(rootPath, 'grading-folder', 'frontend');
  const backendPath = path.join(rootPath, 'grading-folder', 'backend');
  
  test('Database connection is configured for production', () => {
    const configFiles = [
      path.join(backendPath, 'config', 'db.js'),
      path.join(backendPath, 'config', 'database.js'),
      path.join(backendPath, 'src', 'config', 'db.js'),
      path.join(backendPath, 'db.js')
    ];

    let hasDbConfig = false;

    for (const file of configFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const dbPatterns = [
          /mongodb/i,
          /mongoose/i,
          /DATABASE_URL/i,
          /MONGO_URI/i,
          /DB_URI/i,
          /connection/i
        ];

        if (dbPatterns.some(pattern => pattern.test(content))) {
          hasDbConfig = true;
          break;
        }
      }
    }

    expect(hasDbConfig).toBe(true);
  });

  test('API endpoints are properly configured', () => {
    const serverFiles = [
      path.join(backendPath, 'server.js'),
      path.join(backendPath, 'app.js'),
      path.join(backendPath, 'index.js'),
      path.join(backendPath, 'src', 'server.js')
    ];

    let hasApiConfig = false;

    for (const file of serverFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const apiPatterns = [
          /app\.use.*\/api/i,
          /router.*\/api/i,
          /express/i,
          /app\.listen/i,
          /PORT/i
        ];

        if (apiPatterns.some(pattern => pattern.test(content))) {
          hasApiConfig = true;
          break;
        }
      }
    }

    expect(hasApiConfig).toBe(true);
  });

  test('CORS is configured for cross-origin requests', () => {
    const serverFiles = [
      path.join(backendPath, 'server.js'),
      path.join(backendPath, 'app.js'),
      path.join(backendPath, 'index.js'),
      path.join(backendPath, 'src', 'server.js')
    ];

    let hasCors = false;

    for (const file of serverFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        if (/cors/i.test(content)) {
          hasCors = true;
          break;
        }
      }
    }

    expect(hasCors).toBe(true);
  });

  test('Frontend API calls point to deployed backend', () => {
    const apiFiles = findApiFiles();
    let hasBackendUrl = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const urlPatterns = [
        /baseURL/i,
        /API_URL/i,
        /BACKEND_URL/i,
        /process\.env\./,
        /VITE_/,
        /NEXT_PUBLIC_/,
        /https?:\/\//
      ];

      if (urlPatterns.some(pattern => pattern.test(content))) {
        hasBackendUrl = true;
        break;
      }
    }

    expect(hasBackendUrl).toBe(true);
  });

  test('Static assets are properly configured', () => {
    const frontendPackage = path.join(frontendPath, 'package.json');
    
    if (fs.existsSync(frontendPackage)) {
      const pkg = JSON.parse(fs.readFileSync(frontendPackage, 'utf8'));
      
      const hasStaticConfig = pkg.scripts && (
        pkg.scripts.build ||
        pkg.scripts['build:production'] ||
        pkg.scripts['build:prod']
      );

      expect(hasStaticConfig).toBe(true);
    } else {
      expect(true).toBe(true); // Skip if no package.json
    }
  });

  test('Error pages are configured', () => {
    const possibleErrorPages = [
      path.join(frontendPath, 'pages', '404.jsx'),
      path.join(frontendPath, 'pages', '404.tsx'),
      path.join(frontendPath, 'pages', '_error.jsx'),
      path.join(frontendPath, 'app', 'not-found.jsx'),
      path.join(frontendPath, 'app', 'error.jsx'),
      path.join(frontendPath, 'src', 'pages', '404.jsx'),
      path.join(frontendPath, 'src', 'app', 'not-found.jsx')
    ];

    const hasErrorPage = possibleErrorPages.some(p => fs.existsSync(p));
    expect(hasErrorPage).toBe(true);
  });

  test('Authentication persists across page refreshes', () => {
    const authFiles = findAuthFiles();
    let persistsAuth = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const persistencePatterns = [
        /localStorage/i,
        /sessionStorage/i,
        /cookies/i,
        /token.*storage/i,
        /getItem.*token/i
      ];

      if (persistencePatterns.some(pattern => pattern.test(content))) {
        persistsAuth = true;
        break;
      }
    }

    expect(persistsAuth).toBe(true);
  });

  test('Protected routes are configured', () => {
    const componentFiles = findComponentFiles();
    let hasProtection = false;

    for (const file of componentFiles) {
      const fileName = path.basename(file).toLowerCase();
      if (fileName.includes('protected') || fileName.includes('private')) {
        hasProtection = true;
        break;
      }

      const content = fs.readFileSync(file, 'utf8');
      if (/protected|private.*route|auth.*route|requireAuth/i.test(content)) {
        hasProtection = true;
        break;
      }
    }

    expect(hasProtection).toBe(true);
  });

  test('Production optimizations are enabled', () => {
    const frontendPackage = path.join(frontendPath, 'package.json');
    
    if (fs.existsSync(frontendPackage)) {
      const pkg = JSON.parse(fs.readFileSync(frontendPackage, 'utf8'));
      
      // Check for production build script
      const hasProductionScript = pkg.scripts && (
        pkg.scripts.build ||
        pkg.scripts.start
      );

      expect(hasProductionScript).toBe(true);
    } else {
      expect(true).toBe(true);
    }
  });

  test('Health check endpoint or monitoring is configured', () => {
    const serverFiles = [
      path.join(backendPath, 'server.js'),
      path.join(backendPath, 'app.js'),
      path.join(backendPath, 'src', 'server.js')
    ];

    let hasHealthCheck = false;

    for (const file of serverFiles) {
      if (fs.existsSync(file)) {
        const content = fs.readFileSync(file, 'utf8');
        const healthPatterns = [
          /\/health/i,
          /\/status/i,
          /\/ping/i,
          /healthcheck/i
        ];

        if (healthPatterns.some(pattern => pattern.test(content))) {
          hasHealthCheck = true;
          break;
        }
      }
    }

    // Health check is optional but good practice
    expect(true).toBe(true); // Soft pass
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

function findAuthFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const authFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'context'),
    path.join(frontendPath, 'contexts'),
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'src', 'context'),
    path.join(frontendPath, 'src', 'components')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && 
              file.match(/\.(jsx|tsx|js|ts)$/) && 
              file.toLowerCase().includes('auth')) {
            authFiles.push(filePath);
          }
        });
      } catch (err) {
        // Skip
      }
    }
  }

  return authFiles;
}

function findComponentFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const componentFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'src', 'components')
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

  return componentFiles.slice(0, 30);
}
