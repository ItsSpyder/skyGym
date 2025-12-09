// ========================================
// GAINZ QUEST - RPG Workout Tracker
// ========================================

// ========================================
// GAME DATA & CONSTANTS
// ========================================

const MUSCLES = {
    chest: { name: 'Chest', icon: '🫁', color: '#ff6b6b' },
    back: { name: 'Back', icon: '🦴', color: '#4ecdc4' },
    shoulders: { name: 'Shoulders', icon: '💪', color: '#45b7d1' },
    biceps: { name: 'Biceps', icon: '💪', color: '#96ceb4' },
    triceps: { name: 'Triceps', icon: '💪', color: '#ffeaa7' },
    legs: { name: 'Legs', icon: '🦵', color: '#dfe6e9' },
    core: { name: 'Core', icon: '🔥', color: '#fd79a8' }
};

// XP required for each level (cumulative)
// Formula: level^2 * 100 (so level 10 needs 10000 total XP, level 50 needs 250000)
function getXPForLevel(level) {
    return Math.floor(Math.pow(level, 2) * 100);
}

// Level thresholds - must hit these lifts (adjusted for bodyweight) to progress past certain levels
// Weight requirements are stored as a ratio of bodyweight for fairness
const LEVEL_THRESHOLDS = {
    chest: {
        exercise: 'Bench Press',
        thresholds: [
            { level: 10, ratio: 0.5, absolute: 40 },   // 0.5x BW or 40kg
            { level: 20, ratio: 0.65, absolute: 50 },  // 0.65x BW or 50kg
            { level: 30, ratio: 0.8, absolute: 60 },   // 0.8x BW or 60kg
            { level: 40, ratio: 1.0, absolute: 70 },   // 1x BW or 70kg
            { level: 50, ratio: 1.2, absolute: 100 },  // 1.2x BW or 100kg
            { level: 60, ratio: 1.4, absolute: 120 },  // 1.4x BW or 120kg
            { level: 70, ratio: 1.6, absolute: 140 },  // 1.6x BW or 140kg
            { level: 80, ratio: 1.8, absolute: 160 },  // 1.8x BW or 160kg
            { level: 90, ratio: 2.0, absolute: 180 },  // 2x BW or 180kg
        ]
    },
    back: {
        exercise: 'Deadlift',
        thresholds: [
            { level: 10, ratio: 0.75, absolute: 60 },
            { level: 20, ratio: 1.0, absolute: 80 },
            { level: 30, ratio: 1.25, absolute: 100 },
            { level: 40, ratio: 1.5, absolute: 120 },
            { level: 50, ratio: 1.75, absolute: 150 },
            { level: 60, ratio: 2.0, absolute: 180 },
            { level: 70, ratio: 2.25, absolute: 200 },
            { level: 80, ratio: 2.5, absolute: 220 },
            { level: 90, ratio: 2.75, absolute: 250 },
        ]
    },
    shoulders: {
        exercise: 'Overhead Press',
        thresholds: [
            { level: 10, ratio: 0.3, absolute: 25 },
            { level: 20, ratio: 0.4, absolute: 35 },
            { level: 30, ratio: 0.5, absolute: 45 },
            { level: 40, ratio: 0.6, absolute: 55 },
            { level: 50, ratio: 0.75, absolute: 65 },
            { level: 60, ratio: 0.85, absolute: 75 },
            { level: 70, ratio: 1.0, absolute: 85 },
            { level: 80, ratio: 1.1, absolute: 95 },
            { level: 90, ratio: 1.25, absolute: 110 },
        ]
    },
    biceps: {
        exercise: 'Barbell Curl',
        thresholds: [
            { level: 10, ratio: 0.2, absolute: 15 },
            { level: 20, ratio: 0.3, absolute: 25 },
            { level: 30, ratio: 0.4, absolute: 35 },
            { level: 40, ratio: 0.5, absolute: 45 },
            { level: 50, ratio: 0.6, absolute: 55 },
            { level: 60, ratio: 0.7, absolute: 65 },
            { level: 70, ratio: 0.8, absolute: 75 },
            { level: 80, ratio: 0.9, absolute: 85 },
            { level: 90, ratio: 1.0, absolute: 95 },
        ]
    },
    triceps: {
        exercise: 'Skull Crusher',
        thresholds: [
            { level: 10, ratio: 0.2, absolute: 15 },
            { level: 20, ratio: 0.3, absolute: 25 },
            { level: 30, ratio: 0.35, absolute: 30 },
            { level: 40, ratio: 0.45, absolute: 40 },
            { level: 50, ratio: 0.55, absolute: 50 },
            { level: 60, ratio: 0.65, absolute: 60 },
            { level: 70, ratio: 0.75, absolute: 70 },
            { level: 80, ratio: 0.85, absolute: 80 },
            { level: 90, ratio: 0.95, absolute: 90 },
        ]
    },
    legs: {
        exercise: 'Squat',
        thresholds: [
            { level: 10, ratio: 0.6, absolute: 50 },
            { level: 20, ratio: 0.8, absolute: 65 },
            { level: 30, ratio: 1.0, absolute: 80 },
            { level: 40, ratio: 1.25, absolute: 100 },
            { level: 50, ratio: 1.5, absolute: 130 },
            { level: 60, ratio: 1.75, absolute: 150 },
            { level: 70, ratio: 2.0, absolute: 170 },
            { level: 80, ratio: 2.25, absolute: 190 },
            { level: 90, ratio: 2.5, absolute: 210 },
        ]
    },
    core: {
        exercise: 'Plank (seconds)',
        thresholds: [
            { level: 10, ratio: null, absolute: 30 },   // 30 seconds
            { level: 20, ratio: null, absolute: 60 },   // 60 seconds
            { level: 30, ratio: null, absolute: 90 },   // 90 seconds
            { level: 40, ratio: null, absolute: 120 },  // 2 minutes
            { level: 50, ratio: null, absolute: 180 },  // 3 minutes
            { level: 60, ratio: null, absolute: 240 },  // 4 minutes
            { level: 70, ratio: null, absolute: 300 },  // 5 minutes
            { level: 80, ratio: null, absolute: 360 },  // 6 minutes
            { level: 90, ratio: null, absolute: 420 },  // 7 minutes
        ]
    }
};

// Exercise to muscle mapping
const EXERCISES = {
    // Chest
    bench_press: { name: 'Bench Press', muscle: 'chest', multiplier: 1.0 },
    incline_bench: { name: 'Incline Bench Press', muscle: 'chest', multiplier: 0.95 },
    dumbbell_fly: { name: 'Dumbbell Fly', muscle: 'chest', multiplier: 0.7 },
    push_ups: { name: 'Push Ups', muscle: 'chest', multiplier: 0.5, bodyweight: true },
    cable_crossover: { name: 'Cable Crossover', muscle: 'chest', multiplier: 0.6 },
    
    // Back
    deadlift: { name: 'Deadlift', muscle: 'back', multiplier: 1.2 },
    pull_ups: { name: 'Pull Ups', muscle: 'back', multiplier: 0.9, bodyweight: true },
    barbell_row: { name: 'Barbell Row', muscle: 'back', multiplier: 0.9 },
    lat_pulldown: { name: 'Lat Pulldown', muscle: 'back', multiplier: 0.75 },
    seated_row: { name: 'Seated Row', muscle: 'back', multiplier: 0.75 },
    
    // Shoulders
    overhead_press: { name: 'Overhead Press', muscle: 'shoulders', multiplier: 1.0 },
    lateral_raise: { name: 'Lateral Raise', muscle: 'shoulders', multiplier: 0.5 },
    front_raise: { name: 'Front Raise', muscle: 'shoulders', multiplier: 0.5 },
    face_pull: { name: 'Face Pull', muscle: 'shoulders', multiplier: 0.6 },
    arnold_press: { name: 'Arnold Press', muscle: 'shoulders', multiplier: 0.9 },
    
    // Biceps
    barbell_curl: { name: 'Barbell Curl', muscle: 'biceps', multiplier: 1.0 },
    dumbbell_curl: { name: 'Dumbbell Curl', muscle: 'biceps', multiplier: 0.9 },
    hammer_curl: { name: 'Hammer Curl', muscle: 'biceps', multiplier: 0.85 },
    preacher_curl: { name: 'Preacher Curl', muscle: 'biceps', multiplier: 0.9 },
    
    // Triceps
    tricep_pushdown: { name: 'Tricep Pushdown', muscle: 'triceps', multiplier: 0.8 },
    skull_crusher: { name: 'Skull Crusher', muscle: 'triceps', multiplier: 1.0 },
    tricep_dip: { name: 'Tricep Dip', muscle: 'triceps', multiplier: 0.9, bodyweight: true },
    overhead_extension: { name: 'Overhead Extension', muscle: 'triceps', multiplier: 0.85 },
    
    // Legs
    squat: { name: 'Squat', muscle: 'legs', multiplier: 1.2 },
    leg_press: { name: 'Leg Press', muscle: 'legs', multiplier: 0.7 },
    lunges: { name: 'Lunges', muscle: 'legs', multiplier: 0.8 },
    leg_curl: { name: 'Leg Curl', muscle: 'legs', multiplier: 0.6 },
    leg_extension: { name: 'Leg Extension', muscle: 'legs', multiplier: 0.6 },
    calf_raise: { name: 'Calf Raise', muscle: 'legs', multiplier: 0.5 },
    
    // Core
    plank: { name: 'Plank', muscle: 'core', multiplier: 0.5, isometric: true },
    crunches: { name: 'Crunches', muscle: 'core', multiplier: 0.3 },
    leg_raise: { name: 'Leg Raise', muscle: 'core', multiplier: 0.5 },
    russian_twist: { name: 'Russian Twist', muscle: 'core', multiplier: 0.4 },
    cable_crunch: { name: 'Cable Crunch', muscle: 'core', multiplier: 0.7 }
};

// ========================================
// GAME STATE
// ========================================

let gameState = {
    profile: {
        bodyWeight: 75,
        setupComplete: false
    },
    muscles: {
        chest: { xp: 0, level: 1, unlockedThresholds: [] },
        back: { xp: 0, level: 1, unlockedThresholds: [] },
        shoulders: { xp: 0, level: 1, unlockedThresholds: [] },
        biceps: { xp: 0, level: 1, unlockedThresholds: [] },
        triceps: { xp: 0, level: 1, unlockedThresholds: [] },
        legs: { xp: 0, level: 1, unlockedThresholds: [] },
        core: { xp: 0, level: 1, unlockedThresholds: [] }
    },
    workoutHistory: []
};

// ========================================
// UTILITY FUNCTIONS
// ========================================

function getLevelFromXP(xp) {
    let level = 1;
    while (getXPForLevel(level + 1) <= xp) {
        level++;
    }
    return Math.min(level, 99);
}

function getXPProgress(xp, level) {
    const currentLevelXP = getXPForLevel(level);
    const nextLevelXP = getXPForLevel(level + 1);
    const progress = xp - currentLevelXP;
    const required = nextLevelXP - currentLevelXP;
    return { progress, required, percentage: (progress / required) * 100 };
}

function getLevelColorClass(level) {
    if (level >= 99) return 'level-color-99';
    if (level >= 90) return 'level-color-90';
    if (level >= 80) return 'level-color-80';
    if (level >= 70) return 'level-color-70';
    if (level >= 60) return 'level-color-60';
    if (level >= 50) return 'level-color-50';
    if (level >= 40) return 'level-color-40';
    if (level >= 30) return 'level-color-30';
    if (level >= 20) return 'level-color-20';
    if (level >= 10) return 'level-color-10';
    return 'level-color-1';
}

function getMuscleColorClass(level) {
    if (level >= 99) return 'muscle-level-99';
    if (level >= 90) return 'muscle-level-90';
    if (level >= 80) return 'muscle-level-80';
    if (level >= 70) return 'muscle-level-70';
    if (level >= 60) return 'muscle-level-60';
    if (level >= 50) return 'muscle-level-50';
    if (level >= 40) return 'muscle-level-40';
    if (level >= 30) return 'muscle-level-30';
    if (level >= 20) return 'muscle-level-20';
    if (level >= 10) return 'muscle-level-10';
    return 'muscle-level-1';
}

function calculateXP(exerciseKey, weight, reps, sets) {
    const exercise = EXERCISES[exerciseKey];
    if (!exercise) return 0;
    
    // Base XP = weight × reps × sets × multiplier
    // For bodyweight exercises, use bodyweight as the weight
    let effectiveWeight = weight;
    if (exercise.bodyweight && weight === 0) {
        effectiveWeight = gameState.profile.bodyWeight * 0.65; // ~65% of BW for most bodyweight exercises
    }
    
    // For isometric exercises (like plank), weight = seconds held
    if (exercise.isometric) {
        // XP based on time held
        return Math.floor(weight * reps * sets * exercise.multiplier * 0.5);
    }
    
    // Standard XP formula with bodyweight factor for fairness
    // Heavier people need to move more weight, so we normalize slightly
    const bwFactor = 75 / gameState.profile.bodyWeight; // Normalize to 75kg baseline
    const normalizedWeight = effectiveWeight * Math.pow(bwFactor, 0.3); // Soft normalization
    
    return Math.floor(normalizedWeight * reps * sets * exercise.multiplier);
}

function getThresholdRequirement(muscle, thresholdLevel) {
    const thresholds = LEVEL_THRESHOLDS[muscle];
    if (!thresholds) return null;
    
    const threshold = thresholds.thresholds.find(t => t.level === thresholdLevel);
    if (!threshold) return null;
    
    // For core exercises (no ratio), just return absolute
    if (threshold.ratio === null) {
        return threshold.absolute;
    }
    
    // Calculate required weight based on bodyweight
    const bwRequirement = Math.floor(gameState.profile.bodyWeight * threshold.ratio);
    
    // Return the higher of BW-based or absolute minimum
    return Math.max(bwRequirement, threshold.absolute);
}

function getMaxUnlockedLevel(muscle) {
    const muscleData = gameState.muscles[muscle];
    const thresholds = LEVEL_THRESHOLDS[muscle].thresholds;
    
    // Start with base max of 9 (first threshold is at 10)
    let maxLevel = 9;
    
    for (const threshold of thresholds) {
        if (muscleData.unlockedThresholds.includes(threshold.level)) {
            // This threshold is unlocked, so max level is the next threshold - 1
            const nextThreshold = thresholds.find(t => t.level > threshold.level);
            maxLevel = nextThreshold ? nextThreshold.level - 1 : 99;
        }
    }
    
    return maxLevel;
}

function getNextThreshold(muscle) {
    const muscleData = gameState.muscles[muscle];
    const thresholds = LEVEL_THRESHOLDS[muscle].thresholds;
    
    for (const threshold of thresholds) {
        if (!muscleData.unlockedThresholds.includes(threshold.level)) {
            return threshold;
        }
    }
    
    return null; // All thresholds unlocked
}

function getTotalLevel() {
    return Object.values(gameState.muscles).reduce((sum, muscle) => sum + muscle.level, 0);
}

// ========================================
// UI UPDATE FUNCTIONS
// ========================================

function updateStatsDisplay() {
    const statsList = document.getElementById('statsList');
    statsList.innerHTML = '';
    
    Object.keys(MUSCLES).forEach(muscleKey => {
        const muscle = MUSCLES[muscleKey];
        const muscleData = gameState.muscles[muscleKey];
        const { percentage } = getXPProgress(muscleData.xp, muscleData.level);
        const levelClass = getLevelColorClass(muscleData.level);
        
        const statItem = document.createElement('div');
        statItem.className = 'stat-item';
        statItem.innerHTML = `
            <span class="stat-icon">${muscle.icon}</span>
            <div class="stat-info">
                <div class="stat-name">${muscle.name}</div>
                <div class="stat-bar-container">
                    <div class="stat-bar" style="width: ${Math.min(percentage, 100)}%"></div>
                </div>
            </div>
            <span class="stat-level ${levelClass}">${muscleData.level}</span>
        `;
        statsList.appendChild(statItem);
    });
    
    // Update total level
    document.getElementById('totalLevel').textContent = getTotalLevel();
    
    // Update body SVG colors
    updateBodyVisualization();
}

function updateBodyVisualization() {
    const svg = document.getElementById('bodySvg');
    
    Object.keys(MUSCLES).forEach(muscleKey => {
        const muscleData = gameState.muscles[muscleKey];
        const colorClass = getMuscleColorClass(muscleData.level);
        
        // Find all SVG elements for this muscle
        const elements = svg.querySelectorAll(`[data-muscle="${muscleKey}"]`);
        elements.forEach(el => {
            // Remove old level classes
            el.classList.forEach(cls => {
                if (cls.startsWith('muscle-level-')) {
                    el.classList.remove(cls);
                }
            });
            el.classList.add(colorClass);
        });
    });
}

function updateRequirementsList() {
    const muscle = document.getElementById('reqMuscleSelect').value;
    const requirementsList = document.getElementById('requirementsList');
    const thresholds = LEVEL_THRESHOLDS[muscle];
    const muscleData = gameState.muscles[muscle];
    
    requirementsList.innerHTML = '';
    
    thresholds.thresholds.forEach(threshold => {
        const requirement = getThresholdRequirement(muscle, threshold.level);
        const isUnlocked = muscleData.unlockedThresholds.includes(threshold.level);
        const nextThreshold = getNextThreshold(muscle);
        const isCurrent = nextThreshold && nextThreshold.level === threshold.level;
        
        let statusClass = 'locked';
        let statusIcon = '🔒';
        
        if (isUnlocked) {
            statusClass = 'unlocked';
            statusIcon = '✅';
        } else if (isCurrent) {
            statusClass = 'current';
            statusIcon = '⚡';
        }
        
        const unit = muscle === 'core' ? 'sec' : 'kg';
        
        const reqItem = document.createElement('div');
        reqItem.className = `requirement-item ${statusClass}`;
        reqItem.innerHTML = `
            <span class="req-level ${getLevelColorClass(threshold.level)}">LV ${threshold.level}</span>
            <div class="req-details">
                <div class="req-exercise">${thresholds.exercise}</div>
                <div class="req-weight">${requirement}${unit} required</div>
            </div>
            <span class="req-status">${statusIcon}</span>
        `;
        requirementsList.appendChild(reqItem);
    });
}

function updateXPPreview() {
    const exerciseSelect = document.getElementById('exerciseSelect');
    const weight = parseFloat(document.getElementById('weightInput').value) || 0;
    const reps = parseInt(document.getElementById('repsInput').value) || 0;
    const sets = parseInt(document.getElementById('setsInput').value) || 0;
    
    const xp = calculateXP(exerciseSelect.value, weight, reps, sets);
    
    const xpPreview = document.getElementById('xpPreview');
    xpPreview.querySelector('.xp-value').textContent = `+${xp}`;
}

function updateActivityList() {
    const activityList = document.getElementById('activityList');
    
    if (gameState.workoutHistory.length === 0) {
        activityList.innerHTML = '<p class="empty-state">No workouts logged yet. Start your quest!</p>';
        return;
    }
    
    activityList.innerHTML = '';
    
    // Show last 10 activities
    const recentActivities = gameState.workoutHistory.slice(-10).reverse();
    
    recentActivities.forEach(activity => {
        const exercise = EXERCISES[activity.exercise];
        const muscle = MUSCLES[exercise.muscle];
        
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-info">
                <span class="activity-exercise">${muscle.icon} ${exercise.name}</span>
                <span class="activity-details">${activity.weight}kg × ${activity.reps} reps × ${activity.sets} sets</span>
            </div>
            <span class="activity-xp">+${activity.xpGained} XP</span>
        `;
        activityList.appendChild(activityItem);
    });
}

function showLevelUpModal(muscle, oldLevel, newLevel) {
    const modal = document.getElementById('levelUpModal');
    document.getElementById('levelUpMuscle').textContent = MUSCLES[muscle].name.toUpperCase();
    document.getElementById('oldLevel').textContent = oldLevel;
    document.getElementById('newLevel').textContent = newLevel;
    
    modal.classList.add('active');
    
    // Play sound effect (optional - could add audio)
    // playSound('levelup');
}

function showThresholdModal(message) {
    const modal = document.getElementById('thresholdModal');
    document.getElementById('thresholdMessage').textContent = message;
    modal.classList.add('active');
}

// ========================================
// GAME ACTIONS
// ========================================

function addXPToMuscle(muscle, xp) {
    const muscleData = gameState.muscles[muscle];
    const oldLevel = muscleData.level;
    
    muscleData.xp += xp;
    
    // Calculate new level (capped by threshold)
    const rawLevel = getLevelFromXP(muscleData.xp);
    const maxLevel = getMaxUnlockedLevel(muscle);
    muscleData.level = Math.min(rawLevel, maxLevel);
    
    // Check for level up
    if (muscleData.level > oldLevel) {
        showLevelUpModal(muscle, oldLevel, muscleData.level);
    }
    
    // Check if we're capped and show hint
    if (rawLevel > maxLevel) {
        const nextThreshold = getNextThreshold(muscle);
        if (nextThreshold) {
            console.log(`${MUSCLES[muscle].name} is capped at level ${maxLevel}! Unlock level ${nextThreshold.level} threshold to continue.`);
        }
    }
    
    saveGameState();
    updateStatsDisplay();
}

function logWorkout() {
    const exerciseKey = document.getElementById('exerciseSelect').value;
    const weight = parseFloat(document.getElementById('weightInput').value) || 0;
    const reps = parseInt(document.getElementById('repsInput').value) || 0;
    const sets = parseInt(document.getElementById('setsInput').value) || 0;
    
    if (reps <= 0 || sets <= 0) {
        alert('Please enter valid reps and sets!');
        return;
    }
    
    const exercise = EXERCISES[exerciseKey];
    const xp = calculateXP(exerciseKey, weight, reps, sets);
    
    // Log activity
    gameState.workoutHistory.push({
        exercise: exerciseKey,
        weight,
        reps,
        sets,
        xpGained: xp,
        timestamp: Date.now()
    });
    
    // Add XP to muscle
    addXPToMuscle(exercise.muscle, xp);
    
    // Update UI
    updateActivityList();
    
    // Clear inputs
    document.getElementById('weightInput').value = '';
    document.getElementById('repsInput').value = '';
    document.getElementById('setsInput').value = '';
    updateXPPreview();
}

function attemptThresholdUnlock() {
    const muscle = document.getElementById('reqMuscleSelect').value;
    const maxLift = parseFloat(document.getElementById('maxLiftInput').value) || 0;
    
    const nextThreshold = getNextThreshold(muscle);
    if (!nextThreshold) {
        alert('All thresholds already unlocked for this muscle!');
        return;
    }
    
    const requirement = getThresholdRequirement(muscle, nextThreshold.level);
    
    if (maxLift >= requirement) {
        // Unlock the threshold!
        gameState.muscles[muscle].unlockedThresholds.push(nextThreshold.level);
        
        // Recalculate level now that cap is raised
        const rawLevel = getLevelFromXP(gameState.muscles[muscle].xp);
        const newMaxLevel = getMaxUnlockedLevel(muscle);
        const oldLevel = gameState.muscles[muscle].level;
        gameState.muscles[muscle].level = Math.min(rawLevel, newMaxLevel);
        
        // Show celebration
        showThresholdModal(`Level ${nextThreshold.level} unlocked for ${MUSCLES[muscle].name}! You can now level past ${nextThreshold.level - 1}!`);
        
        // Check for level up from stored XP
        if (gameState.muscles[muscle].level > oldLevel) {
            setTimeout(() => {
                showLevelUpModal(muscle, oldLevel, gameState.muscles[muscle].level);
            }, 500);
        }
        
        saveGameState();
        updateStatsDisplay();
        updateRequirementsList();
    } else {
        alert(`Not quite! You need ${requirement}${muscle === 'core' ? ' seconds' : 'kg'} to unlock level ${nextThreshold.level}. You lifted ${maxLift}${muscle === 'core' ? ' seconds' : 'kg'}.`);
    }
    
    document.getElementById('maxLiftInput').value = '';
}

// ========================================
// STORAGE
// ========================================

function saveGameState() {
    localStorage.setItem('gainzquest_state', JSON.stringify(gameState));
}

function loadGameState() {
    const saved = localStorage.getItem('gainzquest_state');
    if (saved) {
        const parsed = JSON.parse(saved);
        // Merge with default state to handle new properties
        gameState = {
            ...gameState,
            ...parsed,
            muscles: { ...gameState.muscles, ...parsed.muscles },
            profile: { ...gameState.profile, ...parsed.profile }
        };
        
        // Ensure all muscles have unlockedThresholds array
        Object.keys(gameState.muscles).forEach(muscle => {
            if (!gameState.muscles[muscle].unlockedThresholds) {
                gameState.muscles[muscle].unlockedThresholds = [];
            }
        });
    }
}

// ========================================
// EVENT LISTENERS
// ========================================

function initEventListeners() {
    // Profile setup
    document.getElementById('saveProfile').addEventListener('click', () => {
        const bodyWeight = parseFloat(document.getElementById('bodyWeight').value);
        if (bodyWeight && bodyWeight > 0) {
            gameState.profile.bodyWeight = bodyWeight;
            gameState.profile.setupComplete = true;
            saveGameState();
            
            document.getElementById('profileSetup').classList.add('hidden');
            updateRequirementsList();
        } else {
            alert('Please enter a valid body weight!');
        }
    });
    
    // Log workout
    document.getElementById('logWorkout').addEventListener('click', logWorkout);
    
    // XP preview updates
    ['exerciseSelect', 'weightInput', 'repsInput', 'setsInput'].forEach(id => {
        document.getElementById(id).addEventListener('input', updateXPPreview);
        document.getElementById(id).addEventListener('change', updateXPPreview);
    });
    
    // Requirements muscle selector
    document.getElementById('reqMuscleSelect').addEventListener('change', updateRequirementsList);
    
    // Threshold unlock attempt
    document.getElementById('attemptUnlock').addEventListener('click', attemptThresholdUnlock);
    
    // Modal close buttons
    document.getElementById('closeLevelUp').addEventListener('click', () => {
        document.getElementById('levelUpModal').classList.remove('active');
    });
    
    document.getElementById('closeThreshold').addEventListener('click', () => {
        document.getElementById('thresholdModal').classList.remove('active');
    });
    
    // Close modals on overlay click
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal-overlay').forEach(modal => {
                modal.classList.remove('active');
            });
        }
        if (e.key === 'Enter' && document.activeElement.tagName !== 'SELECT') {
            if (!document.getElementById('profileSetup').classList.contains('hidden')) {
                document.getElementById('saveProfile').click();
            }
        }
    });
}

// ========================================
// INITIALIZATION
// ========================================

function init() {
    loadGameState();
    initEventListeners();
    
    // Check if profile setup is complete
    if (gameState.profile.setupComplete) {
        document.getElementById('profileSetup').classList.add('hidden');
        document.getElementById('bodyWeight').value = gameState.profile.bodyWeight;
    }
    
    // Initial UI updates
    updateStatsDisplay();
    updateRequirementsList();
    updateActivityList();
    updateXPPreview();
    
    console.log('⚔️ GAINZ QUEST initialized! Start your journey to skill avg 50 IRL!');
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);

