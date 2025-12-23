/**
 * tests/frontend/blog-display.test.js
 * Tests for Blog Display UI (criterion_5)
 */

const fs = require('fs');
const path = require('path');

describe('Blog Display Tests', () => {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  
  test('Blog list/card component exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'components', 'BlogCard.jsx'),
      path.join(frontendPath, 'components', 'BlogCard.tsx'),
      path.join(frontendPath, 'components', 'BlogList.jsx'),
      path.join(frontendPath, 'components', 'BlogList.tsx'),
      path.join(frontendPath, 'components', 'blog', 'BlogCard.jsx'),
      path.join(frontendPath, 'components', 'blog', 'Card.jsx'),
      path.join(frontendPath, 'components', 'PostCard.jsx'),
      path.join(frontendPath, 'components', 'ArticleCard.jsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Blog detail component exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'components', 'BlogDetail.jsx'),
      path.join(frontendPath, 'components', 'BlogDetail.tsx'),
      path.join(frontendPath, 'components', 'blog', 'BlogDetail.jsx'),
      path.join(frontendPath, 'components', 'blog', 'Detail.jsx'),
      path.join(frontendPath, 'pages', 'blog', '[id].jsx'),
      path.join(frontendPath, 'pages', 'blog', '[id].tsx'),
      path.join(frontendPath, 'app', 'blog', '[id]', 'page.jsx'),
      path.join(frontendPath, 'app', 'blog', '[id]', 'page.tsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Blog list displays summary information (title, author, date)', () => {
    const blogFiles = findBlogFiles('card', 'list');
    let hasSummaryInfo = false;

    for (const file of blogFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const hasTitle = content.includes('title');
      const hasAuthor = content.includes('author') || content.includes('user') || content.includes('creator');
      const hasDate = content.includes('date') || content.includes('createdat') || content.includes('timestamp');
      
      if (hasTitle && hasAuthor && hasDate) {
        hasSummaryInfo = true;
        break;
      }
    }

    expect(hasSummaryInfo).toBe(true);
  });

  test('Blog detail page shows full content', () => {
    const blogFiles = findBlogFiles('detail', '[id]', 'single', 'post');
    let hasFullContent = false;

    for (const file of blogFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const hasContent = content.includes('content') || content.includes('body') || content.includes('description');
      const hasTitle = content.includes('title');
      
      if (hasContent && hasTitle) {
        hasFullContent = true;
        break;
      }
    }

    expect(hasFullContent).toBe(true);
  });

  test('Comment component exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'components', 'Comment.jsx'),
      path.join(frontendPath, 'components', 'Comment.tsx'),
      path.join(frontendPath, 'components', 'Comments.jsx'),
      path.join(frontendPath, 'components', 'Comments.tsx'),
      path.join(frontendPath, 'components', 'CommentList.jsx'),
      path.join(frontendPath, 'components', 'blog', 'Comment.jsx'),
      path.join(frontendPath, 'components', 'blog', 'Comments.jsx'),
      path.join(frontendPath, 'components', 'comment', 'CommentList.jsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Comments display on blog detail page', () => {
    const blogFiles = findBlogFiles('detail', '[id]', 'comment');
    let hasComments = false;

    for (const file of blogFiles) {
      const content = fs.readFileSync(file, 'utf8').toLowerCase();
      const hasCommentReference = content.includes('comment') || content.includes('reply') || content.includes('feedback');
      
      if (hasCommentReference) {
        hasComments = true;
        break;
      }
    }

    expect(hasComments).toBe(true);
  });

  test('Blog page/route exists', () => {
    const possiblePaths = [
      path.join(frontendPath, 'pages', 'blog.jsx'),
      path.join(frontendPath, 'pages', 'blog.tsx'),
      path.join(frontendPath, 'pages', 'blogs.jsx'),
      path.join(frontendPath, 'pages', 'blog', 'index.jsx'),
      path.join(frontendPath, 'app', 'blog', 'page.jsx'),
      path.join(frontendPath, 'app', 'blog', 'page.tsx'),
      path.join(frontendPath, 'app', 'blogs', 'page.jsx')
    ];

    const exists = possiblePaths.some(p => fs.existsSync(p));
    expect(exists).toBe(true);
  });

  test('Blog components handle data rendering', () => {
    const blogFiles = findBlogFiles('blog', 'post', 'article');
    let hasDataRendering = false;

    for (const file of blogFiles) {
      const content = fs.readFileSync(file, 'utf8');
      const renderPatterns = [
        /\.map\(/,
        /blogs\./,
        /posts\./,
        /data\./,
        /\{.*\.title.*\}/,
        /\{.*\.content.*\}/
      ];
      
      if (renderPatterns.some(pattern => pattern.test(content))) {
        hasDataRendering = true;
        break;
      }
    }

    expect(hasDataRendering).toBe(true);
  });
});

// Helper function to find blog-related files
function findBlogFiles(...keywords) {
  const frontendPath = path.join(process.cwd(), 'grading-folder', 'frontend');
  const blogFiles = [];
  
  const searchDirs = [
    path.join(frontendPath, 'components'),
    path.join(frontendPath, 'pages'),
    path.join(frontendPath, 'app')
  ];

  for (const dir of searchDirs) {
    if (fs.existsSync(dir)) {
      try {
        const files = fs.readdirSync(dir, { recursive: true });
        files.forEach(file => {
          const filePath = path.join(dir, file);
          if (fs.statSync(filePath).isFile() && file.match(/\.(jsx|tsx|js|ts)$/)) {
            const fileName = file.toLowerCase();
            if (keywords.some(keyword => fileName.includes(keyword))) {
              blogFiles.push(filePath);
            }
          }
        });
      } catch (err) {
        // Skip if recursive option not supported
      }
    }
  }

  return blogFiles;
}
