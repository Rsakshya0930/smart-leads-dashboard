import { Request, Response } from 'express';
import Lead from '../models/Lead';

/**
 * @desc    Get all leads with advanced filtering, search, sorting, and pagination
 * @route   GET /api/leads
 * @access  Private (All Roles)
 */
export const getLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, source, search, sort = 'Latest', page = '1' } = req.query;
    
    // 1. Pagination Setup (Mandatory 10 records per page)
    const limit = 10; 
    const pageNumber = parseInt(page as string, 10) || 1;
    const skip = (pageNumber - 1) * limit;

    // 2. Query Building
    const query: any = {};

    // Exact match filters
    if (status) query.status = status;
    if (source) query.source = source;
    
    // Search by Name or Email (Case-insensitive Regex)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // 3. Sorting Options
    const sortOption: any = sort === 'Oldest' ? { createdAt: 1 } : { createdAt: -1 };

    // 4. Execute Queries
    const leads = await Lead.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    // Get total count for pagination metadata
    const total = await Lead.countDocuments(query);

    // 5. Send clean response format
    res.status(200).json({
      success: true,
      data: leads,
      pagination: {
        total,
        page: pageNumber,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message || 'Server Error' });
  }
};

/**
 * @desc    Create a new lead
 * @route   POST /api/leads
 * @access  Private (All Roles)
 */
export const createLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, status, source } = req.body;

    // Prevent duplicate emails
    const leadExists = await Lead.findOne({ email });
    if (leadExists) {
      res.status(400).json({ success: false, message: 'Lead with this email already exists' });
      return;
    }

    const lead = await Lead.create({ name, email, status, source });

    res.status(201).json({ success: true, data: lead });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get single lead details by ID
 * @route   GET /api/leads/:id
 * @access  Private (All Roles)
 */
export const getLeadById = async (req: Request, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findById(req.params.id);
    
    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    res.status(200).json({ success: true, data: lead });
  } catch (error: any) {
    res.status(500).json({ success: false, message: 'Invalid Lead ID' });
  }
};

/**
 * @desc    Update an existing lead
 * @route   PUT /api/leads/:id
 * @access  Private (All Roles)
 */
export const updateLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );

    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    res.status(200).json({ success: true, data: lead });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Delete a lead
 * @route   DELETE /api/leads/:id
 * @access  Private (Admin Only)
 */
export const deleteLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      res.status(404).json({ success: false, message: 'Lead not found' });
      return;
    }

    res.status(200).json({ success: true, message: 'Lead deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};