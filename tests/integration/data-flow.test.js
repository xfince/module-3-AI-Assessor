/**
 * tests/integration/data-flow.test.js
 * Tests for Data Flow Between Frontend and Backend (criterion_9)
 */

const fs = require('fs');
const path = require('path');

describe('Data Flow Integration Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  
  test('Frontend has state management for fetched data', () => {
    const componentFiles = findComponentFiles();
    let hasStateManagement = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const statePatterns = [
        /useState/i,
        /useReducer/i,
        /useContext/i,
        /redux/i,
        /zustand/i,
        /setState/i
      ];
      
      if (statePatterns.some(pattern => pattern.test(content))) {
        hasStateManagement = true;
        break;
      }
    }

    expect(hasStateManagement).toBe(true);
  });

  test('Data fetching happens in useEffect or similar', () => {
    const componentFiles = findComponentFiles();
    let fetchesInEffect = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const effectPatterns = [
        /useEffect/i,
        /componentDidMount/i,
        /useSWR/i,
        /useQuery/i,
        /getServerSideProps/i,
        /getStaticProps/i
      ];
      
      if (effectPatterns.some(pattern => pattern.test(content))) {
        fetchesInEffect = true;
        break;
      }
    }

    expect(fetchesInEffect).toBe(true);
  });

  test('CRUD operations are reflected in UI state', () => {
    const componentFiles = findComponentFiles();
    let reflectsCrud = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const crudPatterns = [
        /create.*set/i,
        /delete.*set/i,
        /update.*set/i,
        /add.*set/i,
        /remove.*set/i,
        /filter.*id/i,
        /\.concat/i,
        /\.push/i,
        /spread.*\.\.\./
      ];
      
      if (crudPatterns.some(pattern => pattern.test(content))) {
        reflectsCrud = true;
        break;
      }
    }

    expect(reflectsCrud).toBe(true);
  });

  test('Backend models match frontend data structures', () => {
    const modelFiles = findModelFiles();
    const apiFiles = findApiFiles();
    
    let blogModelExists = false;
    let apiFetchesBlogs = false;

    // Check if blog model exists
    for (const file of modelFiles) {
      const fileName = path.basename(file).toLowerCase();
      if (fileName.includes('blog') || fileName.includes('post')) {
        blogModelExists = true;
        break;
      }
    }

    // Check if API fetches blogs
    for (const file of apiFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (/blog|post/i.test(content)) {
        apiFetchesBlogs = true;
        break;
      }
    }

    expect(blogModelExists && apiFetchesBlogs).toBe(true);
  });

  test('Form submissions send data to backend', () => {
    const componentFiles = findComponentFiles();
    let sendsFormData = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const formSubmitPatterns = [
        /onSubmit.*post/i,
        /handleSubmit.*post/i,
        /axios\.post/i,
        /fetch.*method.*post/i,
        /api\.post/i,
        /create/i,
        /submit/i
      ];
      
      if (formSubmitPatterns.some(pattern => pattern.test(content))) {
        sendsFormData = true;
        break;
      }
    }

    expect(sendsFormData).toBe(true);
  });

  test('Success responses update frontend state', () => {
    const componentFiles = findComponentFiles();
    let updatesOnSuccess = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const successPatterns = [
        /\.then.*set/i,
        /response.*set/i,
        /data.*set/i,
        /success.*set/i,
        /await.*set/i
      ];
      
      if (successPatterns.some(pattern => pattern.test(content))) {
        updatesOnSuccess = true;
        break;
      }
    }

    expect(updatesOnSuccess).toBe(true);
  });

  test('Error responses are handled in frontend', () => {
    const componentFiles = findComponentFiles();
    let handlesErrors = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const errorPatterns = [
        /catch.*error/i,
        /\.catch/i,
        /setError/i,
        /error.*message/i,
        /toast.*error/i,
        /alert.*error/i
      ];
      
      if (errorPatterns.some(pattern => pattern.test(content))) {
        handlesErrors = true;
        break;
      }
    }

    expect(handlesErrors).toBe(true);
  });

  test('Authentication state is managed globally', () => {
    const contextFiles = findContextFiles();
    const apiFiles = findApiFiles();
    
    let hasAuthContext = false;

    for (const file of contextFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (/auth|user|login/i.test(content)) {
        hasAuthContext = true;
        break;
      }
    }

    if (!hasAuthContext) {
      // Check if API manages auth
      for (const file of apiFiles) {
        const content = fs.readFileSync(file, 'utf8');
        if (/localStorage.*token|sessionStorage.*token/i.test(content)) {
          hasAuthContext = true;
          break;
        }
      }
    }

    expect(hasAuthContext).toBe(true);
  });

  test('Navigation occurs after successful operations', () => {
    const componentFiles = findComponentFiles();
    let hasNavigation = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const navigationPatterns = [
        /navigate\(/i,
        /router\.push/i,
        /history\.push/i,
        /redirect/i,
        /useNavigate/i,
        /useRouter/i
      ];
      
      if (navigationPatterns.some(pattern => pattern.test(content))) {
        hasNavigation = true;
        break;
      }
    }

    expect(hasNavigation).toBe(true);
  });

  test('Real-time or optimistic updates are implemented', () => {
    const componentFiles = findComponentFiles();
    let hasOptimisticUpdates = false;

    for (const file of componentFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const optimisticPatterns = [
        /filter.*id.*!=/i,
        /\.filter.*delete/i,
        /\.map.*update/i,
        /immediately.*set/i,
        /optimistic/i,
        /\.concat/i
      ];
      
      if (optimisticPatterns.some(pattern => pattern.test(content))) {
        hasOptimisticUpdates = true;
        break;
      }
    }

    expect(hasOptimisticUpdates).toBe(true);
  });
});

// Helper functions
function findComponentFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const componentFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'pages'),
    path.join(frontendPath, 'app'),
    path.join(frontendPath, 'src', 'components'),
    path.join(frontendPath, 'src', 'pages')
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

  return componentFiles.slice(0, 50);
}

function findApiFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const apiFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'services'),
    path.join(frontendPath, 'api'),
    path.join(frontendPath, 'lib'),
    path.join(frontendPath, 'src', 'services'),
    path.join(frontendPath, 'src', 'api')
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

function findContextFiles() {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const contextFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'context'),
    path.join(frontendPath, 'contexts'),
    path.join(frontendPath, 'src', 'context'),
    path.join(frontendPath, 'src', 'contexts')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(jsx|tsx|js|ts)$/)) {
            contextFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(jsx|tsx|js|ts)$/)) {
            contextFiles.push(filePath);
          }
        });
      }
    }
  }

  return contextFiles;
}

function findModelFiles() {
  const backendPath = path.join(process.cwd(), 'grading-folder', 'backend');
  const modelFiles = [];
  
  const searchDirs = [
    path.join(backendPath, 'models'),
    path.join(backendPath, 'src', 'models')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            modelFiles.push(filePath);
          }
        });
      } catch (err) {
        const files = fs.readdirSync(dir);
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(js|ts)$/)) {
            modelFiles.push(filePath);
          }
        });
      }
    }
  }

  return modelFiles;
}
