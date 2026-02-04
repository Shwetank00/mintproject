import React from "react";
import { Leaf, Twitter, Github, Linkedin, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white/50 backdrop-blur-md border-t border-slate-200 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-karbon-100 p-2 rounded-lg">
                <Leaf className="text-karbon-600" size={24} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-karbon-700 to-karbon-500">
                SplitMint
              </span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              The smartest way to split bills, track shared expenses, and settle debts with your friends. Powered by AI.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-slate-800 mb-4 uppercase text-xs tracking-wider">Product</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-karbon-600 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-karbon-600 transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-karbon-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-karbon-600 transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-800 mb-4 uppercase text-xs tracking-wider">Legal</h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-karbon-600 transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-karbon-600 transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-karbon-600 transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} SplitMint Inc. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-karbon-600 transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-karbon-600 transition-colors"><Github size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-karbon-600 transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
