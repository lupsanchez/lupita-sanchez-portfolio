// Test the actual built Vercel functions the right way
delete process.env.DATABASE_URL;

console.log('Testing built Vercel functions without DATABASE_URL...\n');

const createMockReq = (method, query = {}) => ({ method, query, headers: {}, url: '/' });
const createMockRes = () => {
  let statusCode = 200;
  return {
    status: (code) => {
      statusCode = code;
      return {
        json: (data) => {
          console.log(`   Status: ${statusCode}`);
          if (Array.isArray(data)) console.log(`   Items: ${data.length}`);
          else console.log(`   Data:`, JSON.stringify(data).substring(0, 80) + '...');
          return { statusCode, body: data };
        }
      };
    },
    json: (data) => {
      console.log(`   Status: ${statusCode}`);
      if (Array.isArray(data)) console.log(`   Items: ${data.length}`);
      return { statusCode, body: data };
    }
  };
};

async function test(name, path, req) {
  console.log(`${name}:`);
  try {
    // Change to the function directory
    const funcDir = path.replace('/api/courses/index.js', '');
    process.chdir(funcDir);
    const handler = await import('./api/courses/index.js');
    const res = createMockRes();
    await handler.default(req, res);
    console.log('   ✓ Success\n');
    process.chdir('/workspace');
  } catch (error) {
    console.log(`   ✗ Error: ${error.message}\n`);
    process.chdir('/workspace');
  }
}

await test('1. GET /api/courses', '.vercel/output/functions/api/courses/index.func/api/courses/index.js', createMockReq('GET'));
