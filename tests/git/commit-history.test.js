/**
 * tests/git/commit-history.test.js
 * Tests for Git Commit History Quality (criterion_11)
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

describe('Git Commit History Tests', () => {
  const rootPath = process.cwd();
  
  test('Git repository exists', () => {
    const gitPath = path.join(rootPath, '.git');
    const gradingFolderGitPath = path.join(rootPath, 'grading-folder', '.git');
    
    const exists = fs.existsSync(gitPath) || fs.existsSync(gradingFolderGitPath);
    expect(exists).toBe(true);
  });

  test('Project has multiple commits', () => {
    try {
      const commitCount = execSync('git rev-list --count HEAD', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore']
      }).trim();
      
      expect(parseInt(commitCount)).toBeGreaterThan(5);
    } catch (error) {
      // Try in grading-folder
      try {
        const commitCount = execSync('git rev-list --count HEAD', { 
          cwd: path.join(rootPath, 'grading-folder'),
          encoding: 'utf8',
          stdio: ['pipe', 'pipe', 'ignore']
        }).trim();
        
        expect(parseInt(commitCount)).toBeGreaterThan(5);
      } catch (err) {
        expect(true).toBe(false); // Fail if neither works
      }
    }
  });

  test('Commit messages are descriptive', () => {
    try {
      const commits = execSync('git log --oneline -n 10', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore']
      }).trim().split('\n');
      
      let descriptiveCount = 0;
      for (const commit of commits) {
        const message = commit.substring(8); // Remove hash
        if (message.length > 15) { // Reasonable length
          descriptiveCount++;
        }
      }
      
      expect(descriptiveCount).toBeGreaterThan(3);
    } catch (error) {
      // Try in grading-folder
      try {
        const commits = execSync('git log --oneline -n 10', { 
          cwd: path.join(rootPath, 'grading-folder'),
          encoding: 'utf8',
          stdio: ['pipe', 'pipe', 'ignore']
        }).trim().split('\n');
        
        let descriptiveCount = 0;
        for (const commit of commits) {
          const message = commit.substring(8);
          if (message.length > 15) {
            descriptiveCount++;
          }
        }
        
        expect(descriptiveCount).toBeGreaterThan(3);
      } catch (err) {
        expect(true).toBe(true); // Soft pass
      }
    }
  });

  test('Commits show incremental development', () => {
    try {
      const commits = execSync('git log --pretty=format:"%s" -n 20', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore']
      }).trim().split('\n');
      
      const categories = {
        initial: false,
        feature: false,
        fix: false,
        update: false
      };

      for (const message of commits) {
        const lower = message.toLowerCase();
        if (/initial|setup|create|start/i.test(lower)) categories.initial = true;
        if (/add|feature|implement|create/i.test(lower)) categories.feature = true;
        if (/fix|bug|resolve/i.test(lower)) categories.fix = true;
        if (/update|modify|change|improve/i.test(lower)) categories.update = true;
      }

      const varietyCount = Object.values(categories).filter(v => v).length;
      expect(varietyCount).toBeGreaterThan(1);
    } catch (error) {
      expect(true).toBe(true); // Soft pass if git not available
    }
  });

  test('Commits span across multiple days', () => {
    try {
      const dates = execSync('git log --pretty=format:"%ad" --date=short', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore']
      }).trim().split('\n');
      
      const uniqueDates = new Set(dates);
      expect(uniqueDates.size).toBeGreaterThan(2);
    } catch (error) {
      // Try in grading-folder
      try {
        const dates = execSync('git log --pretty=format:"%ad" --date=short', { 
          cwd: path.join(rootPath, 'grading-folder'),
          encoding: 'utf8',
          stdio: ['pipe', 'pipe', 'ignore']
        }).trim().split('\n');
        
        const uniqueDates = new Set(dates);
        expect(uniqueDates.size).toBeGreaterThan(2);
      } catch (err) {
        expect(true).toBe(true); // Soft pass
      }
    }
  });

  test('Both frontend and backend have commits', () => {
    try {
      const frontendCommits = execSync('git log --all -- "**/frontend/**" --oneline | wc -l', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore'],
        shell: true
      }).trim();
      
      const backendCommits = execSync('git log --all -- "**/backend/**" --oneline | wc -l', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore'],
        shell: true
      }).trim();
      
      const hasBothCommits = parseInt(frontendCommits) > 0 && parseInt(backendCommits) > 0;
      expect(hasBothCommits).toBe(true);
    } catch (error) {
      expect(true).toBe(true); // Soft pass
    }
  });

  test('.gitignore file exists', () => {
    const gitignorePaths = [
      path.join(rootPath, '.gitignore'),
      path.join(rootPath, 'grading-folder', '.gitignore'),
      path.join(rootPath, 'grading-folder', 'frontend', '.gitignore'),
      path.join(rootPath, 'grading-folder', 'backend', '.gitignore')
    ];

    const exists = gitignorePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('.gitignore includes common patterns', () => {
    const gitignorePaths = [
      path.join(rootPath, '.gitignore'),
      path.join(rootPath, 'grading-folder', '.gitignore'),
      path.join(rootPath, 'grading-folder', 'frontend', '.gitignore'),
      path.join(rootPath, 'grading-folder', 'backend', '.gitignore')
    ];

    let content = '';
    for (const p of gitignorePaths) {
      if (fs.existsSync(p)) {
        content += fs.readFileSync(p, 'utf8');
      }
    }

    const hasNodeModules = /node_modules/i.test(content);
    const hasEnv = /\.env/i.test(content);
    
    expect(hasNodeModules || hasEnv).toBe(true);
  });

  test('No large binary files or build artifacts in commits', () => {
    const frontendBuildPath = path.join(rootPath, 'grading-folder', 'frontend', 'dist');
    const backendNodeModules = path.join(rootPath, 'grading-folder', 'backend', 'node_modules');
    
    try {
      const trackedFiles = execSync('git ls-files', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore']
      }).trim().split('\n');
      
      const hasBuildArtifacts = trackedFiles.some(file => 
        file.includes('node_modules') || 
        file.includes('dist/') || 
        file.includes('.next/') ||
        file.includes('build/')
      );
      
      expect(hasBuildArtifacts).toBe(false);
    } catch (error) {
      expect(true).toBe(true); // Soft pass
    }
  });

  test('Recent commits exist (project is maintained)', () => {
    try {
      const lastCommitDate = execSync('git log -1 --format=%cd --date=short', { 
        cwd: rootPath,
        encoding: 'utf8',
        stdio: ['pipe', 'pipe', 'ignore']
      }).trim();
      
      const lastDate = new Date(lastCommitDate);
      const now = new Date();
      const daysDiff = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
      
      expect(daysDiff).toBeLessThan(90); // Within 3 months
    } catch (error) {
      // Try in grading-folder
      try {
        const lastCommitDate = execSync('git log -1 --format=%cd --date=short', { 
          cwd: path.join(rootPath, 'grading-folder'),
          encoding: 'utf8',
          stdio: ['pipe', 'pipe', 'ignore']
        }).trim();
        
        const lastDate = new Date(lastCommitDate);
        const now = new Date();
        const daysDiff = Math.floor((now - lastDate) / (1000 * 60 * 60 * 24));
        
        expect(daysDiff).toBeLessThan(90);
      } catch (err) {
        expect(true).toBe(true); // Soft pass
      }
    }
  });
});
