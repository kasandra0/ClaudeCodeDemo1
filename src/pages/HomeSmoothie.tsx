import supabase from "../config/supabaseClient";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const HomeSmoothie: React.FC = () => {
  const navigate = useNavigate();
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [smoothies, setSmoothies] = useState<Array<any> | null>(null);

  useEffect(() => {
    const fetchSmoothies = async () => {
      const { data, error } = await supabase.from("smoothies").select();
      if (error) {
        setFetchError("Could not fetch the smoothies");
        setSmoothies(null);
        console.log(error);
      }
      if (data) {
        setSmoothies(data);
        setFetchError(null);
        console.log(data);
      }
    };
    fetchSmoothies();
  }, []);

  const handleDelete = async (id: number) => {
    const { error } = await supabase
      .from("smoothies")
      .delete()
      .eq("id", id);

    if (error) {
      console.log(error);
      setFetchError("Could not delete the smoothie");
    } else {
      setSmoothies(smoothies && smoothies.filter((smoothie) => smoothie.id !== id));
    }
  };
  return (
    <div className="container mx-auto px-4">
      <h1>Home</h1>
      {fetchError && <p>{fetchError}</p>}
      {smoothies && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {smoothies.map((smoothie) => (
            <div
              key={smoothie.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 overflow-hidden"
            >

              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {smoothie.title}
                </h3>
                <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0"></div>
              </div>
              {smoothie.rating && (
                <div className="flex items-center mb-2">
                  <span className="text-yellow-400 text-sm">⭐</span>
                  <span className="text-sm text-gray-600 ml-1">{smoothie.rating}</span>
                </div>
              )}
              {smoothie.method && (
                <p className="text-sm text-gray-600 truncate">
                  {smoothie.method}
                </p>
              )}
              <div className="mt-4 flex justify-between items-center">
                <button
                  className="text-xs text-red-500 hover:text-red-700 transition-colors"
                  onClick={() => handleDelete(smoothie.id)}>Delete</button>
                <button
                  className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  onClick={() => navigate(`/smoothies/${smoothie.id}`)}>Edit Smoothie →</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HomeSmoothie;
