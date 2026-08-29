// export interface Vendor {
//     id: number
//     name: string
//     phone?: string
//     email?: string
//     address?: string
//     gst_number?: string
//     created_at?: string
//   }
  


// v2 

export interface PaymentTerms {

  id: number

  term_name: string

  days?: number

  term_type: string
}

export interface Vendor {

  // =================================================
  // PRIMARY
  // =================================================

  id?: number

  vendor_code?: string

  // =================================================
  // BASIC
  // =================================================

  name: string

  owner_name?: string

  vendor_type?: string

  // =================================================
  // CONTACT
  // =================================================

  phone?: string

  alternate_phone?: string

  email?: string

  website?: string

  // =================================================
  // TAX & COMPLIANCE
  // =================================================

  gst_number?: string

  pan_number?: string

  fssai_number?: string

  drug_license_number?: string

  iso_certified?: boolean

  qc_required?: boolean

  // =================================================
  // ADDRESS
  // =================================================

  address?: string

  billing_address?: string

  shipping_address?: string

  // =================================================
  // PROCUREMENT
  // =================================================

  lead_time_days?: number

  preferred_vendor?: boolean

  emergency_supplier?: boolean

  // =================================================
  // PAYMENT & FINANCE
  // =================================================

  payment_terms_id?: number

  payment_terms?: PaymentTerms

  credit_days?: number

  credit_limit?: number

  currency?: string

  bank_name?: string

  account_number?: string

  ifsc_code?: string

  upi_id?: string

  // =================================================
  // CONTRACTS
  // =================================================

  contract_start_date?: string

  contract_end_date?: string

  // =================================================
  // REMARKS
  // =================================================

  remarks?: string

  // =================================================
  // SYSTEM
  // =================================================

  status?: boolean

  is_deleted?: boolean

  created_at?: string
}