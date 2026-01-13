import {  Grid } from "@mui/material";
import "./content-layout.css"

const ContentLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <Grid className="content-layout-container">
                {children}
            </Grid>
        </>
    );
}

export default ContentLayout;