import Hero from '@/components/Hero';
import PersonalizedCare from '@/components/PersonalizedCare';
import Numbers from '@/components/Numbers';
import TailoredPlan from '@/components/TailoredPlan';
import WeightLoss from '@/components/WeightLoss';
import ClinicallyProven from '@/components/ClinicallyProven';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <PersonalizedCare />
      <Numbers />
      <TailoredPlan />
      <WeightLoss />
      <ClinicallyProven />
      
      {/* Simple Footer */}
      <footer className="py-12 px-6 md:px-12 lg:px-20 border-t border-zinc-200 mt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-semibold tracking-tight">avenn</div>
        <div className="text-sm text-zinc-500">© 2026 Avenn Health Solutions. All rights reserved.</div>
      </footer>
    </main>
  );
}
