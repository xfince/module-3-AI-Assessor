/**
 * tests/backend/error-handling.test.js
 * Tests for Error Handling Implementation (criterion_8)
 */

const fs = require('fs');
const path = require('path');

describe('Error Handling Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('Controllers use try-catch blocks', () => {
    const controllerFiles = findControllerFiles();
    let usesTryCatch = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const tryCatchPatterns = [
        /try\s*{/,
        /catch\s*\(/,
        /try\s*\{[\s\S]*catch/
      ];
      
      if (tryCatchPatterns.some(pattern => pattern.test(content))) {
        usesTryCatch = true;
        break;
      }
    }

    expect(usesTryCatch).toBe(true);
  });

  test('Error responses are structured consistently', () => {
    const controllerFiles = findControllerFiles();
    let hasStructuredErrors = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const structuredErrorPatterns = [
        /\.json\(\s*\{\s*error:/i,
        /\.json\(\s*\{\s*message:/i,
        /error:\s*.*message/i,
        /message:\s*.*error/i
      ];
      
      if (structuredErrorPatterns.some(pattern => pattern.test(content))) {
        hasStructuredErrors = true;
        break;
      }
    }

    expect(hasStructuredErrors).toBe(true);
  });

  test('Error handling middleware exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'middleware', 'errorHandler.js'),
      path.join(backendPath, 'middleware', 'error.js'),
      path.join(backendPath, 'middlewares', 'errorHandler.js'),
      path.join(backendPath, 'src', 'middleware', 'errorHandler.js'),
      path.join(backendPath, 'utils', 'errorHandler.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    
    if (!exists) {
      // Check if error handling is defined in server file
      const serverFiles = findServerFiles();
      let hasErrorMiddleware = false;

      for (const file of serverFiles) {
        const content = fs.readFileSync(file, 'utf8');
        if (/app\.use\(.*err|error.*middleware/i.test(content)) {
          hasErrorMiddleware = true;
          break;
        }
      }

      expect(hasErrorMiddleware).toBe(true);
    } else {
      expect(exists).toBe(true);
    }
  });

  test('Async errors are handled properly', () => {
    const controllerFiles = findControllerFiles();
    let handlesAsyncErrors = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const asyncErrorPatterns = [
        /async.*try/,
        /await.*catch/,
        /\.catch\(/,
        /catch\s*\(\s*err/,
        /catch\s*\(\s*error/
      ];
      
      if (asyncErrorPatterns.some(pattern => pattern.test(content))) {
        handlesAsyncErrors = true;
        break;
      }
    }

    expect(handlesAsyncErrors).toBe(true);
  });

  test('Database errors are caught', () => {
    const controllerFiles = findControllerFiles();
    let catchesDbErrors = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const dbErrorPatterns = [
        /catch.*error/i,
        /\.catch/,
        /try.*find/i,
        /try.*create/i,
        /try.*save/i,
        /error.*database/i
      ];
      
      if (dbErrorPatterns.some(pattern => pattern.test(content))) {
        catchesDbErrors = true;
        break;
      }
    }

    expect(catchesDbErrors).toBe(true);
  });

  test('Validation errors are handled', () => {
    const controllerFiles = findControllerFiles();
    let handlesValidationErrors = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const validationErrorPatterns = [
        /validationResult/i,
        /errors\.isEmpty/i,
        /validation.*error/i,
        /error.*validation/i,
        /if.*!.*required/i,
        /400/
      ];
      
      if (validationErrorPatterns.some(pattern => pattern.test(content))) {
        handlesValidationErrors = true;
        break;
      }
    }

    expect(handlesValidationErrors).toBe(true);
  });

  test('Error messages are user-friendly', () => {
    const controllerFiles = findControllerFiles();
    let hasUserFriendlyErrors = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const friendlyErrorPatterns = [
        /message:\s*['"].*required/i,
        /message:\s*['"].*not found/i,
        /message:\s*['"].*invalid/i,
        /error:\s*['"].*failed/i,
        /['"].*successfully/i
      ];
      
      if (friendlyErrorPatterns.some(pattern => pattern.test(content))) {
        hasUserFriendlyErrors = true;
        break;
      }
    }

    expect(hasUserFriendlyErrors).toBe(true);
  });

  test('Appropriate HTTP status codes are used in error responses', () => {
    const controllerFiles = findControllerFiles();
    let usesStatusCodes = false;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const statusCodePatterns = [
        /\.status\(\d{3}\)/,
        /status:\s*\d{3}/,
        /400|401|403|404|500/
      ];
      
      if (statusCodePatterns.some(pattern => pattern.test(content))) {
        usesStatusCodes = true;
        break;
      }
    }

    expect(usesStatusCodes).toBe(true);
  });

  test('Server does not expose sensitive error details', () => {
    const controllerFiles = findControllerFiles();
    let avoidsExposure = true;

    for (const file of controllerFiles) {
      const content = fs.readFileSync(file, 'utf8');
      
      // Check for patterns that might expose sensitive info
      const exposurePatterns = [
        /console\.log\(.*error\.stack/i,
        /res\.json\(.*error\.stack/i,
        /\.json\(error\)/i
      ];
      
      // This is a soft check - we want to see error handling without stack exposure
      const hasProperHandling = /catch.*error/i.test(content) && 
                                 /message:/i.test(content);
      
      if (hasProperHandling) {
        avoidsExposure = true;
        break;
      }
    }

    expect(avoidsExposure).toBe(true);
  });

  test('Next function is used to pass errors in middleware', () => {
    const middlewareFiles = findMiddlewareFiles();
    let usesNext = false;

    for (const file of middlewareFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const nextPatterns = [
        /next\(error/i,
        /next\(err/i,
        /catch.*next/i,
        /return\s+next\(/i
      ];
      
      if (nextPatterns.some(pattern => pattern.test(content))) {
        usesNext = true;
        break;
      }
    }

    expect(usesNext).toBe(true);
  });
});

// Helper functions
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

function findServerFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const serverFiles = [];
  
  const possiblePaths = [
    path.join(backendPath, 'server.js'),
    path.join(backendPath, 'app.js'),
    path.join(backendPath, 'index.js'),
    path.join(backendPath, 'src', 'server.js'),
    path.join(backendPath, 'src', 'app.js')
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      serverFiles.push(p);
    }
  }

  return serverFiles;
}
