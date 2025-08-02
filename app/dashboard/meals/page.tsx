'use client';

import { useUser } from "@clerk/nextjs";
import Link from "next/link";

interface Meal {
  id: number;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  date: string;
  time: string;
}

const sampleMeals: Meal[] = [
  {
    id: 1,
    name: "Breakfast Smoothie",
    calories: 320,
    protein: 25,
    carbs: 40,
    fats: 8,
    date: "2025-08-02",
    time: "08:30"
  },
  {
    id: 2,
    name: "Chicken Salad",
    calories: 450,
    protein: 35,
    carbs: 20,
    fats: 25,
    date: "2025-08-02",
    time: "12:45"
  },
  {
    id: 3,
    name: "Vegetable Stir Fry",
    calories: 380,
    protein: 15,
    carbs: 45,
    fats: 18,
    date: "2025-08-02",
    time: "19:15"
  },
];

export default function MealsPage() {
  const { user } = useUser();
  
  const totalCalories = sampleMeals.reduce((sum, meal) => sum + meal.calories, 0);
  const totalProtein = sampleMeals.reduce((sum, meal) => sum + meal.protein, 0);
  const totalCarbs = sampleMeals.reduce((sum, meal) => sum + meal.carbs, 0);
  const totalFats = sampleMeals.reduce((sum, meal) => sum + meal.fats, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Meals</h1>
          <p className="mt-1 text-sm text-gray-500">
            Track and manage your daily meals and nutrition
          </p>
        </div>
        <Link
          href="/dashboard/meals/generate"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          + Add Meal
        </Link>
      </div>

      {/* Nutrition Summary */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Today's Nutrition</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-green-800">Calories</p>
            <p className="text-2xl font-bold text-green-600">{totalCalories}<span className="text-sm font-normal text-green-500">/2000 kcal</span></p>
            <div className="w-full bg-green-200 rounded-full h-2 mt-2">
              <div 
                className="bg-green-600 h-2 rounded-full" 
                style={{ 
                  width: `${Math.min((totalCalories/2000)*100, 100)}%`,
                  maxWidth: '100%' 
                }}
              ></div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-blue-800">Protein</p>
            <p className="text-2xl font-bold text-blue-600">{totalProtein}g</p>
            <p className="text-xs text-blue-500 mt-1">Recommended: 120g</p>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-yellow-800">Carbs</p>
            <p className="text-2xl font-bold text-yellow-600">{totalCarbs}g</p>
            <p className="text-xs text-yellow-500 mt-1">Recommended: 250g</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-purple-800">Fats</p>
            <p className="text-2xl font-bold text-purple-600">{totalFats}g</p>
            <p className="text-xs text-purple-500 mt-1">Recommended: 65g</p>
          </div>
        </div>
      </div>

      {/* Meals List */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Today's Meals</h2>
        </div>
        <ul className="divide-y divide-gray-200">
          {sampleMeals.map((meal) => (
            <li key={meal.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{meal.name}</h3>
                  <p className="text-sm text-gray-500">{meal.time} • {meal.calories} calories</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    className="text-gray-400 hover:text-gray-500"
                    onClick={() => console.log('Edit meal:', meal.id)}
                  >
                    <span className="sr-only">Edit</span>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  </button>
                  <button 
                    className="text-gray-400 hover:text-red-500"
                    onClick={() => console.log('Delete meal:', meal.id)}
                  >
                    <span className="sr-only">Delete</span>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="mt-2 flex space-x-4 text-sm">
                <span className="text-blue-600">{meal.protein}g protein</span>
                <span className="text-yellow-600">{meal.carbs}g carbs</span>
                <span className="text-purple-600">{meal.fats}g fat</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
