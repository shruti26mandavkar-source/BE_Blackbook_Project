const faultClassifier = require('./faultClassifier');
const semanticSearch = require('./semanticSearch');

async function trainModels() {
  console.log('🚀 Starting ML Models Training...');

  try {
    // Train fault classifier
    console.log('📚 Training fault classifier...');
    faultClassifier.train();

    // Initialize semantic search with existing data
    console.log('🔍 Initializing semantic search...');
    await semanticSearch.initializeWithCases();

    console.log('✅ ML Models trained successfully!');
    console.log(
      '🤖 Fault Classifier:',
      faultClassifier.isTrained ? 'Trained' : 'Not Trained'
    );
    console.log(
      '📊 Semantic Search:',
      semanticSearch.documents.length,
      'documents indexed'
    );

    process.exit(0);
  } catch (error) {
    console.error('❌ Error training ML models:', error);
    process.exit(1);
  }
}

trainModels();
