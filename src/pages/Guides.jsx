import Seo from "../lib/Seo";
import { CtaBand, PageHead } from "../components/ui";
import GuideList from "../components/GuideList";

export default function Guides() {
  return (
    <>
      <Seo
        title="Packaging guides for Pakistani buyers | Flutes, sizes, export"
        description="Plain guides on corrugated flutes and ply, measuring cartons, export carton checklists and choosing paper cones."
        path="/guides/"
      />
      <PageHead trail={[["Guides", null]]} title="Guides and tools for packaging buyers" lead="Short, plain guides on choosing board, measuring cartons, shipping for export and ordering paper cones." />
      <section className="sec"><div className="wrap"><GuideList withTool /></div></section>
      <CtaBand title="Still have a question?">Ask us on WhatsApp. We will answer in plain words.</CtaBand>
    </>
  );
}
