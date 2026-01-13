import { TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, Box } from "@mui/material";
import "./bill-table.css"
import { useBills } from "../providers/bills-provider";
import { useEffect, useRef } from "react";

const NEAR_BOTTOM_PERCENT = 0.8;

const BillTable = () => {

    const { billItems, selectedItemNumber, setSelectedItemNumber } = useBills();

    console.log(billItems);

    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {

        const container = containerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;

    const isNearBottom = scrollTop >= scrollHeight - clientHeight * (1 + NEAR_BOTTOM_PERCENT);

    if (isNearBottom) {
      container.scrollTop = scrollHeight;
    }

    }, [billItems.length]);

    
    return (
        <Box className="bill-table-wrapper">

            <TableContainer component={Paper} sx={{ height: "100%" }} className="table-container" ref={containerRef}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell align="right">#</TableCell>
                            <TableCell align="right">Item</TableCell>
                            <TableCell align="right">Quantity</TableCell>
                            <TableCell align="right">Price</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {billItems.map((item, index) => (
                            <TableRow key={item.itemNumber} selected={item.itemNumber === selectedItemNumber} onClick={() => setSelectedItemNumber(item.itemNumber)}>
                                <TableCell align="right" sx={{ cursor: "pointer" }}>{index + 1}</TableCell>
                                <TableCell align="right" sx={{ cursor: "pointer" }}>{item.itemName}</TableCell>
                                <TableCell align="right" sx={{ cursor: "pointer" }}>{item.quantity}</TableCell>
                                <TableCell align="right" sx={{ cursor: "pointer" }}>{(item.itemPrice * item.quantity).toFixed(2)}</TableCell>
                            </TableRow>
                        ))}

                    </TableBody>
                </Table>
            </TableContainer>

        </Box>

    );
};

export default BillTable;