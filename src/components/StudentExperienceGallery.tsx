import Image, { type StaticImageData } from 'next/image';
import outdoorStudy from '@/assets/02-ijmb-outdoor-group-study.png';
import libraryStudy from '@/assets/05-ijmb-library-study.png';
import sciencePractical from '@/assets/06-ijmb-science-practical.png';
import examRevision from '@/assets/07-ijmb-exam-revision.png';
import computerLearning from '@/assets/13-ijmb-students-computer-learning.png';
import campusAfterRain from '@/assets/14-ijmb-students-after-rain.png';

const moments: Array<{ image: StaticImageData; title: string; subtitle: string }> = [
  { image: outdoorStudy, title: 'Collaborative Group Study', subtitle: 'Peer-led discussions across accredited centres' },
  { image: libraryStudy, title: 'Focused Library Research', subtitle: 'Structured A-Level study materials and quiet reading rooms' },
  { image: sciencePractical, title: 'Hands-On Science Practicals', subtitle: 'Laboratory sessions aligned with national examination standards' },
  { image: examRevision, title: 'Guided Exam Revision', subtitle: 'Past-question drills and continuous lecturer feedback' },
  { image: computerLearning, title: 'Digital & CBT Support', subtitle: 'Guided portal registration and computer-assisted learning' },
  { image: campusAfterRain, title: 'Vibrant Campus Community', subtitle: 'Supportive academic environment across Nigeria' },
];

export default function StudentExperienceGallery() {
  return (
    <section
      className="section-padding border-y border-border/60 bg-secondary/25"
      aria-labelledby="student-experience-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary">
            The Learning Experience
          </p>
          <h2 id="student-experience-title" className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Prepared for University From Day One.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            From classroom lessons and science practicals to group revision, IJMB and JUPEB students build the foundation needed for 200-level success.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {moments.map((moment) => (
            <figure
              key={moment.title}
              className="group overflow-hidden rounded-2xl border border-border/75 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <figcaption className="p-5">
                <p className="font-heading text-base font-bold text-foreground">{moment.title}</p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{moment.subtitle}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
