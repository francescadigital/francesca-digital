export type ProjectImage = {
  src: `/work/${string}`;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  status: "draft" | "published";
  title: string;
  channel: string;
  category: string;
  description: string;
  cover: ProjectImage;
  task: string;
  question: string;
  direction: string;
  feature: {
    title: string;
    text: string;
    image: ProjectImage;
  };
  mobile: {
    title: string;
    text: string;
    images: [ProjectImage, ProjectImage];
  };
} & (
  | { kind: "Concept"; scope: string; outcome?: never }
  | { kind: "Studio project" | "Client project"; outcome: string }
);

export type Channel = Pick<
  Project,
  "slug" | "title" | "channel" | "question" | "kind" | "cover"
>;
