import { Mail, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Lupita Sanchez</h3>
            <p className="text-slate-300 leading-relaxed">
              Computer Science student passionate about turning IT experience
              into innovative software solutions.
            </p>
            <p className="text-slate-300 mt-4">Graduated: August 2025</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect With Me</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-slate-400" />
                <a
                  href="mailto:lupsanchezortiz@gmail.com"
                  className="text-slate-300 hover:text-white transition-colors duration-200"
                >
                  lupitaaimeesanchez@gmail.com
                </a>
              </div>
              <div className="flex items-center">
                <Github className="h-5 w-5 mr-3 text-slate-400" />
                <span className="text-slate-300">github.com/lupsanchez</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-600 mt-8 pt-8 text-center">
          <p className="text-slate-400">&copy; 2024 Lupita Sanchez</p>
        </div>
      </div>
    </footer>
  );
}
