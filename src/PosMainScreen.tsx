import BillArea from "./components/bill-area";
import ContentControlArea from "./components/content-control-area";
import ContentLayout from "./layouts/content-layout";
import MainOuterLayout from "./layouts/main-outer-layout";
import { BillsProvider } from "./providers/bills-provider";

const PosMainScreen = () => {
    return (
        <BillsProvider>
          <MainOuterLayout>
          <ContentLayout>
            <ContentControlArea />
            <BillArea />
          </ContentLayout>
        </MainOuterLayout>
      </BillsProvider>
    );
};

export default PosMainScreen;