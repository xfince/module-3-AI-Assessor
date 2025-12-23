/**
 * tests/documentation/readme-completeness.test.js
 * Tests for README Documentation Quality (criterion_11)
 */

const fs = require('fs');
const path = require('path');

describe('README Documentation Tests', () => {
  const rootPath = process.cwd();
  
  test('README.md file exists', () => {
    const possiblePaths = [
      path.join(rootPath, 'README.md'),
      path.join(rootPath, 'readme.md'),
      path.join(rootPath, 'grading-folder', 'README.md'),
      path.join(rootPath, 'grading-folder', 'frontend', 'README.md'),
      path.join(rootPath, 'grading-folder', 'backend', 'README.md')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('README has project title/heading', () => {
    const readmeContent = getReadmeContent();
    const hasTitlePattern = /^#\s+.+/m;
    
    expect(hasTitlePattern.test(readmeContent)).toBe(true);
  });

  test('README contains project description', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const descriptionKeywords = [
      'project',
      'application',
      'app',
      'blog',
      'chatbot',
      'platform',
      'website'
    ];

    const hasDescription = descriptionKeywords.some(keyword => 
      readmeContent.includes(keyword)
    ) && readmeContent.length > 100;

    expect(hasDescription).toBe(true);
  });

  test('README includes installation instructions', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const installationKeywords = [
      'install',
      'npm install',
      'setup',
      'getting started',
      'yarn',
      'dependencies'
    ];

    const hasInstallation = installationKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(hasInstallation).toBe(true);
  });

  test('README includes setup/configuration steps', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const setupKeywords = [
      '.env',
      'environment',
      'configuration',
      'config',
      'setup',
      'database',
      'mongodb'
    ];

    const hasSetup = setupKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(hasSetup).toBe(true);
  });

  test('README includes how to run the project', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const runKeywords = [
      'npm start',
      'npm run',
      'yarn start',
      'running',
      'run the',
      'start the',
      'npm dev',
      'development'
    ];

    const hasRunInstructions = runKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(hasRunInstructions).toBe(true);
  });

  test('README mentions technologies/tech stack', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const techKeywords = [
      'next.js',
      'nextjs',
      'react',
      'node',
      'express',
      'mongodb',
      'mongoose',
      'tailwind',
      'technologies',
      'tech stack',
      'built with'
    ];

    const mentionsTech = techKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(mentionsTech).toBe(true);
  });

  test('README includes features list', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const featureKeywords = [
      'features',
      'feature',
      'functionality',
      'capabilities',
      'authentication',
      'blog',
      'chatbot',
      'crud'
    ];

    const hasFeatures = featureKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(hasFeatures).toBe(true);
  });

  test('README mentions API or endpoints', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const apiKeywords = [
      'api',
      'endpoint',
      'route',
      '/api/',
      'backend',
      'server',
      'rest'
    ];

    const mentionsApi = apiKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(mentionsApi).toBe(true);
  });

  test('README includes deployment or live URL information', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const deploymentKeywords = [
      'deployment',
      'deployed',
      'live',
      'demo',
      'url',
      'hosted',
      'production',
      'vercel',
      'render',
      'netlify',
      'https://'
    ];

    const hasDeployment = deploymentKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(hasDeployment).toBe(true);
  });

  test('README has proper formatting with sections', () => {
    const readmeContent = getReadmeContent();
    
    // Check for multiple headings
    const headingCount = (readmeContent.match(/^#{1,3}\s+.+/gm) || []).length;
    
    expect(headingCount).toBeGreaterThan(2);
  });

  test('README mentions environment variables', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const envKeywords = [
      '.env',
      'environment variable',
      'env variable',
      'mongodb_uri',
      'jwt_secret',
      'database_url',
      'port',
      'api_key'
    ];

    const mentionsEnv = envKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(mentionsEnv).toBe(true);
  });

  test('README provides clear project structure or organization', () => {
    const readmeContent = getReadmeContent().toLowerCase();
    const structureKeywords = [
      'folder structure',
      'directory',
      'structure',
      'organization',
      'frontend',
      'backend',
      'components',
      'pages'
    ];

    const hasStructure = structureKeywords.some(keyword => 
      readmeContent.includes(keyword)
    );

    expect(hasStructure).toBe(true);
  });

  test('README is substantial (not too short)', () => {
    const readmeContent = getReadmeContent();
    
    expect(readmeContent.length).toBeGreaterThan(300);
  });

  test('README includes code blocks or examples', () => {
    const readmeContent = getReadmeContent();
    
    // Check for code blocks (``` or ` or indented code)
    const hasCodeBlocks = /```|`[^`]+`/g.test(readmeContent);
    
    expect(hasCodeBlocks).toBe(true);
  });
});

// Helper function to get README content
function getReadmeContent() {
  const rootPath = process.cwd();
  const possiblePaths = [
    path.join(rootPath, 'README.md'),
    path.join(rootPath, 'readme.md'),
    path.join(rootPath, 'grading-folder', 'README.md'),
    path.join(rootPath, 'grading-folder', 'frontend', 'README.md'),
    path.join(rootPath, 'grading-folder', 'backend', 'README.md')
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, 'utf8');
    }
  }

  return '';
}
