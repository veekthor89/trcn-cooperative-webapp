export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      accounts: {
        Row: {
          account_type: Database["public"]["Enums"]["account_type"]
          balance: number
          created_at: string | null
          id: string
          status: Database["public"]["Enums"]["account_status"]
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_type: Database["public"]["Enums"]["account_type"]
          balance?: number
          created_at?: string | null
          id?: string
          status?: Database["public"]["Enums"]["account_status"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          account_type?: Database["public"]["Enums"]["account_type"]
          balance?: number
          created_at?: string | null
          id?: string
          status?: Database["public"]["Enums"]["account_status"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "accounts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      announcement_reads: {
        Row: {
          announcement_id: string
          id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          announcement_id: string
          id?: string
          read_at?: string
          user_id: string
        }
        Update: {
          announcement_id?: string
          id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcement_reads_announcement_id_fkey"
            columns: ["announcement_id"]
            isOneToOne: false
            referencedRelation: "announcements"
            referencedColumns: ["id"]
          },
        ]
      }
      announcements: {
        Row: {
          attachment_name: string | null
          attachment_url: string | null
          category: string
          created_at: string
          created_by: string
          id: string
          message: string
          priority: string
          published_at: string | null
          status: string
          target_audience: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_url?: string | null
          category?: string
          created_at?: string
          created_by: string
          id?: string
          message: string
          priority?: string
          published_at?: string | null
          status?: string
          target_audience?: string
          title: string
          updated_at?: string
        }
        Update: {
          attachment_name?: string | null
          attachment_url?: string | null
          category?: string
          created_at?: string
          created_by?: string
          id?: string
          message?: string
          priority?: string
          published_at?: string | null
          status?: string
          target_audience?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      deposit_requests: {
        Row: {
          amount: number
          created_at: string
          deposit_type: string
          id: string
          loan_id: string | null
          notes: string | null
          payment_type: string | null
          receipt_url: string
          reference_number: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          deposit_type: string
          id?: string
          loan_id?: string | null
          notes?: string | null
          payment_type?: string | null
          receipt_url: string
          reference_number?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          deposit_type?: string
          id?: string
          loan_id?: string | null
          notes?: string | null
          payment_type?: string | null
          receipt_url?: string
          reference_number?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deposit_requests_loan_id_fkey"
            columns: ["loan_id"]
            isOneToOne: false
            referencedRelation: "loans"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      loan_applications: {
        Row: {
          account_name: string | null
          account_number: string | null
          account_type: string | null
          amount_received: number | null
          application_date: string | null
          approval_date: string | null
          approved_by: string | null
          bank_name: string | null
          disbursed_by: string | null
          disbursement_date: string | null
          disbursement_method: string | null
          disbursement_notes: string | null
          disbursement_reference: string | null
          draft: boolean | null
          financial_review_comments: string | null
          financial_review_date: string | null
          financial_reviewer_id: string | null
          guarantor_1_member_number: string | null
          guarantor_1_name: string | null
          guarantor_1_phone: string | null
          guarantor_2_member_number: string | null
          guarantor_2_name: string | null
          guarantor_2_phone: string | null
          id: string
          info_request_message: string | null
          interest_amount: number | null
          loan_type: Database["public"]["Enums"]["loan_type"]
          monthly_income: number | null
          monthly_payment: number | null
          notes: string | null
          presidential_approval_date: string | null
          presidential_comments: string | null
          purpose: string | null
          repayment_period: number | null
          requested_amount: number
          status: Database["public"]["Enums"]["application_status"]
          terms_accepted: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_name?: string | null
          account_number?: string | null
          account_type?: string | null
          amount_received?: number | null
          application_date?: string | null
          approval_date?: string | null
          approved_by?: string | null
          bank_name?: string | null
          disbursed_by?: string | null
          disbursement_date?: string | null
          disbursement_method?: string | null
          disbursement_notes?: string | null
          disbursement_reference?: string | null
          draft?: boolean | null
          financial_review_comments?: string | null
          financial_review_date?: string | null
          financial_reviewer_id?: string | null
          guarantor_1_member_number?: string | null
          guarantor_1_name?: string | null
          guarantor_1_phone?: string | null
          guarantor_2_member_number?: string | null
          guarantor_2_name?: string | null
          guarantor_2_phone?: string | null
          id?: string
          info_request_message?: string | null
          interest_amount?: number | null
          loan_type: Database["public"]["Enums"]["loan_type"]
          monthly_income?: number | null
          monthly_payment?: number | null
          notes?: string | null
          presidential_approval_date?: string | null
          presidential_comments?: string | null
          purpose?: string | null
          repayment_period?: number | null
          requested_amount: number
          status?: Database["public"]["Enums"]["application_status"]
          terms_accepted?: boolean | null
          user_id: string
        }
        Update: {
          account_name?: string | null
          account_number?: string | null
          account_type?: string | null
          amount_received?: number | null
          application_date?: string | null
          approval_date?: string | null
          approved_by?: string | null
          bank_name?: string | null
          disbursed_by?: string | null
          disbursement_date?: string | null
          disbursement_method?: string | null
          disbursement_notes?: string | null
          disbursement_reference?: string | null
          draft?: boolean | null
          financial_review_comments?: string | null
          financial_review_date?: string | null
          financial_reviewer_id?: string | null
          guarantor_1_member_number?: string | null
          guarantor_1_name?: string | null
          guarantor_1_phone?: string | null
          guarantor_2_member_number?: string | null
          guarantor_2_name?: string | null
          guarantor_2_phone?: string | null
          id?: string
          info_request_message?: string | null
          interest_amount?: number | null
          loan_type?: Database["public"]["Enums"]["loan_type"]
          monthly_income?: number | null
          monthly_payment?: number | null
          notes?: string | null
          presidential_approval_date?: string | null
          presidential_comments?: string | null
          purpose?: string | null
          repayment_period?: number | null
          requested_amount?: number
          status?: Database["public"]["Enums"]["application_status"]
          terms_accepted?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "loan_applications_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loan_applications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_approval_history: {
        Row: {
          action: string
          comments: string | null
          created_at: string | null
          id: string
          loan_application_id: string
          new_status: string | null
          performed_by: string
          performer_name: string | null
          performer_role: string
          previous_status: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          comments?: string | null
          created_at?: string | null
          id?: string
          loan_application_id: string
          new_status?: string | null
          performed_by: string
          performer_name?: string | null
          performer_role: string
          previous_status?: string | null
        }
        Update: {
          action?: string
          comments?: string | null
          created_at?: string | null
          id?: string
          loan_application_id?: string
          new_status?: string | null
          performed_by?: string
          performer_name?: string | null
          performer_role?: string
          previous_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loan_approval_history_loan_application_id_fkey"
            columns: ["loan_application_id"]
            isOneToOne: false
            referencedRelation: "loan_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_guarantor_approvals: {
        Row: {
          applicant_member_id: string
          applicant_name: string
          created_at: string | null
          expires_at: string
          guarantor_member_id: string
          guarantor_name: string
          guarantor_position: number
          guarantor_user_id: string | null
          id: string
          loan_amount: number
          loan_application_number: string | null
          loan_id: string | null
          loan_type: Database["public"]["Enums"]["loan_type"]
          response_date: string | null
          response_reason: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          applicant_member_id: string
          applicant_name: string
          created_at?: string | null
          expires_at?: string
          guarantor_member_id: string
          guarantor_name: string
          guarantor_position: number
          guarantor_user_id?: string | null
          id?: string
          loan_amount: number
          loan_application_number?: string | null
          loan_id?: string | null
          loan_type: Database["public"]["Enums"]["loan_type"]
          response_date?: string | null
          response_reason?: string | null
          status?: string
        }
        Update: {
          applicant_member_id?: string
          applicant_name?: string
          created_at?: string | null
          expires_at?: string
          guarantor_member_id?: string
          guarantor_name?: string
          guarantor_position?: number
          guarantor_user_id?: string | null
          id?: string
          loan_amount?: number
          loan_application_number?: string | null
          loan_id?: string | null
          loan_type?: Database["public"]["Enums"]["loan_type"]
          response_date?: string | null
          response_reason?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "loan_guarantor_approvals_loan_id_fkey"
            columns: ["loan_id"]
            isOneToOne: false
            referencedRelation: "loan_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      loans: {
        Row: {
          created_at: string | null
          id: string
          interest_rate: number
          loan_type: Database["public"]["Enums"]["loan_type"]
          monthly_payment: number | null
          next_payment_date: string | null
          outstanding_balance: number
          principal_amount: number
          repayment_period: number
          status: Database["public"]["Enums"]["loan_status"]
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          interest_rate: number
          loan_type: Database["public"]["Enums"]["loan_type"]
          monthly_payment?: number | null
          next_payment_date?: string | null
          outstanding_balance: number
          principal_amount: number
          repayment_period: number
          status?: Database["public"]["Enums"]["loan_status"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          interest_rate?: number
          loan_type?: Database["public"]["Enums"]["loan_type"]
          monthly_payment?: number | null
          next_payment_date?: string | null
          outstanding_balance?: number
          principal_amount?: number
          repayment_period?: number
          status?: Database["public"]["Enums"]["loan_status"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "loans_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string | null
          id: string
          message: string
          read_status: boolean | null
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          read_status?: boolean | null
          type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          read_status?: boolean | null
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_name: string | null
          account_number: string | null
          address: string | null
          alternative_phone: string | null
          bank_name: string | null
          bvn: string | null
          city: string | null
          cooperative_id: string | null
          created_at: string | null
          date_of_birth: string | null
          department: string | null
          designation: string | null
          email: string
          email_notifications: boolean | null
          full_name: string
          gender: string | null
          id: string
          member_number: string | null
          must_change_password: boolean
          next_of_kin_address: string | null
          next_of_kin_email: string | null
          next_of_kin_name: string | null
          next_of_kin_phone: string | null
          next_of_kin_relationship: string | null
          phone: string | null
          profile_photo_url: string | null
          sms_notifications: boolean | null
          staff_id: string | null
          state_of_deployment: string | null
          state_of_residence: string | null
          updated_at: string | null
          years_of_service: number | null
        }
        ComputedFields: never
        Insert: {
          account_name?: string | null
          account_number?: string | null
          address?: string | null
          alternative_phone?: string | null
          bank_name?: string | null
          bvn?: string | null
          city?: string | null
          cooperative_id?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          department?: string | null
          designation?: string | null
          email: string
          email_notifications?: boolean | null
          full_name: string
          gender?: string | null
          id: string
          member_number?: string | null
          must_change_password?: boolean
          next_of_kin_address?: string | null
          next_of_kin_email?: string | null
          next_of_kin_name?: string | null
          next_of_kin_phone?: string | null
          next_of_kin_relationship?: string | null
          phone?: string | null
          profile_photo_url?: string | null
          sms_notifications?: boolean | null
          staff_id?: string | null
          state_of_deployment?: string | null
          state_of_residence?: string | null
          updated_at?: string | null
          years_of_service?: number | null
        }
        Update: {
          account_name?: string | null
          account_number?: string | null
          address?: string | null
          alternative_phone?: string | null
          bank_name?: string | null
          bvn?: string | null
          city?: string | null
          cooperative_id?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          department?: string | null
          designation?: string | null
          email?: string
          email_notifications?: boolean | null
          full_name?: string
          gender?: string | null
          id?: string
          member_number?: string | null
          must_change_password?: boolean
          next_of_kin_address?: string | null
          next_of_kin_email?: string | null
          next_of_kin_name?: string | null
          next_of_kin_phone?: string | null
          next_of_kin_relationship?: string | null
          phone?: string | null
          profile_photo_url?: string | null
          sms_notifications?: boolean | null
          staff_id?: string | null
          state_of_deployment?: string | null
          state_of_residence?: string | null
          updated_at?: string | null
          years_of_service?: number | null
        }
        Relationships: []
      }
      share_subscription_payments: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          payment_date: string | null
          payment_type: string
          reference_number: string | null
          status: Database["public"]["Enums"]["payment_status"]
          subscription_id: string
          verified_by: string | null
          verified_date: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          payment_date?: string | null
          payment_type: string
          reference_number?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id: string
          verified_by?: string | null
          verified_date?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          payment_date?: string | null
          payment_type?: string
          reference_number?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string
          verified_by?: string | null
          verified_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "share_subscription_payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "share_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      share_subscriptions: {
        Row: {
          application_number: string
          approved_by: string | null
          approved_date: string | null
          created_at: string | null
          current_shares_before: number
          declaration_1: boolean
          declaration_2: boolean
          declaration_3: boolean
          deduction_months: number | null
          id: string
          monthly_deduction_amount: number | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          payment_proof_url: string | null
          payment_reference: string | null
          price_per_share: number
          rejection_reason: string | null
          shares_after: number
          shares_requested: number
          status: Database["public"]["Enums"]["subscription_status"]
          terms_accepted: boolean
          total_cost: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          application_number: string
          approved_by?: string | null
          approved_date?: string | null
          created_at?: string | null
          current_shares_before?: number
          declaration_1?: boolean
          declaration_2?: boolean
          declaration_3?: boolean
          deduction_months?: number | null
          id?: string
          monthly_deduction_amount?: number | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          payment_proof_url?: string | null
          payment_reference?: string | null
          price_per_share?: number
          rejection_reason?: string | null
          shares_after: number
          shares_requested: number
          status?: Database["public"]["Enums"]["subscription_status"]
          terms_accepted?: boolean
          total_cost: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          application_number?: string
          approved_by?: string | null
          approved_date?: string | null
          created_at?: string | null
          current_shares_before?: number
          declaration_1?: boolean
          declaration_2?: boolean
          declaration_3?: boolean
          deduction_months?: number | null
          id?: string
          monthly_deduction_amount?: number | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          payment_proof_url?: string | null
          payment_reference?: string | null
          price_per_share?: number
          rejection_reason?: string | null
          shares_after?: number
          shares_requested?: number
          status?: Database["public"]["Enums"]["subscription_status"]
          terms_accepted?: boolean
          total_cost?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      share_transactions: {
        Row: {
          amount: number
          created_at: string | null
          description: string | null
          id: string
          reference_number: string | null
          shares_quantity: number
          subscription_id: string | null
          transaction_date: string | null
          transaction_type: Database["public"]["Enums"]["share_transaction_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          description?: string | null
          id?: string
          reference_number?: string | null
          shares_quantity: number
          subscription_id?: string | null
          transaction_date?: string | null
          transaction_type: Database["public"]["Enums"]["share_transaction_type"]
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string | null
          id?: string
          reference_number?: string | null
          shares_quantity?: number
          subscription_id?: string | null
          transaction_date?: string | null
          transaction_type?: Database["public"]["Enums"]["share_transaction_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "share_transactions_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "share_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      shares: {
        Row: {
          created_at: string | null
          current_value: number
          id: string
          last_dividend_amount: number | null
          last_dividend_date: string | null
          total_shares: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          current_value?: number
          id?: string
          last_dividend_amount?: number | null
          last_dividend_date?: string | null
          total_shares?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_value?: number
          id?: string
          last_dividend_amount?: number | null
          last_dividend_date?: string | null
          total_shares?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      special_contribution_deductions: {
        Row: {
          amount: number
          contribution_id: string
          created_at: string | null
          deduction_date: string | null
          deduction_month: number
          deduction_year: number
          id: string
          reference_number: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          contribution_id: string
          created_at?: string | null
          deduction_date?: string | null
          deduction_month: number
          deduction_year: number
          id?: string
          reference_number?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          contribution_id?: string
          created_at?: string | null
          deduction_date?: string | null
          deduction_month?: number
          deduction_year?: number
          id?: string
          reference_number?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "special_contribution_deductions_contribution_id_fkey"
            columns: ["contribution_id"]
            isOneToOne: false
            referencedRelation: "special_contributions"
            referencedColumns: ["id"]
          },
        ]
      }
      special_contributions: {
        Row: {
          account_name: string
          account_number: string
          account_type: string | null
          application_status: Database["public"]["Enums"]["contribution_status"]
          approved_by: string | null
          approved_date: string | null
          balance: number | null
          bank_name: string
          contribution_year: number
          created_at: string | null
          department: string | null
          duration_months: number
          id: string
          maturity_date: string | null
          member_number: string | null
          monthly_amount: number
          purpose_category:
            | Database["public"]["Enums"]["contribution_purpose"]
            | null
          purpose_description: string | null
          state_of_assignment: string | null
          total_contributed: number | null
          total_expected: number | null
          updated_at: string | null
          user_id: string
          withdrawal_amount: number | null
          withdrawal_date: string | null
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          account_type?: string | null
          application_status?: Database["public"]["Enums"]["contribution_status"]
          approved_by?: string | null
          approved_date?: string | null
          balance?: never
          bank_name: string
          contribution_year: number
          created_at?: string | null
          department?: string | null
          duration_months?: number
          id?: string
          maturity_date?: never
          member_number?: string | null
          monthly_amount: number
          purpose_category?:
            | Database["public"]["Enums"]["contribution_purpose"]
            | null
          purpose_description?: string | null
          state_of_assignment?: string | null
          total_contributed?: number | null
          total_expected?: never
          updated_at?: string | null
          user_id: string
          withdrawal_amount?: number | null
          withdrawal_date?: string | null
        }
        Update: {
          account_name?: string
          account_number?: string
          account_type?: string | null
          application_status?: Database["public"]["Enums"]["contribution_status"]
          approved_by?: string | null
          approved_date?: string | null
          balance?: never
          bank_name?: string
          contribution_year?: number
          created_at?: string | null
          department?: string | null
          duration_months?: number
          id?: string
          maturity_date?: never
          member_number?: string | null
          monthly_amount?: number
          purpose_category?:
            | Database["public"]["Enums"]["contribution_purpose"]
            | null
          purpose_description?: string | null
          state_of_assignment?: string | null
          total_contributed?: number | null
          total_expected?: never
          updated_at?: string | null
          user_id?: string
          withdrawal_amount?: number | null
          withdrawal_date?: string | null
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          account_id: string | null
          amount: number
          created_at: string | null
          description: string | null
          id: string
          included_in_opening_balance: boolean
          reference_number: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          amount: number
          created_at?: string | null
          description?: string | null
          id?: string
          included_in_opening_balance?: boolean
          reference_number?: string | null
          type: Database["public"]["Enums"]["transaction_type"]
          user_id: string
        }
        Update: {
          account_id?: string | null
          amount?: number
          created_at?: string | null
          description?: string | null
          id?: string
          included_in_opening_balance?: boolean
          reference_number?: string | null
          type?: Database["public"]["Enums"]["transaction_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          assigned_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      generate_share_application_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      has_any_exco_role: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      recalculate_account_balance: {
        Args: {
          p_account_type: Database["public"]["Enums"]["account_type"]
          p_user_id: string
        }
        Returns: undefined
      }
      search_guarantor_profiles: {
        Args: { exclude_ids: string[]; search_term: string }
        Returns: {
          department: string
          full_name: string
          id: string
          member_number: string
          phone: string
        }[]
      }
    }
    Enums: {
      account_status: "active" | "inactive" | "closed"
      account_type: "savings" | "loan"
      app_role:
        | "member"
        | "admin"
        | "loan_officer"
        | "president"
        | "vice_president"
        | "general_secretary"
        | "assistant_general_secretary"
        | "financial_secretary"
        | "assistant_financial_secretary"
        | "treasurer"
        | "assistant_treasurer"
        | "pro"
      application_status:
        | "pending"
        | "approved"
        | "rejected"
        | "pending_financial_review"
        | "pending_presidential_approval"
        | "approved_awaiting_disbursement"
        | "disbursed"
        | "info_requested"
      contribution_purpose:
        | "emergency_fund"
        | "house_purchase"
        | "car_purchase"
        | "children_education"
        | "wedding"
        | "medical"
        | "business_capital"
        | "end_of_year_expenses"
        | "other"
      contribution_status:
        | "draft"
        | "pending"
        | "approved"
        | "active"
        | "completed"
        | "rejected"
        | "cancelled"
      loan_status: "pending" | "approved" | "active" | "closed" | "rejected"
      loan_type: "normal" | "trade" | "special" | "long_term"
      payment_method: "cash_deposit" | "bank_transfer" | "salary_deduction"
      payment_status: "pending" | "verified" | "failed"
      share_transaction_type: "purchase" | "dividend" | "transfer" | "sale"
      subscription_status:
        | "draft"
        | "pending"
        | "payment_verified"
        | "approved"
        | "rejected"
        | "completed"
      transaction_type:
        | "deposit"
        | "withdrawal"
        | "loan_disbursement"
        | "repayment"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      account_status: ["active", "inactive", "closed"],
      account_type: ["savings", "loan"],
      app_role: [
        "member",
        "admin",
        "loan_officer",
        "president",
        "vice_president",
        "general_secretary",
        "assistant_general_secretary",
        "financial_secretary",
        "assistant_financial_secretary",
        "treasurer",
        "assistant_treasurer",
        "pro",
      ],
      application_status: [
        "pending",
        "approved",
        "rejected",
        "pending_financial_review",
        "pending_presidential_approval",
        "approved_awaiting_disbursement",
        "disbursed",
        "info_requested",
      ],
      contribution_purpose: [
        "emergency_fund",
        "house_purchase",
        "car_purchase",
        "children_education",
        "wedding",
        "medical",
        "business_capital",
        "end_of_year_expenses",
        "other",
      ],
      contribution_status: [
        "draft",
        "pending",
        "approved",
        "active",
        "completed",
        "rejected",
        "cancelled",
      ],
      loan_status: ["pending", "approved", "active", "closed", "rejected"],
      loan_type: ["normal", "trade", "special", "long_term"],
      payment_method: ["cash_deposit", "bank_transfer", "salary_deduction"],
      payment_status: ["pending", "verified", "failed"],
      share_transaction_type: ["purchase", "dividend", "transfer", "sale"],
      subscription_status: [
        "draft",
        "pending",
        "payment_verified",
        "approved",
        "rejected",
        "completed",
      ],
      transaction_type: [
        "deposit",
        "withdrawal",
        "loan_disbursement",
        "repayment",
      ],
    },
  },
} as const
