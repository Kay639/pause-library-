/*
  THE PAUSE LIBRARY — SUPABASE SETTINGS
  -------------------------------------
  These two values connect the app to your Supabase project for member sign-in.
  Both are SAFE to be public: they only let the app ask Supabase to sign someone in.

  ⚠️ NEVER put the "secret" key (starts with sb_secret_ or is called service_role)
     or your database password in this file or anywhere in this repository.
*/

const SUPABASE_URL = "https://zsdcuoxdlbbytuoiwbsn.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OtEJXNPJxQM3WFN2AcB2jw_F-ZaqEgS";

// Checkout grants access to the email used for payment.
const MEMBERSHIP = {
  lifetime: { label: "Get lifetime access", price: "US$47 once (NZ$79 in New Zealand)", url: "https://buy.stripe.com/4gM6oI4B01tVf5U1mk7bW02" }
};
