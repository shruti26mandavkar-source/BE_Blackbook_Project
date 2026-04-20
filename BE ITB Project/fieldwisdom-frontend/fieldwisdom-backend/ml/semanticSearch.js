const natural = require('natural');
const { TfIdf, WordTokenizer, PorterStemmer } = natural;
const tfidf = new TfIdf();
const tokenizer = new WordTokenizer();

class SemanticSearch {
  constructor() {
    this.documents = [];
    this.documentMap = new Map();
  }

  // Add document to search index
  addDocument(text, documentId, metadata = {}) {
    const processedText = this.preprocessText(text);
    this.documents.push({
      id: documentId,
      text: processedText,
      originalText: text,
      metadata,
    });
    const docIndex = this.documents.length - 1;
    this.documentMap.set(documentId, docIndex);

    // Add to TF-IDF
    tfidf.addDocument(processedText);
  }

  // Preprocess text: lowercase, tokenize, stem
  preprocessText(text) {
    if (!text) return '';
    const tokens = tokenizer.tokenize(text.toLowerCase());
    if (!tokens) return '';
    const stemmedTokens = tokens.map((token) => PorterStemmer.stem(token));
    return stemmedTokens.join(' ');
  }

  // Search for similar documents
  search(query, maxResults = 5, contextData = {}) {
    const processedQuery = this.preprocessText(query);
    const scores = [];

    // Calculate TF-IDF scores for each document
    this.documents.forEach((doc, i) => {
      let score = 0;
      tfidf.tfidfs(processedQuery, i, (j, measure) => {
        score += measure;
      });

      if (score > 0) {
        scores.push({
          documentId: doc.id,
          score: score,
          text: doc.originalText,
          metadata: doc.metadata,
          similarity: this.calculateCosineSimilarity(processedQuery, doc.text),
        });
      }
    });

    // Apply ML-enhanced ranking from feedback learner
    const feedbackLearner = require('./feedbackLearner');
    const rankedResults = feedbackLearner.applyMLWeightsToResults(
      scores,
      query,
      contextData
    );

    // Return top results
    return rankedResults.slice(0, maxResults);
  }

  // Calculate cosine similarity
  calculateCosineSimilarity(text1, text2) {
    const tokens1 = text1.split(' ');
    const tokens2 = text2.split(' ');

    const allTokens = [...new Set([...tokens1, ...tokens2])];
    let dotProduct = 0;
    let magnitude1 = 0;
    let magnitude2 = 0;

    allTokens.forEach((token) => {
      const count1 = tokens1.filter((t) => t === token).length;
      const count2 = tokens2.filter((t) => t === token).length;

      dotProduct += count1 * count2;
      magnitude1 += count1 * count1;
      magnitude2 += count2 * count2;
    });

    magnitude1 = Math.sqrt(magnitude1);
    magnitude2 = Math.sqrt(magnitude2);

    if (magnitude1 === 0 || magnitude2 === 0) return 0;
    return dotProduct / (magnitude1 * magnitude2);
  }

  // Initialize with existing knowledge cases
  async initializeWithCases() {
    try {
      const KnowledgeCase = require('../models/KnowledgeCase');
      const cases = await KnowledgeCase.find();

      console.log(`📁 Found ${cases.length} knowledge cases in database`);

      cases.forEach((caseItem, index) => {
        const searchText = `${caseItem.title} ${caseItem.description} ${caseItem.category || ''} ${caseItem.solution || ''}`;
        this.addDocument(searchText, caseItem._id.toString(), {
          title: caseItem.title,
          category: caseItem.category,
          solution: caseItem.solution,
        });
      });

      console.log(`✅ Initialized semantic search with ${cases.length} cases`);
    } catch (error) {
      console.error('❌ Error initializing semantic search:', error.message);
    }
  }
}

module.exports = new SemanticSearch();
