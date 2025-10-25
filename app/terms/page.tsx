export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
      
      <div className="prose max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
          <p className="text-muted-foreground">
            By accessing or using DesignFast, you agree to be bound by these Terms of Service. 
            If you disagree with any part of the terms, you may not access the service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. License</h2>
          <p className="text-muted-foreground mb-2">
            Upon purchase, you are granted a license to use the template(s) for:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Unlimited personal and commercial projects</li>
            <li>Modification and customization of the template</li>
            <li>Use in client projects</li>
          </ul>
          <p className="text-muted-foreground mt-2">
            You may NOT:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>Resell, redistribute, or sublicense the templates</li>
            <li>Create derivative products for sale</li>
            <li>Share your download with others</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Payment and Refunds</h2>
          <p className="text-muted-foreground">
            All payments are processed securely through Stripe. Due to the digital nature of our products, 
            we do not offer refunds once you have accessed the download.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Updates</h2>
          <p className="text-muted-foreground">
            Purchased templates include free lifetime updates. You will have access to download 
            updated versions of the templates you have purchased.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">5. Support</h2>
          <p className="text-muted-foreground">
            We provide documentation and basic support for our templates. However, we do not 
            provide customization services or extended support for modifications you make.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Changes to Terms</h2>
          <p className="text-muted-foreground">
            We reserve the right to modify these terms at any time. Continued use of the service 
            after changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">7. Contact</h2>
          <p className="text-muted-foreground">
            If you have any questions about these Terms, please contact us at support@designfast.com
          </p>
        </section>
      </div>
    </div>
  )
}

