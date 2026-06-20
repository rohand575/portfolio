export type Pursuit = {
  title: string;
  icon: "guitar" | "dumbbell" | "plane" | "compass";
  text: string;
};

export const pursuits: Pursuit[] = [
  {
    title: "Guitar",
    icon: "guitar",
    text: "A lifelong player — enough that my Master's thesis taught a machine to generate strumming patterns and chord progressions.",
  },
  {
    title: "Fitness",
    icon: "dumbbell",
    text: "Training is my reset. Discipline under the bar translates directly into focus at the keyboard.",
  },
  {
    title: "Travel",
    icon: "plane",
    text: "From Pune to Berlin and beyond — new places sharpen perspective and keep curiosity well fed.",
  },
  {
    title: "Faith & Reflection",
    icon: "compass",
    text: "A grounding practice that keeps the work in service of something larger than the next deadline.",
  },
];
