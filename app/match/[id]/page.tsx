import { MatchView } from "@/components/MatchView";

export default async function MatchPage(props: PageProps<"/match/[id]">) {
  const { id } = await props.params;
  return <MatchView id={id} />;
}
