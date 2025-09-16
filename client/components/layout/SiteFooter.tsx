export default function SiteFooter() {
  return (
    <footer className="border-t bg-card/50">
      <div className="container py-10 text-sm text-muted-foreground grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-teal-500 to-blue-600" />
            <span className="font-semibold text-foreground">WanderPeak</span>
          </div>
          <p className="mt-3 max-w-sm">Curated adventures and handcrafted journeys. Discover destinations with trusted experts.</p>
        </div>
        <div>
          <h3 className="mb-3 text-foreground font-semibold">Contact</h3>
          <ul className="space-y-2">
            <li>Email: hello@wanderpeak.example</li>
            <li>Phone: +91 98765 43210</li>
            <li>Instagram: @wanderpeak</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-foreground font-semibold">Legal</h3>
          <ul className="space-y-2">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} WanderPeak. All rights reserved.</div>
    </footer>
  );
}
