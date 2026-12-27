import Board from "@/components/Board";
export default async function Page({ params }) {
  const { id } = await params;
  return <Board id={id} />;
}
