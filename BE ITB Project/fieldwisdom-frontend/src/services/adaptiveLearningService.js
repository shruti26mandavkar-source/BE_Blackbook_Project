import { mlService } from './mockData';

class AdaptiveLearningService {
  constructor() {
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  // Get personalized learning recommendations for a technician
  async getPersonalizedLearning(technicianId, performanceData) {
    try {
      // Check cache first
      const cacheKey = `${technicianId}_${JSON.stringify(performanceData)}`;
      const cached = this.cache.get(cacheKey);
      if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
        return cached.data;
      }

      const response = await mlService.getPersonalizedLearning(technicianId, performanceData);

      if (response.success) {
        // Cache the result
        this.cache.set(cacheKey, {
          data: response,
          timestamp: Date.now(),
        });

        return response;
      } else {
        throw new Error(response.error || 'Failed to get personalized learning');
      }
    } catch (error) {
      console.error('Error getting personalized learning:', error);
      // Return mock data as fallback
      return this.getMockPersonalizedLearning(technicianId, performanceData);
    }
  }

  // Train the adaptive learning models
  async trainAdaptiveLearning(historicalData) {
    try {
      const response = await mlService.trainAdaptiveLearning(historicalData);

      if (response.success) {
        return response;
      } else {
        throw new Error(response.error || 'Failed to train adaptive learning models');
      }
    } catch (error) {
      console.error('Error training adaptive learning:', error);
      throw error;
    }
  }

  // Mock data fallback for personalized learning
  getMockPersonalizedLearning(technicianId, performanceData) {
    const { issuesResolved = 0, avgResolutionTime = 60, firstTimeFixRate = 0.5 } = performanceData;

    // Determine skill gaps based on performance
    const skillGaps = [];
    if (firstTimeFixRate < 0.7) {
      skillGaps.push({
        skill: 'problem_solving',
        severity: 0.6,
        priority: 8,
      });
    }
    if (avgResolutionTime > 90) {
      skillGaps.push({
        skill: 'efficiency',
        severity: 0.5,
        priority: 7,
      });
    }

    // Generate course recommendations
    const recommendedCourses = [
      {
        courseId: 'plumbing_basics',
        title: 'Basic Plumbing',
        duration: 4,
        difficulty: 'beginner',
        priority: 9,
        gapSeverity: 0.8,
        relevance: 0.9,
      },
      {
        courseId: 'electrical_safety',
        title: 'Electrical Safety',
        duration: 6,
        difficulty: 'intermediate',
        priority: 10,
        gapSeverity: 0.9,
        relevance: 1.0,
      },
      {
        courseId: 'hvac_fundamentals',
        title: 'HVAC Systems',
        duration: 8,
        difficulty: 'advanced',
        priority: 7,
        gapSeverity: 0.6,
        relevance: 0.8,
      },
    ];

    return {
      success: true,
      technicianId,
      recommendations: {
        skillGaps,
        learningPath: {
          generatedAt: new Date(),
          skillGaps,
          recommendedCourses,
          estimatedDuration: 18,
          priority: 'high',
        },
        recommendedCourses: recommendedCourses.slice(0, 3),
        progress: {
          completedCourses: 1,
          inProgressCourses: 1,
          totalCourses: 4,
          overallProgress: 25,
          certifications: ['Basic Safety'],
          nextMilestone: 'Complete Electrical Safety course',
        },
      },
      analytics: {
        totalTechnicians: 15,
        activeLearningPaths: 12,
        skillGapsIdentified: 45,
        modelsTrained: false,
        averagePathLength: 3.2,
        topSkillGaps: [
          { skill: 'electrical', count: 8 },
          { skill: 'safety', count: 6 },
          { skill: 'plumbing', count: 5 },
        ],
      },
    };
  }

  // Clear cache
  clearCache() {
    this.cache.clear();
  }

  // Get cache stats
  getCacheStats() {
    return {
      size: this.cache.size,
      entries: Array.from(this.cache.entries()).map(([key, value]) => ({
        key,
        age: Date.now() - value.timestamp,
      })),
    };
  }
}

export const adaptiveLearningService = new AdaptiveLearningService();
