import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from "react";
export default function Form({ onSubmit }) {
    const [name, setName] = useState("Masala");
    const [cups, setCups] = useState(0);
    function handleSubmit(e) {
        e.preventDefault();
        onSubmit({ name, cups });
    }
    return (_jsxs("form", { onSubmit: handleSubmit, children: [_jsx("label", { children: " Chai name" }), _jsx("input", { value: name, onChange: (e) => setName(e.target.value) }), _jsx("label", { children: " Cups" }), _jsx("input", { value: cups, onChange: (e) => setCups(Number(e.target.value)) }), _jsx("button", { type: "submit", children: "Order" })] }));
}
//# sourceMappingURL=Form.js.map