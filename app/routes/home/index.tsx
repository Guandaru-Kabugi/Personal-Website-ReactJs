import type { Route } from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "The Friendly Dev" },
    { name: "description", content: "Custom Website!" },
  ];
}

export default function Home() {
  console.log('home');
  return <>My App</>;
}