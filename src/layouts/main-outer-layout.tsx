import { Grid } from '@mui/material';
import './main-outer-layout.css';
import HeaderComponent from '../components/header-component';
import FooterComponent from '../components/footer-component';


const MainOuterLayout = ({ children }: { children: React.ReactNode }) => {


    return (
        <Grid className="main-outer-layout" >
            <HeaderComponent />
            {children}
            <FooterComponent />
        </Grid>
    );
};

export default MainOuterLayout; 