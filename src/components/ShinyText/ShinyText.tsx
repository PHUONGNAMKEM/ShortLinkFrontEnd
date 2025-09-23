import "./ShinyText.css";

interface ShinyTextProps {
    text?: string | React.ReactNode;
    disabled?: boolean;
    speed?: number;
    className?: string;
    children?: React.ReactNode;
}

const ShinyText: React.FC<ShinyTextProps> = ({
    text,
    disabled = false,
    speed = 5,
    className = "",
}) => {
    const animationDuration = `${speed}s`;

    return (
        <span
            className={`shiny-text ${disabled ? "disabled" : ""} ${className}`}
            style={{ animationDuration, display: "inline-block" }}
        >
            {text}
        </span>
    );
};

export default ShinyText;
