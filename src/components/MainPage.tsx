import { useNavigate } from "react-router-dom";
import Button from "./Button";
import { useEffect, useState, useContext } from "react";
import {fetchTodo} from "../API/api";
import { ClickCounterContext, ClickCounterUpdateContext } from "../contexts/ClickCountContext.tsx";

function MainPage({color, description, content}: MainPageProps) {
    const navigate = useNavigate();
    const count = useContext(ClickCounterContext);
    const updateCount = useContext(ClickCounterUpdateContext);
    const [data, setData] = useState<object>({}); 

    useEffect(() => {
        (async () => {
            const response = await fetchTodo();
            setData(response);
        })();

    }, []);
    return (
        <div>
            <Button
                onClick={updateCount}
                className="p-2"
                name={count}
                type="black"
                data={data}
            />

            <Button 
                onClick={() => navigate('/test-useref')}
                name={'Go to useref test'}
                className=""
            />

        </div>
    )
}

export default MainPage;

type MainPageProps = {
    color?: string;
    description?: string;
    content?: React.ReactNode;
}