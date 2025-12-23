/**
 * tests/deployment/url-accessibility.test.js
 * Tests for Deployment URL Accessibility (criterion_10)
 */

const fs = require('fs');
const path = require('path');

describe('Deployment URL Accessibility Tests', () => {
  const rootPath = process.cwd();
  
  test('Deployment URL file exists', () => {
    const possiblePaths = [
      path.join(rootPath, 'DEPLOYMENT_URL.txt'),
      path.join(rootPath, 'deployment-url.txt'),
      path.join(rootPath, 'DEPLOYMENT.txt'),
      path.join(rootPath, 'URL.txt'),
      path.join(rootPath, '.deployment-url'),
      path.join(rootPath, 'grading-folder', 'DEPLOYMENT_URL.txt')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Deployment URL is not empty', () => {
    const possiblePaths = [
      path.join(rootPath, 'DEPLOYMENT_URL.txt'),
      path.join(rootPath, 'deployment-url.txt'),
      path.join(rootPath, 'DEPLOYMENT.txt'),
      path.join(rootPath, 'URL.txt'),
      path.join(rootPath, 'grading-folder', 'DEPLOYMENT_URL.txt')
    ];

    let url = '';
    for (const p of possiblePaths) {
      if (fs.existsSync(p)) {
        url = fs.readFileSync(p, 'utf8').trim();
        break;
      }
    }

    expect(url.length).toBeGreaterThan(0);
  });

  test('Deployment URL has valid format', () => {
    const possiblePaths = [
      path.join(rootPath, 'DEPLOYMENT_URL.txt'),
      path.join(rootPath, 'deployment-url.txt'),
      path.join(rootPath, 'DEPLOYMENT.txt'),
      path.join(rootPath, 'URL.txt'),
      path.join(rootPath, 'grading-folder', 'DEPLOYMENT_URL.txt')
    ];

    let url = '';
    for (const p of possiblePaths) {
      if (fs.existsSync(p)) {
        url = fs.readFileSync(p, 'utf8').trim();
        break;
      }
    }

    const urlPattern = /^https?:\/\/.+/i;
    expect(urlPattern.test(url)).toBe(true);
  });

  test('Deployment URL uses HTTPS protocol', () => {
    const possiblePaths = [
      path.join(rootPath, 'DEPLOYMENT_URL.txt'),
      path.join(rootPath, 'deployment-url.txt'),
      path.join(rootPath, 'DEPLOYMENT.txt'),
      path.join(rootPath, 'URL.txt'),
      path.join(rootPath, 'grading-folder', 'DEPLOYMENT_URL.txt')
    ];

    let url = '';
    for (const p of possiblePaths) {
      if (fs.existsSync(p)) {
        url = fs.readFileSync(p, 'utf8').trim();
        break;
      }
    }

    expect(url.toLowerCase().startsWith('https://')).toBe(true);
  });

  test('Deployment platform is identifiable', () => {
    const possiblePaths = [
      path.join(rootPath, 'DEPLOYMENT_URL.txt'),
      path.join(rootPath, 'deployment-url.txt'),
      path.join(rootPath, 'DEPLOYMENT.txt'),
      path.join(rootPath, 'URL.txt'),
      path.join(rootPath, 'grading-folder', 'DEPLOYMENT_URL.txt')
    ];

    let url = '';
    for (const p of possiblePaths) {
      if (fs.existsSync(p)) {
        url = fs.readFileSync(p, 'utf8').trim().toLowerCase();
        break;
      }
    }

    const platforms = [
      'vercel',
      'netlify',
      'render',
      'railway',
      'heroku',
      'aws',
      'azure',
      'digitalocean',
      'fly.io',
      'onrender',
      'cyclic'
    ];

    const hasPlatform = platforms.some(platform => url.includes(platform));
    expect(hasPlatform).toBe(true);
  });

  test('Backend deployment configuration exists (render.yaml or similar)', () => {
    const backendPath = path.join(rootPath, 'grading-folder', 'backend');
    
    const possibleConfigs = [
      path.join(backendPath, 'render.yaml'),
      path.join(backendPath, 'vercel.json'),
      path.join(backendPath, 'netlify.toml'),
      path.join(backendPath, 'fly.toml'),
      path.join(backendPath, 'railway.json'),
      path.join(backendPath, 'Procfile'),
      path.join(backendPath, 'app.yaml')
    ];

    const exists = possibleConfigs.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Frontend deployment configuration exists', () => {
    const frontendPath = path.join(rootPath, 'grading-folder', 'frontend');
    
    const possibleConfigs = [
      path.join(frontendPath, 'vercel.json'),
      path.join(frontendPath, 'netlify.toml'),
      path.join(frontendPath, 'next.config.js'),
      path.join(frontendPath, 'next.config.mjs'),
      path.join(frontendPath, 'vite.config.js'),
      path.join(frontendPath, 'vite.config.ts')
    ];

    const exists = possibleConfigs.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Environment variables are configured for deployment', () => {
    const frontendPath = path.join(rootPath, 'grading-folder', 'frontend');
    const backendPath = path.join(rootPath, 'grading-folder', 'backend');
    
    const envFiles = [
      path.join(frontendPath, '.env'),
      path.join(frontendPath, '.env.example'),
      path.join(frontendPath, '.env.local'),
      path.join(frontendPath, '.env.production'),
      path.join(backendPath, '.env'),
      path.join(backendPath, '.env.example'),
      path.join(backendPath, '.env.production')
    ];

    const hasEnvFile = envFiles.some(p => fs.existsSync(p));
    
    if (!hasEnvFile) {
      // Check if env vars are referenced in config files
      const configFiles = [
        path.join(backendPath, 'render.yaml'),
        path.join(backendPath, 'config', 'db.js'),
        path.join(backendPath, 'src', 'config', 'db.js')
      ];

      let referencesEnv = false;
      for (const file of configFiles) {
        if (fs.existsSync(file)) {
          const content = fs.readFileSync(file, 'utf8');
          if (/process\.env\.|envVars:/i.test(content)) {
            referencesEnv = true;
            break;
          }
        }
      }

      expect(referencesEnv).toBe(true);
    } else {
      expect(hasEnvFile).toBe(true);
    }
  });

  test('Build scripts are configured in package.json', () => {
    const frontendPackage = path.join(rootPath, 'grading-folder', 'frontend', 'package.json');
    const backendPackage = path.join(rootPath, 'grading-folder', 'backend', 'package.json');
    
    let hasBuildScript = false;

    if (fs.existsSync(frontendPackage)) {
      const pkg = JSON.parse(fs.readFileSync(frontendPackage, 'utf8'));
      if (pkg.scripts && (pkg.scripts.build || pkg.scripts.start)) {
        hasBuildScript = true;
      }
    }

    if (!hasBuildScript && fs.existsSync(backendPackage)) {
      const pkg = JSON.parse(fs.readFileSync(backendPackage, 'utf8'));
      if (pkg.scripts && pkg.scripts.start) {
        hasBuildScript = true;
      }
    }

    expect(hasBuildScript).toBe(true);
  });

  test('README contains deployment information', () => {
    const possibleReadmes = [
      path.join(rootPath, 'README.md'),
      path.join(rootPath, 'grading-folder', 'README.md'),
      path.join(rootPath, 'grading-folder', 'frontend', 'README.md'),
      path.join(rootPath, 'grading-folder', 'backend', 'README.md')
    ];

    let hasDeploymentInfo = false;

    for (const readme of possibleReadmes) {
      if (fs.existsSync(readme)) {
        const content = fs.readFileSync(readme, 'utf8').toLowerCase();
        const deploymentKeywords = [
          'deployment',
          'deploy',
          'live',
          'hosted',
          'production',
          'url',
          'vercel',
          'render',
          'netlify'
        ];

        if (deploymentKeywords.some(keyword => content.includes(keyword))) {
          hasDeploymentInfo = true;
          break;
        }
      }
    }

    expect(hasDeploymentInfo).toBe(true);
  });
});
