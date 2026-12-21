import { motion } from "motion/react";
import { Mail, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Thank you for subscribing!");
      setEmail("");
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-[#411c3e] via-[#52274c] to-[#24142e] text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Mail className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h2 className="text-4xl md:text-5xl mb-4">Stay Connected</h2>
          <p className="text-xl mb-8 text-[#f2ddeb]">
            Subscribe to our newsletter for updates on Maasai culture, events, and community news
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
                required
                className="min-w-0 flex-1 px-6 py-4 rounded-lg bg-[#fff7fc] text-[#211225] placeholder:text-[#67425f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-[#211225] rounded-lg transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
              >
                Subscribe
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </form>
          
          <p className="text-sm text-[#f2ddeb] mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
