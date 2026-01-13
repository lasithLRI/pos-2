import { useEffect, useState } from "react";
import { api } from "../utils/api";
import type { Item } from "../models/item";

interface Categories {
    categories: Category[];
}

export interface Category {
    name: string;
    items: Item[];
}




let cachedData: Categories | null = null;


const useItemsCategories = () => {

    const [data, setData] = useState<Categories>(cachedData ?? { categories: [] });
    const [loading, setLoading] = useState<boolean>(!cachedData);

    useEffect(() => {
        const loadItems = async () => {
            setLoading(true);

            try {
                const response: Categories = await api.get("init");
                // const itemsFromApi: Categories = {
                // categories: response.categories.map(category => ({
                //     ...category,
                //     items: category.items.map(item => ({
                //     ...item,
                //     })),
                // })),
                // };

                // console.log(itemsFromApi);
                

                setData(response);

            } catch (err) {
                console.error("Failed to load items", err);
            }finally {
                setLoading(false);
            }
            
        };

       loadItems();
    }, []);

    const categories = data ? data.categories : [];
    
    return { categories ,loading};
    


}

export default useItemsCategories;

