import { extendTheme, ThemeProvider } from "@mui/material/styles";
import React from "react";

declare module "@mui/material/styles" {
  interface Palette {
    customColors: {
        buttonColor: string;
        secondaryButtonColor: string;
        borderColor: string;
        categoryButtonColor: string;
        itemsButtonColor: string;
        controlColor: string;
    };
  }
  interface PaletteOptions {
    customColors?: {
      buttonColor?: string;
      secondaryButtonColor?: string;
      borderColor?: string;
      categoryButtonColor?: string;
      itemsButtonColor?: string;
      controlColor?: string;
    };
  }
}

interface ApplicationThemeProviderProps {
    children?: React.ReactNode;
    
}

const AppThemeProvider = ({children}:ApplicationThemeProviderProps) => {
    
    const theme = extendTheme({
        typography: {
            fontFamily: 'Inter',
        },
        colorSchemes: {
            light: {
                palette: {
                    primary: {
                        main: '#2ecc71',
                        light: '#ecf0f1',
                        contrastText: '#ffffff',
                    },
                    background: {
                        default: '#2c3e50',
                    },
                    text: {
                        primary: '#ecf0f1',
                    },
                    customColors: {
                        buttonColor: '#27ae60',
                        secondaryButtonColor: '#2980b9',
                        borderColor: '#ecf0f1',
                        categoryButtonColor: '#353935',
                        itemsButtonColor: '#36454F',
                        controlColor: '#191970',
                    },
                },
            },
            dark: {
                palette: {
                    primary: {
                        main: '#FF5456',
                    },
                },
            },
        },
    });

    return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default AppThemeProvider;
