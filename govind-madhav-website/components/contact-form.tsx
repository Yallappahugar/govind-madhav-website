export function ContactForm() {
  return (
    <form className="max-w-md space-y-4" action="#">
      <div>
        <label className="block text-sm font-medium text-green-700 mb-2">
          Name
        </label>
        <input
          type="text"
          placeholder="Your name"
          className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-green-700 mb-2">
          Email
        </label>
        <input
          type="email"
          placeholder="your@email.com"
          className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-green-700 mb-2">
          Subject
        </label>
        <input
          type="text"
          placeholder="How can we help?"
          className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-green-700 mb-2">
          Message
        </label>
        <textarea
          rows={4}
          placeholder="Share your message or enquiry here..."
          className="w-full px-4 py-3 border border-green-200 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none resize-none"
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary w-full">
        Send Message
      </button>
    </form>
  );
}
