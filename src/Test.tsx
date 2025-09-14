import { useContext, useRef, useEffect } from "react"
import { ClickCounterContext, ClickCounterUpdateContext } from "./contexts/ClickCountContext"
import Button from "./components/Button";
import { useNavigate } from "react-router-dom";

export default function Test() {
    const count = useContext(ClickCounterContext);
    const updateCount = useContext(ClickCounterUpdateContext);
    const countRef = useRef<HTMLSpanElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const navigate = useNavigate();

    const focusInput = () => inputRef.current?.focus();
    const handleStyleChange = () => {
        if (!countRef.current) return;

        countRef.current.style.color = count % 2 === 0 ? 'blue' : 'red';
        countRef.current.style.fontWeight = 'bold';
    };


    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-row gap-2">
                <span ref={countRef}>{count}</span>
                <Button
                    name={"Add Count"}
                    onClick={updateCount}
                    className=""
                />
            </div>
            <div>
                <Button
                    name={'Toggle count color'}
                    type="black"
                    onClick={handleStyleChange}
                />
            </div>
            <div>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Click button to focus me"
                    style={{ padding: '5px' }}
                />
                <Button
                    name={'Focus input'}
                    type="black"
                    onClick={focusInput}
                />
            </div>

            <Button
                className=""
                name={'Go Back'}
                onClick={() => navigate('/')}
            />
        </div>
    )
}