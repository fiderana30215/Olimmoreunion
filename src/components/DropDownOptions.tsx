import { useEffect, useState } from "react";
import { supabase } from '../utils/supabase/client';


type Properties = {
    type : string
    zone: string
    budget: string
    transaction: string
}

export default function useSearchOptions() {
  const [types, setTypes] = useState<string[]>();
  const [zones, setZones] = useState<string[]>();
  const [budgets, setBudgets] = useState<string[]>();
  const [transactions, setTransactions] = useState<string[]>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProperties() {
        const { data, error } = await supabase
            .from("properties")
            .select('*');
            
        if (error) {
            console.error("Error fetching properties:", error);
            setLoading(false);
            return;
        }

        if (data) {
          /* Map and filtre array to unique for dropdown*/
          setTypes(Array.from(new Set(data.map((item: Properties) => item.type))));
          setZones(Array.from(new Set(data.map((item: Properties) => item.zone))));

          const budgetsArray = Array.from(new Set(data.map((item) => item.budget)));
          const min = Math.min(...budgetsArray);
          const max = Math.max(...budgetsArray);
          const budgetOptions: string[] = [];
          const step = 10000000;

          for (let i = min; i <= max; i += step) {
              budgetOptions.push(i.toString());
              setBudgets(budgetOptions);
          }

          setTransactions(Array.from(new Set(data.map((item: Properties) => item.transaction))));

        }
        setLoading(false);
    }

    getProperties();
    
  }, []);

  return {types, zones, budgets, transactions, loading};
}

