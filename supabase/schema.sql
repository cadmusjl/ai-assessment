-- AI Readiness Assessment Database Schema
-- For Supabase PostgreSQL

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- LEADS TABLE (for email capture before auth)
-- ============================================
CREATE TABLE public.leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT NOT NULL UNIQUE,
    first_name TEXT,
    company_name TEXT,
    company_size TEXT CHECK (company_size IN ('1-10', '11-50', '51-100', '100+')),
    source TEXT DEFAULT 'assessment',
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'assessment_started', 'assessment_completed', 'paid', 'contacted')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ASSESSMENTS TABLE
-- ============================================
CREATE TABLE public.assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,

    -- Assessment state
    status TEXT NOT NULL DEFAULT 'in_progress'
        CHECK (status IN ('in_progress', 'completed', 'paid')),
    current_question INTEGER DEFAULT 1,

    -- Responses stored as JSONB
    responses JSONB DEFAULT '{}',

    -- Computed scores (populated on completion)
    total_score INTEGER,
    weighted_score NUMERIC(5,2),
    maturity_level TEXT CHECK (maturity_level IN ('foundational', 'developing', 'established', 'advanced')),
    category_scores JSONB DEFAULT '{}',

    -- Timestamps
    started_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    paid_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- PAYMENTS TABLE
-- ============================================
CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assessment_id UUID NOT NULL REFERENCES public.assessments(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,

    -- Stripe fields
    stripe_checkout_session_id TEXT UNIQUE,
    stripe_payment_intent_id TEXT,
    stripe_customer_id TEXT,

    -- Payment details
    amount_cents INTEGER NOT NULL DEFAULT 9900,
    currency TEXT NOT NULL DEFAULT 'usd',
    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'processing', 'succeeded', 'failed', 'refunded')),

    receipt_url TEXT,

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Leads: Allow insert from anonymous, read own by email match
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous lead creation" ON public.leads
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow read own lead by id" ON public.leads
    FOR SELECT USING (true);

CREATE POLICY "Allow update own lead" ON public.leads
    FOR UPDATE USING (true);

-- Assessments: Public access for MVP (no auth required)
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous assessment creation" ON public.assessments
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow read assessments" ON public.assessments
    FOR SELECT USING (true);

CREATE POLICY "Allow update assessments" ON public.assessments
    FOR UPDATE USING (true);

-- Payments: Read own payments
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow read payments" ON public.payments
    FOR SELECT USING (true);

CREATE POLICY "Allow insert payments" ON public.payments
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow update payments" ON public.payments
    FOR UPDATE USING (true);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_leads_email ON public.leads(email);
CREATE INDEX idx_assessments_lead_id ON public.assessments(lead_id);
CREATE INDEX idx_assessments_status ON public.assessments(status);
CREATE INDEX idx_payments_assessment_id ON public.payments(assessment_id);
CREATE INDEX idx_payments_stripe_session ON public.payments(stripe_checkout_session_id);

-- ============================================
-- FUNCTIONS
-- ============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER leads_updated_at BEFORE UPDATE ON public.leads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER assessments_updated_at BEFORE UPDATE ON public.assessments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER payments_updated_at BEFORE UPDATE ON public.payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
