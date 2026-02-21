const path = require('path'); 
const fs = require('fs/promises'); 
const { healthMetricsCounter } = require('./../healthReader'); // Update with the name of your file

const TEST_FILE = path.join(__dirname, 'test-health.json'); // Creates a path to the file
const testData = {
    user: "TestUser", 
    metrics: [
    { 
        date: "2024-02-01",
        type: "sleep",
        duration: "8.0" 
    }], 
}; 
beforeAll(async () => { 
    await fs.writeFile(TEST_FILE, JSON.stringify(testData));
});

afterAll(async () => {
    try {
        await fs.unlink(TEST_FILE);
    } catch {
        // It's okay if the file is already gone
    }
})

describe('healthMetricsCounter', () => { 
    test('reads a valid JSON file', 
    async () => { 
        const result = await
    healthMetricsCounter(TEST_FILE); 
          expect(result).not.toBeNull(); // prevents .metrics from crashing 
          expect(testData.user).toBe('TestUser');
          expect(testData.metrics).toHaveLength(1); 
          expect(testData.metrics[0].type).toBe('sleep'); 
    }); 

    test('returns null when the file is missing', 
    async () => { 
         const result = await
    healthMetricsCounter('missing.json'); 
          expect(result).toBeNull(); 
    }); 
});