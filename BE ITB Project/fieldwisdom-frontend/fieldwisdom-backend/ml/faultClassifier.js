const natural = require('natural');
const { BayesClassifier } = natural;
const fs = require('fs');
const path = require('path');

class FaultClassifier {
  constructor() {
    this.classifier = new BayesClassifier();
    this.modelPath = path.join(__dirname, 'models', 'fault-classifier.json');
    this.isTrained = false;
    this.categories = [
      'plumbing',
      'electrical',
      'hvac',
      'structural',
      'appliance',
      'safety',
      'general',
    ];
  }

  // Train classifier with sample data
  train() {
    console.log('🤖 Training fault classifier...');

    // Load training data from CSV
    const trainingData = this.loadTrainingData();

    trainingData.forEach((item) => {
      this.classifier.addDocument(item.text, item.category);
    });

    this.classifier.train();
    this.isTrained = true;

    // Save the trained model
    this.saveModel();

    console.log(
      `✅ Fault classifier trained with ${trainingData.length} samples`
    );
  }

  // Load training data from CSV file
  loadTrainingData() {
    try {
      const csvPath = path.join(__dirname, 'training-data', 'faults.csv');
      const csvContent = fs.readFileSync(csvPath, 'utf8');
      const lines = csvContent.split('\n').filter((line) => line.trim());

      const trainingData = [];
      for (let i = 1; i < lines.length; i++) {
        // Skip header
        const [text, category] = lines[i].split(',');
        if (text && category) {
          trainingData.push({
            text: text.trim(),
            category: category.trim(),
          });
        }
      }

      console.log(`📚 Loaded ${trainingData.length} training samples from CSV`);
      return trainingData;
    } catch (error) {
      console.error('❌ Error loading training data from CSV:', error);
      // Fallback to hardcoded data
      return [
        { text: 'water leaking pipe faucet drip', category: 'plumbing' },
        { text: 'tap not working water flow low', category: 'plumbing' },
        { text: 'toilet not flushing drain blocked', category: 'plumbing' },
        { text: 'lights not working power outage', category: 'electrical' },
        { text: 'switch broken circuit tripped', category: 'electrical' },
        { text: 'socket sparking wires exposed', category: 'electrical' },
        { text: 'ac not cooling heating problem', category: 'hvac' },
        { text: 'air conditioner noisy filter dirty', category: 'hvac' },
        { text: 'heater not working thermostat issue', category: 'hvac' },
        { text: 'wall crack foundation issue', category: 'structural' },
        { text: 'door not closing window broken', category: 'structural' },
        { text: 'roof leaking ceiling damage', category: 'structural' },
        {
          text: 'refrigerator not cooling washing machine broken',
          category: 'appliance',
        },
        {
          text: 'oven not heating microwave not working',
          category: 'appliance',
        },
        { text: 'gas leak smoke detector beeping', category: 'safety' },
        { text: 'carbon monoxide alarm fire hazard', category: 'safety' },
      ];
    }
  }

  // Classify a fault description
  classify(text) {
    if (!this.isTrained) {
      console.log('🔄 Classifier not trained, loading model...');
      this.loadModel();
    }

    try {
      const classifications = this.classifier.getClassifications(text);
      const bestMatch = classifications[0];

      return {
        category: bestMatch.label,
        confidence: Math.round(bestMatch.value * 100) / 100,
        allClassifications: classifications.slice(0, 3), // Top 3
      };
    } catch (error) {
      console.log('⚠️ Classification failed, using default');
      return {
        category: 'general',
        confidence: 0.5,
        allClassifications: [],
      };
    }
  }

  // Save trained model
  saveModel() {
    try {
      const modelDir = path.dirname(this.modelPath);
      if (!fs.existsSync(modelDir)) {
        fs.mkdirSync(modelDir, { recursive: true });
      }

      fs.writeFileSync(this.modelPath, JSON.stringify(this.classifier));
      console.log('💾 Classifier model saved');
    } catch (error) {
      console.error('❌ Error saving classifier model:', error);
    }
  }

  // Load trained model
  loadModel() {
    try {
      if (fs.existsSync(this.modelPath)) {
        const modelData = JSON.parse(fs.readFileSync(this.modelPath, 'utf8'));
        this.classifier = BayesClassifier.restore(modelData);
        this.isTrained = true;
        console.log('✅ Fault classifier model loaded from file');
      } else {
        console.log('📝 No saved model found, training new classifier...');
        this.train();
      }
    } catch (error) {
      console.error('❌ Error loading classifier model:', error);
      this.train();
    }
  }

  // Add new training data dynamically
  addTrainingData(text, category) {
    if (this.categories.includes(category)) {
      this.classifier.addDocument(text, category);
      this.classifier.retrain();
      this.saveModel();
      console.log('📚 Added new training sample:', { text, category });
    }
  }
}

module.exports = new FaultClassifier();
