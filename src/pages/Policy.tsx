export default function Policy() {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-8 sm:p-12 lg:p-16">
            <article className="prose prose-slate prose-headings:font-display prose-headings:font-bold prose-h1:text-3xl prose-h1:tracking-tight prose-a:text-primary-600 hover:prose-a:text-primary-700 max-w-none">
              <h1>Privacy Policy for Duro Tracker</h1>
              <p className="lead text-slate-500 font-medium">
                <strong>Effective Date:</strong> August 13, 2026
              </p>
              
              <p>
                <strong>Durozen Technologies</strong> ("we", "us", or "our") provides the <strong>Duro Tracker</strong> mobile application (the "Service"). Duro Tracker is a specialized B2B inventory management, delivery tracking, and billing system designed for multi-tenant organizations (such as cylinder delivery businesses).
              </p>
              
              <p>
                This Privacy Policy explains how we collect, use, and protect your information when you use our Service.
              </p>

              <h2>1. Information We Collect</h2>
              <p>
                Because Duro Tracker is a business operations tool, the data we collect is strictly limited to what is necessary to facilitate your organization's daily operations, billing, and inventory tracking.
              </p>

              <h3>A. Operational Data</h3>
              <ul>
                <li><strong>Account Information:</strong> To use the Service, administrators and drivers must be provided with secure login credentials. We store names, internal roles (e.g., Super Admin, Tenant Admin, Driver), and login activity.</li>
                <li><strong>Transaction &amp; Inventory Data:</strong> We securely record and store all data related to your business operations entered into the app, including buyer profiles, purchase histories, debt collections, and delivery logs.</li>
              </ul>

              <h3>B. Device Permissions &amp; Hardware Access</h3>
              <p>
                To provide core functionality, the Duro Tracker app requires specific device permissions. We <em>only</em> use these permissions for their stated business purposes:
              </p>
              <ul>
                <li><strong>Bluetooth:</strong> We request Bluetooth access strictly to discover and connect to external ESC/POS thermal printers. This is required so drivers and admins can print physical receipts and bills for customers on the spot. We do not use Bluetooth for location tracking or data mining.</li>
                <li><strong>Camera and Photo Library:</strong> We request camera access so users can upload photos of inventory items (e.g., cylinder images) directly into the product catalogue. These images are securely transmitted to our backend storage (RustFS) and are never used for any other purpose.</li>
                <li><strong>Storage/File Access:</strong> We require temporary file access to generate, store, and share PDF reports (such as Purchase Reports and Delivery summaries) directly to your device.</li>
              </ul>

              <h2>2. How We Use Your Information</h2>
              <p>The data collected is used exclusively to:</p>
              <ul>
                <li>Provide, operate, and maintain the Duro Tracker inventory and billing system.</li>
                <li>Authenticate users and enforce multi-tenant data siloing (ensuring your organization's data is completely invisible to other organizations using the platform).</li>
                <li>Generate PDF financial reports and thermal printer receipts.</li>
                <li>Troubleshoot bugs and improve application stability (e.g., tracking network connectivity issues during deliveries).</li>
              </ul>

              <h2>3. Data Sharing and Disclosure</h2>
              <p>
                <strong>We do not sell, rent, or trade your operational or personal data to third parties.</strong><br />
                Data is only shared in the following scenarios:
              </p>
              <ul>
                <li><strong>Within Your Organization:</strong> Data entered by a driver (like a completed delivery or debt collection) is visible to the administrators of your specific organization.</li>
                <li><strong>Service Providers:</strong> We may employ trusted third-party companies (such as cloud hosting providers like Coolify/AWS) solely to host our backend databases. These providers are bound by strict confidentiality agreements.</li>
                <li><strong>Legal Requirements:</strong> We may disclose your data if required to do so by law or in response to valid requests by public authorities.</li>
              </ul>

              <h2>4. Data Security</h2>
              <p>We implement strict security measures to protect your business data:</p>
              <ul>
                <li><strong>Encryption:</strong> All communication between the Duro Tracker app and our servers is encrypted using industry-standard HTTPS/TLS.</li>
                <li><strong>Multi-Tenant Isolation:</strong> Our database architecture ensures that every organization's records, buyers, and inventory are strictly isolated.</li>
                <li><strong>Tokenized Authentication:</strong> We use secure JWT (JSON Web Tokens) to verify user sessions and prevent unauthorized access.</li>
              </ul>

              <h2>5. Contact Us</h2>
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or how your business data is handled, please contact us:
              </p>
              <div className="mt-8 pt-8 border-t border-slate-200 not-prose">
                <p className="font-semibold text-slate-900 text-lg">Durozen Technologies</p>
                <div className="mt-2 space-y-1 text-slate-600">
                  {/* <p>Email: <a href="mailto:contact@durozen.in" className="text-primary-600 hover:text-primary-700 transition-colors">contact@durozen.in</a></p> */}
                  <p>Website: <a href="https://durozen.in" className="text-primary-600 hover:text-primary-700 transition-colors">durozen.in</a></p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
