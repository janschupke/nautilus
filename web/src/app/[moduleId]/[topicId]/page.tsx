import type { Metadata } from "next";
import { getLabTopic } from "@/content/lab-modules";
import { labelFromTopicId, moduleTopicParams } from "@/content/manifest";
import { TopicLabGate } from "./TopicLabGate";
import { TopicPlaceholder } from "./TopicPlaceholder";

// Every topic page is built at build time under its own module and served from
// the CDN. Any other pair (an unknown topic, or a topic under another module)
// is the static 404.
export const generateStaticParams = moduleTopicParams;
export const dynamicParams = false;

type TopicPageProps = {
  params: Promise<{ moduleId: string; topicId: string }>;
};

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { topicId } = await params;
  return { title: labelFromTopicId(topicId) };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { moduleId, topicId } = await params;
  const topic = await getLabTopic(topicId);
  if (topic) {
    return <TopicLabGate moduleId={moduleId} topic={topic} />;
  }
  return <TopicPlaceholder topicId={topicId} />;
}
