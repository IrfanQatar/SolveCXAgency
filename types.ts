// FIX: Import React to use React.ReactNode type
import React from 'react';

export interface NavItem {
  name: string;
  href: string;
  dropdown?: NavItem[];
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface PartnerLogo {
  name: string;
  logo: React.ReactNode;
}
