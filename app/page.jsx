import { getApiUrl } from "@/lib/utils/apiUrl";
import { HeroSection } from "@/components/HeroSection";
import { DepartmentSection } from "@/components/DepartmentSection";
import { FeaturedSpecialists } from "@/components/FeaturedSpecialists";
import { HowItWorks } from "@/components/HowItWorks";
import { TrustMetrics } from "@/components/TrustMetrics";

export const dynamic = "force-dynamic";

async function fetchHomeData() {
  const apiUrl = getApiUrl();
  try {
    const [deptRes, specRes, revRes] = await Promise.all([
      fetch(`${apiUrl}/api/departments`, { cache: "no-store" }).then((r) => r.json()).catch(() => ({ data: [] })),
      fetch(`${apiUrl}/api/specialists/featured`, { cache: "no-store" }).then((r) => r.json()).catch(() => ({ data: [] })),
      fetch(`${apiUrl}/api/reviews/testimonials`, { cache: "no-store" }).then((r) => r.json()).catch(() => ({ data: [] })),
    ]);

    return {
      departments: Array.isArray(deptRes?.data) ? deptRes.data : [],
      specialists: Array.isArray(specRes?.data) ? specRes.data : [],
      testimonials: Array.isArray(revRes?.data) ? revRes.data : [],
    };
  } catch {
    return { departments: [], specialists: [], testimonials: [] };
  }
}

export default async function HomePage() {
  const { departments, specialists, testimonials } = await fetchHomeData();

  return (
    <div className="flex-1">
      <HeroSection featuredPreview={specialists} />
      <DepartmentSection departments={departments} />
      <FeaturedSpecialists specialists={specialists} />
      <HowItWorks />
      <TrustMetrics testimonials={testimonials} />
    </div>
  );
}
