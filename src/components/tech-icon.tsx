import {
  siReact, siNextdotjs, siExpo, siNodedotjs, siFastapi, siPostgresql,
  siSupabase, siLivekit, siPython, siGooglegemini, siExpress, siFirebase,
  siVite, siReactrouter, siTailwindcss, siFramer, siRedux, siTypescript, siRedis, siDocker, siFlask, siTensorflow, type SimpleIcon,
} from "simple-icons";
import { Network, Terminal, Trees, BookOpen } from "lucide-react";

const logos: Record<string, SimpleIcon> = {
  React: siReact, "React Native": siReact, "Next.js": siNextdotjs,
  Expo: siExpo, "Node.js": siNodedotjs, FastAPI: siFastapi,
  PostgreSQL: siPostgresql, Supabase: siSupabase, LiveKit: siLivekit,
  Python: siPython, "Gemini API": siGooglegemini, Express: siExpress,
  Firebase: siFirebase, TypeScript: siTypescript, Redis: siRedis,
  Docker: siDocker, Flask: siFlask, TensorFlow: siTensorflow,
  Vite: siVite, "React Router": siReactrouter, "Tailwind CSS": siTailwindcss,
  "Framer Motion": siFramer, "Redux Toolkit": siRedux,
};

export default function TechIcon({ name }: { name: string }) {
  const icon = logos[name];
  const className = "inline-block align-[-0.15em] size-[1.12em] mr-1 shrink-0";
  if (!icon) {
    const Icon = name === "Random Forest" ? Trees : name === "RAG" ? BookOpen :
      name === "Clack" ? Terminal : Network;
    return <Icon aria-hidden="true" className={className} />;
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d={icon.path} />
    </svg>
  );
}
