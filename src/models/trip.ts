import { useState } from 'react';

export default function useTripModel() {
  const [plannedDestinations, setPlannedDestinations] = useState<any[]>([]);
  const [budgetLimit, setBudgetLimit] = useState<number>(10000000);

  const addDestination = (dest: any) => {
    setPlannedDestinations([...plannedDestinations, dest]);
  };

  const removeDestination = (id: number) => {
    setPlannedDestinations(plannedDestinations.filter(item => item.id !== id));
  };

  return {
    plannedDestinations,
    addDestination,
    removeDestination,
    budgetLimit,
    setBudgetLimit,
  };
}