import { motion } from 'framer-motion';
import { Info, Github, GitBranch, Film, Tv, Globe, Database, Shield, Code } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="page-content">
      <div className="page-container" style={{ maxWidth: '800px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header"
        >
          <h1><Info size={36} style={{ display: 'inline', verticalAlign: 'middle' }} /> <span className="text-gradient">About</span></h1>
          <p>The Marvel Connected Universe Graph — your guide to the Marvel multiverse.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}
        >
          <section style={{
            padding: 'var(--space-6)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <h2 style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <GitBranch size={20} /> What is this?
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              The Marvel Connected Universe Graph is an interactive knowledge graph that maps the relationships
              between every Marvel movie and TV show. Instead of telling you to watch everything, it calculates
              the <strong>minimum viewing path</strong> you actually need to understand any specific movie or show.
            </p>
          </section>

          <section style={{
            padding: 'var(--space-6)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <h2 style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Film size={20} /> What's included?
            </h2>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: 2 }}>
              <li>• <strong>MCU Movies</strong> — All Marvel Cinematic Universe films</li>
              <li>• <strong>Disney+ Series</strong> — WandaVision, Loki, Daredevil: Born Again, and more</li>
              <li>• <strong>Marvel Television</strong> — Daredevil, Jessica Jones, Agents of S.H.I.E.L.D., etc.</li>
              <li>• <strong>Fox X-Men</strong> — The complete X-Men film series</li>
              <li>• <strong>Spider-Man</strong> — Raimi, Webb, and MCU Spider-Man films</li>
              <li>• <strong>Sony Spider-Man Universe</strong> — Venom and related films</li>
              <li>• <strong>Classic Marvel</strong> — Blade, Fantastic Four, Ghost Rider, and more</li>
              <li>• <strong>Upcoming Projects</strong> — Officially announced future releases</li>
            </ul>
          </section>

          <section style={{
            padding: 'var(--space-6)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <h2 style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Database size={20} /> How does it work?
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 'var(--space-4)' }}>
              Every movie and show has a set of typed relationships to other entries. These relationships are
              categorized as <strong>Required</strong>, <strong>Strongly Recommended</strong>, or <strong>Optional Context</strong>.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              When you select a movie, the app traces its required prerequisites <em>recursively</em> — following
              each dependency chain back until it reaches a "root" entry that needs no prior viewing. This gives
              you the minimum watch path: only what you truly need.
            </p>
          </section>

          <section style={{
            padding: 'var(--space-6)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <h2 style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Shield size={20} /> Spoiler Protection
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              By default, all descriptions are spoiler-free. You can adjust the spoiler level to "Light" or "Full"
              using the toggle in the navigation bar to see more detailed descriptions.
            </p>
          </section>

          <section style={{
            padding: 'var(--space-6)',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-primary)',
            borderRadius: 'var(--radius-lg)',
          }}>
            <h2 style={{ fontFamily: 'var(--font-primary)', fontWeight: 700, marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Code size={20} /> Technology
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              Built with React, TypeScript, and Vite. The interactive graph uses React Flow.
              Animations powered by Framer Motion. Deployed as a static site on GitHub Pages.
              All data is bundled into the frontend — no backend server required.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
