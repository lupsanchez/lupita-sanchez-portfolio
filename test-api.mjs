// Test API handlers without DATABASE_URL
delete process.env.DATABASE_URL;

console.log('Testing API handlers without DATABASE_URL...\n');

// Test courses endpoint
console.log('1. Testing /api/courses...');
try {
  const coursesHandler = await import('./api/courses/index.ts');
  const mockReq = { method: 'GET', query: {} };
  const mockRes = {
    status: (code) => ({
      json: (data) => {
        console.log(`   ✓ Status: ${code}`);
        console.log(`   ✓ Courses returned: ${Array.isArray(data) ? data.length : 0}`);
        return mockRes;
      }
    }),
    json: (data) => {
      console.log(`   ✓ Data returned: ${Array.isArray(data) ? data.length : 0} items`);
      return mockRes;
    }
  };
  await coursesHandler.default(mockReq, mockRes);
} catch (error) {
  console.log(`   ✗ Error: ${error.message}`);
}

console.log('\n2. Testing /api/portfolio-projects...');
try {
  const portfolioHandler = await import('./api/portfolio-projects/index.ts');
  const mockReq = { method: 'GET', query: {} };
  const mockRes = {
    status: (code) => ({
      json: (data) => {
        console.log(`   ✓ Status: ${code}`);
        console.log(`   ✓ Projects returned: ${Array.isArray(data) ? data.length : 0}`);
        return mockRes;
      }
    }),
    json: (data) => {
      console.log(`   ✓ Data returned: ${Array.isArray(data) ? data.length : 0} items`);
      return mockRes;
    }
  };
  await portfolioHandler.default(mockReq, mockRes);
} catch (error) {
  console.log(`   ✗ Error: ${error.message}`);
}

console.log('\n3. Testing /api/courses/cst-363/projects...');
try {
  const projectsHandler = await import('./api/courses/[courseId]/projects.ts');
  const mockReq = { method: 'GET', query: { courseId: 'cst-363' } };
  const mockRes = {
    status: (code) => ({
      json: (data) => {
        console.log(`   ✓ Status: ${code}`);
        console.log(`   ✓ Projects returned: ${Array.isArray(data) ? data.length : 0}`);
        return mockRes;
      }
    }),
    json: (data) => {
      console.log(`   ✓ Data returned: ${Array.isArray(data) ? data.length : 0} items`);
      return mockRes;
    }
  };
  await projectsHandler.default(mockReq, mockRes);
} catch (error) {
  console.log(`   ✗ Error: ${error.message}`);
}

console.log('\n✅ All tests completed!');
