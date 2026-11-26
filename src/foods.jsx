import { use, useState } from 'react';
import Food from './food';

const Foods = ({ foodsData }) => {
    const useData = use(foodsData);
    const foodUse = useData.meals;

    const [visitedCount, setVisitedCount] = useState(0);

    const handleVisitedCount = (isVisited) => {
        setVisitedCount(prev => isVisited ? prev - 1 : prev + 1);
    };

    return (
        <div>
            <h1>Tanvir : {foodUse.length}</h1>
            <h2>Visited Foods : {visitedCount}</h2>
            <div style={{gap:'10px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {
                    foodUse.map(food => (
                        <Food
                            key={food.idMeal}
                            food={food}
                            handleVisitedCount={handleVisitedCount}
                        />
                    ))
                }
            </div>
        </div>
    );
};

export default Foods;