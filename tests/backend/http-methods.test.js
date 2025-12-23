/**
 * tests/backend/http-methods.test.js
 * Tests for HTTP Methods and Status Codes (criterion_7)
 */

const fs = require('fs');
const path = require('path');

describe('HTTP Methods and Status Codes Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('GET method is used for retrieving data', () => {
    const routeFiles = findRouteFiles();
    let usesGet = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const getPatterns = [
        /\.get\(/i,
        /router\.get/i,
        /app\.get/i
      ];
      
      if (getPatterns.some(pattern => pattern.test(content))) {
        usesGet = true;
        break;
      }
    }

    expect(usesGet).toBe(true);
  });

  test('POST method is used for creating data', () => {
    const routeFiles = findRouteFiles();
    let usesPost = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const postPatterns = [
        /\.post\(/i,
        /router\.post/i,
        /app\.post/i
      ];
      
      if (postPatterns.some(pattern => pattern.test(content))) {
        usesPost = true;
        break;
      }
    }

    expect(usesPost).toBe(true);
  });

  test('PUT or PATCH method is used for updating data', () => {
    const routeFiles = findRouteFiles();
    let usesUpdate = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const updatePatterns = [
        /\.put\(/i,
        /\.patch\(/i,
        /router\.put/i,
        /router\.patch/i,
        /app\.put/i,
        /app\.patch/i
      ];
      
      if (updatePatterns.some(pattern => pattern.test(content))) {
        usesUpdate = true;
        break;
      }
    }

    expect(usesUpdate).toBe(true);
  });

  test('DELETE method is used for removing data', () => {
    const routeFiles = findRouteFiles();
    let usesDelete = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const deletePatterns = [
        /\.delete\(/i,
        /router\.delete/i,
        /app\.delete/i
      ];
      
      if (deletePatterns.some(pattern => pattern.test(content))) {
        usesDelete = true;
        break;
      }
    }

    expect(usesDelete).toBe(true);
  });

  test('Status code 200 is used for successful responses', () => {
    const controllerFiles = findControllerFiles();
    let uses200 = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const status200Patterns = [
        /\.status\(200\)/,
        /res\.send/,
        /res\.json/,
        /200/
      ];
      
      if (status200Patterns.some(pattern => pattern.test(content))) {
        uses200 = true;
        break;
      }
    }

    expect(uses200).toBe(true);
  });

  test('Status code 201 is used for resource creation', () => {
    const controllerFiles = findControllerFiles();
    let uses201 = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const status201Patterns = [
        /\.status\(201\)/,
        /status:\s*201/,
        /201/
      ];
      
      if (status201Patterns.some(pattern => pattern.test(content))) {
        uses201 = true;
        break;
      }
    }

    expect(uses201).toBe(true);
  });

  test('Status code 400 is used for bad requests', () => {
    const controllerFiles = findControllerFiles();
    let uses400 = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const status400Patterns = [
        /\.status\(400\)/,
        /status:\s*400/,
        /400/
      ];
      
      if (status400Patterns.some(pattern => pattern.test(content))) {
        uses400 = true;
        break;
      }
    }

    expect(uses400).toBe(true);
  });

  test('Status code 401 is used for unauthorized access', () => {
    const authFiles = findAuthFiles();
    let uses401 = false;

    for (const file of authFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const status401Patterns = [
        /\.status\(401\)/,
        /status:\s*401/,
        /401/,
        /unauthorized/i
      ];
      
      if (status401Patterns.some(pattern => pattern.test(content))) {
        uses401 = true;
        break;
      }
    }

    expect(uses401).toBe(true);
  });

  test('Status code 404 is used for not found errors', () => {
    const controllerFiles = findControllerFiles();
    let uses404 = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const status404Patterns = [
        /\.status\(404\)/,
        /status:\s*404/,
        /404/,
        /not found/i
      ];
      
      if (status404Patterns.some(pattern => pattern.test(content))) {
        uses404 = true;
        break;
      }
    }

    expect(uses404).toBe(true);
  });

  test('Status code 500 is used for server errors', () => {
    const controllerFiles = findControllerFiles();
    let uses500 = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const status500Patterns = [
        /\.status\(500\)/,
        /status:\s*500/,
        /500/,
        /server error/i,
        /internal error/i
      ];
      
      if (status500Patterns.some(pattern => pattern.test(content))) {
        uses500 = true;
        break;
      }
    }

    expect(uses500).toBe(true);
  });

  test('JSON responses are sent from controllers', () => {
    const controllerFiles = findControllerFiles();
    let sendsJson = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const jsonPatterns = [
        /res\.json/i,
        /response\.json/i,
        /\.json\(/
      ];
      
      if (jsonPatterns.some(pattern => pattern.test(content))) {
        sendsJson = true;
        break;
      }
    }

    expect(sendsJson).toBe(true);
  });

  test('Error responses include meaningful messages', () => {
    const controllerFiles = findControllerFiles();
    let hasErrorMessages = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const errorMessagePatterns = [
        /message:/i,
        /error:/i,
        /\.json\(\s*\{.*message/i,
        /\.json\(\s*\{.*error/i
      ];
      
      if (errorMessagePatterns.some(pattern => pattern.test(content))) {
        hasErrorMessages = true;
        break;
      }
    }

    expect(hasErrorMessages).toBe(true);
  });
});

// Helper functions
function findRouteFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const routeFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'routes'),
    path.join(backendPath, 'src', 'routes')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            routeFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            routeFiles.push(filePath);
          }
        });
      }
    }
  }

  return routeFiles;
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

function findAuthFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const authFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'controllers'),
    path.join(backendPath, 'middleware'),
    path.join(backendPath, 'middlewares'),
    path.join(backendPath, 'src', 'controllers'),
    path.join(backendPath, 'src', 'middleware')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            const fileName = file.toLowerCase();
            if (fileName.includes('auth') || fileName.includes('middleware')) {
              authFiles.push(filePath);
            }
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            const fileName = file.toLowerCase();
            if (fileName.includes('auth') || fileName.includes('middleware')) {
              authFiles.push(filePath);
            }
          }
        });
      }
    }
  }

  return authFiles;
}
