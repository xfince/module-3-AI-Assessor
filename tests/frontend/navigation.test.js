/**
 * tests/frontend/navigation.test.js
 * Tests for Header & Navigation (criterion_1)
 */

const fs = require('fs');
const path = require('path');

describe('Header & Navigation Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  
  test('Navigation component exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'components', 'Header.jsx'),
      path.join(frontendPath, 'components', 'Header.tsx'),
      path.join(frontendPath, 'components', 'Navbar.jsx'),
      path.join(frontendPath, 'components', 'Navbar.tsx'),
      path.join(frontendPath, 'components', 'Navigation.jsx'),
      path.join(frontendPath, 'components', 'Navigation.tsx'),
      path.join(frontendPath, 'components', 'header.jsx'),
      path.join(frontendPath, 'components', 'navbar.jsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Navigation component contains required links structure', () => {
    const componentFiles = [];
    const componentsDir = path.join(frontendPath, 'components');
    
    if (fs.existsSync(componentsDir)) {
      const files = fs.readdirSync(componentsDir, { recursive: true });
      files.forEach(file => {
        if (file.match(/\.(jsx|tsx|js|ts)$/)) {
          componentFiles.push(path.join(componentsDir, file));
        }
      });
    }

    let hasNavigationLinks = false;
    const requiredLinks = ['home', 'blog', 'login', 'signup', 'dashboard'];
    
    for (const file of componentFiles) {
      if (file.match(/(nav|header)/i)) {
        const content = fs.readFileSync(file, 'utf8').toLowerCase();
        const foundLinks = requiredLinks.filter(link => 
          content.includes(link) || content.includes(`/${link}`)
        );
        
        if (foundLinks.length >= 3) {
          hasNavigationLinks = true;
          break;
        }
      }
    }

    expect(hasNavigationLinks).toBe(true);
  });

  test('Navigation handles authentication state', () => {
    const componentFiles = [];
    const componentsDir = path.join(frontendPath, 'components');
    
    if (fs.existsSync(componentsDir)) {
      const files = fs.readdirSync(componentsDir, { recursive: true });
      files.forEach(file => {
        if (file.match(/\.(jsx|tsx|js|ts)$/)) {
          componentFiles.push(path.join(componentsDir, file));
        }
      });
    }

    let hasAuthLogic = false;
    const authPatterns = [
      /isAuthenticated/i,
      /isLoggedIn/i,
      /user\s*&&/,
      /token/i,
      /logout/i,
      /useAuth/i,
      /authContext/i
    ];

    for (const file of componentFiles) {
      if (file.match(/(nav|header|layout)/i)) {
        const content = fs.readFileSync(file, 'utf8');
        if (authPatterns.some(pattern => pattern.test(content))) {
          hasAuthLogic = true;
          break;
        }
      }
    }

    expect(hasAuthLogic).toBe(true);
  });

  test('Responsive navigation implementation exists', () => {
    const componentFiles = [];
    const componentsDir = path.join(frontendPath, 'components');
    
    if (fs.existsSync(componentsDir)) {
      const files = fs.readdirSync(componentsDir, { recursive: true });
      files.forEach(file => {
        if (file.match(/\.(jsx|tsx|js|ts)$/)) {
          componentFiles.push(path.join(componentsDir, file));
        }
      });
    }

    let hasResponsiveNav = false;
    const responsivePatterns = [
      /hamburger/i,
      /mobile.*menu/i,
      /menu.*mobile/i,
      /md:hidden/,
      /lg:flex/,
      /drawer/i,
      /sidebar/i,
      /@media.*max-width/
    ];

    for (const file of componentFiles) {
      if (file.match(/(nav|header|layout)/i)) {
        const content = fs.readFileSync(file, 'utf8');
        if (responsivePatterns.some(pattern => pattern.test(content))) {
          hasResponsiveNav = true;
          break;
        }
      }
    }

    expect(hasResponsiveNav).toBe(true);
  });

  test('Layout file exists with navigation', () => {
    const possiblePaths = [
      path.join(frontendPath, 'app', 'layout.jsx'),
      path.join(frontendPath, 'app', 'layout.tsx'),
      path.join(frontendPath, 'components', 'Layout.jsx'),
      path.join(frontendPath, 'components', 'Layout.tsx'),
      path.join(frontendPath, 'pages', '_app.jsx'),
      path.join(frontendPath, 'pages', '_app.tsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });
});
