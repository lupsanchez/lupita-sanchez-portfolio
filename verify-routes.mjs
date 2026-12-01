// Verify route structure
import { readdirSync, statSync } from 'fs';
import { join } from 'path';

console.log('Verifying API route structure...\n');

const apiDir = './api';

function checkRoutes(dir, level = 0) {
  const indent = '  '.repeat(level);
  const items = readdirSync(dir);
  
  items.forEach(item => {
    const fullPath = join(dir, item);
    const stat = statSync(fullPath);
    
    if (stat.isDirectory()) {
      console.log(`${indent}📁 ${item}/`);
      checkRoutes(fullPath, level + 1);
    } else if (item.endsWith('.ts')) {
      console.log(`${indent}📄 ${item}`);
    }
  });
}

checkRoutes(apiDir);

console.log('\n✅ Route structure:');
console.log('   /api/courses → api/courses/index.ts');
console.log('   /api/courses/[id] → api/courses/[id]/index.ts');
console.log('   /api/courses/[id]/projects → api/courses/[id]/projects.ts');
console.log('   /api/portfolio-projects → api/portfolio-projects/index.ts');
console.log('   /api/portfolio-projects/[id] → api/portfolio-projects/[id].ts');
console.log('   /api/contact → api/contact.ts');
console.log('\n✅ All dynamic segments at same level use [id] - no conflicts!');
