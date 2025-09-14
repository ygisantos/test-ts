
function Button({className, onClick, name, data}: ButtonProps) {
    return (
        <button
            onClick={() => {
                onClick();
                console.log(data);
            }}
            className={className}
            title={name + ""}
        >
            {name}
        </button>
    )
}

export default Button

type ButtonProps = {
    className?: string,
    onClick: any,
    name: string | number,
    type?: "black" | "white" | "yellow",
    data?: object
}