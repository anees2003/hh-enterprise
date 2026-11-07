import Seo from "../lib/Seo";
import { AsideQuote, PageHead, TickList } from "../components/ui";
import Steps from "../components/Steps";

export default function Process() {
  return (
    <>
      <Seo
        title="How to order packaging from us | Karachi"
        description="How an order works at HH Enterprise: send your spec, get a plan and price, approve a sample, production and delivery."
        path="/process/"
      />
      <PageHead trail={[["How an order works", null]]} title="How an order works" lead="From your first message to delivery in five steps. Here is what happens and what we need from you." />
      <section className="sec"><div className="wrap"><Steps /></div></section>
      <section className="sec sec--alt">
        <div className="wrap two-col">
          <div className="prose">
            <h2>What we need for a quote</h2>
            <TickList items={[
              "What you are packing and what it weighs",
              "The size you want, as inside length × width × height. For cones, tubes and cores: a sample or the diameters and length.",
              "The quantity, and whether it is a one-off or a repeat order",
              "Your artwork or logo, if you want printing",
              "Your city, so we can confirm delivery",
            ]} />
            <h2>Before a big order</h2>
            <p>For a new size, a new print or a new product, approve a sample first. Pack and ship it the way you normally would, then check the fit and the strength. Ordering the full run after that avoids surprises.</p>
            <div className="note"><p>Ask us about delivery time and minimum order for your product when you send your spec. These depend on the product and the quantity, so we confirm them in the quote.</p></div>
          </div>
          <AsideQuote />
        </div>
      </section>
    </>
  );
}
