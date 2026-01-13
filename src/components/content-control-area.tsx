import { Box, Button, Grid } from "@mui/material";
import "./content-control-area.css";
import useItemsCategories, { type Category } from "../hooks/useItemsCategories";
import { useEffect, useState } from "react";
import { useBills } from "../providers/bills-provider";


const ContentControlArea = () => {

  const {categories,loading} = useItemsCategories();

  const [selectedCategory, setSelectedCategory] = useState<Category|null>(null);

  const {addItem,increaseSelectedItemQuantity, reduceSelectedItemQuantity, removeSelectedItem, holdBill, recallHeldBill, clearBill, completeBill, addPolythene} = useBills();

  const MAX_BUTTONS = 9;
  const missingCount = Math.max(0, MAX_BUTTONS - categories.length);

  useEffect(() => {
  if (!loading && categories.length > 0) {
    setSelectedCategory(categories[0]);
  }
}, [loading, categories]);

  return(
    <>
        <Grid className="content-control-area-container">
            <Box className="side-bar">
              <Grid className="category-buttons-area">

              {loading && <Box sx={{ padding: 2 }}>Loading...</Box>}

              {categories.map((category,index) => (
                <Button key={index} className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.categoryButtonColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={() => setSelectedCategory(category)}>{category.name}</Button>
              ))}

              {Array.from({ length: missingCount }).map((_, index) => (
              <Button key={`placeholder-${index}`} disabled
                className="category-button" sx={{ margin: "0.5rem", borderRadius: "8px", padding: "0.5rem", textTransform: "none", opacity: 0.3,}}>category</Button>
              ))}
              
              <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.categoryButtonColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>All Categories</Button>

              </Grid>
            </Box>
            <Box className="main-content">
              <Box className="items-grid">

                  {selectedCategory ? selectedCategory.items.map((item, index) => (
                    <Button key={index} className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.itemsButtonColor",color: "primary.contrastText",
                    fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={()=>addItem(item)}>
                      {item.itemName}
                    </Button>
                  )) : null}


                 
              </Box>
            </Box>
            <Box className="additional-controls">
              <Grid className="controls-area">

                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                  fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>Cash</Button>

                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>Discount</Button>
                
                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                  fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={removeSelectedItem}>Void item</Button>

                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={holdBill}>Hold</Button>
                
                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                  fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}  onClick={recallHeldBill}>Recall</Button>

                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>Customer</Button>
                
                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                  fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>Recipt</Button>

                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>Refund</Button>
                
                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                  fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={increaseSelectedItemQuantity}>Qty +</Button>

                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={reduceSelectedItemQuantity}>Qty -</Button>
                
                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                  fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>Price Check</Button>

                
                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}}>Settings</Button>
                
              
                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={clearBill}>Clear Bill</Button>



                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",},}} onClick={addPolythene}>Polythine</Button>

                <Button className="category-button" sx={{margin: "0.5rem",backgroundColor: "customColors.controlColor",color: "primary.contrastText",
                fontWeight: "bold",borderRadius: "8px",padding: "0.5rem",textTransform: "none","&:hover": {backgroundColor: "customColors.categoryButtonColor",}, gridColumn:"span 2"}} onClick={completeBill}>Complete and Print</Button>
                
                
              </Grid>
            </Box>
        </Grid>
    </>
  );
};

export default ContentControlArea;