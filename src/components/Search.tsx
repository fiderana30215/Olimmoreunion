import { ChartCandlestick, HousePlus, MapPinHouse, Warehouse, Search, ArrowDownNarrowWide, ArrowUpNarrowWide, DollarSign, CalendarMinus2 } from 'lucide-react';
import SearchDropdown from './SearchDropdown';
import useSearchOptions from './DropDownOptions';
import { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase/client';
import MultiSelectDropdown from './MultiSelectDropdown';
import PropertyCard from './PropertyCard';
import { useLocation } from "react-router-dom";

type Property = {
  id: string;
  type: string;
  zone: string;
  budget: number;
  transaction: string;
  description: string;
  images: string[];
  featured: boolean;
  status: string;
}

export default function SearchComponent() {
    const {types, zones, budgets, transactions, loading} = useSearchOptions();
    const [type, setType] = useState('');
    const [selectedZones, setSelectedZones] = useState<string[]>([]);
    const [budget, setBudget] = useState('');
    const [selectedTransactions, setSelectedTransactions] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState('');
    const [sortOrder, setSortOrder] = useState("asc");
    const [onSearch, setOnSearch] = useState(false);

    const [results, setResults] = useState<Property[]>();

    const location = useLocation();

    let pIndex = 1;


    const handleSearch = async (e?: { preventDefault: any; }) => {
        if (e) e.preventDefault();
        setOnSearch(true);

        let query = supabase.from("properties").select("*");

        if (type) query = query.eq("type", type);
        if (selectedZones.length > 0) {
            query = query.in("zone", selectedZones);
        }
        if (budget) query = query.lte("budget", budget);
        if (selectedTransactions.length > 0) {
            query = query.in("transaction", selectedTransactions);
        }
        if (sortBy) query = query.order(sortBy, { ascending: sortOrder === "asc" });

        const { data , error } = await query;

        if (error) {
            console.error("Search error:", error.message);
        } else {     
            setResults(data);
        }
        setOnSearch(false);
    };

    useEffect(() => {
        handleSearch();
    }, [])

    useEffect(() => {
        if (location.hash === "#search") {
            // Scroll offset
            const el = document.getElementById("search");
            if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: y, behavior: "smooth" });
            }

            // Trigger default content (e.g. pre-fill values or show all results)
            setType("");
            setSelectedZones([]);
            setBudget('');
            setSelectedTransactions([]);
            handleSearch({ preventDefault: () => {} });
        }
    }, [location]);

    return (
        <>
            {loading ? (
                <div id='search' className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div id='search' className="pb-40 bg-c2 scroll-mt-24">
                    <div className="relative -top-8">
                        <div className='mx-5 lg:mx-20 pt-8 px-5 max-md:space-y-5 shadow-xl rounded-3xl bg-white '>
                            <div className=" flex flex-col justify-center lg:flex-row text-sm "> 
                                <div>
                                    <div className="flex justify-between text-center">TYPE DE PROPRIÉTÉ </div>
                                    <div className='px-5 py-1 border-gray-300 text-gray-500 border-1 rounded-l-xl hover:border-accent-gold focus-within:border-accent-gold flex justify-center items-center transition-all duration-200'>
                                        <Warehouse />
                                        <SearchDropdown options={types}
                                            value={type}
                                            setValue={setType}
                                            placeholder="Entrez ou selectionnez..."
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-center">RÉGION </div>
                                    <div className='px-5 py-1 border-gray-300 text-gray-500 border-1 hover:border-accent-gold focus-within:border-accent-gold flex justify-center items-center transition-all duration-200'>
                                        <MapPinHouse />
                                    <MultiSelectDropdown
                                            options={zones || []}
                                            selected={selectedZones}
                                            setSelected={setSelectedZones}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-center">BUDGET MAX (AR) </div>
                                    <div className='px-5 py-1 border-gray-300 text-gray-500 border-1 hover:border-accent-gold focus-within:border-accent-gold flex justify-center items-center transition-all duration-200'>
                                        <ChartCandlestick />
                                        <SearchDropdown options={budgets}
                                            value={budget}
                                            setValue={setBudget}
                                            placeholder="Entrez ou selectionnez..."
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-center">Transaction </div>
                                    <div className='px-5 py-1 border-gray-300 text-gray-500 border-1 rounded-r-xl hover:border-accent-gold focus-within:border-accent-gold flex justify-center items-center transition-all duration-200'>
                                        <HousePlus />

                                    <MultiSelectDropdown
                                            options={transactions || []}
                                            selected={selectedTransactions}
                                            setSelected={setSelectedTransactions}
                                        />
                                    </div>
                                </div>
                                <div>
                                        <div className="justify-self-start lg:justify-self-center text-center">Trier </div>
                                        <div className="w-20 grid grid-cols-2 gap-4 mx-2">

                                            <div className="flex items-center space-x-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setSortBy(sortBy === "budget" ? "created_at" : "budget")}
                                                    className="focus:outline-none cursor-pointer"
                                                    title={sortBy === "budget" ? "Trié par prix" : "Trié par date d'ajout"}
                                                >
                                                    {sortBy === "budget" ? (
                                                        <DollarSign className="text-gray-500" />
                                                    ) : (
                                                        <CalendarMinus2 className="text-gray-500" />
                                                    )}
                                                    <span className="ml-2 text-xs text-gray-500">
                                                        {sortBy === "budget" ? "Prix" : "Ajout"}
                                                    </span>
                                                </button>
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <button
                                                    type="button"
                                                    onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                                                    className="focus:outline-none cursor-pointer"
                                                    title={sortOrder === "asc" ? "Trier décroissant" : "Trier croissant"}
                                                >
                                                    {sortOrder === "asc" ? (
                                                        <ArrowDownNarrowWide className="text-gray-500" />
                                                    ) : (
                                                        <ArrowUpNarrowWide className="text-gray-500" />
                                                    )}

                                                    <span className="ml-2 text-xs text-gray-500">
                                                        {sortOrder === "asc" ? "desc" : "asc"}
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                </div>                            
                                <div className="col-span-1 pt-4 cursor-pointer" onClick={handleSearch}>
                                    <div className='px-2 py-3 flex justify-center items-center text-white bg-c0 hover:bg-accent-gold hover:-translate-y-2 rounded-full transition-all duration-300'>
                                        <Search />
                                    </div>
                                </div>
                            </div>
                            <div className='w-full flex justify-center mt-5 text-xs font-extralight text-gray-400'>
                                Recherche
                            </div>
                        </div>
                    </div>
                    {onSearch && (
                        <div className="flex justify-center items-center py-12">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        </div>
                    )}
                    {results &&(
                        <div>
                            <div className="mx-5 md:mx-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                                {results.length === 0 ? (
                                    <div className="col-span-full text-center text-gray-500">Aucun résultat trouvé.</div>
                                ) : (
                                    results.map((property) => {
                                        const currentIndex = pIndex;
                                        pIndex += 1;
                                        return (
                                            <PropertyCard key={property.id} property={property} index={currentIndex} />
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}
           
        </>
    );
}