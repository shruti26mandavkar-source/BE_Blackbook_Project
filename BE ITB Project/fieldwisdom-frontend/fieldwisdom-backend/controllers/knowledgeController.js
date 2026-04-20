const KnowledgeCase = require('../models/KnowledgeCase');

// @desc    Get all knowledge cases
// @route   GET /api/knowledge
// @access  Private
exports.getKnowledgeCases = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      equipmentType,
      faultCategory,
      severity,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    // Build query
    let query = { status: 'published' };

    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by equipment type
    if (equipmentType) {
      query.equipmentType = equipmentType;
    }

    // Filter by fault category
    if (faultCategory) {
      query.faultCategory = faultCategory;
    }

    // Filter by severity
    if (severity) {
      query.severity = severity;
    }

    // Sort options
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const knowledgeCases = await KnowledgeCase.find(query)
      .populate('createdBy', 'name email role')
      .populate('verifiedBy', 'name email role')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get total count for pagination
    const total = await KnowledgeCase.countDocuments(query);

    res.status(200).json({
      success: true,
      count: knowledgeCases.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: knowledgeCases,
    });
  } catch (error) {
    console.error('Get knowledge cases error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching knowledge cases',
      error: error.message,
    });
  }
};

// @desc    Get single knowledge case
// @route   GET /api/knowledge/:id
// @access  Private
exports.getKnowledgeCase = async (req, res) => {
  try {
    const knowledgeCase = await KnowledgeCase.findById(req.params.id)
      .populate('createdBy', 'name email role department')
      .populate('verifiedBy', 'name email role')
      .populate('ratings.user', 'name role');

    if (!knowledgeCase) {
      return res.status(404).json({
        success: false,
        message: 'Knowledge case not found',
      });
    }

    // Increment views
    await knowledgeCase.incrementViews();

    res.status(200).json({
      success: true,
      data: knowledgeCase,
    });
  } catch (error) {
    console.error('Get knowledge case error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching knowledge case',
      error: error.message,
    });
  }
};

// @desc    Create new knowledge case
// @route   POST /api/knowledge
// @access  Private
exports.createKnowledgeCase = async (req, res) => {
  try {
    // Add createdBy to request body
    req.body.createdBy = req.user.id;

    // Handle file uploads if any
    if (req.files) {
      // Handle images
      if (req.files.images && req.files.images.length > 0) {
        req.body.images = req.files.images.map((file) => ({
          filename: file.filename,
          originalName: file.originalname,
          path: file.path,
          size: file.size,
        }));
      }

      // Handle documents
      if (req.files.files && req.files.files.length > 0) {
        req.body.files = req.files.files.map((file) => ({
          filename: file.filename,
          originalName: file.originalname,
          path: file.path,
          size: file.size,
          mimeType: file.mimetype,
        }));
      }

      // Handle audio recordings
      if (req.files.audioRecordings && req.files.audioRecordings.length > 0) {
        req.body.audioRecordings = req.files.audioRecordings.map((file) => ({
          filename: file.filename,
          originalName: file.originalname,
          path: file.path,
          size: file.size,
        }));
      }
    }

    const knowledgeCase = await KnowledgeCase.create(req.body);

    // Populate createdBy field
    await knowledgeCase.populate('createdBy', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Knowledge case created successfully',
      data: knowledgeCase,
    });
  } catch (error) {
    console.error('Create knowledge case error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating knowledge case',
      error: error.message,
    });
  }
};

// @desc    Update knowledge case
// @route   PUT /api/knowledge/:id
// @access  Private
exports.updateKnowledgeCase = async (req, res) => {
  try {
    let knowledgeCase = await KnowledgeCase.findById(req.params.id);

    if (!knowledgeCase) {
      return res.status(404).json({
        success: false,
        message: 'Knowledge case not found',
      });
    }

    // Check if user is the creator or has admin role
    if (
      knowledgeCase.createdBy.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this knowledge case',
      });
    }

    // Handle file uploads if any
    if (req.files) {
      // Handle images
      if (req.files.images && req.files.images.length > 0) {
        req.body.images = [
          ...knowledgeCase.images,
          ...req.files.images.map((file) => ({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            size: file.size,
          })),
        ];
      }

      // Handle documents
      if (req.files.files && req.files.files.length > 0) {
        req.body.files = [
          ...knowledgeCase.files,
          ...req.files.files.map((file) => ({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            size: file.size,
            mimeType: file.mimetype,
          })),
        ];
      }

      // Handle audio recordings
      if (req.files.audioRecordings && req.files.audioRecordings.length > 0) {
        req.body.audioRecordings = [
          ...knowledgeCase.audioRecordings,
          ...req.files.audioRecordings.map((file) => ({
            filename: file.filename,
            originalName: file.originalname,
            path: file.path,
            size: file.size,
          })),
        ];
      }
    }

    knowledgeCase = await KnowledgeCase.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate('createdBy', 'name email role');

    res.status(200).json({
      success: true,
      message: 'Knowledge case updated successfully',
      data: knowledgeCase,
    });
  } catch (error) {
    console.error('Update knowledge case error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating knowledge case',
      error: error.message,
    });
  }
};

// @desc    Delete knowledge case
// @route   DELETE /api/knowledge/:id
// @access  Private
exports.deleteKnowledgeCase = async (req, res) => {
  try {
    const knowledgeCase = await KnowledgeCase.findById(req.params.id);

    if (!knowledgeCase) {
      return res.status(404).json({
        success: false,
        message: 'Knowledge case not found',
      });
    }

    // Check if user is the creator or has admin role
    if (
      knowledgeCase.createdBy.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this knowledge case',
      });
    }

    await KnowledgeCase.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Knowledge case deleted successfully',
    });
  } catch (error) {
    console.error('Delete knowledge case error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting knowledge case',
      error: error.message,
    });
  }
};

// @desc    Add rating to knowledge case
// @route   POST /api/knowledge/:id/ratings
// @access  Private
exports.addRating = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const knowledgeCase = await KnowledgeCase.findById(req.params.id);

    if (!knowledgeCase) {
      return res.status(404).json({
        success: false,
        message: 'Knowledge case not found',
      });
    }

    // Check if user already rated
    const existingRating = knowledgeCase.ratings.find(
      (r) => r.user.toString() === req.user.id
    );

    if (existingRating) {
      // Update existing rating
      existingRating.rating = rating;
      existingRating.comment = comment;
    } else {
      // Add new rating
      knowledgeCase.ratings.push({
        user: req.user.id,
        rating,
        comment,
      });
    }

    // Update average rating
    knowledgeCase.updateAverageRating();

    await knowledgeCase.save();

    // Populate ratings
    await knowledgeCase.populate('ratings.user', 'name role');

    res.status(200).json({
      success: true,
      message: 'Rating added successfully',
      data: knowledgeCase,
    });
  } catch (error) {
    console.error('Add rating error:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding rating',
      error: error.message,
    });
  }
};

// @desc    Search knowledge cases
// @route   GET /api/knowledge/search
// @access  Private
exports.searchKnowledgeCases = async (req, res) => {
  try {
    const { q, limit = 10 } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }

    const knowledgeCases = await KnowledgeCase.find(
      { $text: { $search: q }, status: 'published' },
      { score: { $meta: 'textScore' } }
    )
      .populate('createdBy', 'name email role')
      .sort({ score: { $meta: 'textScore' } })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      count: knowledgeCases.length,
      data: knowledgeCases,
    });
  } catch (error) {
    console.error('Search knowledge cases error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching knowledge cases',
      error: error.message,
    });
  }
};
