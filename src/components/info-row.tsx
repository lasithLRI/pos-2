import { Box, TextField } from "@mui/material";
import { useEffect, useState } from "react";

interface InfoRowProps {
  label: string;
  value: number;
  big?: boolean;
  onChange?: (value: number) => void;
}

const InfoRow = ({ label, value, big = false, onChange }: InfoRowProps) => {
  const [inputValue, setInputValue] = useState<string>("");

  // Sync external value → formatted display
  useEffect(() => {
    if (!onChange) return;
    setInputValue(value === 0 ? "" : value.toFixed(2));
  }, [value, onChange]);

  const handleBlur = () => {
    const num = Number(inputValue || 0);
    onChange?.(num);
    setInputValue(num.toFixed(2));
  };

  const handleChange = (val: string) => {
    // allow digits + optional decimal (2 places max)
    if (/^\d*\.?\d{0,2}$/.test(val)) {
      // remove leading zeros (except "0.")
      setInputValue(val.replace(/^0+(?!\.)/, ""));
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Box sx={{ color: "text.secondary" }}>{label}</Box>

      {onChange ? (
        <TextField
          type="text"
          value={inputValue}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={handleBlur}
          placeholder="0.00"
          inputProps={{
            inputMode: "decimal",
            style: {
              textAlign: "right",
              fontSize: big ? "1.8rem" : "1rem",
            },
          }}
        />
      ) : (
        <Box sx={{ fontSize: big ? "1.8rem" : "1rem", fontWeight: big ? 600 : 400 }}>
          {value.toFixed(2)}
        </Box>
      )}
    </Box>
  );
};

export default InfoRow;
