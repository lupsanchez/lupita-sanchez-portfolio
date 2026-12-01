// Test the actual built Vercel functions
import { readFileSync } from 'fs';

// Remove DATABASE_URL to test fallback
delete process.env.DATABASE_URL;

console.log('Testing Vercel built functions without DATABASE_URL...\n');

// Mock request/response objects
const createMockReq = (method, query = {}) => ({
  method,
  query,
  headers: {},
  url: '/'
});

const createMockRes = () => {
  let statusCode = 200;
  let body = null;
  
  return {
    status: (code) => {
      statusCode = code;
      return {
        json: (data) => {
          body = data;
          console.log(`   Status: ${statusCode}`);
          if (Array.isArray(data)) {
            console.log(`   Items: ${data.length}`);
          } else {
            console.log(`   Response:`, JSON.stringify(data).substring(0, 100));
          }
          return { statusCode, body };
        }
      };
    },
    json: (data) => {
      body = data;
      console.log(`   Status: ${statusCode}`);
      if (Array.isArray(data)) {
        console.log(`   Items: ${data.length}`);
      }
      return { statusCode, body };
    }
  };
};

async function testFunction(name, path, req) {
  console.log(`\n${name}:`);
  try {
    const handler = await import(path);
    const res = createMockRes();
    await handler.default(req, res);
    console.log('   ✓ Success');
  } catch (error) {
    console.log(`   ✗ Error: ${error.message}`);
    if (error.stack) {
      console.log('   Stack:', error.stack.split('\n')[0]);
    }
  }
}

// Test all endpoints
await testFunction(
  '1. GET /api/courses',
  './.vercel/output/functions/api/courses/index.func/index.mjs',
  createMockReq('GET')
);

await testFunction(
  '2. GET /api/courses/cst-363',
  './.vercel/output/functions/api/courses/[id]/index.func/index.mjs',
  createMockReq('GET', { id: 'cst-363' })
);

await testFunction(
  '3. GET /api/courses/cst-363/projects',
  './.vercel/output/functions/api/courses/[id]/projects.func/index.mjs',
  createMockReq('GET', { id: 'cst-363' })
);

await testFunction(
  '4. GET /api/portfolio-projects',
  './.vercel/output/functions/api/portfolio-projects/index.func/index.mjs',
  createMockReq('GET')
);

console.log('\n✅ All tests completed!');
