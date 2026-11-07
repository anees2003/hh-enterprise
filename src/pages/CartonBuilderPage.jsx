import { Link } from "react-router-dom";
import Seo from "../lib/Seo";
import { PageHead } from "../components/ui";
import CartonBuilder from "../components/CartonBuilder";

export default function CartonBuilderPage() {
  return (
    <>
      <Seo
        title="3D carton builder | Size, flat sheet and CBM | HH Enterprise"
        description="Enter a carton's inside length, width and height and see it in 3D: closed, open or as the flat sheet before folding. Get the volume and a rough board area, then send the size for a quote."
        path="/tools/carton-builder/"
      />
      <PageHead
        trail={[["Guides", "/guides/"], ["3D carton builder", null]]}
        title="Build your carton in 3D"
        lead="Enter the inside size. Turn the carton, open it, or unfold it into the flat sheet it is cut from. Then send the size to us for a price."
      />
      <section className="sec">
        <div className="wrap">
          <CartonBuilder />
          <div className="note" style={{ marginTop: 40 }}>
            <p>
              Not sure about the size? Read <Link to="/guides/how-to-measure-a-carton/">how to measure a carton</Link>.
              For board choice, see the <Link to="/guides/corrugated-flute-types/">guide to flutes and ply</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
