/**
 * tests/backend/routing.test.js
 * Tests for Route Organization and Structure (criterion_7)
 */

const fs = require('fs');
const path = require('path');

describe('Route Organization Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('Routes directory exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'routes'),
      path.join(backendPath, 'src', 'routes')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Controllers directory exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'controllers'),
      path.join(backendPath, 'src', 'controllers')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Routes are modular (separated by resource)', () => {
    const routesDir = fs.existsSync(path.join(backendPath, 'routes')) 
      ? path.join(backendPath, 'routes')
      : path.join(backendPath, 'src', 'routes');

    if (fs.existsSync(routesDir)) {
      const files = fs.readdirSync(routesDir);
      const routeFiles = files.filter(f => f.match(/\.(js|ts)$/));
      
      // Should have at least 2 separate route files (auth + blog/post)
      expect(routeFiles.length).toBeGreaterThanOrEqual(2);
    } else {
      throw new Error('Routes directory not found');
    }
  });

  test('Controllers are separated from routes', () => {
    const routeFiles = findRouteFiles();
    const controllerFiles = findControllerFiles();
    
    // Should have both routes and controllers
    expect(routeFiles.length).toBeGreaterThan(0);
    expect(controllerFiles.length).toBeGreaterThan(0);
  });

  test('Routes import controllers', () => {
    const routeFiles = findRouteFiles();
    let importsControllers = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const importPatterns = [
        /require\(['"].*controller/i,
        /import.*from.*controller/i,
        /import.*controller/i,
        /from\s+['"].*controller/i
      ];
      
      if (importPatterns.some(pattern => pattern.test(content))) {
        importsControllers = true;
        break;
      }
    }

    expect(importsControllers).toBe(true);
  });

  test('Server/App file exists and sets up routes', () => {
    const possiblePaths = [
      path.join(backendPath, 'server.js'),
      path.join(backendPath, 'server.ts'),
      path.join(backendPath, 'app.js'),
      path.join(backendPath, 'app.ts'),
      path.join(backendPath, 'index.js'),
      path.join(backendPath, 'src', 'server.js'),
      path.join(backendPath, 'src', 'app.js'),
      path.join(backendPath, 'src', 'index.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Server file imports and uses routes', () => {
    const serverFiles = findServerFiles();
    let usesRoutes = false;

    for (const file of serverFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const routeUsagePatterns = [
        /require\(['"].*routes/i,
        /import.*from.*routes/i,
        /app\.use\(/i,
        /router/i,
        /\.use\(['"]\/api/i
      ];
      
      if (routeUsagePatterns.some(pattern => pattern.test(content))) {
        usesRoutes = true;
        break;
      }
    }

    expect(usesRoutes).toBe(true);
  });

  test('API routes have consistent prefix', () => {
    const serverFiles = findServerFiles();
    let hasApiPrefix = false;

    for (const file of serverFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const apiPrefixPatterns = [
        /\.use\(['"]\/api/i,
        /app\.use\(['"]\/api/i,
        /router\.use\(['"]\/api/i
      ];
      
      if (apiPrefixPatterns.some(pattern => pattern.test(content))) {
        hasApiPrefix = true;
        break;
      }
    }

    expect(hasApiPrefix).toBe(true);
  });

  test('Express Router is used', () => {
    const routeFiles = findRouteFiles();
    let usesRouter = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const routerPatterns = [
        /express\.Router/i,
        /Router\(\)/i,
        /require\(['"]express['"]\)\.Router/i,
        /const\s+router/i,
        /router\./
      ];
      
      if (routerPatterns.some(pattern => pattern.test(content))) {
        usesRouter = true;
        break;
      }
    }

    expect(usesRouter).toBe(true);
  });

  test('Blog/Post controller exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'controllers', 'blogController.js'),
      path.join(backendPath, 'controllers', 'blogController.ts'),
      path.join(backendPath, 'controllers', 'postController.js'),
      path.join(backendPath, 'controllers', 'blog.js'),
      path.join(backendPath, 'controllers', 'post.js'),
      path.join(backendPath, 'src', 'controllers', 'blogController.js'),
      path.join(backendPath, 'src', 'controllers', 'postController.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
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

function findServerFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const serverFiles = [];
  
  const possiblePaths = [
    path.join(backendPath, 'server.js'),
    path.join(backendPath, 'server.ts'),
    path.join(backendPath, 'app.js'),
    path.join(backendPath, 'app.ts'),
    path.join(backendPath, 'index.js'),
    path.join(backendPath, 'src', 'server.js'),
    path.join(backendPath, 'src', 'app.js'),
    path.join(backendPath, 'src', 'index.js')
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      serverFiles.push(p);
    }
  }

  return serverFiles;
}
