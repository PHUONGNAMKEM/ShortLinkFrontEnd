import React from "react";
import "./NebulaInput.scss";

interface NebulaPasswordProps {
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    name?: string;
    placeholder?: string;
}

const NebulaPassword: React.FC<NebulaPasswordProps> = ({
    value,
    onChange,
    onKeyDown,
    name,
    placeholder,
}) => {
    return (
        <div className="nebula-input">
            <input
                type="password"
                name={name}
                value={value}
                onChange={onChange}
                onKeyDown={onKeyDown}
                autoComplete="off"
                className="input"
                required
            />
            <label className="rounded user-label">{placeholder}</label>

            {/* Các particle */}
            <div className="nebula-particle" style={{ "--x": "0.2", "--y": "-0.4", "--delay": "0.1s" } as React.CSSProperties}></div>
            <div className="nebula-particle" style={{ "--x": "0.5", "--y": "-0.2", "--delay": "0.3s" } as React.CSSProperties}></div>
            <div className="nebula-particle" style={{ "--x": "0.3", "--y": "0.3", "--delay": "0.5s" } as React.CSSProperties}></div>
            <div className="nebula-particle" style={{ "--x": "0.7", "--y": "0.1", "--delay": "0.2s" } as React.CSSProperties}></div>
            <div className="nebula-particle" style={{ "--x": "0.1", "--y": "-0.7", "--delay": "0.4s" } as React.CSSProperties}></div>
            <div className="nebula-particle" style={{ "--x": "0.6", "--y": "0.4", "--delay": "0.6s" } as React.CSSProperties}></div>
        </div>
    );
};

export default NebulaPassword;
