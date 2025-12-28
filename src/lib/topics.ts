type Topic = {
  title: string;
  slug: string;
  description: string;
};

type SubjectTopics = {
  [subjectSlug: string]: Topic[];
};

export const topics: SubjectTopics = {
  gs1: [
    {
      title: "Indian History",
      slug: "history",
      description: "Ancient, Medieval, and Modern India",
    },
    {
      title: "Geography",
      slug: "geography",
      description: "Physical, Human, and Indian Geography",
    },
    {
      title: "Society",
      slug: "society",
      description: "Social issues, diversity, and demographics",
    },
  ],
  gs2: [
    {
      title: "Polity",
      slug: "polity",
      description: "Constitution, Parliament, Judiciary",
    },
    {
      title: "Governance",
      slug: "governance",
      description: "Policies, welfare schemes, institutions",
    },
    {
      title: "International Relations",
      slug: "international-relations",
      description: "India and the world",
    },
  ],
  gs3: [
    {
      title: "Economy",
      slug: "economy",
      description: "Growth, planning, agriculture, infrastructure",
    },
    {
      title: "Environment",
      slug: "environment",
      description: "Ecology, climate change, biodiversity",
    },
    {
      title: "Science & Technology",
      slug: "science-technology",
      description: "Innovation, space, biotech, AI",
    },
  ],
  gs4: [
    {
      title: "Ethics",
      slug: "ethics",
      description: "Ethics, integrity, aptitude",
    },
    {
      title: "Case Studies",
      slug: "case-studies",
      description: "Applied ethics case studies",
    },
  ],
  optional: [
    {
      title: "Geography Optional",
      slug: "geography-optional",
      description: "Paper I & II structured notes",
    },
  ],
};
