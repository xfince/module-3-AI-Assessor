/**
 * tests/backend/api-endpoints.test.js
 * Tests for API Endpoints Implementation (criterion_7)
 */

const fs = require('fs');
const path = require('path');

describe('API Endpoints Tests', () => {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('Blog/Post routes file exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'routes', 'blog.js'),
      path.join(backendPath, 'routes', 'blogRoutes.js'),
      path.join(backendPath, 'routes', 'blogs.js'),
      path.join(backendPath, 'routes', 'post.js'),
      path.join(backendPath, 'routes', 'postRoutes.js'),
      path.join(backendPath, 'routes', 'posts.js'),
      path.join(backendPath, 'src', 'routes', 'blog.js'),
      path.join(backendPath, 'src', 'routes', 'blogRoutes.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Comment routes file exists', () => {
    const possiblePaths = [
      path.join(backendPath, 'routes', 'comment.js'),
      path.join(backendPath, 'routes', 'commentRoutes.js'),
      path.join(backendPath, 'routes', 'comments.js'),
      path.join(backendPath, 'src', 'routes', 'comment.js'),
      path.join(backendPath, 'src', 'routes', 'commentRoutes.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('GET endpoint for fetching all blogs exists', () => {
    const routeFiles = findRouteFiles('blog', 'post');
    let hasGetAll = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const getAllPatterns = [
        /get\(['"]\/['"].*getAll/i,
        /get\(['"]\/['"].*findAll/i,
        /router\.get\(['"]\/['"]/i,
        /\.get\(['"]\/blogs?['"]/i,
        /\.get\(['"]\/posts?['"]/i
      ];
      
      if (getAllPatterns.some(pattern => pattern.test(content))) {
        hasGetAll = true;
        break;
      }
    }

    expect(hasGetAll).toBe(true);
  });

  test('GET endpoint for fetching single blog by ID exists', () => {
    const routeFiles = findRouteFiles('blog', 'post');
    let hasGetById = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const getByIdPatterns = [
        /get\(['"]\/:\w+['"]/i,
        /get\(['"]\/:\w+id/i,
        /router\.get\(['"]\/:\w+/i,
        /\.get\(['"]\/blogs?\/:\w+/i,
        /\.get\(['"]\/posts?\/:\w+/i,
        /getById/i,
        /findOne/i
      ];
      
      if (getByIdPatterns.some(pattern => pattern.test(content))) {
        hasGetById = true;
        break;
      }
    }

    expect(hasGetById).toBe(true);
  });

  test('POST endpoint for creating blogs exists', () => {
    const routeFiles = findRouteFiles('blog', 'post');
    let hasPost = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const postPatterns = [
        /post\(['"]\/['"]/i,
        /router\.post\(/i,
        /\.post\(['"]\/blogs?['"]/i,
        /\.post\(['"]\/posts?['"]/i,
        /create/i
      ];
      
      if (postPatterns.some(pattern => pattern.test(content))) {
        hasPost = true;
        break;
      }
    }

    expect(hasPost).toBe(true);
  });

  test('PUT/PATCH endpoint for updating blogs exists', () => {
    const routeFiles = findRouteFiles('blog', 'post');
    let hasUpdate = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const updatePatterns = [
        /put\(['"]\/:\w+/i,
        /patch\(['"]\/:\w+/i,
        /router\.put\(/i,
        /router\.patch\(/i,
        /\.put\(['"]\/blogs?\/:\w+/i,
        /\.patch\(['"]\/blogs?\/:\w+/i,
        /update/i
      ];
      
      if (updatePatterns.some(pattern => pattern.test(content))) {
        hasUpdate = true;
        break;
      }
    }

    expect(hasUpdate).toBe(true);
  });

  test('DELETE endpoint for removing blogs exists', () => {
    const routeFiles = findRouteFiles('blog', 'post');
    let hasDelete = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const deletePatterns = [
        /delete\(['"]\/:\w+/i,
        /router\.delete\(/i,
        /\.delete\(['"]\/blogs?\/:\w+/i,
        /\.delete\(['"]\/posts?\/:\w+/i,
        /remove/i,
        /destroy/i
      ];
      
      if (deletePatterns.some(pattern => pattern.test(content))) {
        hasDelete = true;
        break;
      }
    }

    expect(hasDelete).toBe(true);
  });

  test('Comment endpoints exist (GET/POST)', () => {
    const commentFiles = findRouteFiles('comment');
    let hasCommentEndpoints = false;

    for (const file of commentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const commentPatterns = [
        /get\(/i,
        /post\(/i,
        /router\./i,
        /comment/i
      ];
      
      if (commentPatterns.filter(pattern => pattern.test(content)).length >= 2) {
        hasCommentEndpoints = true;
        break;
      }
    }

    expect(hasCommentEndpoints).toBe(true);
  });

  test('API uses RESTful URL structure', () => {
    const routeFiles = findRouteFiles();
    let usesRestfulUrls = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const restfulPatterns = [
        /['"]\/api\//i,
        /['"]\/blogs?['"]/i,
        /['"]\/posts?['"]/i,
        /['"]\/comments?['"]/i,
        /['"]\/users?['"]/i,
        /router\./
      ];
      
      if (restfulPatterns.some(pattern => pattern.test(content))) {
        usesRestfulUrls = true;
        break;
      }
    }

    expect(usesRestfulUrls).toBe(true);
  });

  test('Routes are exported properly', () => {
    const routeFiles = findRouteFiles();
    let exportsRoutes = false;

    for (const file of routeFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const exportPatterns = [
        /module\.exports/,
        /export\s+default/,
        /export\s*\{/,
        /exports\./
      ];
      
      if (exportPatterns.some(pattern => pattern.test(content))) {
        exportsRoutes = true;
        break;
      }
    }

    expect(exportsRoutes).toBe(true);
  });
});

// Helper function to find route files
function findRouteFiles(...keywords) {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const routeFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'routes'),
    path.join(backendPath, 'src', 'routes')
  ];

  const defaultKeywords = keywords.length > 0 ? keywords : ['route', 'blog', 'post', 'comment', 'auth'];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            if (keywords.length === 0) {
              routeFiles.push(filePath);
            } else {
              const fileName = file.toLowerCase();
              if (defaultKeywords.some(keyword => fileName.includes(keyword))) {
                routeFiles.push(filePath);
              }
            }
          }
        });
      } catch (err) {
        try {
          const files = fs.readdirSync(dir);
          files.forEach(file => {
            const filePath = path.join(dir, file);
            if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
              if (keywords.length === 0) {
                routeFiles.push(filePath);
              } else {
                const fileName = file.toLowerCase();
                if (defaultKeywords.some(keyword => fileName.includes(keyword))) {
                  routeFiles.push(filePath);
                }
              }
            }
          });
        } catch (e) {
          // Skip
        }
      }
    }
  }

  return routeFiles;
}
