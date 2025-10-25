export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      
      <div className="prose max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
          <p className="text-muted-foreground mb-2">
            We collect the following information:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Account information (name, email address)</li>
            <li>Payment information (processed securely through Stripe)</li>
            <li>Purchase history and download records</li>
            <li>Usage data and analytics</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
          <p className="text-muted-foreground mb-2">
            Your information is used to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Process your purchases and provide downloads</li>
            <li>Send purchase confirmations and updates</li>
            <li>Improve our service and user experience</li>
            <li>Communicate important service updates</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Data Security</h2>
          <p className="text-muted-foreground">
            We implement industry-standard security measures to protect your personal information. 
            Payment data is handled by Stripe and never stored on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Third-Party Services</h2>
          <p className="text-muted-foreground mb-2">
            We use the following third-party services:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Stripe for payment processing</li>
            <li>Analytics tools to improve our service</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">5. Cookies</h2>
          <p className="text-muted-foreground">
            We use cookies to maintain your session and improve your experience. You can disable 
            cookies in your browser settings, but this may affect functionality.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Your Rights</h2>
          <p className="text-muted-foreground mb-2">
            You have the right to:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Access your personal data</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your account and data</li>
            <li>Opt-out of marketing communications</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">7. Data Retention</h2>
          <p className="text-muted-foreground">
            We retain your data as long as your account is active or as needed to provide services. 
            Purchase records are kept for legal and accounting purposes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">8. Changes to Privacy Policy</h2>
          <p className="text-muted-foreground">
            We may update this privacy policy from time to time. We will notify you of any 
            significant changes via email.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
          <p className="text-muted-foreground">
            If you have any questions about this Privacy Policy, please contact us at 
            privacy@designfast.com
          </p>
        </section>
      </div>
    </div>
  )
}

