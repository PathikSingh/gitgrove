import { Suspense } from "react";
import { GroveLoader } from "@/components/grove/GroveLoader";
import { LoadingSequence } from "@/components/ui/entry/LoadingSequence";

interface GrovePageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: GrovePageProps) {
  const { username } = await params;

  return {
    title: `${username}'s Grove`,
    description: `Explore ${username}'s GitHub repos as a living 3D forest.`,
    openGraph: {
      title: `${username}'s GitGrove`,
      description: "Your code, alive and dead.",
    },
  };
}

export default async function GrovePage({ params }: GrovePageProps) {
  const { username } = await params;

  return (
    <main className="h-screen w-screen overflow-hidden bg-night">
      <Suspense fallback={<LoadingSequence username={username} />}>
        <GroveLoader username={username} />
      </Suspense>
    </main>
  );
}
