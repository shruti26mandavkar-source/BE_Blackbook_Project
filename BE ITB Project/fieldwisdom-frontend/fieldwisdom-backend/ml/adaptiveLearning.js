const math = require('mathjs');
const brain = require('brain.js');

class AdaptiveLearning {
  constructor() {
    this.skillGapAnalyzer = new brain.NeuralNetwork({
      hiddenLayers: [8, 4],
      activation: 'sigmoid',
    });
    this.learningPathGenerator = new brain.recurrent.LSTM();
    this.technicianProfiles = new Map();
    this.skillGaps = new Map();
    this.learningPaths = new Map();
    this.isTrained = false;
  }

  // Analyze technician performance to identify skill gaps
  analyzeSkillGaps(technicianId, performanceData) {
    const features = this.extractPerformanceFeatures(performanceData);

    // Use ML to predict skill gaps
    let skillGaps;
    if (this.isTrained) {
      const prediction = this.skillGapAnalyzer.run(features);
      skillGaps = this.interpretSkillGapPrediction(prediction);
    } else {
      // Fallback to rule-based analysis
      skillGaps = this.ruleBasedSkillGapAnalysis(performanceData);
    }

    this.skillGaps.set(technicianId, {
      gaps: skillGaps,
      lastAnalyzed: new Date(),
      performanceData: performanceData,
    });

    return skillGaps;
  }

  // Extract features from performance data for ML analysis
  extractPerformanceFeatures(performanceData) {
    const {
      issuesResolved = 0,
      avgResolutionTime = 60,
      firstTimeFixRate = 0.5,
      customerSatisfaction = 3,
      categoriesWorked = [],
      feedbackScore = 3,
      experience = 1,
    } = performanceData;

    return [
      issuesResolved / 100, // Normalized issues resolved
      Math.max(0, Math.min(1, 60 / avgResolutionTime)), // Time efficiency (higher is better)
      firstTimeFixRate,
      customerSatisfaction / 5, // Normalized satisfaction
      categoriesWorked.length / 7, // Category diversity
      feedbackScore / 5, // Normalized feedback
      Math.min(1, experience / 10), // Experience level
    ];
  }

  // Interpret ML prediction into skill gaps
  interpretSkillGapPrediction(prediction) {
    const skillAreas = [
      'plumbing',
      'electrical',
      'hvac',
      'structural',
      'appliance',
      'safety',
      'general',
    ];
    const gaps = [];

    skillAreas.forEach((skill, index) => {
      const confidence = prediction[index] || 0;
      if (confidence < 0.6) {
        // Threshold for skill gap
        gaps.push({
          skill: skill,
          severity: 1 - confidence, // Higher severity for lower confidence
          priority: this.calculatePriority(skill, confidence),
        });
      }
    });

    return gaps.sort((a, b) => b.priority - a.priority);
  }

  // Rule-based fallback for skill gap analysis
  ruleBasedSkillGapAnalysis(performanceData) {
    const gaps = [];
    const {
      categoriesWorked = [],
      firstTimeFixRate = 0.5,
      avgResolutionTime = 60,
    } = performanceData;

    // Identify missing categories
    const allCategories = [
      'plumbing',
      'electrical',
      'hvac',
      'structural',
      'appliance',
      'safety',
      'general',
    ];
    const missingCategories = allCategories.filter(
      (cat) => !categoriesWorked.includes(cat)
    );

    missingCategories.forEach((category) => {
      gaps.push({
        skill: category,
        severity: 0.8, // High severity for completely missing skills
        priority: 9,
      });
    });

    // Add gaps based on performance metrics
    if (firstTimeFixRate < 0.7) {
      gaps.push({
        skill: 'problem_solving',
        severity: 0.6,
        priority: 8,
      });
    }

    if (avgResolutionTime > 90) {
      gaps.push({
        skill: 'efficiency',
        severity: 0.5,
        priority: 7,
      });
    }

    return gaps;
  }

  // Calculate priority for skill gap
  calculatePriority(skill, confidence) {
    const skillPriorities = {
      safety: 10,
      electrical: 9,
      plumbing: 8,
      hvac: 7,
      structural: 6,
      appliance: 5,
      general: 4,
      problem_solving: 8,
      efficiency: 6,
    };

    return skillPriorities[skill] || 5;
  }

  // Generate personalized learning path
  generateLearningPath(technicianId, skillGaps, currentCourses = []) {
    const path = {
      technicianId,
      generatedAt: new Date(),
      skillGaps: skillGaps,
      recommendedCourses: [],
      estimatedDuration: 0,
      priority: 'high',
    };

    // Course database with prerequisites and difficulty
    const courseDatabase = {
      plumbing_basics: {
        skill: 'plumbing',
        title: 'Basic Plumbing',
        duration: 4,
        difficulty: 'beginner',
        prerequisites: [],
        relevance: 1.0,
      },
      plumbing_advanced: {
        skill: 'plumbing',
        title: 'Advanced Plumbing',
        duration: 6,
        difficulty: 'intermediate',
        prerequisites: ['plumbing_basics'],
        relevance: 0.8,
      },
      electrical_safety: {
        skill: 'electrical',
        title: 'Electrical Safety',
        duration: 6,
        difficulty: 'intermediate',
        prerequisites: [],
        relevance: 1.0,
      },
      electrical_basics: {
        skill: 'electrical',
        title: 'Basic Electrical',
        duration: 8,
        difficulty: 'intermediate',
        prerequisites: ['electrical_safety'],
        relevance: 0.9,
      },
      hvac_fundamentals: {
        skill: 'hvac',
        title: 'HVAC Systems',
        duration: 8,
        difficulty: 'advanced',
        prerequisites: [],
        relevance: 0.9,
      },
      safety_protocols: {
        skill: 'safety',
        title: 'Safety Protocols',
        duration: 4,
        difficulty: 'beginner',
        prerequisites: [],
        relevance: 1.0,
      },
      problem_solving: {
        skill: 'problem_solving',
        title: 'Advanced Problem Solving',
        duration: 6,
        difficulty: 'intermediate',
        prerequisites: [],
        relevance: 0.8,
      },
      efficiency_training: {
        skill: 'efficiency',
        title: 'Time Management & Efficiency',
        duration: 3,
        difficulty: 'beginner',
        prerequisites: [],
        relevance: 0.7,
      },
    };

    // Generate course recommendations based on skill gaps
    skillGaps.forEach((gap) => {
      const relevantCourses = Object.entries(courseDatabase)
        .filter(([courseId, course]) => course.skill === gap.skill)
        .map(([courseId, course]) => ({
          courseId,
          ...course,
          priority: gap.priority,
          gapSeverity: gap.severity,
        }));

      path.recommendedCourses.push(...relevantCourses);
    });

    // Sort by priority and add general courses if needed
    path.recommendedCourses.sort((a, b) => b.priority - a.priority);

    // Add safety course if not already included (mandatory)
    const hasSafety = path.recommendedCourses.some((c) => c.skill === 'safety');
    if (!hasSafety) {
      path.recommendedCourses.unshift(courseDatabase['safety_protocols']);
    }

    // Calculate total duration
    path.estimatedDuration = path.recommendedCourses.reduce(
      (total, course) => total + course.duration,
      0
    );

    // Set priority level
    if (skillGaps.some((gap) => gap.skill === 'safety' && gap.severity > 0.7)) {
      path.priority = 'critical';
    } else if (skillGaps.length > 3) {
      path.priority = 'high';
    } else {
      path.priority = 'medium';
    }

    this.learningPaths.set(technicianId, path);
    return path;
  }

  // Get personalized course recommendations
  getPersonalizedCourses(technicianId, performanceData) {
    // Analyze current skill gaps
    const skillGaps = this.analyzeSkillGaps(technicianId, performanceData);

    // Generate or retrieve learning path
    let learningPath = this.learningPaths.get(technicianId);
    if (!learningPath || this.isPathOutdated(learningPath)) {
      learningPath = this.generateLearningPath(technicianId, skillGaps);
    }

    return {
      skillGaps: skillGaps,
      learningPath: learningPath,
      recommendedCourses: learningPath.recommendedCourses.slice(0, 5), // Top 5 recommendations
      progress: this.getLearningProgress(technicianId),
    };
  }

  // Check if learning path needs updating
  isPathOutdated(learningPath) {
    const daysSinceGeneration =
      (new Date() - learningPath.generatedAt) / (1000 * 60 * 60 * 24);
    return daysSinceGeneration > 30; // Update every 30 days
  }

  // Get learning progress for technician
  getLearningProgress(technicianId) {
    // Mock progress data - in real implementation, this would come from database
    return {
      completedCourses: 1,
      inProgressCourses: 2,
      totalCourses: 5,
      overallProgress: 35,
      certifications: ['Safety Basics'],
      nextMilestone: 'Complete Electrical Safety course',
    };
  }

  // Train the ML models with historical data
  trainModels(historicalData) {
    if (historicalData.length < 10) {
      console.log('Not enough data to train adaptive learning models');
      return false;
    }

    // Train skill gap analyzer
    const skillGapTrainingData = historicalData.map((data) => ({
      input: this.extractPerformanceFeatures(data.performance),
      output: this.createSkillGapOutput(data.skillGaps),
    }));

    console.log(
      `Training skill gap analyzer with ${skillGapTrainingData.length} samples`
    );
    this.skillGapAnalyzer.train(skillGapTrainingData, {
      iterations: 1000,
      errorThresh: 0.005,
      log: false,
    });

    this.isTrained = true;
    console.log('Adaptive learning models trained successfully');
    return true;
  }

  // Create output vector for skill gap training
  createSkillGapOutput(skillGaps) {
    const skillAreas = [
      'plumbing',
      'electrical',
      'hvac',
      'structural',
      'appliance',
      'safety',
      'general',
    ];
    const output = new Array(skillAreas.length).fill(0.5); // Default neutral

    skillGaps.forEach((gap) => {
      const index = skillAreas.indexOf(gap.skill);
      if (index !== -1) {
        output[index] = 1 - gap.severity; // Higher value means better skill
      }
    });

    return output;
  }

  // Get analytics for adaptive learning system
  getSystemAnalytics() {
    return {
      totalTechnicians: this.technicianProfiles.size,
      activeLearningPaths: this.learningPaths.size,
      skillGapsIdentified: Array.from(this.skillGaps.values()).reduce(
        (sum, data) => sum + data.gaps.length,
        0
      ),
      modelsTrained: this.isTrained,
      averagePathLength: this.calculateAveragePathLength(),
      topSkillGaps: this.getTopSkillGaps(),
    };
  }

  // Calculate average learning path length
  calculateAveragePathLength() {
    const paths = Array.from(this.learningPaths.values());
    if (paths.length === 0) return 0;

    const totalCourses = paths.reduce(
      (sum, path) => sum + path.recommendedCourses.length,
      0
    );
    return totalCourses / paths.length;
  }

  // Get most common skill gaps
  getTopSkillGaps() {
    const gapCounts = {};

    Array.from(this.skillGaps.values()).forEach((data) => {
      data.gaps.forEach((gap) => {
        gapCounts[gap.skill] = (gapCounts[gap.skill] || 0) + 1;
      });
    });

    return Object.entries(gapCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([skill, count]) => ({ skill, count }));
  }
}

module.exports = new AdaptiveLearning();
