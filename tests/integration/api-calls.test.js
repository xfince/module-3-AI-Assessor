/**
 * tests/integration/api-calls.test.js
 * Tests for Frontend API Integration (criterion_9)
 */

const fs = require('fs');
const path = require('path');

describe('API Calls Integration Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  
  test('API service/utility file exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'services', 'api.js'),
      path.join(frontendPath, 'services', 'api.ts'),
      path.join(frontendPath, 'api', 'index.js'),
      path.join(frontendPath, 'api', 'api.js'),
      path.join(frontendPath, 'lib', 'api.js'),
      path.join(frontendPath, 'lib', 'api.ts'),
      path.join(frontendPath, 'utils', 'api.js'),
      path.join(frontendPath, 'utils', 'api.ts'),
      path.join(frontendPath, 'src', 'services', 'api.js'),
      path.join(frontendPath, 'src', 'lib', 'api.js')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Axios or Fetch is used for API calls', () => {
    const apiFiles = findApiFiles();
    let usesHttpClient = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const httpClientPatterns = [
        /axios/i,
        /fetch\(/i,
        /import.*axios/i,
        /from\s+['"]axios/i,
        /require.*axios/i
      ];
      
      if (httpClientPatterns.some(pattern => pattern.test(content))) {
        usesHttpClient = true;
        break;
      }
    }

    expect(usesHttpClient).toBe(true);
  });

  test('Base URL for API is configured', () => {
    const apiFiles = findApiFiles();
    let hasBaseUrl = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const baseUrlPatterns = [
        /baseURL:/i,
        /baseUrl:/i,
        /BASE_URL/,
        /API_URL/,
        /process\.env\./,
        /VITE_.*API/,
        /NEXT_PUBLIC_.*API/
      ];
      
      if (baseUrlPatterns.some(pattern => pattern.test(content))) {
        hasBaseUrl = true;
        break;
      }
    }

    expect(hasBaseUrl).toBe(true);
  });

  test('API functions for blog operations exist', () => {
    const apiFiles = findApiFiles();
    let hasBlogApi = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const blogApiPatterns = [
        /blog/i,
        /post/i,
        /getBlogs/i,
        /getPosts/i,
        /createBlog/i,
        /createPost/i,
        /\/api\/blogs?/i,
        /\/api\/posts?/i
      ];
      
      if (blogApiPatterns.some(pattern => pattern.test(content))) {
        hasBlogApi = true;
        break;
      }
    }

    expect(hasBlogApi).toBe(true);
  });

  test('Authentication token is included in requests', () => {
    const apiFiles = findApiFiles();
    let includesToken = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const tokenPatterns = [
        /authorization/i,
        /Bearer/,
        /token/i,
        /headers.*token/i,
        /getItem.*token/i,
        /localStorage/i,
        /interceptors/i
      ];
      
      if (tokenPatterns.some(pattern => pattern.test(content))) {
        includesToken = true;
        break;
      }
    }

    expect(includesToken).toBe(true);
  });

  test('Request interceptors are configured', () => {
    const apiFiles = findApiFiles();
    let hasInterceptors = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const interceptorPatterns = [
        /interceptors/i,
        /\.request\.use/i,
        /\.response\.use/i,
        /request.*interceptor/i,
        /response.*interceptor/i
      ];
      
      if (interceptorPatterns.some(pattern => pattern.test(content))) {
        hasInterceptors = true;
        break;
      }
    }

    expect(hasInterceptors).toBe(true);
  });

  test('Error handling in API calls is implemented', () => {
    const apiFiles = findApiFiles();
    let handlesErrors = false;

    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const errorHandlingPatterns = [
        /catch/i,
        /\.catch\(/,
        /try\s*{/,
        /error/i,
        /throw/i
      ];
      
      if (errorHandlingPatterns.some(pattern => pattern.test(content))) {
        handlesErrors = true;
        break;
      }
    }

    expect(handlesErrors).toBe(true);
  });

  test('API calls are made from components/pages', () => {
    const componentFiles = findComponentFiles();
    let makesApiCalls = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const apiCallPatterns = [
        /fetch\(/i,
        /axios/i,
        /api\./i,
        /useEffect.*fetch/i,
        /useEffect.*api/i,
        /async.*get/i,
        /async.*post/i
      ];
      
      if (apiCallPatterns.some(pattern => pattern.test(content))) {
        makesApiCalls = true;
        break;
      }
    }

    expect(makesApiCalls).toBe(true);
  });

  test('Loading states are managed during API calls', () => {
    const componentFiles = findComponentFiles();
    let hasLoadingState = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const loadingPatterns = [
        /isLoading/i,
        /loading/i,
        /setLoading/i,
        /isPending/i,
        /useState.*loading/i,
        /useState.*false/i
      ];
      
      if (loadingPatterns.some(pattern => pattern.test(content))) {
        hasLoadingState = true;
        break;
      }
    }

    expect(hasLoadingState).toBe(true);
  });

  test('Data from API is rendered in components', () => {
    const componentFiles = findComponentFiles();
    let rendersData = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const renderPatterns = [
        /\.map\(/,
        /\{.*data/i,
        /\{.*blogs/i,
        /\{.*posts/i,
        /useState/i,
        /setData/i,
        /setBlogs/i
      ];
      
      if (renderPatterns.some(pattern => pattern.test(content))) {
        rendersData = true;
        break;
      }
    }

    expect(rendersData).toBe(true);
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
    path.join(frontendPath, 'utils'),
    path.join(frontendPath, 'src', 'services'),
    path.join(frontendPath, 'src', 'api'),
    path.join(frontendPath, 'src', 'lib'),
    path.join(frontendPath, 'src', 'utils')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts|jsx|tsx)$/)) {
            apiFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts|jsx|tsx)$/)) {
            apiFiles.push(filePath);
          }
        });
      }
    }
  }

  return apiFiles;
}

function findComponentFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const componentFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'pages'),
    path.join(frontendPath, 'app'),
    path.join(frontendPath, 'src', 'components'),
    path.join(frontendPath, 'src', 'pages'),
    path.join(frontendPath, 'src', 'app')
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

  return componentFiles.slice(0, 50); // Limit to prevent too many files
}
