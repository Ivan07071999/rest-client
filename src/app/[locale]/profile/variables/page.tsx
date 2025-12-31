import { Suspense } from "react";
import Loader from "@/shared/ui/Loader/Loader";
import Variables from "@/widgets/Variables/Variables";

const VariablesPage = () => {
  return (<Suspense fallback={<Loader />}>
    <section>
      <Variables />
    </section>
  </Suspense>);
};

export default VariablesPage;
