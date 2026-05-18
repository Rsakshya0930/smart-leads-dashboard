import { Document } from 'mongoose';

export interface IUser {
  name: string;
  email: string;
  password?: string;
  role: 'Admin' | 'Sales User';
}

// Extends mongoose Document to include custom methods
export interface IUserDocument extends IUser, Document {
  matchPassword(enteredPassword: string): Promise<boolean>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ILead {
  name: string;
  email: string;
  status: 'New' | 'Contacted' | 'Qualified' | 'Lost';
  source: 'Website' | 'Instagram' | 'Referral';
}

export interface ILeadDocument extends ILead, Document {
  createdAt: Date;
  updatedAt: Date;
}