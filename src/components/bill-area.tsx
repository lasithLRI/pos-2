import { Box, TableBody, TableCell, TableContainer, TableRow, Table } from "@mui/material";
import "./bill-area.css"
import BillTable from "./bill-table";
import { useBills } from "../providers/bills-provider";
import InfoRow from "./info-row";


const BillArea = () => {

    const { total, setDiscount, payable, setReceivedAmount, balance, discount, receivedAmount } = useBills();
    return (
        <>
            <Box className="bill-area-container" sx={{ height: "80dvh", display: "flex" }} p={2} gap={2}>
                <BillTable />

                <Box
                    className="bill-info-area"
                    sx={{
                        width: "100%",
                        p: 2,
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        flexDirection: "column",
                        gap: 2
                    }}
                >
                    <InfoRow label="Total" value={total} />
  
  <InfoRow
    label="Discount"
    value={discount}
    onChange={(val) => setDiscount(val)}
  />

  <InfoRow label="Payable" value={payable} big />

  <InfoRow
    label="Received Amount"
    value={receivedAmount}
    onChange={(val) => setReceivedAmount(val)}
    big
  />

  <InfoRow
    label="Balance"
    value={balance}
    big
  />
                </Box>
            </Box>

        </>
    );
};

export default BillArea;