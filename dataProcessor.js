require('dotenv').config();
const { workoutCalculator, readWorkoutData} = require('./workoutReader');
const { healthMetricsCounter } = require('./healthReader');


async function processFiles() {
    const health = await healthMetricsCounter('data/health-metrics.json');
    const workout1 = await workoutCalculator('data/workouts.csv');
    const workout2 = await readWorkoutData('data/workouts.csv');
    console.log("Processing data for:", process.env.USER_NAME);
    console.log("📁 Reading workout data...")
    console.log("Total workouts:", workout2.length)
    console.log("Total minutes:", workout1.workoutTime);
    console.log("📁 Reading health data...");
    console.log ("Total health entries:", health);
    console.log(" ");
    console.log('===Summary===');
    console.log('Total Workout Minutes:', workout1.workoutTime);
    console.log('Entries Found:', health);
    console.log('Weekly Goal:', process.env.WEEKLY_GOAL );
    if (workout1.workoutTime === process.env.WEEKLY_GOAL) {
        console.log("🎉 Congratulations"+ process.env.USER_NAME+"! You have met your weekly goal!")
    }
    else if (workout1.workoutTime >= process.env.WEEKLY_GOAL ){
        console.log ("🎉 Congratulations "+ process.env.USER_NAME +"! You have exceeded your weekly goal!")
    }
}
processFiles()