const path = require('path');
const fs = require('fs');
const { workoutCalculator, readWorkoutData } = require('./../workoutReader'); // path to your JS file

const TEST_CSV_FILE = path.join(__dirname, 'test-workout.csv');
// Create test CSV data
const testCsvData = `date,exercise,duration,calories
2024-02-05,Running,35,450
2024-03-27,Push-ups,20,200
2024-12-10,Cycling,50,750`;

const emptyCsvData = `date,exercise,duration,calories`;

beforeAll(async () => {
    // Create test files before running tests
    fs.writeFileSync(TEST_CSV_FILE, testCsvData);
});

afterAll(async () => {
    // Clean up test files after tests complete
    try {
        fs.unlinkSync(TEST_CSV_FILE);
    } catch {
        // It's okay if files don't exist
    }
});
describe('Workout Data Processing', () => { 
    test('reads and processes valid CSV file', 
async () => { 
        const result = await 
    workoutCalculator(TEST_CSV_FILE); 
        expect(result).not.toBeNull(); 
        expect(result.totalWorkouts).toBe(3); 
  expect(result.workoutTime).toBeCloseTo(105); 
  }); 

      test('readWorkoutData returns correct data structure', async () => { 
          const data = await 
      readWorkoutData(TEST_CSV_FILE); 
          expect(Array.isArray(data)).toBe(true);
          expect(data).toHaveLength(3); 
          expect(data[0]).toHaveProperty('date'); 
        expect(data[0]).toHaveProperty('exercise'); 
          expect(data[0]).toHaveProperty('duration'); 
    }); 
});

