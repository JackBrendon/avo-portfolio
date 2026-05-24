import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { Experience } from "@/components/sections/Experience";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Projects } from "@/components/sections/Projects";
import {
  getAbout,
  getExperience,
  getGallery,
  getProjects,
  getSiteSettings,
  getSocials,
} from "@/lib/data";

export const revalidate = 60;

export default async function Home() {
  const [settings, about, experience, projects, gallery, socials] =
    await Promise.all([
      getSiteSettings(),
      getAbout(),
      getExperience(),
      getProjects(),
      getGallery(),
      getSocials(),
    ]);

  return (
    <>
      <Nav name={settings.name} />
      <main>
        <Hero settings={settings} />
        <About about={about} />
        <Experience items={experience} />
        <Projects items={projects} />
        <Gallery items={gallery} />
        <Contacts socials={socials} />
      </main>
      <Footer name={settings.name} socials={socials} />
    </>
  );
}
