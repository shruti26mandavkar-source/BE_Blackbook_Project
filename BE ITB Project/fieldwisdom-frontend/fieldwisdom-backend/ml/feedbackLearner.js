const math = require('mathjs');
const brain = require('brain.js');

class JuniorFeedbackLearner {
  constructor() {
    this.learningData = []; // Renamed from feedbackData
    this.mentorshipConfirmations = []; // Confirmation from Senior Technicians
    this.skillWeights = new Map(); // Track how well a junior is mastering specific skills
    this.minLearningThreshold = 5;
    
    // Neural Network tuned for Learning Progression
    this.progressionNetwork = new brain.NeuralNetwork({
      hiddenLayers: [12, 6],
      activation: 'sigmoid',
    });
    this.isTrained = false;
  }

  /**
   * Record a learning event (Junior using a solution)
   */
  recordLearningStep(solutionId, query, understoodConcept, mentorRating = null) {
    const learningEvent = {
      solutionId,
      query,
      understoodConcept, // Boolean: Did the junior actually learn the 'why'?
      mentorRating, // 1-5: How well did the senior think the junior handled it?
      timestamp: new Date(),
    };

    this.learningData.push(learningEvent);

    // Update weights: If understood, increase weight for that "learning path"
    this.updateSkillGrowth(solutionId, understoodConcept, mentorRating);

    console.log('📚 Learning Progress Recorded:', learningEvent);
    return learningEvent;
  }

  /**
   * Update weights based on Mentorship and Understanding
   */
  updateSkillGrowth(solutionId, understood, mentorRating) {
    const currentWeight = this.skillWeights.get(solutionId) || 1.0;
    let multiplier = 1.0;

    if (understood) multiplier *= 1.15;
    if (mentorRating >= 4) multiplier *= 1.25; // Bonus for high senior praise
    if (mentorRating <= 2 && mentorRating !== null) multiplier *= 0.8; // Needs re-learning

    this.skillWeights.set(solutionId, Math.max(0.1, Math.min(4.0, currentWeight * multiplier)));
  }

  /**
   * Bayesian Confidence: How "Mastered" is this specific technical area?
   */
  calculateMasteryScore(solutionId) {
    const attempts = this.learningData.filter(f => f.solutionId === solutionId);
    if (attempts.length === 0) return 0.2; // Novice level

    const understoodCount = attempts.filter(f => f.understoodConcept).length;
    const totalCount = attempts.length;

    // Bayesian mastery (k+1)/(n+2)
    const mastery = (understoodCount + 1) / (totalCount + 2);
    return Math.round(mastery * 100) / 100;
  }

  /**
   * Record confirmation from a Senior Technician
   */
  recordSeniorValidation(solutionId, seniorName, juniorPerformanceScore, complexity) {
    const confirmation = {
      solutionId,
      seniorName,
      performanceScore: juniorPerformanceScore || 3, // 1-5
      complexity, // 0.1 to 1.0
      timestamp: new Date(),
    };

    this.mentorshipConfirmations.push(confirmation);
    
    // Adjust weights based on Senior's specialized review
    const currentWeight = this.skillWeights.get(solutionId) || 1.0;
    const boost = (juniorPerformanceScore / 3) * (complexity + 0.5);
    this.skillWeights.set(solutionId, Math.min(5.0, currentWeight * boost));

    console.log(`👨‍🏫 Mentor ${seniorName} validated the task.`);
  }

  /**
   * Train the model to predict if the Junior is ready for "Independent Tasks"
   */
  trainReadyForIndependenceModel() {
    if (this.mentorshipConfirmations.length < this.minLearningThreshold) {
      console.log('⚠️ Need more mentorship data to predict independence');
      return false;
    }

    const trainingData = this.mentorshipConfirmations.map(conf => {
      const features = this.extractJuniorFeatures(conf);
      // Target: 1 if senior gave 4+ stars on high complexity, else 0
      const target = (conf.performanceScore >= 4) ? 1 : 0;
      return { input: features, output: [target] };
    });

    this.progressionNetwork.train(trainingData, { iterations: 1500 });
    this.isTrained = true;
    return true;
  }

  extractJuniorFeatures(conf) {
    const mastery = this.calculateMasteryScore(conf.solutionId);
    return [
      mastery,
      conf.performanceScore / 5,
      conf.complexity || 0.5,
      this.learningData.length / 50, // Experience volume
      this.mentorshipConfirmations.length / 20 // Feedback volume
    ];
  }

  /**
   * Predict if the junior can handle a specific query without senior supervision
   */
  predictAutonomyScore(solutionId, complexity = 0.5) {
    if (!this.isTrained) return this.calculateMasteryScore(solutionId) * 0.5;

    const features = [
      this.calculateMasteryScore(solutionId),
      0.8, // Assuming a good performance for prediction
      complexity,
      this.learningData.length / 50,
      this.mentorshipConfirmations.length / 20
    ];

    const prediction = this.progressionNetwork.run(features);
    return prediction[0]; // 0 to 1 score of "Ready for Solo"
  }

  /**
   * Analytics focused on the Junior's Growth
   */
  getJuniorGrowthAnalytics() {
    const totalTasks = this.learningData.length;
    const understoodTasks = this.learningData.filter(l => l.understoodConcept).length;
    const avgMentorScore = this.mentorshipConfirmations.reduce((s, c) => s + c.performanceScore, 0) / (this.mentorshipConfirmations.length || 1);

    return {
      totalLearningEvents: totalTasks,
      conceptualClarityRate: totalTasks > 0 ? (understoodTasks / totalTasks).toFixed(2) : 0,
      averageMentorRating: avgMentorScore.toFixed(1),
      isReadyForSoloTasks: this.isTrained && this.predictAutonomyScore('general', 0.5) > 0.75,
      skillMasteryTop3: this.getTopMasteredSkills(3)
    };
  }

  getTopMasteredSkills(limit) {
    return Array.from(this.skillWeights.entries())
      .map(([id, weight]) => ({
        skillId: id,
        mastery: this.calculateMasteryScore(id),
        weight: weight.toFixed(2)
      }))
      .sort((a, b) => b.mastery - a.mastery)
      .slice(0, limit);
  }
}

module.exports = new JuniorFeedbackLearner();