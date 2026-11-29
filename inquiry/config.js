// Google Apps Script Web App URL — same endpoint as the after-booking form.
// Inquiry posts include formType=inquiry so a future script update can route
// them to a Leads tab. Do not change Apps Script until that routing exists.
window.BFK_SHEETS_WEBHOOK = "https://script.google.com/macros/s/AKfycbzjjxX_Zru75Th2rHVzqddw7iWrEq3c2xo2imp5YmKlG6zaPlnCcovSwkQ0NHY1OZFI/exec";

// Keep true: the live Apps Script would create a booking row from any POST.
// Set to false only after Apps Script can route formType=inquiry to a Leads tab.
window.BFK_PREVIEW_MODE = true;
