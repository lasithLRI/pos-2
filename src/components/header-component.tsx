import { Box, Button } from "@mui/material";
import "./header-component.css"
import { UserRound } from "lucide-react";

const HeaderComponent = () => {
  return (
    <>
      <Box className="header-outer-box">
        <Box className="logo-component">
          <Box className="logo-image"></Box>
          <Box className="logo-name">
            Anuradhapura Bath Kade
          </Box>
        </Box>
        <Button className="user-info-component">
          <Box className="button-image">
            <UserRound/>
          </Box>
          <Box className="button-username">Admin User</Box>
        </Button>
      </Box>
    </>
  );
}

export default HeaderComponent;